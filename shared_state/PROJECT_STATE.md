# TRẠNG THÁI DỰ ÁN — THỰC HÀNH VẬT LÝ 2 (ĐHKHTN - HUS)

> **Mô hình điều phối:** 1 Box tổng (Box 0) tự điều phối xuyên suốt 4 chặng cho **9 bài thí nghiệm hợp lệ** (`lab_01`, `lab_02`, `lab_03`, `lab_04`, `lab_05`, `lab_06`, `lab_08`, `lab_09`, `lab_11` — không có Bài 7 và Bài 10).  
> **Hạ tầng nền (Khung 0):** Đã hoàn tất và build sạch (`src/components/shared3d/*`, `src/components/hud/*`, `src/labs/index.js`, `src/App.jsx`).  
> **Quy tắc bắt buộc:** Tiết kiệm token/credit (không `/teamwork`, không đẻ sub-agent song song, không chạy E2E browser test cồng kềnh); Times New Roman cỡ 16, LaTeX tách bước, chỉ dùng thuật ngữ **sai số**, khóa cứng số liệu gốc; **học thuộc mạch điện: 1 mạch = 1 hình vẽ riêng** cho các bài có sơ đồ mạch.

## 1. Bảng theo dõi tiến độ 9 bài thí nghiệm hợp lệ

| Mã bài | Tên bài thí nghiệm | Chặng 1 (Báo cáo & Số liệu) | Chặng 2 (Audit & JSON) | Chặng 3 (3D & HUD) | Chặng 4 (Vấn đáp & Tổng duyệt) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `lab_01` | Sóng dừng trên dây Lecher — THVLDC2 | Hoàn tất (`lab_01_pre_audit.md`, `lab_01_bao_cao_hoan_chinh.md`, `.html`) | Hoàn tất (`lab_01_audit.md`, `lab_01_sim.json`) | Hoàn tất (`src/labs/Lab01.jsx`) | Hoàn tất (`specs/oral_exam_review.md` & `OralExamTrainer.jsx`) |
| `lab_02` | Hiện tượng cảm ứng điện từ — THVLDC2 | Hoàn tất (`lab_02_pre_audit.md`, `lab_02_bao_cao_hoan_chinh.md`, `.html`, `.pdf`) | Hoàn tất (`lab_02_audit.md`, `lab_02_sim.json`, `.pdf`) | Hoàn tất (`src/labs/Lab02.jsx`) | Hoàn tất (Q&A 5 tầng tích hợp `lab_02_sim.json` & HUD) |
| `lab_03` | Chuyển động của điện tử trong điện – từ trường, xác định e/m — THVLDC2 | Hoàn tất (`lab_03_pre_audit.md`, `lab_03_bao_cao_hoan_chinh.md`, `.html`, `.pdf` — chuẩn LaTeX/phân số sách in) | Hoàn tất (`lab_03_audit.md`, `lab_03_sim.json`, `.pdf` — chuẩn LaTeX/phân số sách in) | Hoàn tất (`src/labs/Lab03.jsx` & `LabStudyDrawer.jsx`) | Hoàn tất (Q&A 5 tầng tích hợp `lab_03_sim.json` & HUD) |
| `lab_04` | Máy biến thế — THVLDC2 | Hoàn tất (`lab_04_pre_audit.md`, `lab_04_bao_cao_hoan_chinh.md`, `.html`, `.pdf`) | Hoàn tất (`lab_04_audit.md`, `lab_04_sim.json`, `.pdf`) | Hoàn tất (`src/labs/Lab04.jsx` & `LabStudyDrawer.jsx`) | Hoàn tất (Q&A 5 tầng tích hợp `lab_04_sim.json` & HUD) |
| `lab_05` | Dao động điện từ (RC, LC tắt dần & Hartley) — THVLDC2 | Hoàn tất (`lab_05_pre_audit.md`, `lab_05_bao_cao_hoan_chinh.md`, `.html`, `.pdf`) | Hoàn tất (`lab_05_audit.md`, `lab_05_sim.json`, `.pdf`) | Hoàn tất (`src/labs/Lab05.jsx` & `LabStudyDrawer.jsx`) | Hoàn tất (Q&A 5 tầng tích hợp `lab_05_sim.json` & HUD) |
| `lab_06` | Dao động ký điện tử và một số ứng dụng — THVLDC2 | Hoàn tất (`lab_06_pre_audit.md`, `lab_06_bao_cao_hoan_chinh.md`, `.html`, `.pdf`) | Hoàn tất (`lab_06_audit.md`, `lab_06_sim.json`, `.pdf`) | Hoàn tất (`src/labs/Lab06.jsx` & `LabStudyDrawer.jsx`) | Hoàn tất (Q&A 5 tầng tích hợp `lab_06_sim.json` & HUD) |
| `lab_08` | Cộng hưởng điện trong các mạch điện xoay chiều — THVLDC2 | Hoàn tất (`lab_08_pre_audit.md`, `lab_08_bao_cao_hoan_chinh.md`, `.html`, `.pdf`) | Hoàn tất (`lab_08_audit.md`, `lab_08_sim.json`, `.pdf`) | Hoàn tất (`src/labs/Lab08.jsx` & `LabStudyDrawer.jsx`) | Hoàn tất (Q&A 5 tầng tích hợp `lab_08_sim.json` & HUD) |
| `lab_09` | Đo trở kháng bằng dao động ký — THVLDC2 | Hoàn tất (`lab_09_pre_audit.md`, `lab_09_bao_cao_hoan_chinh.md`, `.html`, `.pdf`) | Hoàn tất (`lab_09_audit.md`, `lab_09_sim.json`, `.pdf`) | Hoàn tất (`src/labs/Lab09.jsx` & `LabStudyDrawer.jsx` + `Os5030RearPanel3D.jsx`) | Hoàn tất (Q&A 5 tầng tích hợp `lab_09_sim.json` & HUD) |
| `lab_11` | Định luật Ôm (Khảo sát $R$ theo tiết diện, chiều dài, vật liệu) — THVLDC2 | Hoàn tất (`lab_11_pre_audit.md`, `lab_11_bao_cao_hoan_chinh.md`, `.html`, `.pdf`) | Hoàn tất (`lab_11_audit.md`, `lab_11_sim.json`, `.pdf`) | Hoàn tất (`src/labs/Lab11.jsx` & `LabStudyDrawer.jsx`) | Hoàn tất (Q&A 5 tầng tích hợp `lab_11_sim.json` & HUD) |

