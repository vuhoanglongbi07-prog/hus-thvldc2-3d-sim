# Rà soát & Tiền kiểm định số liệu — Bài 11: Định luật Ôm (`lab_11`)

> **Quy chuẩn dự án:** Times New Roman, cỡ chữ 16 • Công thức LaTeX chuẩn sách in (`$ ... $`, `$$ ... $$`) • Khóa cứng số liệu gốc theo `Bai_11_nhap_so_lieu.xlsx` • Văn phong tự nhiên như sinh viên làm thực hành thật • Tuyệt đối chỉ dùng thuật ngữ **sai số**.

---

## 1. Kiểm kê tài liệu gốc & Dụng cụ thực tế Bài 11

- **Tệp số liệu đo gốc:** `Bai_11_nhap_so_lieu.xlsx` (4 trang tính: `Kết quả`, `Tiết diện`, `Chiều dài`, `Vật liệu` với 6 bộ dây dẫn).
- **Tài liệu hướng dẫn:** `Bài 11.pdf` và `Bài 11_THVL2.pdf` (giáo trình THVLDC2 — ĐHKHTN, trang 65–71).
- **Cụm thiết bị thực tế trên bàn thí nghiệm Bài 11:**
  1. **Giá đế 6 dây điện trở kéo căng song song ($l = 1\text{ m}$):** gồm 5 dây hợp kim Constantan ($55\%\text{ Cu}, 45\%\text{ Ni}$) đường kính $d = 1{,}00\text{ mm}$; $0{,}70\text{ mm}$ (2 dây); $0{,}50\text{ mm}$; $0{,}35\text{ mm}$ và 1 dây Đồng thau (Messing) $d = 0{,}50\text{ mm}$, hai đầu gắn hàng chốt cắm 4 mm.
  2. **Nguồn điện một chiều DC ($0\text{–}12\text{ V}$):** có chiết áp chỉnh mịn từ $0\text{ V}$ (bắt buộc vặn về $0\text{ V}$ trước khi bật/tắt).
  3. **02 Đồng hồ vạn năng hiện số (DMM):** 1 chiếc đặt thang `DCV` làm Vôn kế mắc song song hai đầu dây cần đo; 1 chiếc đặt thang `DCA` làm Ampe kế mắc nối tiếp trong mạch chính.
  4. **Bộ dây nối bắp chuối $100\text{ cm}$ và dây cầu nối ngắn $25\text{ cm}$** (dùng ghép nối tiếp 2 dây Constantan $0{,}70\text{ mm}$ thành chiều dài $l = 2\text{ m}$).

---

## 2. Cơ sở công thức xử lý số liệu (Chuẩn giáo trình HUS)

1. **Định luật Ôm & hồi quy tuyến tính qua gốc tọa độ $U = R \cdot I$:**
   $$R = \frac{\sum I_i U_i}{\sum I_i^2}, \qquad \Delta R_{\text{nn}} = \sqrt{\frac{\sum (U_i - R I_i)^2}{(n - 1)\sum I_i^2}}$$
2. **Điện trở suất $\rho$ theo tiết diện $A = \frac{\pi d^2}{4}$ và chiều dài $l$:**
   $$R = \rho \frac{l}{A} \implies \rho = \frac{R \cdot A}{l} \quad (\text{với } A \text{ tính bằng mm}^2,\ l \text{ tính bằng m} \Rightarrow \rho \text{ tính bằng }\mu\Omega\cdot\text{m})$$
3. **Từ đồ thị $R$ theo $1/A$ (4 dây Constantan cùng $l = 1\text{ m}$):**
   $$R = (\rho l)\,\frac{1}{A} \implies \rho_{\text{đồ thị}} = \frac{K}{l} = K$$

---

## 3. Kết quả kiểm định 6 bộ dây dẫn & Phát hiện lỗi nhập liệu trong Excel

