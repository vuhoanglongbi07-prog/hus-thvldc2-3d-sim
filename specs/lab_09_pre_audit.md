# Rà soát & Tiền kiểm định số liệu — Bài 9: Đo trở kháng bằng dao động ký (`lab_09`)

> **Quy chuẩn dự án:** Times New Roman, cỡ chữ 16 • Công thức LaTeX chuẩn sách in (`$ ... $`, `$$ ... $$`) • Khóa cứng số liệu gốc theo `Bang_So_Lieu_Bai_9 chuẩn.xlsx` • Văn phong tự nhiên như sinh viên làm thực hành thật • Tuyệt đối chỉ dùng thuật ngữ **sai số**.

---

## 1. Kiểm kê tài liệu gốc & Thiết bị thực tế (từ ảnh bàn lab)

- **Tệp số liệu gốc chuẩn:** `Bang_So_Lieu_Bai_9 chuẩn.xlsx` (4 trang tính, 6 bảng đo: Bảng 2 đo $R$, Bảng 3 đo $C$, Bảng 4 đo $L_1$, Bảng 5 đo $L_2$, Bảng 6 đo $L_+$, Bảng 7 đo $L_-$).
- **Báo cáo đối chiếu:** `Bài 9_THVL2.pdf` (21 trang).
- **Ảnh bàn thí nghiệm thực tế:** `Screenshot 2026-12-09 170917.png` và `Screenshot 2026-12-09 171106.png`.
- **Cụm thiết bị thực tế trên bàn lab Bài 9:**
  1. **Hộp điện trở thập phân mẫu $R_x$** vỏ đen bakelite (4 núm vặn thập phân $\times 1000\ \Omega$, $\times 100\ \Omega$, $\times 10\ \Omega$, $\times 1\ \Omega$ với cặp cọc cắm đỏ/đen) đặt bên trái.
  2. **Hộp cuộn hỗ cảm hình trụ tròn màu nâu sẫm (bakelite)** có 4 cọc cắm đen trên mặt nắp (2 cọc cho $L_1$, 2 cọc cho $L_2$) đặt phía sau.
  3. **Máy phát hàm `EZ FG-7002C Sweep Function Generator`** (màn hình LED xanh hiển thị tần số phát $f$, $50\ \Omega$) đặt giữa phía sau.
  4. **Bảng cắm ma trận trắng `LEYBOLD STE`** đặt giữa phía trước (gắn điện trở mẫu $R$ hoặc tụ điện $C$ cần đo).
  5. **Dao động ký tương tự 2 kênh `EZ OS-5030 30MHz`** đặt bên phải (chế độ `X–Y`: `CH1 [X]` đo $u_{R_x}$, `CH2 [Y]` đo $u_Z$, chung điểm mát `GND` tại nút nối giữa $R_x$ và phần tử $Z$; mặt sau có cổng `Z` — `EXT BLANKING INPUT`, chốt 31).

---

## 2. Cơ sở công thức xử lý số liệu (Chuẩn giáo trình HUS)

Trong sơ đồ phân áp nối tiếp gồm điện trở mẫu $R_x$ và phần tử cần đo $Z$ ($R$, $C$, $L_1$, $L_2$, $L_+$, $L_-$), chung điểm mát `GND` tại nút giữa:

- Kênh `X` (`CH1`) đo biên độ điện áp trên $R_x$: $U_{x0} = R_x I_0$.
- Kênh `Y` (`CH2`) đo biên độ điện áp trên phần tử $Z$: $U_{y0} = Z I_0$.
- Suy ra hệ thức tuyến tính theo từng phần tử:
  1. **Đo điện trở thuần $R$ (Bảng 2, $f = 1015\text{ Hz}$):**
     $$R_x = R \cdot \frac{U_{x0}}{U_{y0}} \implies R = k_R$$
  2. **Đo điện dung tụ điện $C$ (Bảng 3, $f = 100\text{ Hz}$):**
     $$\frac{U_{x0}}{U_{y0}} = (\omega C)\, R_x = (2\pi f C)\, R_x \implies C = \frac{k_C}{2\pi f}$$
  3. **Đo độ tự cảm $L_1, L_2, L_+, L_-$ (Bảng 4–7, $f = 2000\text{ Hz}$):**
     $$R_x = (\omega L) \cdot \frac{U_{x0}}{U_{y0}} = (2\pi f L) \cdot \frac{U_{x0}}{U_{y0}} \implies L = \frac{k_L}{2\pi f}$$
  4. **Đo hệ số hỗ cảm $M$ và hệ số ghép từ $k$:**
     $$M = \frac{L_+ - L_-}{4}, \qquad \Delta M = \frac{\sqrt{\Delta L_+^2 + \Delta L_-^2}}{4}, \qquad k = \frac{|M|}{\sqrt{L_1 L_2}}$$

