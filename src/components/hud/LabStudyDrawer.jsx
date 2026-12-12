import React, { useEffect, useState } from 'react';
import {
  X,
  BookOpen,
  FileText,
  MessageSquareQuote,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Printer,
  Download,
} from 'lucide-react';
import OralExamTrainer from './OralExamTrainer.jsx';
import {
  LAB_01_EIGHT_SECTIONS,
  LAB_01_FULL_REPORT_TEXT,
  LAB_01_LOCKED_DATA,
  LAB_01_META,
  LAB_01_ORAL_EXAM_BANK,
  LAB_01_PDF_EXPORTS,
  LAB_01_REPORT_SECTIONS,
} from '../../data/lab01StudyData.js';

const SECTION_LABELS = [
  { key: 'purpose', title: '1. Mục đích thí nghiệm' },
  { key: 'theory', title: '2. Cơ sở lý thuyết & công thức' },
  { key: 'setupSteps', title: '3. Các bước lắp đặt thí nghiệm' },
  { key: 'measurementSteps', title: '4. Các bước đo' },
  { key: 'practicalNotes', title: '5. Các lưu ý chỉ gặp khi làm thí nghiệm thực tế' },
  { key: 'tableRecordingGuide', title: '6. Cách điền số liệu lên bảng' },
  { key: 'dataProcessingGuide', title: '7. Cách xử lý số liệu ở nhà & tư duy vật lý' },
  { key: 'reportAuditNotes', title: '8. Sàng lọc, sửa đổi & chốt báo cáo' },
];

