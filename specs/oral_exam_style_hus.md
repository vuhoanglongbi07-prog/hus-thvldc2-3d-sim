# CHUẨN PHONG CÁCH VẤN ĐÁP — THỰC HÀNH VẬT LÝ 2 (ĐHKHTN - HUS)

Tài liệu này là chuẩn tham chiếu bắt buộc cho mọi khung khi biên soạn phần giải thích vật lý, rà soát báo cáo và bộ câu hỏi ôn thi vấn đáp của cả 10 bài.

---

## 1. Trọng tâm khai thác của giáo viên chấm vấn đáp HUS
1. **Điều kiện vật lý & nguyên nhân hiện tượng:** Không chỉ hỏi công thức, giáo viên luôn hỏi điều kiện để hiện tượng xảy ra (ví dụ: điều kiện để dao động điều hòa xảy ra, lý do hình dạng đường biểu diễn $U-I$ tuyến tính hay phi tuyến, điều kiện cộng hưởng/sóng dừng).
2. **Kỹ năng vẽ sơ đồ & phân loại thiết bị gắn với thực hành:** Yêu cầu vẽ lại đúng sơ đồ mạch/hệ đo thực tế trên bàn lab (mạch dao động điện từ, biến thế, cầu đo, dây dẫn cao tần...), chỉ rõ từng chốt cắm và phân loại linh kiện/thiết bị.
3. **Tư duy biến thể & phản biện thao tác (*"Nếu làm khác đi được không?"*):** Đặt giả định thay đổi cách mắc dây, đổi thang đo, đổi vị trí đo hoặc đổi phương pháp lấy số liệu để kiểm tra xem sinh viên hiểu bản chất hay chỉ làm vẹt theo quy trình.
4. **Gắn thiết bị đo với hiện tượng vật lý:** Yêu cầu đọc trực tiếp thông số trên thiết bị (như dao động ký: `Volts/Div`, `Time/Div`, biên độ đỉnh $U_0$, chu kỳ $T \rightarrow f$, độ lệch pha $\Delta\varphi$, dấu hiệu cộng hưởng) và liên kết ngay với đại lượng vật lý đang khảo sát.

---

## 2. Cấu trúc chuỗi câu hỏi phụ 3 tầng
Khi hỏi một vấn đề, câu hỏi thường đi sâu theo 3 tầng liên tiếp:
- **Tầng 1 (Nền tảng & Trực quan hóa):** Vẽ sơ đồ mạch/bố trí thí nghiệm, nêu cấu tạo, phân loại thiết bị và vai trò từng bộ phận.
- **Tầng 2 (Bản chất vật lý & Điểm dễ nhầm lẫn):** Giải thích điều kiện chuẩn để hiện tượng xảy ra, bản chất đặc tính tuyến tính/phi tuyến, cách nhận diện đúng hiện tượng trên đồng hồ/màn hình.
- **Tầng 3 (Bẫy thực nghiệm & Tình huống biến thể):** Đổi cách mắc hoặc đổi cách đo (*"Nếu làm khác đi được không?"*), xử lý khi tín hiệu trên máy đo bị méo, lệch chuẩn, nhiễu hoặc số liệu thực tế không khớp lý thuyết.

---

## 3. Khuôn mẫu 5 tầng áp dụng cho từng bài
Mỗi bài thí nghiệm khi soạn câu hỏi vấn đáp phải phủ đủ 5 tầng sau (lấy **Bài 1 — Sóng dừng trên dây Lecher** làm ví dụ mẫu chuẩn):

1. **Tầng 1 — Sơ đồ & Cấu tạo:**
   - *Mẫu Bài 1:* Vẽ sơ đồ hệ hai dây song song Lecher nối với máy phát cao tần ở một đầu, đầu kia nối ngắn mạch (hoặc hở mạch) và bộ chỉ thị/dò sóng trượt dọc dây; nêu rõ vai trò mạch ghép, hai dây dẫn song song và đầu dò.
2. **Tầng 2 — Điều kiện vật lý:**
   - *Mẫu Bài 1:* Nêu điều kiện hình thành sóng dừng ổn định trên dây Lecher; giải thích cơ chế phản xạ sóng tại đầu dây đoản mạch (nút điện áp, bụng dòng điện) hoặc hở mạch, và vì sao khoảng cách giữa hai nút hoặc hai bụng liên tiếp bằng $\lambda/2$.
3. **Tầng 3 — Giải thích đồ thị / tín hiệu:**
   - *Mẫu Bài 1:* Giải thích vì sao các cực đại/cực tiểu dòng điện trên bộ dò phân bố tuần hoàn cách đều nhau theo tọa độ $x$, đồng thời biên độ cực đại có xu hướng giảm dần dọc theo dây do suy hao (tổn hao điện trở dây dẫn và bức xạ).
4. **Tầng 4 — Biến thể thao tác (*"Nếu làm khác đi được không?"*):**
   - *Mẫu Bài 1:* Thay vì đo khoảng cách giữa 2 nút liên tiếp rồi nhân 2, tại sao nên đo khoảng cách giữa nhiều bó sóng liên tiếp ($L = x_{k+n} - x_k$) qua $n$ khoảng $\lambda/2$ rồi chia cho $n$? Phân tích hiệu quả giảm sai số tương đối khi đọc thước milimet.
5. **Tầng 5 — Sai số & Sự cố thực tế:**
   - *Mẫu Bài 1:* Khi đưa tay hoặc vật dẫn lại gần hai dây Lecher làm số chỉ bộ dò bị lệch hoặc sụt mạnh do thay đổi điện dung phân bố và gây nhiễu trường điện từ quanh dây, cần nhận biết dấu hiệu và thao tác xử lý như thế nào để phép đo không bị hỏng?