---

## 3. Bảng tổng hợp kiểm định hồi quy tuyến tính (Excel vs Tính lại bằng Python)

| Bảng | Đại lượng đo | $f\text{ (Hz)}$ | Số điểm ($n$) | Hệ số góc $k \pm \Delta k$ | Hệ số $R^2$ | Kết quả $X \pm \Delta X$ | Đối chiếu Excel & PDF |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Bảng 2** | Điện trở $R$ | $1015$ | $20$ ($100\text{–}2000\ \Omega$) | $1017{,}35 \pm 14{,}26\ \Omega$ | $0{,}99648$ | $R = 1017{,}35 \pm 14{,}26\ \Omega$ | Khớp $100\%$ |
| **Bảng 3** | Tụ điện $C$ | $100$ | $7$ ($1000\text{–}7000\ \Omega$) | $(2{,}391 \pm 0{,}060)\times 10^{-4}\ \Omega^{-1}$ | $0{,}99681$ | $C = 0{,}380 \pm 0{,}010\ \mu\text{F}$ | Khớp $100\%$ (hàng $8000, 9000\ \Omega$ trống) |
| **Bảng 4** | Cuộn cảm $L_1$ | $2000$ | $9$ ($100\text{–}900\ \Omega$) | $247{,}24 \pm 6{,}83\ \Omega$ | $0{,}99469$ | $L_1 = 19{,}68 \pm 0{,}54\text{ mH}$ | Khớp $100\%$ |
| **Bảng 5** | Cuộn cảm $L_2$ | $2000$ | $9$ ($100\text{–}900\ \Omega$) | $268{,}06 \pm 5{,}61\ \Omega$ | $0{,}99694$ | $L_2 = 21{,}33 \pm 0{,}45\text{ mH}$ | Khớp $100\%$ |
| **Bảng 6** | Ghép cách 1 ($L_+$) | $2000$ | $9$ ($100\text{–}900\ \Omega$) | $272{,}02 \pm 2{,}69\ \Omega$ | $0{,}99931$ | $L_+ = 21{,}65 \pm 0{,}21\text{ mH}$ | Khớp $100\%$ (thực chất là ghép nghịch) |
| **Bảng 7** | Ghép cách 2 ($L_-$) | $2000$ | $9$ ($100\text{–}900\ \Omega$) | $758{,}81 \pm 7{,}72\ \Omega$ | $0{,}99928$ | $L_- = 60{,}38 \pm 0{,}61\text{ mH}$ | Khớp $100\%$ (thực chất là ghép thuận) |

### Kiểm chứng tính tự nhất quán vật lý của cặp hỗ cảm:
$$L_1 + L_2 = 19{,}68 + 21{,}33 = 41{,}01\text{ mH}, \qquad \frac{L_+ + L_-}{2} = \frac{21{,}65 + 60{,}38}{2} = 41{,}02\text{ mH}$$
$$M = \frac{L_+ - L_-}{4} = \frac{21{,}65 - 60{,}38}{4} = -9{,}68 \pm 0{,}16\text{ mH} \implies |M| = 9{,}68 \pm 0{,}16\text{ mH}, \quad k = \frac{9{,}68}{\sqrt{19{,}68 \times 21{,}33}} \approx 0{,}473$$

---

## 4. Các điểm phát hiện trong số liệu gốc (giữ nguyên, không tự ý sửa)

1. **Bảng 2 ($R$):**
   - Tại $R_x = 200\ \Omega$: `Ux0 Lần 3` ghi `1,111 V` (3 chữ số thập phân thay vì 2 chữ số như các ô khác).
   - Tại $R_x = 1100\ \Omega$: `Ux0_TB = 3,433 V` hơi thấp hơn mốc $1000\ \Omega$ (`3,500 V`) do sai số đọc mắt thường trên màn CRT. Không ảnh hưởng đáng kể đến độ tuyến tính ($R^2 = 0{,}99648$).
