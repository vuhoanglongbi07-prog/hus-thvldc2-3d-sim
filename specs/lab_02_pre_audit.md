# KIỂM TOÁN, ĐỐI CHIẾU CHÉO & DỰ THẢO SỬA BÁO CÁO — BÀI 2: HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ (`lab_02`)

- **Sinh viên:** Vũ Hoàng Long — **MSV:** `25000741` — **Ngành:** Công Nghệ Bán Dẫn
- **Học phần:** Thực hành Vật lý đại cương 2 (`PHY2308 8`, Chiều T4) — **GV hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Định dạng chuẩn bản hoàn chỉnh sẽ xuất:** Phông chữ **Times New Roman, cỡ chữ 16**, dấu phẩy (`,`) cho phần thập phân.

---

## 1. Phân loại các file nguồn trong folder Bài 2

| Tên file | Phân loại | Ghi chú sử dụng |
| :--- | :--- | :--- |
| `Bài 2_THVL2.pdf` | **Báo cáo thực hành của sinh viên** (19 trang) | Nguồn chính khóa cứng số liệu đo gốc (Bảng 2, Bảng 3, Bảng 4) và ảnh màn hình CASSY Lab 2. |
| `Bai 2_do thi.xlsx` | **Bảng tính Excel xử lý số liệu & vẽ 3 đồ thị** (`Xử lý số liệu Bài 2`, 3 biểu đồ Scatter) | Trùng số liệu gốc với PDF nhưng có 1 ô sai khác nhẹ ở Bảng 3 (`0,08395` so với `0,0840` trong PDF) và bị lỗi chia đơn vị/tính nhầm ở Bảng 3 & Bảng 5. |
| `Bài 2_ hiện tượng cảm ứng từ.pdf` | **Sách hướng dẫn thí nghiệm HUS** (trang 89–96, kèm ghi chú viết tay của lớp/GV) | Chuẩn lý thuyết, bảng dụng cụ, quy trình cài đặt `CASSY Lab 2`, sơ đồ mắc dây Hình 1 và các lưu ý thực hành quan trọng (*chuẩn hóa 0, Vôn kế //, Ampe kế nối tiếp, "Tại sao nó méo? Tại sao nó trễ?"*). |
| `Screenshot 2026-11-27 201724.png` | **Ảnh chụp bàn thí nghiệm thực tế Bài 2** | Chuẩn bố cục 3D: màn hình PC Acer chạy CASSY Lab 2, cặp thiết bị LEYBOLD **Sensor-CASSY 2** + **Power-CASSY** + hộp **µV box**, cuộn Solenoid dây đồng trên giá đỡ mica trong suốt, 2 cuộn cảm ứng vỏ đỏ nằm trên bàn và 1 cuộn đang lồng trong lòng Solenoid, adapter nguồn đen cắm ổ điện tường phía sau. |

---

## 2. Sàng lọc & đối chiếu chéo (Báo cáo – Excel – Sách HUS – Ảnh thực tế)

### 2.1. Các điểm đã làm tốt
- Đọc và ghi đủ 3 bảng số liệu thực nghiệm kiểm soát từng biến độc lập: Bảng 2 (theo tiết diện $A$, 3 lần lặp), Bảng 3 (theo số vòng $N_1$, 3 lần lặp), Bảng 4 (theo $dI/dt$, 10 mức $I_{\max}$ từ $0{,}1\text{ A}$ đến $1{,}0\text{ A}$).
- Ảnh màn hình CASSY Lab 2 lưu lại rõ cả dạng sóng $I(t)$ tam giác và xung vuông $U_{B1}(t)$ cho từng mức $A$ và $N_1$, kèm phép đo `Draw Mean` cho kết quả đối chiếu ($0{,}252 \pm 0{,}013\text{ mV}$; $0{,}0885 \pm 0{,}0028\text{ mV}$).
- Đã có giải thích định tính đúng lý do đồ thị $U(t)$ có dạng xung vuông khi $I(t)$ biến thiên tuyến tính theo dạng tam giác.

### 2.2. Các lỗi nghiêm trọng & chỗ dễ bị vặn khi thi vấn đáp (bắt buộc sửa)

1. **Lỗi đơn vị & tính nhầm ở Bảng 3, Đồ thị 2 và Bảng 5 (dễ bị gạch bài nhất):**
   - Trong `Bai 2_do thi.xlsx` và `Bài 2_THVL2.pdf`, cột số vòng $N_1$ của Bảng 3 bị gõ là `3, 2, 1` thay vì `300, 200, 100` vòng. Vì vậy Excel tính ra hệ số góc thực nghiệm là `0,0821` (thực chất là **`0,0821 mV / (100 vòng)`**, tức **`0,0008212 mV/vòng`**), nhưng lại gán nhãn là `0,0821 mV/vòng`.
   - Khi tính hệ số góc lý thuyết ở trang 17, bản gốc tính đúng $a_{\text{lt2}} = 0{,}0919\text{ mV/vòng}$, rồi mở ngoặc viết *"Nếu tính quy đổi đơn vị theo trăm vòng thu được 0,0821 mV/vòng"* và điền vào Bảng 5: Lý thuyết = `0,0821 (hoặc 0,0919)`, độ lệch = **`0,00%`**! Thực chất `0,0821` là con số thực nghiệm bị gán nhầm vào ô lý thuyết, nên độ lệch `0,00%` là **sai hoàn toàn**.
   - **Sửa chuẩn:** Khóa nguyên 3 giá trị đo $U$ trong Bảng 3; đổi trục $N_1$ về đúng `300; 200; 100 vòng` (hoặc ghi rõ đơn vị `× 100 vòng`). Khi quy về đúng đơn vị `mV/vòng`:
     - Thực nghiệm: $a_{\text{tn2}} = (0{,}000821 \pm 0{,}000006)\text{ mV/vòng} = (0{,}821 \pm 0{,}006)\ \mu\text{V/vòng}$ ($R^2 = 0{,}99995$).
     - Lý thuyết: $a_{\text{lt2}} = 0{,}9195\ \mu\text{V/vòng}$ (với $dI/dt = 1{,}000\text{ A/s}$) hoặc $0{,}9186\ \mu\text{V/vòng}$ (với $(dI/dt)_{\text{tb}} = 0{,}9990\text{ A/s}$).
     - Độ lệch tương đối thực tế là **$10{,}69\%$** (hoặc **$10{,}60\%$**), khớp đồng bộ với mức lệch ~$9\text{–}11\%$ ở Bảng 2 và Bảng 4.

2. **Chưa giải thích công thức $dI/dt = 4 I_{\max}/T$ khi tính hệ số góc lý thuyết:**
   - Trong báo cáo gốc ghi $I_{\max} = 0{,}5\text{ A}$, $T = 2{,}0\text{ s}$ rồi nhảy thẳng sang $(dI/dt)_{\text{tb}} \approx 0{,}9990\text{ A/s}$. Khi vấn đáp giáo viên rất hay vặn: *"Tại sao $I_{\max} = 0{,}5\text{ A}$, $T = 2\text{ s}$ mà $dI/dt$ lại xấp xỉ $1\text{ A/s}$ chứ không phải $0{,}25$ hay $0{,}5$?"*
   - **Giải thích chuẩn:** Dòng tam giác biến thiên từ $-I_{\max}$ lên $+I_{\max}$ (độ biến thiên $\Delta I = 2I_{\max}$) trong nửa chu kỳ $\Delta t = T/2$, nên:
     $$\left|\frac{dI}{dt}\right| = \frac{2I_{\max}}{T/2} = \frac{4I_{\max}}{T} = \frac{4 \times 0{,}5000}{2{,}0000} = 1{,}0000\text{ A/s}$$
     Giá trị $0{,}9990\text{ A/s}$ ở Bảng 4 là tốc độ biến thiên đo trực tiếp bằng `Best-fit Straight Line` trên đồ thị $I(t)$ ở mức $I_{\max} = 0{,}5\text{ A}$.

3. **Thiếu phần tính sai số phép đo (sai số lặp & sai số hồi quy độ dốc) và chữ số có nghĩa chưa đồng nhất:**
   - Bảng 2 và Bảng 3 mới ghi $U_{\text{tb}}$ mà chưa ghi sai số ngẫu nhiên $\Delta U_{\text{ng}} = s_{\bar{U}} = s/\sqrt{3}$ (hoặc theo khoảng tin cậy) và độ lệch chuẩn độ dốc $s_a$ từ hồi quy tuyến tính.
   - Bảng 2 trang 7 chỉ điền $I_{\max} = 0{,}5000\text{ A}$ và $T = 2{,}0000\text{ s}$ ở hàng đầu, nhưng thực chất hai thông số này giữ cố định cho cả 3 hàng (và cả Bảng 3). Cần ghi rõ trong chú thích/bảng.

4. **Lỗi chính tả, ký tự lỗi, thiếu mục lắp đặt & giọng văn AI trong `Bài 2_THVL2.pdf`:**
   - Trang 2 viết sai thuật ngữ: **`cảm ứng điện tử`** (2 chỗ ở mục 1 và 2.1) $\rightarrow$ sửa thành **`cảm ứng điện từ`**.
   - Trang 6 gõ nhầm: **`cơ microVolt`** $\rightarrow$ sửa thành **`cỡ microVolt`**.
   - Trang 14 viết nhầm: *"vẽ được **2 đồ thị** sau"* trong khi bên dưới có **3 đồ thị** $\rightarrow$ sửa thành **`3 đồ thị`**.
   - Trang 14 có hai dấu chấm đầu dòng rỗng thừa ở công thức và đoạn giải thích.
   - Trang 18 bị sót mã LaTeX thô chưa biên dịch: **`$10\%$`**.
   - Trang 2, 4, 5 có những câu chuyển ý khuôn mẫu sáo rỗng (*"Để hiện thực hóa...", "Đánh giá Bản chất Vật lý & Ý nghĩa Thực nghiệm..."*) $\rightarrow$ viết lại tự nhiên, gọn thẳng kiểu báo cáo sinh viên HUS.
   - **Thiếu toàn bộ Mục 3.2 (Sơ đồ mắc mạch & Các bước lắp đặt)** và **Mục 3.3 (Các bước cài đặt CASSY Lab 2 & quy trình đo thực tế)**, đồng thời chưa giải thích ghi chú viết tay của giáo viên: *chuẩn hóa 0 hộp µV box, Vôn kế mắc song song, Ampe kế mắc nối tiếp, tại sao xung vuông $U(t)$ bị méo/vát cạnh và trễ nhẹ so với đỉnh tam giác $I(t)$*, và hiệu ứng **solenoid dài hữu hạn** ($k = L/\sqrt{L^2+d^2} = 0{,}41/\sqrt{0{,}41^2+0{,}12^2} = 0{,}9597$, làm từ trường tại tâm giảm sẵn $4{,}03\%$ so với công thức ống dây dài vô hạn).

5. **Lưu ý lỗi của sách hướng dẫn HUS (`Bài 2_ hiện tượng cảm ứng từ.pdf`):**
   - Trang 95 sách HUS ghi tiêu đề cột Bảng 4 là **`U (V)`**, nhưng thực tế các bảng 2, 3 và hộp đo `µV box` trên CASSY Lab 2 đều trả về đơn vị **`mV`** (báo cáo của sinh viên đã đổi đúng sang `U (mV)`).
   - Trang 96 sách HUS ghi Bảng 3 *"Biên độ U theo tiết diện $N_1$"* là lỗi đánh máy (đúng là **số vòng dây $N_1$**).

---

## 3. Bộ số liệu gốc khóa cứng & Kết quả tính toán kiểm chứng

### Bảng 2: Biên độ $U$ theo tiết diện $A$ ($N_1 = 300\text{ vòng}$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$)
| $A\ (\text{m}^2)$ | $U_1\ (\text{mV})$ | $U_2\ (\text{mV})$ | $U_3\ (\text{mV})$ | $U_{\text{tb}}\ (\text{mV})$ *(làm tròn 4 số)* | Độ lệch chuẩn $s_U\ (\text{mV})$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0{,}0025$ | $0{,}2525$ | $0{,}2500$ | $0{,}2455$ | $0{,}2493$ ($0{,}249333$) | $0{,}0035$ |
| $0{,}0015$ | $0{,}1480$ | $0{,}1470$ | $0{,}1450$ | $0{,}1467$ ($0{,}146667$) | $0{,}0015$ |
| $0{,}0010$ | $0{,}1000$ | $0{,}0985$ | $0{,}0995$ | $0{,}0993$ ($0{,}099333$) | $0{,}0008$ |

- **Hồi quy tuyến tính $U_{\text{tb}}(A) = a_1 A + b_1$:**
  - $a_{\text{tn1}} = 100{,}381\text{ mV/m}^2$, độ lệch chuẩn độ dốc $s_{a1} = 1{,}979\text{ mV/m}^2$, $b_1 = -0{,}0022\text{ mV}$, $R^2 = 0{,}9996$.
  - Kết quả viết gọn ($1\sigma$): $a_{\text{tn1}} = (100{,}4 \pm 2{,}0)\text{ mV/m}^2$.
  - Lý thuyết: $a_{\text{lt1}} = 110{,}34\text{ mV/m}^2$ (với $dI/dt = 1{,}000\text{ A/s}$) hoặc $110{,}23\text{ mV/m}^2$ (với $0{,}9990\text{ A/s}$) $\Rightarrow$ Độ lệch: **$9{,}02\%$** (hoặc **$8{,}93\%$**).

### Bảng 3: Biên độ $U$ theo số vòng dây $N_1$ ($A = 0{,}0025\text{ m}^2$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$)
| $N_1$ *(vòng)* | $U_1\ (\text{mV})$ | $U_2\ (\text{mV})$ | $U_3\ (\text{mV})$ *(PDF / Excel)* | $U_{\text{tb}}\ (\text{mV})$ *(PDF / Excel)* | Độ lệch chuẩn $s_U\ (\text{mV})$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $300$ | $0{,}2505$ | $0{,}2485$ | $0{,}2450$ | $0{,}2480$ | $0{,}0028$ |
| $200$ | $0{,}1665$ | $0{,}1650$ | $0{,}1630$ | $0{,}1648$ | $0{,}0018$ |
| $100$ | $0{,}0840$ | $0{,}0840$ / $0{,}08395$ | $0{,}0833$ | $0{,}0838$ / $0{,}08375$ | $0{,}0004$ |

- **Hồi quy tuyến tính $U_{\text{tb}}(N_1) = a_2 N_1 + b_2$ (theo đơn vị chuẩn `vòng`):**
  - Theo PDF ($0{,}0840$): $a_{\text{tn2}} = 0{,}0008212\text{ mV/vòng}$, $s_{a2} = 0{,}0000061\text{ mV/vòng}$, $R^2 = 0{,}99995$ $\Rightarrow$ $a_{\text{tn2}} = (0{,}821 \pm 0{,}006)\ \mu\text{V/vòng}$.
  - Theo Excel ($0{,}08395$): $a_{\text{tn2}} = 0{,}0008213\text{ mV/vòng}$, $s_{a2} = 0{,}0000060\text{ mV/vòng}$, $R^2 = 0{,}99995$.
  - Lý thuyết: $a_{\text{lt2}} = 0{,}9195\ \mu\text{V/vòng}$ (với $dI/dt = 1{,}000\text{ A/s}$) hoặc $0{,}9186\ \mu\text{V/vòng}$ (với $0{,}9990\text{ A/s}$) $\Rightarrow$ Độ lệch: **$10{,}69\%$** (hoặc **$10{,}60\%$**).

### Bảng 4: Biên độ $U$ và $dI/dt$ theo $I_{\max}$ ($A = 0{,}0025\text{ m}^2$, $N_1 = 300\text{ vòng}$)
| $I_{\max}\ (\text{A})$ | $0{,}1000$ | $0{,}2000$ | $0{,}3000$ | $0{,}4000$ | $0{,}5000$ | $0{,}6000$ | $0{,}7000$ | $0{,}8000$ | $0{,}9000$ | $1{,}0000$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $dI/dt\ (\text{A/s})$ | $0{,}1960$ | $0{,}3950$ | $0{,}5860$ | $0{,}7710$ | $0{,}9990$ | $1{,}1840$ | $1{,}3720$ | $1{,}5910$ | $1{,}8390$ | $1{,}9910$ |
| $U\ (\text{mV})$ | $0{,}0490$ | $0{,}0988$ | $0{,}1505$ | $0{,}1995$ | $0{,}2480$ | $0{,}3040$ | $0{,}3500$ | $0{,}4070$ | $0{,}4480$ | $0{,}5051$ |

- **Hồi quy tuyến tính $U(dI/dt) = a_3 (dI/dt) + b_3$:**
  - $a_{\text{tn3}} = 0{,}2503\text{ mV/(A/s)}$, $s_{a3} = 0{,}0037\text{ mV/(A/s)}$, $b_3 = +0{,}0025\text{ mV}$, $R^2 = 0{,}9982$.
  - Kết quả ($1\sigma$): $a_{\text{tn3}} = (0{,}250 \pm 0{,}004)\text{ mV/(A/s)}$; khoảng tin cậy $95\%$ ($t_{0{,}95;8} = 2{,}306$): $(0{,}250 \pm 0{,}009)\text{ mV/(A/s)}$.
  - Lý thuyết: $a_{\text{lt3}} = 0{,}2758\text{ mV/(A/s)}$ $\Rightarrow$ Độ lệch: **$9{,}25\%$**. *(Nếu tính thêm hệ số suy giảm tại tâm Solenoid dài hữu hạn $k = L/\sqrt{L^2+d^2} = 0{,}9597$ thì $a_{\text{lt3, hiệu chỉnh}} = 0{,}2647\text{ mV/(A/s)}$, độ lệch chỉ còn **$5{,}45\%$**.)*

---

## 4. Điểm cần chỉnh trên 3 đồ thị (trong Excel & PDF)

1. **Cả 3 đồ thị (Đồ thị 1, 2, 3):**
   - Trong Excel đang dùng **dấu chấm thập phân** (`.`) trên trục và phương trình (`y = 100.38x - 0.0022`, `R² = 0.9996`), cần thống nhất dấu phẩy (`,`) nếu đồng bộ bản Word tiếng Việt; đồng thời thêm **chú giải (Legend)** phân biệt *Điểm đo thực nghiệm* và *Đường hồi quy tuyến tính*.
   - Tiêu đề Đồ thị 1 và 2 nên bỏ phần viết tắt lặp ngoặc đơn (`Đồ thị 1: Sự phụ thuộc của biên độ suất điện động cảm ứng U theo tiết diện A`).
2. **Riêng Đồ thị 2 (`U theo N1`):**
   - **Bắt buộc sửa trục hoành:** hiện đang vẽ `N1 = 1; 2; 3`, cần sửa thành **`100; 200; 300 vòng`** để phương trình hồi quy trên hình hiển thị đúng $y = 0{,}000821x + 0{,}0013$ (`mV/vòng`) khớp với Bảng 5 (tránh bị giáo viên hỏi vặn sao đồ thị ra `0,0821` còn lý thuyết ra `0,0919`).
3. **Các ảnh chụp màn hình CASSY Lab 2 (trang 9–13 PDF):**
   - Là ảnh chụp thật màn hình máy tính bị nghiêng góc và chói nhẹ; nếu giữ làm minh họa trong báo cáo thì nên **cắt viền đen ngoài màn hình, xoay thẳng trục** và bổ sung **1 dòng chú thích** dưới mỗi ảnh (ghi rõ đường răng cưa là dòng $I_2(t)$ dạng tam giác, đường xung vuông đỏ là $U_{B1}(t)$ và con số đọc từ `Draw Mean`). *(Bản PDF/HTML hoàn chỉnh xuất ở Bước 2 sẽ tự vẽ lại 3 đồ thị chuẩn SVG, còn 5 ảnh chụp CASSY Lab 2 nếu bạn cần ghép vào bản Word thì tự cắt thẳng lại theo danh sách này).*

---

## 5. [HỎI XÁC NHẬN SỐ LIỆU]

1. **Chênh lệch 1 ô ở Bảng 3 ($N_1 = 100\text{ vòng}$, lần 2):**
   - File `Bai 2_do thi.xlsx` ghi `0,08395 mV` (cho $U_{\text{tb}} = 0{,}08375\text{ mV}$), còn `Bài 2_THVL2.pdf` ghi `0,0840 mV` (cho $U_{\text{tb}} = 0{,}0838\text{ mV}$).
   - **Đề xuất:** Giữ `0,0840 mV` theo đúng báo cáo PDF chính thức (chú thích thêm giá trị chưa làm tròn `0,08395 mV` từ file Excel) hay lấy `0,08395 mV` làm gốc?
2. **Sửa trục số vòng dây $N_1$ ở Bảng 3 & Đồ thị 2 (`3; 2; 1` $\rightarrow$ `300; 200; 100 vòng`):**
   - Trong báo cáo PDF và file Excel gốc đang gõ `3; 2; 1` (tức tính theo đơn vị trăm vòng), dẫn tới Bảng 5 bị lệch đơn vị và ghi nhầm sai số `0,00%`.
   - **Đề xuất:** Giữ nguyên toàn bộ số đo $U$, sửa lại nhãn/giá trị cột $N_1$ về đúng `300; 200; 100 vòng` (tức hệ số góc $a_{\text{tn2}} = 0{,}000821\text{ mV/vòng}$, độ lệch $10{,}69\%$ / $10{,}60\%$) để khớp hoàn toàn với sách hướng dẫn và phương trình (3)?
3. **Giá trị $(dI/dt)_{\text{tb}}$ dùng tính lý thuyết ở Bảng 2 & Bảng 3:**
   - Với thiết lập $I_{\max} = 0{,}5000\text{ A}, T = 2{,}0000\text{ s}$, giá trị lý thuyết của $dI/dt = 4I_{\max}/T = 1{,}0000\text{ A/s}$ (cho $a_{\text{lt1}} = 110{,}34\text{ mV/m}^2$, $a_{\text{lt2}} = 0{,}9195\ \mu\text{V/vòng}$), còn giá trị đo `Best-fit` trong Bảng 4 tại $I_{\max} = 0{,}5\text{ A}$ là `0,9990 A/s` (cho $110{,}23$ và $0{,}9186$).
   - **Đề xuất:** Dùng $1{,}0000\text{ A/s}$ làm chuẩn lý thuyết chính thức và mở ngoặc đối chiếu thêm con số $0{,}9990\text{ A/s}$ như trong bản thảo?

---

## 6. Ghi chú bám ảnh thực tế cho mô phỏng 3D Bài 2 (`Screenshot 2026-11-27 201724.png`)
- **Trái bàn:** Bộ PC + màn hình Acer hiển thị phần mềm `CASSY Lab 2` (bảng số liệu bên trái, đồ thị tam giác $I_2(t)$ + xung vuông $U_{B1}(t)$ bên phải, khung đồng hồ `Current I_max`) + bàn phím đen.
- **Giữa-phải bàn:** Cặp modul **LEYBOLD Sensor-CASSY 2** (trái, gắn **hộp µV box** ở cổng `INPUT B` trên mặt) ghép sát **Power-CASSY** (phải, cấp dòng đầu ra `U, I`), phía sau có adapter đen cắm vào ổ điện tường màu trắng.
- **Phải bàn:** Cuộn **Solenoid** lõi không khí đường kính lớn ($d = 120\text{ mm}$, $L = 0{,}41\text{ m}$, $N_2 = 120\text{ vòng}$) quấn dây đồng đặt nghiêng/ngang trên **giá đỡ mica trong suốt**; phía trước trên mặt bàn đặt **2 cuộn cảm ứng vỏ đỏ** ($A_2 = 30\times 50\text{ mm}^2$, $A_3 = 20\times 50\text{ mm}^2$) còn 1 cuộn đang lồng bên trong lòng Solenoid; 2 dây nối đỏ + 2 dây nối xanh/đen nối từ `Power-CASSY` tới Solenoid và từ cuộn $N_1$ về hộp `µV box`.