| STT | Dây dẫn khảo sát | $A\ (\text{mm}^2)$ | $l\ (\text{m})$ | Số điểm ($n$) | $R \pm \Delta R_{\text{nn}}\ (\Omega)$ | $R^2$ | $\rho\ (\mu\Omega\cdot\text{m})$ | Ghi chú kiểm định |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | Constantan $d = 1{,}00\text{ mm}$ | $0{,}7854$ | $1{,}00$ | $12$ | $0{,}6857 \pm 0{,}0013$ | $0{,}99981$ | $0{,}5386$ | Sạch 100%, tuyến tính rất tốt |
| 2 | Constantan $d = 0{,}70\text{ mm}$ | $0{,}3848$ | $1{,}00$ | $11$ | $1{,}3967 \pm 0{,}0047$ | $0{,}99949$ | $0{,}5375$ | Sạch 100%, tuyến tính rất tốt |
| 3 | Constantan $d = 0{,}50\text{ mm}$ | $0{,}1963$ | $1{,}00$ | $8 \to 9$ | $2{,}5886 \pm 0{,}0013$ *(sửa gõ)* | $0{,}99999$ | $0{,}5083$ | **Phát hiện lỗi gõ chuỗi `'1..085'` tại `#7`** |
| 4 | Constantan $d = 0{,}35\text{ mm}$ | $0{,}0962$ | $1{,}00$ | $5$ | $5{,}1287 \pm 0{,}0381$ | $0{,}99878$ | $0{,}4934$ | Sạch 100% (5 điểm $0{,}78\text{–}3{,}93\text{ V}$) |
| 5 | Constantan $0{,}70\text{ mm}$ ($2\text{ m}$) | $0{,}3848$ | $2{,}00$ | $11$ | $2{,}8107 \pm 0{,}0087$ | $0{,}99956$ | $0{,}5408$ | Điểm `#1` ($0{,}423\text{ V}/0{,}123\text{ A}$) hơi lệch nhẹ |
| 6 | Đồng thau $d = 0{,}50\text{ mm}$ | $0{,}1963$ | $1{,}00$ | $7 \to 8$ | $0{,}4184 \pm 0{,}0013$ *(sửa gõ)* | $0{,}99965$ | $0{,}0821$ | **Phát hiện lỗi gõ chuỗi `'.1.978'` tại `#8`**; `#9` trống |

### Các chỉ số kiểm chứng vật lý nổi bật:
1. **Đồ thị $R(1/A)$ của 4 dây Constantan ($l = 1\text{ m}$):** $\rho_{\text{đồ thị}} = 0{,}4988\ \mu\Omega\cdot\text{m}$ (lệch chỉ $+1{,}79\%$ so với giá trị chuẩn $\rho_{\text{lt}} = 0{,}49\ \mu\Omega\cdot\text{m}$).
2. **Tỉ lệ theo chiều dài $l$ (dây Constantan $0{,}70\text{ mm}$):**
   $$\frac{R(2\text{ m})}{R(1\text{ m})} = \frac{2{,}8107}{1{,}3967} = 2{,}0123 \quad (\text{lý thuyết: } 2,\ \text{sai số } +0{,}62\%)$$
3. **Tỉ lệ theo vật liệu (cùng $d = 0{,}50\text{ mm},\ l = 1\text{ m}$):**
   $$\frac{R_{\text{Constantan}}}{R_{\text{Đồng thau}}} = \frac{2{,}5886}{0{,}4184} = 6{,}187 \quad (\text{điện trở suất Constantan gấp }\approx 6{,}2\text{ lần Đồng thau})$$

---

## 4. [HỎI XÁC NHẬN SỐ LIỆU] — Cần chốt trước khi sang Bước 2