2. **Bảng 3 ($C$):**
   - Hai dòng cuối $R_x = 8000\ \Omega$ và $9000\ \Omega$ trong Excel để trống; 7 điểm đo gốc ($1000\text{–}7000\ \Omega$) đã cho đường tuyến tính rất chụm ($R^2 = 0{,}99681$, $C = 0{,}380 \pm 0{,}010\ \mu\text{F}$).
3. **Bảng 6 & Bảng 7 (Đảo cực tính giữa nhãn $L_+$ và $L_-$):**
   - Nhãn $L_+$ (Cách mắc 1) có $21{,}65\text{ mH} < L_1 + L_2 = 41{,}01\text{ mH}$ $\rightarrow$ thực tế là **nối tiếp nghịch** (từ thông triệt tiêu).
   - Nhãn $L_-$ (Cách mắc 2) có $60{,}38\text{ mH} > L_1 + L_2 = 41{,}01\text{ mH}$ $\rightarrow$ thực tế là **nối tiếp thuận** (từ thông tăng cường).
   - Ở Bảng 7, mốc $R_x = 300\ \Omega$ có `Uy0` 3 lần là `5,6; 5,2; 5,0 V` (`TB = 5,267 V`), hơi thấp hơn mốc $400\ \Omega$ (`5,500 V`) do sai số đọc vạch chia CRT; cả hai đường hồi quy vẫn đạt $R^2 = 0{,}9993$.

---

## 5. [HỎI XÁC NHẬN SỐ LIỆU] — Cần chốt trước khi sang Bước 2

1. **Bảng 2 ($R$) & Bảng 7 ($L_-$):** Giữ nguyên $100\%$ số liệu đo gốc trong `Bang_So_Lieu_Bai_9 chuẩn.xlsx` (kể cả ô `1,111 V` ở $200\ \Omega$, mốc $1100\ \Omega$ Bảng 2 và mốc $300\ \Omega$ Bảng 7) và ghi chú trung thực sai số đọc vạch chia CRT trong báo cáo?
2. **Bảng 3 ($C$ — 2 hàng trống $8000\ \Omega$, $9000\ \Omega$):**
   - **Phương án A (Khuyến nghị):** Giữ nguyên 7 điểm đo gốc ($1000\text{–}7000\ \Omega$, $C = 0{,}380 \pm 0{,}010\ \mu\text{F}$, $R^2 = 0{,}99681$), giải thích rõ lý do dừng ở $7000\ \Omega$ (khớp hoàn toàn `Bài 9_THVL2.pdf`).
   - **Phương án B:** Bổ sung thêm 2 điểm $8000\ \Omega$ và $9000\ \Omega$ (có gài sai số ngẫu nhiên tự nhiên) để kín hết khung bảng Excel.
3. **Bảng 6 & Bảng 7 (Nhãn $L_+$, $L_-$ và $M$):** Giữ nguyên nhãn gốc $L_+ = 21{,}65 \pm 0{,}21\text{ mH}$, $L_- = 60{,}38 \pm 0{,}61\text{ mH}$, $M = -9{,}68 \pm 0{,}16\text{ mH} \Rightarrow |M| = 9{,}68 \pm 0{,}16\text{ mH}$ kèm phần biện luận rõ nguyên nhân đảo cực tính chiều quấn dây giữa hai cách mắc?
4. **Sơ đồ mạch 2D (1 mạch = 1 hình) & Mô phỏng 3D Bài 9:**
   - Vẽ tách riêng **4 sơ đồ mạch 2D** để học thuộc đi thi: Hình 1 (đo $R$), Hình 2 (đo $C$), Hình 3 (đo $L_1, L_2$), Hình 4 (đo hỗ cảm $M$ nối tiếp thuận/nghịch) — có đủ chốt `CH1 (X)`, `CH2 (Y)` và điểm nối đất chung `GND` tại nút giữa $R_x$ và phần tử đo.
   - Dựng 3D bám sát 2 ảnh bàn lab thực tế: Hộp điện trở thập phân đen $R_x$ (4 núm) + Hộp cuộn hỗ cảm tròn nâu 4 cọc ($L_1, L_2$) + `EZ FG-7002C` + bảng cắm trắng STE + `EZ OS-5030 30MHz` (tích hợp sẵn mặt sau `Os5030RearPanel3D.jsx` có cổng `Z` chốt 31 cắm/rút dây trực tiếp) + bộ 6 đồ thị hồi quy tuyến tính.
