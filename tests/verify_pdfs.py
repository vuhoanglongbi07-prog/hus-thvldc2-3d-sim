#!/usr/bin/env python3
"""
Opaque-box PDF structure, Times New Roman 16pt, locked raw data, and terminology verifier
for lab_01 exported PDFs.

Usage:
  python tests/verify_pdfs.py [--json] [--self-test] [pdf_paths...]
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import sys
import zlib
from pathlib import Path
from typing import Any

try:
    from pypdf import PdfReader
    from pypdf.generic import ArrayObject, DictionaryObject, IndirectObject
except ImportError as exc:  # pragma: no cover
    print(f"[FAIL] Missing pypdf dependency: {exc}", file=sys.stderr)
    sys.exit(2)


ROOT = Path(__file__).resolve().parent.parent

DEFAULT_PDFS = [
    "exports/lab_01_bao_cao_hoan_chinh.pdf",
    "exports/lab_01_audit_va_vandap.pdf",
    "exports/oral_exam_review.pdf",
]

MIN_PDF_BYTES = 10 * 1024  # 10 KB

BANG2_TOKENS = [
    "5,30", "8,70", "7,00",
    "18,30", "27,80", "23,05",
    "35,90", "43,70", "39,80",
    "52,30", "61,80", "57,05",
    "67,60", "77,40", "72,50",
    "88,20",
]

BANG3_TOKENS = [
    "0,00", "9,85", "4,93",
    "15,90", "29,30", "22,60",
    "34,30", "43,20", "38,75",
    "50,30", "59,30", "54,80",
    "67,60", "76,30", "71,95",
    "88,20",
]

CORE_SUMMARY_TOKENS = [
    "433,92",
    "88,20",
    "65,3",
    "66,3",
    "65,8",
    "2,86",
    "4,71",
    "69,09",
]

FULL_REPORT_EXTRA_TOKENS = [
    "2,83",
    "2,88",
    "5,45",
    "3,98",
]


def _deref(obj: Any) -> Any:
    seen: set[int] = set()
    while isinstance(obj, IndirectObject):
        obj_id = id(obj)
        if obj_id in seen:
            break
        seen.add(obj_id)
        obj = obj.get_object()
    return obj


def _collect_fonts_from_font_dict(
    font_dict: Any,
    collected: set[str],
    visited_ids: set[int],
) -> None:
    font_dict = _deref(font_dict)
    if not isinstance(font_dict, DictionaryObject):
        return
    obj_id = id(font_dict)
    if obj_id in visited_ids:
        return
    visited_ids.add(obj_id)

    for key in ("/BaseFont", "/FontName"):
        if key in font_dict:
            val = _deref(font_dict[key])
            collected.add(str(val))

    if "/FontDescriptor" in font_dict:
        desc = _deref(font_dict["/FontDescriptor"])
        if isinstance(desc, DictionaryObject):
            for key in ("/FontName", "/FontFamily"):
                if key in desc:
                    collected.add(str(_deref(desc[key])))

    if "/DescendantFonts" in font_dict:
        descendants = _deref(font_dict["/DescendantFonts"])
        if isinstance(descendants, ArrayObject):
            for item in descendants:
                _collect_fonts_from_font_dict(item, collected, visited_ids)


def _collect_fonts_from_resources(
    resources: Any,
    collected: set[str],
    visited_ids: set[int],
) -> None:
    resources = _deref(resources)
    if not isinstance(resources, DictionaryObject):
        return
    res_id = id(resources)
    if res_id in visited_ids:
        return
    visited_ids.add(res_id)

    if "/Font" in resources:
        fonts = _deref(resources["/Font"])
        if isinstance(fonts, DictionaryObject):
            for font_obj in fonts.values():
                _collect_fonts_from_font_dict(font_obj, collected, visited_ids)

    if "/XObject" in resources:
        xobjs = _deref(resources["/XObject"])
        if isinstance(xobjs, DictionaryObject):
            for xobj in xobjs.values():
                xobj_deref = _deref(xobj)
                if isinstance(xobj_deref, DictionaryObject) and "/Resources" in xobj_deref:
                    _collect_fonts_from_resources(
                        xobj_deref["/Resources"], collected, visited_ids
                    )


def _is_tnr_font(name: str) -> bool:
    norm = re.sub(r"[^a-z0-9]", "", name.lower())
    return (
        "timesnewroman" in norm
        or "timesroman" in norm
        or norm.endswith("times")
        or "timespsmt" in norm
    )


def _extract_tf_sizes(page: Any) -> list[float]:
    sizes: list[float] = []
    try:
        contents = page.get_contents()
    except Exception:
        return sizes
    if contents is None:
        return sizes
    raw_chunks: list[bytes] = []
    if isinstance(contents, ArrayObject):
        for item in contents:
            obj = _deref(item)
            if hasattr(obj, "get_data"):
                raw_chunks.append(obj.get_data())
    elif hasattr(contents, "get_data"):
        raw_chunks.append(contents.get_data())

    joined = b"\n".join(raw_chunks).decode("latin-1", errors="ignore")
    for match in re.finditer(r"/[A-Za-z0-9_+-]+\s+([0-9]+(?:\.[0-9]+)?)\s+Tf\b", joined):
        try:
            sizes.append(round(float(match.group(1)), 2))
        except ValueError:
            pass
    return sorted(set(sizes))


def _check_html_16pt(html_path: Path) -> dict[str, Any]:
    if not html_path.exists():
        return {"present": False, "has16pt": False, "path": str(html_path)}
    text = html_path.read_text(encoding="utf-8", errors="ignore")
    has_tnr = bool(re.search(r"Times\s+New\s+Roman", text, re.IGNORECASE))
    has_16pt = bool(
        re.search(r"body\s*\{[^}]*font-size\s*:\s*16pt", text, re.IGNORECASE | re.DOTALL)
    )
    return {
        "present": True,
        "hasTimesNewRoman": has_tnr,
        "has16pt": has_16pt,
        "path": str(html_path),
    }


def _normalize_whitespace(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def _has_decimal_token(normalized_text: str, token_comma: str) -> bool:
    token_dot = token_comma.replace(",", ".")
    return (token_comma in normalized_text) or (token_dot in normalized_text)


def verify_single_pdf(
    pdf_path: Path,
    *,
    min_bytes: int = MIN_PDF_BYTES,
    require_locked_data: bool = True,
) -> dict[str, Any]:
    errors: list[str] = []
    warnings: list[str] = []
    result: dict[str, Any] = {
        "path": str(pdf_path),
        "exists": pdf_path.exists(),
        "bytes": 0,
        "pages": 0,
        "pageCharCounts": [],
        "fonts": [],
        "textPagesWithoutTNR": [],
        "hasTimesNewRoman": False,
        "tfSizes": [],
        "errorWordCount": 0,
        "errorMatches": [],
        "missingLockedTokens": [],
        "textSample": "",
        "passed": False,
        "errors": errors,
        "warnings": warnings,
    }

    if not pdf_path.exists():
        errors.append(f"Missing PDF file: {pdf_path}")
        return result

    size_bytes = pdf_path.stat().st_size
    result["bytes"] = size_bytes
    if size_bytes <= min_bytes:
        errors.append(f"PDF size {size_bytes} bytes is <= minimum {min_bytes} bytes")

    try:
        reader = PdfReader(str(pdf_path))
    except Exception as exc:
        errors.append(f"PdfReader failed to open {pdf_path}: {exc}")
        return result

    num_pages = len(reader.pages)
    result["pages"] = num_pages
    if num_pages < 1:
        errors.append("PDF has 0 pages")
        return result

    all_fonts: set[str] = set()
    all_tf_sizes: set[float] = set()
    page_texts: list[str] = []
    page_char_counts: list[int] = []
    text_pages_without_tnr: list[int] = []

    for idx, page in enumerate(reader.pages, start=1):
        try:
            text = page.extract_text() or ""
        except Exception as exc:
            errors.append(f"Page {idx} text extraction failed: {exc}")
            text = ""
        stripped = text.strip()
        page_texts.append(text)
        page_char_counts.append(len(stripped))

        page_fonts: set[str] = set()
        if "/Resources" in page:
            _collect_fonts_from_resources(page["/Resources"], page_fonts, set())
        all_fonts.update(page_fonts)

        for sz in _extract_tf_sizes(page):
            all_tf_sizes.add(sz)

        if len(stripped) > 0:
            if not any(_is_tnr_font(f) for f in page_fonts):
                text_pages_without_tnr.append(idx)

    result["pageCharCounts"] = page_char_counts
    result["fonts"] = sorted(all_fonts)
    result["textPagesWithoutTNR"] = text_pages_without_tnr
    result["hasTimesNewRoman"] = (
        len(all_fonts) > 0
        and any(_is_tnr_font(f) for f in all_fonts)
        and len(text_pages_without_tnr) == 0
    )
    result["tfSizes"] = sorted(all_tf_sizes)

    full_text = "\n".join(page_texts)
    normalized_text = _normalize_whitespace(full_text)
    result["textSample"] = normalized_text[:280]

    total_chars = sum(page_char_counts)
    if total_chars < 20:
        errors.append(f"PDF extracted text too short ({total_chars} chars)")

    if num_pages > 1 and page_char_counts[-1] < 20:
        errors.append(
            f"Trailing page {num_pages} is near-empty ({page_char_counts[-1]} chars), indicating broken pagination"
        )

    if not result["hasTimesNewRoman"]:
        errors.append(
            f"Times New Roman missing on text-bearing pages {text_pages_without_tnr or 'all'} (found fonts: {sorted(all_fonts)})"
        )

    error_matches = re.findall(r"\berror\b", full_text, flags=re.IGNORECASE)
    result["errorWordCount"] = len(error_matches)
    if error_matches:
        snippets = []
        for m in re.finditer(r".{0,25}\berror\b.{0,25}", full_text, flags=re.IGNORECASE):
            snippets.append(_normalize_whitespace(m.group(0)))
            if len(snippets) >= 5:
                break
        result["errorMatches"] = snippets
        errors.append(f"Found {len(error_matches)} forbidden whole-word 'error' occurrences: {snippets}")

    if require_locked_data:
        name = pdf_path.name.lower()
        required_tokens = list(CORE_SUMMARY_TOKENS)
        if "bao_cao_hoan_chinh" in name:
            required_tokens.extend(BANG2_TOKENS)
            required_tokens.extend(BANG3_TOKENS)
            required_tokens.extend(FULL_REPORT_EXTRA_TOKENS)
        elif "audit" in name or "oral_exam" in name:
            required_tokens.extend(["7,00", "23,05", "4,93", "22,60"])

        missing: list[str] = []
        seen_tok: set[str] = set()
        for tok in required_tokens:
            if tok in seen_tok:
                continue
            seen_tok.add(tok)
            if not _has_decimal_token(normalized_text, tok):
                missing.append(tok)

        result["missingLockedTokens"] = missing
        if missing:
            errors.append(f"Missing locked raw/derived data tokens: {missing}")

    result["passed"] = len(errors) == 0
    return result


def _build_minimal_pdf(
    out_path: Path,
    *,
    font_name: str = "/Times-Roman",
    font_size: int = 16,
    text: str = "Bao cao Thuc hanh Vat ly 2 - Day Lecher 433,92 MHz",
    pad_bytes: int = 11000,
) -> None:
    escaped = text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
    stream_str = f"BT\n/F1 {font_size} Tf\n72 720 Td\n({escaped}) Tj\nET\n"
    if pad_bytes > 0:
        stream_str += "% " + ("P" * pad_bytes) + "\n"
    stream_bytes = stream_str.encode("latin-1")

    objects = [
        b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
        b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
        b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n",
        f"4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont {font_name} >>\nendobj\n".encode("latin-1"),
        f"5 0 obj\n<< /Length {len(stream_bytes)} >>\nstream\n".encode("latin-1")
        + stream_bytes
        + b"endstream\nendobj\n",
    ]

    pdf = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for obj in objects:
        offsets.append(len(pdf))
        pdf.extend(obj)
    xref_pos = len(pdf)
    pdf.extend(f"xref\n0 {len(offsets)}\n".encode("latin-1"))
    pdf.extend(b"0000000000 65535 f \n")
    for off in offsets[1:]:
        pdf.extend(f"{off:010d} 00000 n \n".encode("latin-1"))
    pdf.extend(
        f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode(
            "latin-1"
        )
    )
    out_path.write_bytes(bytes(pdf))


def run_self_test() -> int:
    tmp_dir = Path(__file__).resolve().parent / f".selftest_pdf_{os.getpid()}"
    try:
        tmp_dir.mkdir(parents=True, exist_ok=True)
        valid_pdf = tmp_dir / "valid_tnr16.pdf"
        wrong_font_pdf = tmp_dir / "wrong_font.pdf"
        error_word_pdf = tmp_dir / "has_error_word.pdf"
        tiny_pdf = tmp_dir / "tiny.pdf"

        _build_minimal_pdf(valid_pdf, font_name="/Times-Roman", font_size=16)
        _build_minimal_pdf(wrong_font_pdf, font_name="/Helvetica", font_size=12)
        _build_minimal_pdf(
            error_word_pdf,
            font_name="/Times-Roman",
            font_size=16,
            text="This contains forbidden error word in text",
        )
        _build_minimal_pdf(tiny_pdf, font_name="/Times-Roman", font_size=16, pad_bytes=0)

        res_valid = verify_single_pdf(valid_pdf, require_locked_data=False)
        res_font = verify_single_pdf(wrong_font_pdf, require_locked_data=False)
        res_err = verify_single_pdf(error_word_pdf, require_locked_data=False)
        res_tiny = verify_single_pdf(tiny_pdf, require_locked_data=False)

        assert res_valid["passed"], f"Expected valid synthetic PDF to pass: {res_valid}"
        assert 16.0 in res_valid["tfSizes"], f"Expected 16 Tf size in valid PDF: {res_valid}"
        assert not res_font["passed"], "Expected wrong-font PDF to fail"
        assert not res_err["passed"] and res_err["errorWordCount"] == 1, "Expected error-word PDF to fail"
        assert not res_tiny["passed"], "Expected <10KB PDF to fail"

        html_check = _check_html_16pt(ROOT / "specs" / "lab_01_bao_cao_hoan_chinh.html")
        assert html_check["present"] and html_check["hasTimesNewRoman"] and html_check["has16pt"], (
            f"Expected specs/lab_01_bao_cao_hoan_chinh.html to have Times New Roman 16pt: {html_check}"
        )
        print("[PASS] verify_pdfs.py --self-test: valid/invalid PDF checks & HTML 16pt check passed.")
        return 0
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify lab_01 exported PDFs.")
    parser.add_argument("--json", action="store_true", help="Output structured JSON report.")
    parser.add_argument("--self-test", action="store_true", help="Run synthetic PDF self-test.")
    parser.add_argument("pdfs", nargs="*", help="Optional PDF paths to verify.")
    args = parser.parse_args()

    if args.self_test:
        return run_self_test()

    targets = [Path(p) if Path(p).is_absolute() else (ROOT / p) for p in (args.pdfs or DEFAULT_PDFS)]
    html_check = _check_html_16pt(ROOT / "specs" / "lab_01_bao_cao_hoan_chinh.html")
    results = [verify_single_pdf(p) for p in targets]

    html_ok = html_check["present"] and html_check["hasTimesNewRoman"] and html_check["has16pt"]
    all_passed = html_ok and all(r["passed"] for r in results)

    payload = {
        "allPassed": all_passed,
        "htmlSourceCheck": html_check,
        "pdfs": results,
    }

    if args.json:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    else:
        print(f"HTML Source TNR 16pt: {'PASS' if html_ok else 'FAIL'} ({html_check['path']})")
        for r in results:
            status = "PASS" if r["passed"] else "FAIL"
            print(
                f"[{status}] {r['path']} | bytes={r['bytes']} | pages={r['pages']} | TNR={r['hasTimesNewRoman']} | errorWords={r['errorWordCount']}"
            )
            for err in r["errors"]:
                print(f"   -> {err}")

    return 0 if all_passed else 1


if __name__ == "__main__":
    sys.exit(main())