---

## 2. Quy ước bàn giao nội bộ giữa 4 chặng (Box 0)

| Chặng | Đầu vào | Đầu ra | Quy tắc khóa phạm vi |
| :--- | :--- | :--- | :--- |
| **Chặng 1 — Báo cáo & Số liệu** | `.antigravity/rules.md`, `raw_materials/lab_XX/*`, `specs/lab_XX_pre_audit.md` (nếu có) | Dự thảo + `[HỎI XÁC NHẬN SỐ LIỆU]` -> sau khi chốt: `specs/lab_XX_bao_cao_hoan_chinh.md` (có thể kèm `.html`), cập nhật `PROJECT_STATE.md` | Khóa cứng số đo gốc; nghi ngờ sai thì giữ nguyên & hỏi xác nhận. Chuẩn Times New Roman 16, dùng đúng từ **sai số**. |
| **Chặng 2 — Chuẩn hóa Spec** | `specs/lab_XX_bao_cao_hoan_chinh.md`, `specs/oral_exam_style_hus.md`, `shared_state/lab_schemas.md` | `specs/lab_XX_audit.md`, `specs/lab_XX_sim.json`, cập nhật `PROJECT_STATE.md` | Không đọc lại `raw_materials/` nếu đã chốt xong ở Chặng 1. |
| **Chặng 3 — Mô phỏng 3D & HUD** | `specs/lab_XX_sim.json`, `src/components/shared3d/*`, `src/components/hud/*` | `src/labs/LabXX.jsx`, gắn vào `src/labs/index.js`, kiểm tra `npm run build` sạch lỗi, cập nhật `PROJECT_STATE.md` | Procedural 3D ~90% thiết bị & cách mắc dây thật; khóa cứng số gốc trên bảng HUD. |
| **Chặng 4 — Vấn đáp & Tổng duyệt** | `specs/lab_XX_audit.md`, `specs/oral_exam_style_hus.md` | Cập nhật `specs/oral_exam_review.md` & luyện hỏi xoáy 3 tầng / 5 tầng theo bài, cập nhật `PROJECT_STATE.md` | Bám sát số liệu đã chốt và lỗi hay bị vặn của từng bài. |
