# LUẬT BẤT BIẾN CỦA DỰ ÁN
**Dự án:** Mô phỏng 3D & Ôn thi Vấn đáp Thực hành Vật lý 2 (ĐHKHTN - HUS)
**Mô hình vận hành:** 1 Box tổng (Box 0) tự điều phối và quản lý xuyên suốt toàn bộ **9 bài thí nghiệm hợp lệ** (`lab_01`, `lab_02`, `lab_03`, `lab_04`, `lab_05`, `lab_06`, `lab_08`, `lab_09`, `lab_11` — loại bỏ Bài 7 và Bài 10).

Mọi tài liệu, mô phỏng và mã nguồn sinh ra trong dự án này phải tuân thủ nghiêm ngặt 5 điều khoản dưới đây.

---

## 1. 8 hạng mục chuẩn cho mỗi bài (trong tổng số 9 bài hợp lệ)
Mỗi bài thí nghiệm trong danh sách hợp lệ (`lab_01`, `lab_02`, `lab_03`, `lab_04`, `lab_05`, `lab_06`, `lab_08`, `lab_09`, `lab_11`) đều phải có đủ 8 hạng mục sau:
1. **Mục đích thí nghiệm**
2. **Cơ sở lý thuyết & công thức**
3. **Các bước lắp đặt thí nghiệm**
4. **Các bước đo**
5. **Các lưu ý chỉ gặp khi làm thí nghiệm thực tế**
6. **Cách điền số liệu lên bảng**
7. **Cách xử lý số liệu ở nhà & tư duy vật lý đằng sau các phép tính** (công thức tính trung bình, sai số, chữ số có nghĩa, cách vẽ đồ thị/tuyến tính hóa, cách giải thích dễ hiểu khi thi vấn đáp và dễ đối chiếu chéo).
8. **Sàng lọc, sửa đổi & chốt báo cáo/bài làm đã có chữ ký giáo viên** (phát hiện chỗ sai/thiếu/tính tắt/mâu thuẫn/dễ bị vặn thi vấn đáp và viết lại bản hoàn chỉnh).

---

## 2. Quy trình 4 chặng nối tiếp trên 1 Box tổng (9 bài hợp lệ)
Với mỗi bài `lab_XX` nhận được, Box 0 tự điều phối trọn gói 4 chặng nối tiếp nhau:

- **Chặng 1 — Sửa báo cáo, xử lý số liệu & đồ thị (Dự thảo -> Chốt -> Tài liệu hoàn chỉnh):**
  - Đọc toàn bộ folder tài liệu của bài (`raw_materials/lab_XX/` và `specs/lab_XX_pre_audit.md` nếu có), đối chiếu chéo bảng/đồ thị/báo cáo/sách hướng dẫn.
  - Ưu tiên làm sạch phần **xử lý số liệu** (rõ từng bước, dễ nói khi vấn đáp, dễ đối chiếu) và rà/sửa **đồ thị** (phần đồ thị/ảnh nhúng không tự sửa trọn vẹn được thì liệt kê rõ từng điểm cần sửa để người dùng tự chỉnh rồi ghép vào bản cuối).
  - Giữ nguyên khóa cứng số liệu gốc, gom toàn bộ nghi vấn vào mục `[HỎI XÁC NHẬN SỐ LIỆU]` để người dùng chốt 1 lần.
  - Sau khi chốt phương án, xuất bản hoàn chỉnh `specs/lab_XX_bao_cao_hoan_chinh.md` (có thể xuất kèm bản in `.html`). Chuẩn định dạng báo cáo: **Times New Roman, cỡ chữ 16**.

- **Chặng 2 — Chuẩn hóa Spec bài:**
  - Từ `specs/lab_XX_bao_cao_hoan_chinh.md` và `specs/oral_exam_style_hus.md`, xuất `specs/lab_XX_audit.md` (đủ 8 hạng mục + Q&A phong cách giáo viên HUS) và `specs/lab_XX_sim.json` (đúng schema trong `shared_state/lab_schemas.md`).

- **Chặng 3 — Mô phỏng 3D Lai + 2D HUD:**
  - Đọc `specs/lab_XX_sim.json` và dùng các linh kiện nền trong `src/components/shared3d/` và `src/components/hud/` để dựng `src/labs/LabXX.jsx`, gắn vào `src/labs/index.js` và chạy `npm run build` kiểm tra sạch lỗi.

- **Chặng 4 — Luyện vấn đáp & Tổng duyệt:**
  - Cập nhật `specs/oral_exam_review.md` theo đúng số liệu và bẫy của bài đó.
  - Khi người dùng yêu cầu ôn miệng, đóng vai giáo viên HUS hỏi xoáy theo **chuỗi câu hỏi phụ 3 tầng** và **khuôn mẫu 5 tầng** (`specs/oral_exam_style_hus.md`), bám sát số liệu thực và bẫy của bài.