function Lab01StructuredReport() {
  const { student } = LAB_01_META;
  const {
    table1Apparatus,
    table2ShortCircuit,
    table3OpenCircuit,
    case3MatchedLoad,
    regressionResults,
    formulas,
    physicalCauses,
  } = LAB_01_LOCKED_DATA;

  const summaryRows = [
    regressionResults.shortCircuit6Pts,
    regressionResults.shortCircuit5Pts,
    regressionResults.openCircuit6Pts,
    regressionResults.openCircuit5Pts,
  ];

  return (
    <div className="space-y-5" style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '16px' }}>
      <header className="space-y-2 border-b border-slate-300 pb-3">
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          <p>
            <strong>Họ và tên:</strong> {student.name}
          </p>
          <p>
            <strong>Môn:</strong> {LAB_01_META.course}
          </p>
          <p>
            <strong>MSV:</strong> {student.studentId}
          </p>
          <p>
            <strong>Mã lớp:</strong> {student.classCode}
          </p>
          <p>
            <strong>Ngành:</strong> {student.major}
          </p>
          <p>
            <strong>GV hướng dẫn:</strong> {student.instructor}
          </p>
        </div>
        <h1 className="pt-2 text-center text-xl font-bold uppercase text-slate-900">
          BÀI 1: SÓNG DỪNG TRÊN DÂY LECHER
        </h1>
      </header>

      <section className="space-y-1.5">
        <h2 className="text-lg font-bold text-slate-900">1. Mục đích thí nghiệm</h2>
        <p>{LAB_01_REPORT_SECTIONS.purpose}</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">2. Cơ sở lý thuyết &amp; công thức</h2>
        <p>{LAB_01_REPORT_SECTIONS.theorySummary}</p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr className="bg-slate-100">
                <th className="text-left">Đại lượng / Quan hệ</th>
                <th className="text-left">Biểu thức chuẩn</th>
              </tr>
            </thead>
            <tbody>
              {formulas.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.expr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">3. Dụng cụ &amp; lắp đặt thí nghiệm</h2>
        <ul className="list-disc space-y-1 pl-6">
          {LAB_01_REPORT_SECTIONS.setupSummary.map((line, idx) => (
            <li key={idx}>{line}</li>
          ))}
        </ul>
        <p className="font-bold">Bảng 1: Dụng cụ thí nghiệm</p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr className="bg-slate-100">
                <th className="text-center">STT</th>
                <th className="text-left">Tên dụng cụ</th>
                <th className="text-center">Số lượng</th>
              </tr>
            </thead>
            <tbody>
              {table1Apparatus.map((row) => (
                <tr key={row.stt}>
                  <td className="text-center">{row.stt}</td>
                  <td>{row.name}</td>
                  <td className="text-center">{row.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          4. Kết quả đo thực nghiệm (Số liệu gốc khóa cứng 100%)
        </h2>

        <p className="font-bold">
          Bảng 2: Vị trí S của các nút dòng và nút điện áp trên dây Lecher đầu cuối đoản mạch
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr className="bg-slate-100">
                <th className="text-center">N</th>
                <th className="text-center">Kiểu nút</th>
                <th className="text-center">S₁ (cm) (trái → phải)</th>
                <th className="text-center">S₂ (cm) (phải → trái)</th>
                <th className="text-center">S̄ = (S₁ + S₂)/2 (cm)</th>
              </tr>
            </thead>
            <tbody>
              {table2ShortCircuit.map((row) => (
                <tr key={row.N}>
                  <td className="text-center">{row.N}</td>
                  <td className="text-center">{row.nodeType}</td>
                  <td className="text-center">{row.S1Display}</td>
                  <td className="text-center">{row.S2Display}</td>
                  <td className="text-center font-bold">{row.SmeanDisplay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="font-bold">
          Bảng 3: Vị trí S của các nút dòng và nút điện áp trên dây Lecher đầu cuối hở mạch
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr className="bg-slate-100">
                <th className="text-center">N</th>
                <th className="text-center">Kiểu nút</th>
                <th className="text-center">S₁ (cm) (trái → phải)</th>
                <th className="text-center">S₂ (cm) (phải → trái)</th>
                <th className="text-center">S̄ = (S₁ + S₂)/2 (cm)</th>
              </tr>
            </thead>
            <tbody>
              {table3OpenCircuit.map((row) => (
                <tr key={row.N}>
                  <td className="text-center">{row.N}</td>
                  <td className="text-center">{row.nodeType}</td>
                  <td className="text-center">{row.S1Display}</td>
                  <td className="text-center">{row.S2Display}</td>
                  <td className="text-center font-bold">{row.SmeanDisplay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          <strong>Trường hợp 3 (Đầu cuối mắc điện trở thuần phối hợp trở kháng R = Z₀):</strong>{' '}
          {case3MatchedLoad.observation} {case3MatchedLoad.mechanism}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">5. Xử lý số liệu &amp; đối chiếu lý thuyết</h2>
        <p>
          Giá trị lý thuyết với f = 433,92 MHz: v_lt ≈ c = {regressionResults.theory.vText},{' '}
          λ_lt = c / f ≈ {regressionResults.theory.lambdaText} (λ_lt / 4 ≈{' '}
          {regressionResults.theory.quarterLambdaText}).
        </p>
        <ul className="list-disc space-y-1 pl-6">
          {LAB_01_REPORT_SECTIONS.chartNotes.map((line, idx) => (
            <li key={idx}>{line}</li>
          ))}
        </ul>

        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr className="bg-slate-100">
                <th className="text-left">Trường hợp hồi quy</th>
                <th className="text-left">Phương trình S̄(N) &amp; R²</th>
                <th className="text-center">λ (cm) (1σ / 95%)</th>
                <th className="text-center">v (×10⁸ m/s) (1σ / 95%)</th>
                <th className="text-center">Độ lệch δ</th>
              </tr>
            </thead>
            <tbody>
              {summaryRows.map((row) => (
                <tr key={row.label}>
                  <td className="font-bold">{row.label}</td>
                  <td>
                    {row.equation} (R² = {String(row.rSquared.toFixed(4)).replace('.', ',')}; s_a ={' '}
                    {String(row.slopeStd.toFixed(4)).replace('.', ',')} cm)
                  </td>
                  <td className="text-center">
                    {row.lambda1Sigma} / {row.lambda95}
                  </td>
                  <td className="text-center">
                    {row.v1Sigma} / {row.v95}
                  </td>
                  <td className="text-center">{row.relDevPct}</td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold">
                <td>{regressionResults.average6Pts.label}</td>
                <td>Trung bình hai cấu hình đo chính thức (n = 6)</td>
                <td className="text-center">{regressionResults.average6Pts.lambda1Sigma}</td>
                <td className="text-center">{regressionResults.average6Pts.v1Sigma}</td>
                <td className="text-center">{regressionResults.average6Pts.relDevPct}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-base font-bold text-slate-900">
          Nhận xét &amp; 4 nguyên nhân vật lý khiến λ_TN &lt; λ_lt (69,09 cm)
        </h3>
        <ul className="list-disc space-y-1.5 pl-6">
          {physicalCauses.map((cause) => (
            <li key={cause.id}>
              <strong>{cause.title}:</strong> {cause.detail}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/**
 * Panel ôn thi 2D HUD gồm 3 tab:
 * - 8 hạng mục chuẩn
 * - Báo cáo hoàn chỉnh (hiển thị chuẩn Times New Roman 16px + 3 nút tải PDF trực tiếp)
 * - Bộ huấn luyện vấn đáp HUS (Offline Rubric + BYOK Gemini/OpenAI + đồng bộ sự cố 3D)
 */
function Lab02StructuredReport() {
  return (
    <div className="space-y-4" style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '16px' }}>
      <header className="space-y-1 border-b border-slate-300 pb-3">
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          <p><strong>Họ và tên:</strong> Vũ Hoàng Long</p>
          <p><strong>Môn:</strong> Thực hành Vật lý đại cương 2</p>
          <p><strong>MSV:</strong> 25000741</p>
          <p><strong>Mã lớp:</strong> PHY2308 8 (Chiều T4)</p>
          <p><strong>Ngành:</strong> Công Nghệ Bán Dẫn</p>
          <p><strong>GV hướng dẫn:</strong> PGS.TS Trịnh Thị Loan</p>
        </div>
        <h1 className="pt-2 text-center text-lg font-bold uppercase">
          BÀI 2: HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ
        </h1>
      </header>

      <section>
        <h2>1. Mục đích &amp; Công thức cốt lõi</h2>
        <p>
          Khảo sát định lượng suất điện động cảm ứng trong cuộn dây <i>N</i><sub>1</sub> đặt trong lòng cuộn Solenoid{' '}
          <i>N</i><sub>2</sub> = 120 vòng, dài <i>L</i> = 0,41 m, đường kính <i>d</i> = 0,12 m:
        </p>
        <p className="py-1 text-center italic">
          U = −μ<sub>0</sub>·(N<sub>2</sub>/L)·A·N<sub>1</sub>·(dI/dt), với |dI/dt| = 4·I<sub>max</sub>/T = 1,0000 A/s (I<sub>max</sub> = 0,5000 A, T = 2,0000 s)
        </p>
      </section>

      <section>
        <h2>2. Số liệu gốc khóa cứng (Bảng 2, 3, 4)</h2>
        <table>
          <thead>
            <tr>
              <th>Bảng 2: A (m²)</th><th>Lần 1 (mV)</th><th>Lần 2 (mV)</th><th>Lần 3 (mV)</th><th>U<sub>tb</sub> (mV)</th><th>s<sub>U</sub> (mV)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>0,0025</td><td>0,2525</td><td>0,2500</td><td>0,2455</td><td>0,2493</td><td>0,0035</td></tr>
            <tr><td>0,0015</td><td>0,1480</td><td>0,1470</td><td>0,1450</td><td>0,1467</td><td>0,0015</td></tr>
            <tr><td>0,0010</td><td>0,1000</td><td>0,0985</td><td>0,0995</td><td>0,0993</td><td>0,0008</td></tr>
          </tbody>
        </table>

        <table className="mt-3">
          <thead>
            <tr>
              <th>Bảng 3: N<sub>1</sub> (vòng)</th><th>Lần 1 (mV)</th><th>Lần 2 (mV)</th><th>Lần 3 (mV)</th><th>U<sub>tb</sub> (mV)</th><th>s<sub>U</sub> (mV)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>300</td><td>0,2505</td><td>0,2485</td><td>0,2450</td><td>0,2480</td><td>0,0028</td></tr>
            <tr><td>200</td><td>0,1665</td><td>0,1650</td><td>0,1630</td><td>0,1648</td><td>0,0018</td></tr>
            <tr><td>100</td><td>0,0840</td><td>0,0840*</td><td>0,0833</td><td>0,0838</td><td>0,0004</td></tr>
          </tbody>
        </table>
        <p className="mt-1 text-sm italic">
          *Giữ 0,0840 mV theo PDF chính thức (file Excel nháp ghi 0,08395 mV). Trục N<sub>1</sub> đã chuẩn hóa về 300; 200; 100 vòng.
        </p>

        <table className="mt-3">
          <thead>
            <tr>
              <th>Bảng 4</th><th>0,1 A</th><th>0,2 A</th><th>0,3 A</th><th>0,4 A</th><th>0,5 A</th><th>0,6 A</th><th>0,7 A</th><th>0,8 A</th><th>0,9 A</th><th>1,0 A</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>dI/dt (A/s)</strong></td><td>0,1960</td><td>0,3950</td><td>0,5860</td><td>0,7710</td><td>0,9990</td><td>1,1840</td><td>1,3720</td><td>1,5910</td><td>1,8390</td><td>1,9910</td>
            </tr>
            <tr>
              <td><strong>U (mV)</strong></td><td>0,0490</td><td>0,0988</td><td>0,1505</td><td>0,1995</td><td>0,2480</td><td>0,3040</td><td>0,3500</td><td>0,4070</td><td>0,4480</td><td>0,5051</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>3. Bảng 5: Tổng hợp hệ số góc &amp; Sai số</h2>
        <table>
          <thead>
            <tr>
              <th>Chỉ số</th><th>U(A) (mV/m²)</th><th>U(N<sub>1</sub>) (mV/vòng)</th><th>U(dI/dt) (mV/(A/s))</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Thực nghiệm</strong></td><td>100,4 ± 2,0</td><td>0,000821 ± 0,000006</td><td>0,250 ± 0,004 (1σ) / ± 0,009 (95%)</td>
            </tr>
            <tr>
              <td><strong>Lý thuyết (1,0000 A/s)</strong></td><td>110,34 (110,23*)</td><td>0,0009195 (0,0009186*)</td><td>0,2758</td>
            </tr>
            <tr>
              <td><strong>Độ lệch (%)</strong></td><td>9,02% (8,93%*)</td><td>10,69% (10,60%*)</td><td>9,25%</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Lab03StructuredReport() {
  return (
    <div className="space-y-4" style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '16px' }}>
      <header className="space-y-1 border-b border-slate-300 pb-3">
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          <p><strong>Họ và tên:</strong> Vũ Hoàng Long</p>
          <p><strong>Môn:</strong> Thực hành Vật lý đại cương 2</p>
          <p><strong>MSV:</strong> 25000741</p>
          <p><strong>Mã lớp:</strong> PHY2308 8 (Chiều T4)</p>
          <p><strong>Ngành:</strong> Công Nghệ Bán Dẫn</p>
          <p><strong>GV hướng dẫn:</strong> PGS.TS Trịnh Thị Loan</p>
        </div>
        <h1 className="pt-2 text-center text-lg font-bold uppercase">
          BÀI 3: CHUYỂN ĐỘNG CỦA ĐIỆN TỬ TRONG ĐIỆN – TỪ TRƯỜNG, XÁC ĐỊNH e/m
        </h1>
      </header>

      <section>
        <h2>1. Mục đích &amp; Hệ thống công thức chuẩn HUS</h2>
        <p>
          Khảo sát quỹ đạo chùm điện tử trong điện trường đều (<i>d</i> = 0,055 m,{' '}
          <i>E</i><sub>lt</sub> = 0,75·<i>U</i><sub>p</sub>/<i>d</i>), từ trường đều cặp cuộn Helmholtz (
          <i>N</i> = 320 vòng, <i>R</i> = 0,067 m, <i>C</i><sub>B</sub> = 4,2945 × 10<sup>−3</sup> T/A) và bộ lọc vận tốc (
          <i>eE</i> = <i>ev</i><sub>0</sub><i>B</i>):
        </p>
        <div className="my-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-lg border-l-4 border-blue-700 bg-slate-50 px-3 py-2 italic text-slate-900">
          <span>
            y ={' '}
            <span className="inline-flex flex-col items-center align-middle leading-tight text-[14px]">
              <span className="border-b border-slate-800 px-1">E</span>
              <span className="px-1">4·U<sub>A</sub></span>
            </span>
            ·x<sup>2</sup> = k<sub>E</sub>·x<sup>2</sup>
          </span>
          <span>|</span>
          <span>
            <span className="inline-flex flex-col items-center align-middle leading-tight text-[14px]">
              <span className="border-b border-slate-800 px-1">1</span>
              <span className="px-1">r̄<sup>2</sup></span>
            </span>
            {' '}= k<sub>r</sub>·I<sup>2</sup> ⇒ (e/m)<sub>1</sub> ={' '}
            <span className="inline-flex flex-col items-center align-middle leading-tight text-[14px]">
              <span className="border-b border-slate-800 px-1">2·U<sub>A</sub>·k<sub>r</sub></span>
              <span className="px-1">C<sub>B</sub><sup>2</sup></span>
            </span>
          </span>
          <span>|</span>
          <span>
            <span className="inline-flex flex-col items-center align-middle leading-tight text-[14px]">
              <span className="border-b border-slate-800 px-1">1</span>
              <span className="px-1">U<sub>A</sub></span>
            </span>
            {' '}= k<sub>v</sub>·Ī<sup>2</sup> ⇒ (e/m)<sub>2</sub> ={' '}
            <span className="inline-flex flex-col items-center align-middle leading-tight text-[14px]">
              <span className="border-b border-slate-800 px-1">k<sub>v</sub>·E<sup>2</sup></span>
              <span className="px-1">2·C<sub>B</sub><sup>2</sup></span>
            </span>
          </span>
        </div>
      </section>

      <section>
        <h2>2. Số liệu gốc khóa cứng (Phương án A — số liệu bài 3 chuẩn.xlsx)</h2>
        <p className="text-sm font-semibold">Bảng 2: Quỹ đạo trong điện trường đều (U<sub>A</sub> = 4,0 kV, I = 0 A) &amp; Bảng 5 (E<sub>đo</sub>)</p>
        <table>
          <thead>
            <tr>
              <th>U<sub>p</sub> (kV)</th>
              <th>y(2)</th><th>y(4)</th><th>y(6)</th><th>y(7..9)</th>
              <th>k<sub>E</sub> (cm/cm²)</th><th>R²</th><th>E<sub>đo</sub> (V/m)</th><th>E<sub>lt</sub> (V/m)</th><th>Sai lệch</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>2,0</td><td>0,10</td><td>0,35</td><td>0,85</td><td>1,25; 1,65; 2,10</td><td>0,0263</td><td>0,9979</td><td>42 125</td><td>27 273</td><td>+54,46%</td></tr>
            <tr><td>3,0</td><td>0,10</td><td>0,52</td><td>1,39</td><td>1,90; 2,40; —</td><td>0,0390</td><td>0,9984</td><td>62 443</td><td>40 909</td><td>+52,64%</td></tr>
            <tr><td>4,0</td><td>0,12</td><td>0,70</td><td>1,70</td><td>2,30; —; —</td><td>0,0484</td><td>0,9993</td><td>77 467</td><td>54 545</td><td>+42,02%</td></tr>
            <tr><td>5,0</td><td>0,20</td><td>0,80</td><td>1,95</td><td>—; —; —</td><td>0,0557</td><td>0,9984</td><td>89 164</td><td>68 182</td><td>+30,77%</td></tr>
          </tbody>
        </table>

        <p className="pt-2 text-sm font-semibold">Bảng 3 &amp; Bảng 6: Quỹ đạo tròn trong từ trường đều (U<sub>A</sub> = 4,0 kV, U<sub>p</sub> = 0 V)</p>
        <table>
          <thead>
            <tr>
              <th>I (A)</th><th>I² (A²)</th><th>y tại x = 2..9 cm (cm)</th><th>r̄ (cm)</th><th>1/r̄² (m⁻²)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>0,10</td><td>0,0100</td><td>0,02; 0,08; 0,18; 0,31; 0,48; 0,68; 0,92; 1,20</td><td>48,13</td><td>4,32</td></tr>
            <tr><td>0,15</td><td>0,0225</td><td>0,03; 0,10; 0,22; 0,39; 0,60; 0,85; 1,15; 1,50</td><td>37,02</td><td>7,30</td></tr>
            <tr><td>0,20</td><td>0,0400</td><td>0,04; 0,14; 0,30; 0,52; 0,81; 1,15; 1,55; 2,00</td><td>27,57</td><td>13,16</td></tr>
            <tr><td>0,25</td><td>0,0625</td><td>0,05; 0,18; 0,40; 0,70; 1,10; 1,58; 2,15; 2,80</td><td>21,07</td><td>22,53</td></tr>
          </tbody>
        </table>

        <p className="pt-2 text-sm font-semibold">Bảng 4: Bộ lọc vận tốc tại U<sub>p</sub> = 4,0 kV (3 lần đo dòng cân bằng)</p>
        <table>
          <thead>
            <tr>
              <th>U<sub>A</sub> (kV)</th><th>1/U<sub>A</sub> (kV⁻¹)</th><th>I<sub>1</sub> (A)</th><th>I<sub>2</sub> (A)</th><th>I<sub>3</sub> (A)</th><th>Ī (A)</th><th>Ī² (A²)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>3,0</td><td>0,333</td><td>0,62</td><td>0,62</td><td>0,62</td><td>0,620</td><td>0,3844</td></tr>
            <tr><td>4,0</td><td>0,250</td><td>0,46</td><td>0,47</td><td>0,48</td><td>0,470</td><td>0,2209</td></tr>
            <tr><td>5,0</td><td>0,200</td><td>0,40</td><td>0,40</td><td>0,40</td><td>0,400</td><td>0,1600</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>3. Tổng hợp kết quả e/m &amp; Đối chiếu giá trị chuẩn (1,7588 × 10¹¹ C/kg)</h2>
        <table>
          <thead>
            <tr>
              <th>Phương pháp</th><th>Độ dốc hồi quy</th><th>R²</th><th>Kết quả e/m (C/kg)</th><th>Sai lệch</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Từ trường đều</strong></td><td>k<sub>r</sub> = 350,37 ± 26,17 m⁻²/A²</td><td>0,9890</td>
              <td>(1,52 ± 0,11) × 10¹¹</td><td>−13,59%</td>
            </tr>
            <tr>
              <td><strong>2. Bộ lọc vận tốc (E<sub>lt</sub>)</strong></td><td>k<sub>v</sub> = 0,5766 kV⁻¹/A²</td><td>0,9869</td>
              <td>4,65 × 10¹⁰</td><td>−73,56%</td>
            </tr>
            <tr>
              <td><strong>2*. Đối chiếu dùng E<sub>đo</sub> (Bảng 5)</strong></td><td>E<sub>đo</sub> = 77 467 V/m</td><td>0,9869</td>
              <td>9,38 × 10¹⁰</td><td>−46,67%</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Lab04StructuredReport() {
  return (
    <div className="space-y-4" style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '16px' }}>
      <header className="space-y-1 border-b border-slate-300 pb-3">
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          <p><strong>Họ và tên:</strong> Vũ Hoàng Long</p>
          <p><strong>Môn:</strong> Thực hành Vật lý đại cương 2</p>
          <p><strong>MSV:</strong> 25000741</p>
          <p><strong>Mã lớp:</strong> PHY2308 8 (Chiều T4)</p>
          <p><strong>Ngành:</strong> Công Nghệ Bán Dẫn</p>
          <p><strong>GV hướng dẫn:</strong> PGS.TS Trịnh Thị Loan</p>
        </div>
        <h1 className="pt-2 text-center text-lg font-bold uppercase">
          BÀI 4: MÁY BIẾN THẾ (KHÔNG TẢI, ĐOẢN MẠCH, SOFT/HARD)
        </h1>
      </header>

      <section>
        <h2>1. Mục đích &amp; Công thức chuẩn sách in</h2>
        <div className="my-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-lg border-l-4 border-blue-700 bg-slate-50 px-3 py-2 italic text-slate-900">
          <span>
            <span className="inline-flex flex-col items-center align-middle leading-tight text-[14px]">
              <span className="border-b border-slate-800 px-1">U<sub>2</sub></span>
              <span className="px-1">U<sub>1</sub></span>
            </span>
            {' '}={' '}
            <span className="inline-flex flex-col items-center align-middle leading-tight text-[14px]">
              <span className="border-b border-slate-800 px-1">N<sub>2</sub></span>
              <span className="px-1">N<sub>1</sub></span>
            </span>
            {' '}(I<sub>2</sub> = 0 A)
          </span>
          <span>|</span>
          <span>
            <span className="inline-flex flex-col items-center align-middle leading-tight text-[14px]">
              <span className="border-b border-slate-800 px-1">I<sub>2</sub></span>
              <span className="px-1">I<sub>1</sub></span>
            </span>
            {' '}={' '}
            <span className="inline-flex flex-col items-center align-middle leading-tight text-[14px]">
              <span className="border-b border-slate-800 px-1">N<sub>1</sub></span>
              <span className="px-1">N<sub>2</sub></span>
            </span>
            {' '}(U<sub>2</sub> = 0 V)
          </span>
          <span>|</span>
          <span>
            U<sub>2</sub> = U<sub>2,0</sub> − I<sub>2</sub>·Z<sub>nội</sub> ; P<sub>2</sub> = U<sub>2</sub>·I<sub>2</sub>
          </span>
        </div>
      </section>

      <section>
        <h2>2. Kết quả hồi quy Không tải (Bảng 2 PA A) &amp; Đoản mạch (Bảng 3 PA 3B)</h2>
        <table>
          <thead>
            <tr>
              <th>Chế độ</th><th>300/300</th><th>300/150</th><th>150/300</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Không tải U<sub>2</sub>(U<sub>1</sub>)</strong></td>
              <td>0,9998 (sai số 0,02%)</td>
              <td>0,4985 (sai số 0,30%)</td>
              <td>2,0098 (sai số 0,49%, 7 điểm ≤15 V)</td>
            </tr>
            <tr>
              <td><strong>Đoản mạch I<sub>2</sub>(I<sub>1</sub>) — PA 3B</strong></td>
              <td>0,9821 (sai số 1,79%)</td>
              <td>1,9607 (sai số 1,96%, dừng 1,372 A ≤1,4 A)</td>
              <td>0,4910 (sai số 1,81%)</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>3. Đặc tuyến tải SOFT &amp; HARD (16/18 điểm gốc + mở rộng dải tải)</h2>
        <table>
          <thead>
            <tr>
              <th>Cấu hình biến thế</th><th>Dải I<sub>2</sub> (A)</th><th>U<sub>2,0</sub> (V)</th><th>P<sub>max</sub> (W)</th><th>I<sub>2</sub> tại đỉnh (A)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>SOFT (tách 2 trụ lõi)</strong></td><td>0,000 → 0,336 (16 gốc + 2 bổ sung)</td><td>2,011</td><td>0,2115</td><td>0,180</td>
            </tr>
            <tr>
              <td><strong>HARD (quấn chung trụ)</strong></td><td>0,000 → 0,700 (18 gốc + 11 bổ sung)</td><td>2,142</td><td>0,3802 (đỉnh fit 0,376)</td><td>0,360 (fit 0,350)</td>
            </tr>
          </tbody>
        </table>
        <p className="pt-1 text-sm">
          <strong>Cô lập vs Tự ngẫu:</strong> Cô lập cách ly hoàn toàn qua từ trường (an toàn chống giật); tự ngẫu nối chung dây sơ cấp (gọn nhẹ nhưng truyền điện áp lưới trực tiếp sang thứ cấp).
        </p>
      </section>
    </div>
  );
}

function Lab05StructuredReport() {
  return (
    <div className="space-y-4">
      <div className="border-b border-slate-300 pb-3 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Trường Đại học Khoa học Tự nhiên — ĐHQGHN (HUS) • Thực hành Vật lý Đại cương 2
        </p>
        <h3 className="mt-1 text-xl font-bold uppercase text-slate-950">
          BÀI 5: DAO ĐỘNG ĐIỆN TỪ (MẠCH RC, DAO ĐỘNG TẮT DẦN LC &amp; DUY TRÌ HARTLEY)
        </h3>
        <p className="mt-1 text-sm italic text-slate-600">
          Bản báo cáo hoàn chỉnh (Times New Roman 16pt) — Thông số chuẩn LEYBOLD HUS &amp; số liệu đã khóa
        </p>
      </div>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          1. Thông số lý thuyết chuẩn thiết bị HUS (LEYBOLD)
        </h4>
        <div className="report-formula space-y-1">
          <div>
            <em>R</em><sub>RC</sub> = 100 kΩ, &nbsp;<em>C</em> = 40 µF &nbsp;⇒&nbsp;
            <em>τ</em><sub>lt</sub> = <em>R</em><sub>RC</sub>·<em>C</em> = 4,00 s = 4000 ms
          </div>
          <div>
            <em>L</em> = 500 H, &nbsp;<em>R</em><sub>Σ</sub> = 2 × 150 Ω = 300 Ω &nbsp;⇒&nbsp;
            <em>δ</em><sub>lt</sub> ={' '}
            <span className="report-frac">
              <span className="num"><em>R</em><sub>Σ</sub></span>
              <span className="den">2<em>L</em></span>
            </span>{' '}
            ={' '}
            <span className="report-frac">
              <span className="num">300</span>
              <span className="den">1000</span>
            </span>{' '}
            = 0,3000 s<sup>−1</sup>
          </div>
          <div>
            <em>f</em><sub>0</sub> ={' '}
            <span className="report-frac">
              <span className="num">1</span>
              <span className="den">2π√(<em>LC</em>)</span>
            </span>{' '}
            = 1,1254 Hz, &nbsp;&nbsp;
            <em>f</em><sub>lt, tắt dần</sub> ={' '}
            <span className="report-frac">
              <span className="num">√(<em>ω</em><sub>0</sub><sup>2</sup> − <em>δ</em><sub>lt</sub><sup>2</sup>)</span>
              <span className="den">2π</span>
            </span>{' '}
            = 1,1244 Hz &nbsp;(thay <em>δ</em><sub>tn</sub>: 1,1233 Hz)
          </div>
        </div>
      </section>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          2. Bảng 2 — Hằng số thời gian τ mạch RC (18 phép đo gốc)
        </h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>U (V)</th><th>τ<sub>1</sub> (ms)</th><th>τ<sub>2</sub> (ms)</th><th>τ<sub>3</sub> (ms)</th><th>τ<sub>tb</sub> (ms)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>5</td><td>3700</td><td>3525</td><td>3500</td><td><strong>3575,0</strong></td></tr>
            <tr><td>6</td><td>3400</td><td>3450</td><td>3450</td><td><strong>3433,3</strong></td></tr>
            <tr><td>7</td><td>3450</td><td>3400</td><td>3450</td><td><strong>3433,3</strong></td></tr>
            <tr><td>8</td><td>3650</td><td>3500</td><td>3450</td><td><strong>3533,3</strong></td></tr>
            <tr><td>9</td><td>3600</td><td>3575</td><td>3500</td><td><strong>3558,3</strong></td></tr>
            <tr><td>10</td><td>3450</td><td>3450</td><td>3450</td><td><strong>3450,0</strong></td></tr>
          </tbody>
        </table>
        <p className="text-sm">
          Trung bình chung 18 phép đo: <strong>τ<sub>tn</sub> = 3497,22 ms ≈ 3,497 s</strong> (σ = 83,53 ms, σ<sub>tb</sub> = 19,69 ms);
          sai số so với τ<sub>lt</sub> = 4000 ms là <strong>−12,57%</strong> (do dung sai tụ 40 µF và nội trở vào INPUT B).
        </p>
      </section>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          3. Bảng 3 &amp; Bảng 4 — Hồi quy tuyến tính hệ số tắt dần δ (T = 0,8699 s)
        </h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>Đỉnh i</th><th>t<sub>i</sub> (s)</th><th>U<sub>cực đại</sub> (V)</th><th>ln(U<sub>1</sub>/U<sub>i</sub>)</th><th>U<sub>cực tiểu</sub> (V)</th><th>ln(U<sub>1</sub>/U<sub>i</sub>)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>0,0000</td><td>6,39</td><td>0,0000</td><td>−7,59</td><td>0,0000</td></tr>
            <tr><td>2</td><td>0,8699</td><td>4,51</td><td>0,3492</td><td>−5,33</td><td>0,3529</td></tr>
            <tr><td>3</td><td>1,7398</td><td>3,13</td><td>0,7148</td><td>−3,79</td><td>0,6945</td></tr>
            <tr><td>4</td><td>2,6097</td><td>2,17</td><td>1,0785</td><td>−2,63</td><td>1,0598</td></tr>
            <tr><td>5</td><td>3,4796</td><td>1,47</td><td>1,4695</td><td>−1,79</td><td>1,4446</td></tr>
            <tr><td>6</td><td>4,3495</td><td>0,97</td><td>1,8886</td><td>−1,21</td><td>1,8362</td></tr>
          </tbody>
        </table>
        <div className="report-formula">
          <em>δ</em><sub>1</sub> = 0,4325 ± 0,0070 s<sup>−1</sup> (<em>R</em><sup>2</sup> = 0,9990) &nbsp;|&nbsp;
          <em>δ</em><sub>2</sub> = 0,4211 ± 0,0057 s<sup>−1</sup> (<em>R</em><sup>2</sup> = 0,9993) &nbsp;⇒&nbsp;
          <strong><em>δ</em><sub>tn</sub> = 0,4268 s<sup>−1</sup></strong> (sai số <strong>+42,27%</strong> do tổn hao dòng Foucault &amp; từ trễ lõi sắt)
        </div>
      </section>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          4. Bảng 5 &amp; Bảng 6 — Tổng hợp tần số f và độ lệch pha φ
        </h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>Chế độ mạch</th><th>3 lần đo f (Hz)</th><th>f<sub>tb</sub> (Hz)</th><th>Sai số f</th><th>3 lần đo φ (°)</th><th>φ<sub>tb</sub> (°)</th><th>Sai số φ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bảng 5 — LC tắt dần</strong></td>
              <td>1,1520; 1,1430; 1,1495</td>
              <td><strong>1,1482</strong></td>
              <td>+2,12% (vs 1,1244)</td>
              <td>89,5; 89,2; 89,7</td>
              <td><strong>89,47°</strong></td>
              <td>−0,59%</td>
            </tr>
            <tr>
              <td><strong>Bảng 6 — Hartley duy trì</strong></td>
              <td>1,1070; 1,0900; 1,1070</td>
              <td><strong>1,1013</strong></td>
              <td>−2,14% (vs 1,1254)</td>
              <td>90,1; 90,1; 89,9</td>
              <td><strong>90,03°</strong></td>
              <td>+0,04%</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Lab06StructuredReport() {
  return (
    <div className="space-y-4">
      <div className="border-b border-slate-300 pb-3 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Trường Đại học Khoa học Tự nhiên — ĐHQGHN (HUS) • Thực hành Vật lý Đại cương 2
        </p>
        <h3 className="mt-1 text-xl font-bold uppercase text-slate-950">
          BÀI 6: DAO ĐỘNG KÝ ĐIỆN TỬ VÀ MỘT SỐ ỨNG DỤNG
        </h3>
        <p className="mt-1 text-sm italic text-slate-600">
          Bản báo cáo hoàn chỉnh (Times New Roman 16pt) — Đã khóa số liệu &amp; tách riêng 4 sơ đồ mạch học thuộc (trong bản PDF)
        </p>
      </div>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          1. Bảng 2 — Hệ số hiệu chỉnh thời gian α<sub>x</sub> (PROBE ADJ 1 kHz)
        </h4>
        <div className="report-formula">
          <em>α</em><sub>x</sub> ={' '}
          <span className="report-frac">
            <span className="num"><em>T</em><sub>chuẩn</sub></span>
            <span className="den"><em>n</em><sub>x</sub> · <em>K</em><sub>x</sub></span>
          </span>{' '}
          ={' '}
          <span className="report-frac">
            <span className="num">10,0</span>
            <span className="den">10,8</span>
          </span>{' '}
          ={' '}
          <span className="report-frac">
            <span className="num">5,0</span>
            <span className="den">5,4</span>
          </span>{' '}
          = <strong>0,9259 ≈ 0,926</strong> &nbsp;(thang 50 µs/vạch vượt khổ ngang 10 vạch CRT)
        </div>
      </section>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          2. Bảng 3 — Biên độ U<sub>0</sub>, chu kỳ T và tần số f (Quét thời gian Y − t)
        </h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>Lần đo</th><th>U<sub>0</sub> (V)</th><th>T<sub>VAR</sub> (s)</th><th>f<sub>VAR</sub> (Hz)</th><th>T<sub>CAL</sub> (s)</th><th>f<sub>CAL, trực tiếp</sub> (Hz)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>0,760</td><td>0,0115</td><td>86,96</td><td>0,0132</td><td>75,76</td></tr>
            <tr><td>2</td><td>0,755</td><td>0,0116</td><td>86,21</td><td>0,0132</td><td>75,76</td></tr>
            <tr><td>3</td><td>0,760</td><td>0,0116</td><td>86,21</td><td>0,0131</td><td>76,34</td></tr>
            <tr><td><strong>Trung bình</strong></td><td><strong>0,758 ± 0,003</strong></td><td><strong>0,0116</strong></td><td><strong>86,46</strong></td><td><strong>0,01317</strong></td><td><strong>75,95</strong></td></tr>
          </tbody>
        </table>
        <p className="text-sm">
          <em>Đối chiếu Phương án 2A:</em> f<sub>CAL, trực tiếp</sub> = <strong>75,95 ± 0,33 Hz</strong> khớp máy đếm thực tế (75,260 Hz); khi nhân thêm α<sub>x</sub> = 0,9259 cho 82,03 Hz.
        </p>
      </section>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          3. Bảng 4A &amp; Bảng 4B — Phương pháp Lissajous &amp; Đếm vết chốt Z
        </h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>Phương pháp đo</th><th>Kết quả tần số (Hz)</th><th>Lệch so với f<sub>Z</sub></th><th>Đánh giá kỹ thuật</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Quét thời gian Y − t (CAL trực tiếp)</td><td>75,95 ± 0,33</td><td>+1,96%</td><td>Phụ thuộc ước lượng vạch chia mm trên CRT</td></tr>
            <tr><td>Hình Lissajous (1/1; 1/3; 2/3; 3/4)</td><td>74,15 ± 1,92</td><td>−0,46%</td><td>3 điểm đầu rất chụm (75,11 Hz); 3/4 lệch nhẹ do trôi pha</td></tr>
            <tr><td><strong>Đếm vết chốt Z (N = 1..5, 15 lần đo)</strong></td><td><strong>74,49 ± 0,41</strong></td><td><strong>0,00%</strong></td><td><strong>Ổn định nhất</strong> (F = 73,883·N + 1,500; R² = 0,99989)</td></tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Lab08StructuredReport() {
  return (
    <div
      className="space-y-4 leading-relaxed text-slate-900"
      style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '16px' }}
    >
      <header className="border-b-2 border-slate-300 pb-3 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Đại học Quốc gia Hà Nội — Trường Đại học Khoa học Tự nhiên (HUS)
        </p>
        <h3 className="mt-1 text-lg font-bold uppercase text-slate-900">
          Báo cáo thực hành Bài 8: Cộng hưởng điện trong các mạch điện xoay chiều
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          Thiết bị: EZ FG-7002C (U<sub>E</sub> = 6,0 V; 50 Ω) • Dao động ký EZ OS-5030 30MHz • Bảng STE (500 / 1000 vòng; 1,0 / 4,7 µF; 100 / 10 Ω)
        </p>
      </header>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          1. Công thức xử lý số liệu &amp; Biện luận phép gần đúng
        </h4>
        <div className="report-formula-block space-y-2 text-center">
          <div>
            <em>f</em><sub>R,lt</sub> ={' '}
            <span className="math-frac">
              <span className="num">1</span>
              <span className="den">2π√(<em>LC</em>)</span>
            </span>
            {' '} (<em>L</em><sub>500</sub> = 4,41 mH; <em>L</em><sub>1000</sub> = 17,64 mH)
          </div>
          <div>
            <em>Z</em> ={' '}
            <span className="math-frac">
              <span className="num"><em>U</em><sub>E</sub> − <em>U</em><sub>R</sub></span>
              <span className="den"><em>U</em><sub>R</sub></span>
            </span>{' '}
            · <em>R</em>
            {' '} (đối chiếu véctơ:{' '}
            <em>Z</em><sub>véctơ</sub> = <em>R</em>√[(<em>U</em><sub>E</sub>/<em>U</em><sub>R</sub>)<sup>2</sup> − 1])
          </div>
        </div>
        <p className="text-sm text-slate-700">
          Do nội trở nguồn 50 Ω của EZ FG-7002C và điện trở thuần dây quấn <em>r</em><sub>L</sub> của cuộn cảm, cộng hưởng nối tiếp vẫn còn tổng trở cực tiểu <em>Z</em><sub>s</sub> &gt; 0 và cộng hưởng song song bị kéo về tần số thấp hơn <em>f</em><sub>R,lt</sub>.
        </p>
      </section>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          2. Bảng 2, 3 &amp; 6 — Tổng hợp tần số cộng hưởng <em>f</em><sub>R</sub>
        </h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>Tổ hợp (<em>N</em>; <em>C</em>)</th>
              <th><em>f</em><sub>R,lt</sub> (Hz)</th>
              <th><em>f</em><sub>R,NT</sub> (Hz)</th>
              <th>Sai số NT</th>
              <th><em>f</em><sub>R,SS</sub> (Hz)</th>
              <th>Sai số SS</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>500 vòng; 1,0 µF</td><td>2396,63</td><td>2355,80 (3,70 V)</td><td>−1,70%</td><td>2318,00 (0,45 V)</td><td>−3,28%</td></tr>
            <tr><td>500 vòng; 4,7 µF</td><td>1105,48</td><td>1110,90 (4,30 V)</td><td>+0,49%</td><td>1073,60 (2,80 V)</td><td>−2,88%</td></tr>
            <tr><td>1000 vòng; 1,0 µF</td><td>1198,31</td><td>1178,00 (3,80 V)</td><td>−1,70%</td><td>1147,00 (0,50 V)</td><td>−4,28%</td></tr>
            <tr><td>1000 vòng; 4,7 µF</td><td>552,74</td><td>556,95 (3,90 V)</td><td>+0,76%</td><td>508,00 (3,00 V)</td><td>−8,09%</td></tr>
          </tbody>
        </table>
      </section>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          3. Bảng 7 &amp; Bảng 8 — Đặc tuyến tổng trở <em>Z</em><sub>s</sub>(<em>f</em>) và <em>Z</em><sub>p</sub>(<em>f</em>) (<em>N</em> = 1000; <em>C</em> = 1,0 µF)
        </h4>
        <table className="report-table">
          <thead>
            <tr>
              <th><em>f</em> (Hz)</th>
              <th><em>Z</em><sub>s,100</sub> (Ω)</th>
              <th><em>Z</em><sub>s,10</sub> (Ω)</th>
              <th><em>Z</em><sub>s,lt</sub> (Ω)</th>
              <th><em>Z</em><sub>p,100</sub> (Ω)</th>
              <th><em>Z</em><sub>p,10</sub> (Ω)</th>
              <th><em>Z</em><sub>p,lt</sub> (Ω)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>50</td><td>1900,0</td><td>1190,0</td><td>3177,6</td><td>185,7</td><td>110,0</td><td>5,6</td></tr>
            <tr><td>200</td><td>445,5</td><td>390,0</td><td>773,6</td><td>185,7</td><td>110,0</td><td>22,8</td></tr>
            <tr><td>500</td><td>114,3</td><td>177,5</td><td>262,9</td><td>215,8</td><td>177,5</td><td>67,1</td></tr>
            <tr><td>1000</td><td>37,9</td><td>70,0</td><td>48,3</td><td>700,0</td><td>161,4</td><td>365,1</td></tr>
            <tr><td><strong>1220</strong></td><td><strong>33,3</strong></td><td><strong>65,0</strong></td><td><strong>4,8</strong></td><td><strong>1100,0</strong></td><td><strong>590,0</strong></td><td><strong>3702,5</strong></td></tr>
            <tr><td>1500</td><td>39,5</td><td>75,7</td><td>60,1</td><td>361,5</td><td>290,0</td><td>293,3</td></tr>
            <tr><td>2000</td><td>66,7</td><td>110,0</td><td>142,1</td><td>215,8</td><td>190,0</td><td>124,1</td></tr>
            <tr><td>5000</td><td>300,0</td><td>290,0</td><td>522,3</td><td>150,0</td><td>110,0</td><td>33,8</td></tr>
            <tr><td>10000</td><td>650,0</td><td>590,0</td><td>1092,4</td><td>140,0</td><td>99,1</td><td>16,1</td></tr>
            <tr><td>20000</td><td>1400,0</td><td>1190,0</td><td>2208,8</td><td>135,3</td><td>90,0</td><td>8,0</td></tr>
          </tbody>
        </table>
        <p className="text-xs text-slate-600">
          Ghi chú: Đã khóa theo tệp Excel chuẩn (khôi phục 4 mốc bị đảo cột của Bảng 8 trong PDF cũ và giữ nguyên mốc đọc nhỏ 0,32 → 0,35 V ở 500–1000 Hz Bảng 5).
        </p>
      </section>
    </div>
  );
}

function Lab09StructuredReport() {
  return (
    <div
      className="space-y-4 leading-relaxed text-slate-900"
      style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '16px' }}
    >
      <header className="border-b-2 border-slate-300 pb-3 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Đại học Quốc gia Hà Nội — Trường Đại học Khoa học Tự nhiên (HUS)
        </p>
        <h3 className="mt-1 text-lg font-bold uppercase text-slate-900">
          Báo cáo thực hành Bài 9: Đo trở kháng bằng dao động ký
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          Thiết bị: EZ FG-7002C • Hộp điện trở thập phân mẫu R<sub>x</sub> • Bảng STE • Hộp cuộn hỗ cảm L<sub>1</sub>, L<sub>2</sub> • EZ OS-5030 30MHz (X–Y)
        </p>
      </header>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          1. Công thức hồi quy tuyến tính &amp; Hỗ cảm
        </h4>
        <div className="report-formula-block space-y-2 text-center">
          <div>
            <em>R</em><sub>x</sub> = <em>R</em> ·{' '}
            <span className="math-frac"><span className="num"><em>U</em><sub>x0</sub></span><span className="den"><em>U</em><sub>y0</sub></span></span>
            {' '}|{' '}
            <em>C</em> = <span className="math-frac"><span className="num"><em>k</em><sub>C</sub></span><span className="den">2π<em>f</em></span></span>
            {' '}|{' '}
            <em>L</em> = <span className="math-frac"><span className="num"><em>k</em><sub>L</sub></span><span className="den">2π<em>f</em></span></span>
          </div>
          <div>
            <em>M</em> = <span className="math-frac"><span className="num"><em>L</em><sub>+</sub> − <em>L</em><sub>−</sub></span><span className="den">4</span></span>
            {' '}= −9,68 ± 0,16 mH ⇒ |<em>M</em>| = 9,68 ± 0,16 mH &nbsp;(<em>k</em> = 0,473)
          </div>
        </div>
      </section>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          2. Tổng hợp 6 bảng đo gốc đã khóa (Bảng 2 – Bảng 7)
        </h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>Bảng</th>
              <th>Đại lượng</th>
              <th><em>f</em> (Hz)</th>
              <th>Số điểm</th>
              <th><em>R</em><sup>2</sup></th>
              <th>Kết quả <em>X</em> ± Δ<em>X</em></th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Bảng 2</td><td>Điện trở <em>R</em></td><td>1015</td><td>20 (100–2000 Ω)</td><td>0,99648</td><td><strong>1017,35 ± 14,26 Ω</strong></td></tr>
            <tr><td>Bảng 3</td><td>Tụ điện <em>C</em></td><td>100</td><td>7 (1000–7000 Ω)</td><td>0,99681</td><td><strong>0,380 ± 0,010 µF</strong></td></tr>
            <tr><td>Bảng 4</td><td>Cuộn cảm <em>L</em><sub>1</sub></td><td>2000</td><td>9 (100–900 Ω)</td><td>0,99469</td><td><strong>19,68 ± 0,54 mH</strong></td></tr>
            <tr><td>Bảng 5</td><td>Cuộn cảm <em>L</em><sub>2</sub></td><td>2000</td><td>9 (100–900 Ω)</td><td>0,99694</td><td><strong>21,33 ± 0,45 mH</strong></td></tr>
            <tr><td>Bảng 6</td><td>Cách 1 (<em>L</em><sub>+</sub> nghịch)</td><td>2000</td><td>9 (100–900 Ω)</td><td>0,99931</td><td><strong>21,65 ± 0,21 mH</strong></td></tr>
            <tr><td>Bảng 7</td><td>Cách 2 (<em>L</em><sub>−</sub> thuận)</td><td>2000</td><td>9 (100–900 Ω)</td><td>0,99928</td><td><strong>60,38 ± 0,61 mH</strong></td></tr>
          </tbody>
        </table>
        <p className="text-xs text-slate-600">
          Kiểm chứng: <em>L</em><sub>1</sub> + <em>L</em><sub>2</sub> = 41,01 mH ≈ (<em>L</em><sub>+</sub> + <em>L</em><sub>−</sub>)/2 = 41,02 mH. Giữ nguyên 100% số gốc Excel (kể cả 1,111 V tại 200 Ω, 7 điểm gốc Bảng 3, và mốc 300 Ω Bảng 7).
        </p>
      </section>
    </div>
  );
}

function Lab11StructuredReport() {
  return (
    <div
      className="space-y-4 leading-relaxed text-slate-900"
      style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '16px' }}
    >
      <header className="border-b-2 border-slate-300 pb-3 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Đại học Quốc gia Hà Nội — Trường Đại học Khoa học Tự nhiên (HUS)
        </p>
        <h3 className="mt-1 text-lg font-bold uppercase text-slate-900">
          Báo cáo thực hành Bài 11: Định luật Ôm
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          Thiết bị: Giá đế 6 dây điện trở song song (1,00 m) • Nguồn DC 0–12 V • 2 DMM (DCV &amp; DCA) • Cầu nối 25 cm
        </p>
      </header>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          1. Công thức định luật Ôm &amp; Kiểm chứng 3 quy luật
        </h4>
        <div className="report-formula-block space-y-1.5 text-center">
          <div>
            <em>R</em> = <span className="math-frac"><span className="num">Σ <em>I</em><sub>i</sub><em>U</em><sub>i</sub></span><span className="den">Σ <em>I</em><sub>i</sub><sup>2</sup></span></span>
            {' '}|{' '}
            ρ = <span className="math-frac"><span className="num"><em>R</em> · <em>A</em></span><span className="den"><em>l</em></span></span>
            {' '}|{' '}
            ρ<sub>đồ thị</sub> = <strong>0,4987 ± 0,0065 µΩ·m</strong> (+1,78% so với 0,49)
          </div>
          <div>
            <em>R</em>(2 m) / <em>R</em>(1 m) = <strong>2,0123</strong> (+0,62%) &nbsp;|&nbsp; <em>R</em><sub>Const</sub> / <em>R</em><sub>Đồng thau</sub> = <strong>6,1876</strong>
          </div>
        </div>
      </section>

      <section className="space-y-2">
        <h4 className="border-b border-slate-200 pb-1 text-base font-bold text-slate-900">
          2. Bảng tổng hợp 6 dây dẫn đã khóa (khôi phục 2 lỗi gõ dấu chấm)
        </h4>
        <table className="report-table">
          <thead>
            <tr>
              <th>Dây dẫn</th>
              <th><em>n</em></th>
              <th><em>R</em> ± Δ<em>R</em><sub>tổng</sub> (Ω)</th>
              <th><em>R</em><sup>2</sup></th>
              <th>ρ ± Δρ (µΩ·m)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Constantan 1,00 mm (1 m)</td><td>12</td><td>0,6857 ± 0,0027</td><td>0,99981</td><td>0,5386 ± 0,0032</td></tr>
            <tr><td>Constantan 0,70 mm (1 m)</td><td>11</td><td>1,3967 ± 0,0095</td><td>0,99949</td><td>0,5375 ± 0,0047</td></tr>
            <tr><td>Constantan 0,50 mm (1 m)</td><td>9</td><td>2,5886 ± 0,0120</td><td>0,99999</td><td>0,5083 ± 0,0034</td></tr>
            <tr><td>Constantan 0,35 mm (1 m)</td><td>5</td><td>5,1286 ± 0,0615</td><td>0,99878</td><td>0,4934 ± 0,0069</td></tr>
            <tr><td>Constantan 0,70 mm (2 m)</td><td>11</td><td>2,8107 ± 0,0191</td><td>0,99956</td><td>0,5408 ± 0,0042</td></tr>
            <tr><td>Đồng thau 0,50 mm (1 m)</td><td>8</td><td>0,4184 ± 0,0024</td><td>0,99965</td><td>0,0821 ± 0,0006</td></tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

function resolveExportHref(href) {
  if (!href) return '#';
  if (/^https?:\/\//i.test(href)) return href;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  return `${base}/${href.replace(/^\/+/, '')}`;
}

export default function LabStudyDrawer({
  isOpen,
  onClose,
  labTitle,
  studyContent,
  activeLabId = 'lab_01',
  labContext = null,
  initialTab = 'eight',
  studyIntent = null,
}) {
  const [activeTab, setActiveTab] = useState(initialTab || 'eight');
  const [openQaIndex, setOpenQaIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab || 'eight');
    }
  }, [isOpen, initialTab, studyIntent]);

  if (!isOpen) return null;

  const isLab01 = activeLabId === 'lab_01';
  const isLab02 = activeLabId === 'lab_02';
  const isLab03 = activeLabId === 'lab_03';
  const isLab04 = activeLabId === 'lab_04';
  const isLab05 = activeLabId === 'lab_05';
  const isLab06 = activeLabId === 'lab_06';
  const isLab08 = activeLabId === 'lab_08';
  const isLab09 = activeLabId === 'lab_09';
  const isLab11 = activeLabId === 'lab_11';
  const customPdfs = !isLab01 && Array.isArray(studyContent?.pdfExports) ? studyContent.pdfExports : [];
  const eight = isLab01 ? LAB_01_EIGHT_SECTIONS : studyContent?.eightSections || {};
  const reportText = isLab01 ? LAB_01_FULL_REPORT_TEXT : studyContent?.revisedReport || '';
  const qaList = isLab01 ? LAB_01_ORAL_EXAM_BANK : studyContent?.oralExamQA || [];

  const handleCopyReport = async () => {
    if (!reportText) return;
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[20000000] flex justify-end bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Tài liệu ôn thi ${labTitle}`}
    >
      <div className="flex h-full w-full max-w-4xl flex-col border-l border-slate-700 bg-slate-900 shadow-2xl">
        {/* Đầu drawer */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-700 px-4 py-3">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-sky-300">
              Hồ sơ ôn thi &amp; Báo cáo THVLDC2
            </p>
            <h2 className="truncate text-base font-bold text-slate-100">{labTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-200 transition hover:bg-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            aria-label="Đóng bảng ôn thi"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Thanh chuyển tab */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-800 bg-slate-950/60 px-4 py-2">
          <button
            type="button"
            onClick={() => setActiveTab('eight')}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              activeTab === 'eight'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>8 Hạng mục chuẩn</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('report')}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              activeTab === 'report'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Báo cáo đã sửa (TNR 16)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('oral')}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              activeTab === 'oral'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Vấn đáp 5 tầng ({qaList.length})</span>
          </button>
        </div>

        {/* Nội dung chính */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'eight' && (
            <div className="space-y-3">
              {SECTION_LABELS.map((item) => {
                const val = eight[item.key];
                return (
                  <section
                    key={item.key}
                    className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-3.5"
                  >
                    <h3 className="text-sm font-bold text-sky-300">{item.title}</h3>
                    {Array.isArray(val) ? (
                      val.length > 0 ? (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-200">
                          {val.map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-1.5 text-sm text-slate-300">Chưa có nội dung cho mục này.</p>
                      )
                    ) : (
                      <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-200">
                        {val || 'Chưa cập nhật (hoàn thiện ở Khung 0.5 & Khung 1).'}
                      </p>
                    )}
                  </section>
                );
              })}
            </div>
          )}

          {activeTab === 'report' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200">
                <span>Chuẩn hiển thị: Times New Roman, cỡ chữ 16px</span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyReport}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-100 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-100 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>In</span>
                  </button>
                </div>
              </div>

              {isLab01 && (
                <div className="rounded-xl border border-emerald-500/35 bg-slate-950/90 p-3">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-emerald-300">
                    Tải trực tiếp 3 bản PDF chuẩn A4 (Times New Roman 16 pt)
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {LAB_01_PDF_EXPORTS.map((pdf) => (
                      <a
                        key={pdf.id}
                        href={resolveExportHref(pdf.href)}
                        download={pdf.fileName}
                        className="flex min-h-[44px] cursor-pointer flex-col justify-between gap-1.5 rounded-lg border border-slate-700 bg-slate-900 p-2.5 text-left transition hover:border-emerald-400/70 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-200">
                            {pdf.badge}
                          </span>
                          <Download className="h-3.5 w-3.5 shrink-0 text-emerald-300" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-semibold text-slate-100">{pdf.title}</span>
                        <span className="text-[11px] leading-snug text-slate-300">
                          {pdf.description}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {customPdfs.length > 0 && (
                <div className="rounded-xl border border-emerald-500/35 bg-slate-950/90 p-3">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-emerald-300">
                    Tải trực tiếp bản PDF chuẩn A4 (Times New Roman 16 pt)
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {customPdfs.map((pdf) => (
                      <a
                        key={pdf.id}
                        href={resolveExportHref(pdf.href)}
                        download={pdf.fileName}
                        className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-lg border border-slate-700 bg-slate-900 p-2.5 text-left transition hover:border-emerald-400/70 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <div>
                          <p className="text-xs font-semibold text-slate-100">{pdf.label}</p>
                          <p className="text-[11px] text-slate-300">{pdf.fileName}</p>
                        </div>
                        <Download className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <article
                className="report-paper rounded-xl border border-slate-300 p-5 shadow-inner sm:p-6"
                style={{ fontFamily: '"Times New Roman", Times, serif', fontSize: '16px' }}
              >
                {isLab01 ? (
                  <Lab01StructuredReport />
                ) : isLab02 ? (
                  <Lab02StructuredReport />
                ) : isLab03 ? (
                  <Lab03StructuredReport />
                ) : isLab04 ? (
                  <Lab04StructuredReport />
                ) : isLab05 ? (
                  <Lab05StructuredReport />
                ) : isLab06 ? (
                  <Lab06StructuredReport />
                ) : isLab08 ? (
                  <Lab08StructuredReport />
                ) : isLab09 ? (
                  <Lab09StructuredReport />
                ) : isLab11 ? (
                  <Lab11StructuredReport />
                ) : reportText ? (
                  <div className="whitespace-pre-line">{reportText}</div>
                ) : (
                  <p>
                    Chưa có bản báo cáo hoàn chỉnh cho bài này. Nội dung sẽ được nạp sau khi hoàn tất Khung 0.5 và Khung 1.
                  </p>
                )}
              </article>
            </div>
          )}

          {activeTab === 'oral' && (
            isLab01 ? (
              <OralExamTrainer
                labContext={labContext}
                studyIntent={studyIntent}
                fallbackQA={qaList}
              />
            ) : (
              <div className="space-y-3">
                {qaList.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-6 text-center text-sm text-slate-300">
                    Chưa có bộ câu hỏi vấn đáp 5 tầng cho bài này.
                  </div>
                ) : (
                  qaList.map((qa, idx) => {
                    const isExpanded = openQaIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950/80"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenQaIndex(isExpanded ? -1 : idx)}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          <div>
                            <span className="inline-block rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                              Tầng {qa.layer}: {qa.layerName}
                            </span>
                            <p className="mt-1 text-sm font-semibold text-slate-100">{qa.question}</p>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="space-y-2.5 border-t border-slate-800 px-4 py-3 text-sm">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                                Hướng trả lời chuẩn
                              </p>
                              <p className="mt-1 whitespace-pre-line leading-relaxed text-slate-200">
                                {qa.answer}
                              </p>
                            </div>
                            {qa.followUp && (
                              <div className="rounded-lg border border-sky-500/30 bg-sky-950/30 p-2.5">
                                <p className="text-xs font-semibold text-sky-300">Câu hỏi phụ của thầy/cô</p>
                                <p className="mt-1 text-slate-200">{qa.followUp}</p>
                              </div>
                            )}
                            {qa.trapNote && (
                              <div className="rounded-lg border border-orange-500/30 bg-orange-950/30 p-2.5">
                                <p className="text-xs font-semibold text-orange-300">Bẫy sai số &amp; lỗi hay bị vặn</p>
                                <p className="mt-1 text-slate-200">{qa.trapNote}</p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