1. **Khôi phục 2 ô bị lỗi gõ dấu chấm thừa trong Excel (`'1..085'` và `'.1.978'`):**
   - **Phương án A (Khuyến nghị):** Sửa đúng lỗi đánh máy chuỗi thành số đo thực tế **`1,085 A`** (điểm `#7` dây Constantan $0{,}50\text{ mm}$, $n = 9$, $R = 2{,}5886 \pm 0{,}0013\ \Omega$) và **`1,978 A`** (điểm `#8` dây Đồng thau $0{,}50\text{ mm}$, $n = 8$, $R = 0{,}4184 \pm 0{,}0013\ \Omega$); giữ nguyên việc dừng ở 8 điểm cho Đồng thau (bỏ dòng `#9` $0{,}9\text{ V}$ chưa đo $I$) và giữ nguyên 100% các điểm còn lại (kể cả `#1` dây $2\text{ m}$).
   - **Phương án B:** Giữ nguyên đúng số kết quả Excel hiện tại ($n = 8$ cho Constantan $0{,}50\text{ mm}$: $2{,}5891\ \Omega$ và $n = 7$ cho Đồng thau: $0{,}4187\ \Omega$, bỏ qua 2 điểm bị gõ lỗi dấu chấm).
2. **Cách tính sai số dụng cụ ($\Delta U, \Delta I, \Delta l$) vốn đang để trống trong Excel:**
   - **Phương án A (Khuyến nghị):** Báo cáo đầy đủ cả **sai số ngẫu nhiên $\Delta R_{\text{nn}}$** từ hồi quy và **sai số hệ thống $\Delta R_{\text{ht}}$** ước lượng theo độ phân giải đồng hồ DMM phòng lab ($\Delta U = 0{,}001\text{ V}$ ở thang $\le 2\text{ V}$ / $0{,}01\text{ V}$ ở thang $> 2\text{ V}$, $\Delta I = 0{,}001\text{ A}$, $\Delta l = 0{,}002\text{ m}$) để tính ra $\Delta R_{\text{tổng}}$ và $\Delta\rho$.
   - **Phương án B:** Chỉ trình bày sai số ngẫu nhiên $\Delta R_{\text{nn}}$ từ hồi quy tuyến tính và ghi chú rõ chưa có thông số cấp chính xác cụ thể của DMM.
3. **Giá trị điện trở suất đối chiếu lý thuyết ($\rho_{\text{lt}}$):**
   - Đồng ý dùng chuẩn sách giáo trình HUS: **Constantan $\rho_{\text{lt}} = 0{,}49\ \mu\Omega\cdot\text{m}$** và **Đồng thau (Messing) $\rho_{\text{lt}} = 0{,}070\text{–}0{,}080\ \mu\Omega\cdot\text{m}$** để tính sai số tỉ đối và biện luận (ảnh hưởng của điện trở tiếp xúc chốt cắm, dây nối và sự tăng nhẹ nhiệt độ khi dòng lớn)?
4. **Sơ đồ mạch 2D (1 mạch = 1 hình) & Mô phỏng 3D Bài 11:**
   - Vẽ tách riêng **2 sơ đồ mạch 2D** để học thuộc đi thi: Hình 1 (mạch đo 1 dây $l = 1\text{ m}$ cho khảo sát tiết diện $A$ & vật liệu) và Hình 2 (mạch ghép nối tiếp 2 dây Constantan $0{,}70\text{ mm}$ bằng dây cầu nối $25\text{ cm}$ cho $l = 2\text{ m}$).
   - Dựng 3D bám sát bộ thí nghiệm thật: Giá đế 6 dây điện trở kéo căng song song ($1{,}00;\, 0{,}70;\, 0{,}70;\, 0{,}50;\, 0{,}35\text{ mm}$ Constantan + $0{,}50\text{ mm}$ Đồng thau) + Nguồn DC $0\text{–}12\text{ V}$ có chiết áp xoay mịn + 02 đồng hồ vạn năng hiện số DMM (`DCV` Vôn kế & `DCA` Ampe kế) + hệ dây nối `CatmullRomCurve3 + TubeGeometry` tự chuyển đổi theo 3 thí nghiệm (Tiết diện / Chiều dài $2\text{ m}$ có cầu nối / Vật liệu).