---

## 3. Chế độ Tự sửa Có điều kiện — Khóa cứng Số liệu gốc & Văn phong người thật
- **Được tự động sửa (không cần hỏi lắt nhắt):**
  - Diễn đạt, câu chữ, đơn vị, làm tròn chữ số có nghĩa/sai số, tính toán phái sinh, cấu trúc bảng/đồ thị, chú thích giải thích chỗ tính tắt/bẫy vấn đáp, code 3D/UI/mạch điện, và tổ chức file.
- **CẤM tự động sửa khi chưa được xác nhận:**
  - Không tự ý sửa, xóa, thêm hoặc bịa ra số liệu đo gốc/số liệu thô của người dùng.
  - Nếu phát hiện số liệu đo gốc có mâu thuẫn, lệch bất thường hoặc nghi ngờ sai sót, giữ nguyên số gốc trong bản nháp và gom vào `[HỎI XÁC NHẬN SỐ LIỆU]` để người dùng quyết định.
- **Văn phong & Thuật ngữ:**
  - Viết tự nhiên, thẳng thắn, rõ ý như sinh viên làm thí nghiệm thực hành thật.
  - Dùng đúng thuật ngữ **sai số** (TUYỆT ĐỐI KHÔNG dùng từ "error" kiểu máy móc hay giọng văn sáo rỗng, bóng bẩy lộ tính AI).

---

## 4. Mô phỏng 3D bám sát ~90% thiết bị & cách mắc dây thực tế (3D Lai + 2D HUD)
- Dùng **Procedural 3D** bằng Three.js / `@react-three/fiber` / `@react-three/drei` (hình khối hình học dựng từ code, KHÔNG phụ thuộc file `.glb/.gltf` bên ngoài).
- Mô hình hóa từng cọc/chốt/cổng kết nối (`terminalId`, nhãn, vị trí 3D) và dây nối 3D cong rủ tự nhiên (`CatmullRomCurve3` + `TubeGeometry`) không xuyên qua mặt bàn hay thiết bị; cho phép nối/tháo/kiểm tra từng dây, hover/click xem thông tin đầu–cuối–màu–vai trò.
- Kiểm tra trạng thái mạch/hệ đo (mạch kín/hở, đủ/thiếu dây, cắm đúng/sai chốt, đảo cực, vị trí con chạy/khóa/nguồn/thông số); phản ánh đúng hiện tượng thực tế (mất tín hiệu/số chỉ lệch/nhiễu/cảnh báo) kèm nút **"Nối/Kết nối chuẩn mẫu"**, **"Nhiễu & sai số thực tế"**, **"Tạo sự cố trên lab"** và các góc nhìn camera nhanh (`Camera Presets`).
- Mặt đồng hồ đo số/kim, dao động ký, bảng ghi số liệu (khóa cứng số gốc), đồ thị tự động và panel ôn thi (8 mục, bản sửa báo cáo chuẩn Times New Roman 16px, câu hỏi vấn đáp) hiển thị rõ ràng ở **2D HUD**, tối ưu mượt trên cả desktop và mobile.

---

## 5. Tối ưu Token, Quy tắc Học thuộc Mạch điện & Quản lý phạm vi
- **Chế độ tiết kiệm token/credit:** KHÔNG dùng `/teamwork`, KHÔNG tự đẻ nhiều sub-agent chạy song song, KHÔNG chạy E2E browser test cồng kềnh; chỉ đọc/sửa đúng các file liên quan trực tiếp đến bài đang xử lý và file nền dùng chung.
- **Định dạng & Công thức:** Báo cáo/tài liệu chuẩn **Times New Roman, cỡ chữ 16**, dùng **LaTeX chuẩn sách in** tách rõ từng bước công thức tổng quát → thay số → kết quả kèm đơn vị và **sai số**, khóa cứng số liệu gốc.
- **Quy tắc học thuộc mạch điện (1 mạch = 1 hình vẽ riêng):** Với mọi bài có sơ đồ mạch điện, mỗi mạch/cấu hình thí nghiệm phải được trình bày thành **1 hình vẽ sơ đồ riêng biệt**, rõ cực tính và đường đi dòng điện để sinh viên dễ học thuộc và vẽ lại khi thi vấn đáp.
- Không đọc lại toàn bộ `raw_materials/` của các bài đã chốt ở các chặng sau Chặng 1, trừ khi người dùng yêu cầu đối chiếu lại.
- Mọi thay đổi tiến độ phải được đồng bộ ngay vào `shared_state/PROJECT_STATE.md`.
