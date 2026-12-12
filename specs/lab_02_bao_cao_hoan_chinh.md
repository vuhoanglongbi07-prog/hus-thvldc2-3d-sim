> **Quy cách định dạng bản in / Word:** Phông chữ **Times New Roman**, cỡ chữ **16 pt**, giãn dòng $1{,}3\text{–}1{,}5$, lề trái $3\text{ cm}$, lề phải/trên/dưới $2\text{ cm}$, thống nhất dùng dấu phẩy (`,`) cho phần thập phân. *(Có thể mở bản trình bày sẵn kèm 3 đồ thị vector tại [lab_02_bao_cao_hoan_chinh.html](file:///C:/Users/Long/.gemini/antigravity/scratch/hus-thvldc2-3d-sim/specs/lab_02_bao_cao_hoan_chinh.html) hoặc tải file PDF trực tiếp trên web).*

---

**Họ và tên:** Vũ Hoàng Long &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Môn:** Thực hành Vật lý đại cương 2  
**MSV:** 25000741 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Mã lớp:** PHY2308 8 (Chiều T4)  
**Ngành:** Công Nghệ Bán Dẫn &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **GV hướng dẫn:** PGS.TS Trịnh Thị Loan  

# BÀI 2: HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ

| Nhận xét của giảng viên về công việc chuẩn bị | Nhận xét của giảng viên về công việc thực hành và xử lý số liệu |
| :--- | :--- |
| <br><br><br> | <br><br><br> |

---

## 1. Mục đích thí nghiệm
- Khảo sát hiện tượng cảm ứng điện từ xảy ra trong khung dây / cuộn cảm đặt trong từ trường biến thiên theo thời gian.
- Khảo sát định lượng sự phụ thuộc của biên độ suất điện động cảm ứng $U$ xuất hiện ở hai đầu cuộn cảm $N_1$ theo 3 thông số độc lập:
  - Tiết diện $A$ của cuộn cảm ($A_1 = 0{,}0025\text{ m}^2$, $A_2 = 0{,}0015\text{ m}^2$, $A_3 = 0{,}0010\text{ m}^2$).
  - Số vòng dây $N_1$ của cuộn cảm ($300$, $200$, $100\text{ vòng}$).
  - Tốc độ biến thiên dòng điện $\dfrac{dI}{dt}$ chạy qua cuộn Solenoid tạo từ trường ($I_{\max}$ thay đổi từ $0{,}1\text{ A}$ đến $1{,}0\text{ A}$).
- Đối chiếu các hệ số góc thực nghiệm thu được từ đồ thị với giá trị tính theo công thức lý thuyết và đánh giá nguyên nhân gây sai số.

---

## 2. Cơ sở lý thuyết
- **Định luật Faraday về cảm ứng điện từ:** Khi đặt một cuộn dây gồm $N_1$ vòng dây, tiết diện mỗi vòng là $A$, vuông góc với đường sức của một từ trường có cảm ứng từ $B(t)$ biến thiên theo thời gian, từ thông gửi qua cuộn dây là:
  $$\Phi = N_1 \cdot B \cdot A$$
  Khi $B(t)$ thay đổi theo thời gian, trong cuộn dây xuất hiện suất điện động cảm ứng:
  $$U = -\frac{d\Phi}{dt} = -N_1 \cdot A \cdot \frac{dB}{dt} \qquad (1)$$
- **Từ trường trong lòng cuộn Solenoid lõi không khí:** Cho dòng điện $I(t)$ biến thiên chạy qua cuộn Solenoid gồm $N_2 = 120\text{ vòng}$ quấn trên chiều dài $L = 0{,}41\text{ m}$ (đường kính $d = 0{,}12\text{ m}$). Coi gần đúng ống dây dài, cảm ứng từ trong lòng Solenoid là:
  $$B = \mu_0 \cdot \frac{N_2}{L} \cdot I \qquad (2)$$
  trong đó $\mu_0 = 4\pi \times 10^{-7}\ \dfrac{\text{V}\cdot\text{s}}{\text{A}\cdot\text{m}}$ là hằng số từ thẩm của chân không.
- **Phương trình suất điện động cảm ứng trong thí nghiệm:** Đặt cuộn cảm $N_1$ lọt vào vùng giữa lòng cuộn Solenoid $N_2$, thay $(2)$ vào $(1)$ ta được:
  $$U = -\mu_0 \cdot \frac{N_2}{L} \cdot A \cdot N_1 \cdot \frac{dI}{dt} \qquad (3)$$
- Phương trình $(3)$ cho thấy biên độ $U$ tỉ lệ thuận tuyến tính với từng biến $A$, $N_1$ và $\dfrac{dI}{dt}$ khi giữ hai biến còn lại không đổi. Hệ số góc lý thuyết của ba đường thẳng khảo sát lần lượt là:
  - Đường $U(A)$: $a_{\text{lt1}} = \mu_0 \cdot \dfrac{N_2}{L} \cdot N_1 \cdot \left|\dfrac{dI}{dt}\right|$
  - Đường $U(N_1)$: $a_{\text{lt2}} = \mu_0 \cdot \dfrac{N_2}{L} \cdot A \cdot \left|\dfrac{dI}{dt}\right|$
  - Đường $U\left(\dfrac{dI}{dt}\right)$: $a_{\text{lt3}} = \mu_0 \cdot \dfrac{N_2}{L} \cdot A \cdot N_1$

---

## 3. Dụng cụ và lắp đặt thí nghiệm

### 3.1. Bảng 1: Danh sách dụng cụ thí nghiệm
| STT | Tên dụng cụ / Thiết bị | Thông số chính | Số lượng |
| :---: | :--- | :--- | :---: |
| 1 | Bộ giao diện đo `Sensor-CASSY 2` | Đo tín hiệu kết nối máy tính | 01 |
| 2 | Bộ cấp nguồn điều khiển `Power-CASSY` | Phát dòng tam giác biến thiên tại chốt `U, I` | 01 |
| 3 | Phần mềm `CASSY Lab 2` & Máy tính | Thu thập và xử lý đồ thị | 01 |
| 4 | Hộp đo điện áp cỡ microvolt (`µV box`) | Cắm vào cổng `INPUT B` (`524040`) | 01 |
| 5 | Cuộn Solenoid lõi không khí | $L = 0{,}41\text{ m}$; $N_2 = 120\text{ vòng}$; $d = 120\text{ mm}$ | 01 |
| 6 | Giá đỡ mica đặt Solenoid | Cố định ống Solenoid trên bàn | 01 |
| 7 | Bộ 03 cuộn dây cảm ứng $N_1$ | $50\times 50\text{ mm}^2$ ($300/200/100\text{ vòng}$); $30\times 50$ và $20\times 50\text{ mm}^2$ ($300\text{ vòng}$) | 01 bộ |
| 8 | Dây nối $100\text{ cm}$ màu đỏ | Nối mạch kích từ & đo | 02 |
| 9 | Dây nối $100\text{ cm}$ màu xanh | Nối mạch kích từ & đo | 02 |

### 3.2. Sơ đồ lắp đặt và lưu ý thiết lập
1. Đặt cuộn Solenoid lên giá đỡ mica cho chắc chắn. Cắm 2 dây nối từ ngõ ra dòng của `Power-CASSY` vào hai chốt của cuộn Solenoid $N_2$ (mắc nối tiếp trong mạch cấp dòng).
2. Cắm hộp khuếch đại điện áp `µV box` vào cổng `INPUT B` trên `Sensor-CASSY 2`.
3. Chọn cuộn cảm ứng $N_1$ cần đo, đặt đồng trục vào chính giữa lòng Solenoid (vuông góc với đường sức từ trường) và nối hai đầu cuộn $N_1$ (với $N_1 = 300$, $200$ hoặc $100$ vòng) vào hai lỗ cắm của `µV box` (đo hiệu điện thế mạch hở nên mắc song song như Vôn kế).
4. Bật máy tính, mở phần mềm `CASSY Lab 2`, nạp bài `Induce.labx` (hoặc `P3.4.3.1-2: Induction in a variable magnetic field`). Kiểm tra `Window -> Show Settings` đảm bảo `Input B1` nhận `µV box, 524040` và `Power-CASSY` bật chế độ `Current I2`.
5. **Chuẩn hóa điểm 0 hộp `µV box`** trước khi đo (và kiểm tra lại khi đổi cuộn dây) để giảm độ lệch nền do nhiễu nhiệt và tiếp xúc chốt cắm.

---

## 4. Trình tự đo và số liệu thực nghiệm (Khóa cứng từ bản đo gốc)

### 4.1. Đo biên độ $U$ theo tiết diện $A$ (giữ $N_1 = 300\text{ vòng}$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$)
- Lần lượt đưa các cuộn có tiết diện $A = 0{,}0025\text{ m}^2$, $0{,}0015\text{ m}^2$, $0{,}0010\text{ m}^2$ (đều chọn $N_1 = 300\text{ vòng}$) vào giữa lòng Solenoid.
- Bấm `F9` ghi đường cong $I_2(t)$ và $U_{B1}(t)$ trong $5\text{ s}$. Dùng `Draw Mean` trên hai nửa chu kỳ âm/dương để lấy biên độ $U$ (giúp khử độ lệch điểm 0 của `µV box`).

**Bảng 2. Biên độ $U$ theo tiết diện $A$ của cuộn dây ($N_1 = 300\text{ vòng}$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$)**

| Tiết diện $A$ ($\text{m}^2$) | $U$ Lần 1 ($\text{mV}$) | $U$ Lần 2 ($\text{mV}$) | $U$ Lần 3 ($\text{mV}$) | $U_{\text{tb}}$ ($\text{mV}$) | Độ lệch chuẩn $s_U$ ($\text{mV}$) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $0{,}0025$ | $0{,}2525$ | $0{,}2500$ | $0{,}2455$ | $0{,}2493$ | $0{,}0035$ |
| $0{,}0015$ | $0{,}1480$ | $0{,}1470$ | $0{,}1450$ | $0{,}1467$ | $0{,}0015$ |
| $0{,}0010$ | $0{,}1000$ | $0{,}0985$ | $0{,}0995$ | $0{,}0993$ | $0{,}0008$ |

### 4.2. Đo biên độ $U$ theo số vòng dây $N_1$ (giữ $A = 0{,}0025\text{ m}^2$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$)
- Giữ nguyên cuộn $A = 0{,}0025\text{ m}^2$ ở giữa lòng Solenoid, đổi cặp chốt cắm trên cuộn để lần lượt lấy $N_1 = 300$, $200$ và $100\text{ vòng}$.

**Bảng 3. Biên độ $U$ theo số vòng dây $N_1$ của cuộn dây ($A = 0{,}0025\text{ m}^2$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$)**

| Số vòng $N_1$ ($\text{vòng}$) | $U$ Lần 1 ($\text{mV}$) | $U$ Lần 2 ($\text{mV}$) | $U$ Lần 3 ($\text{mV}$) | $U_{\text{tb}}$ ($\text{mV}$) | Độ lệch chuẩn $s_U$ ($\text{mV}$) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $300$ | $0{,}2505$ | $0{,}2485$ | $0{,}2450$ | $0{,}2480$ | $0{,}0028$ |
| $200$ | $0{,}1665$ | $0{,}1650$ | $0{,}1630$ | $0{,}1648$ | $0{,}0018$ |
| $100$ | $0{,}0840$ | $0{,}0840$ | $0{,}0833$ | $0{,}0838$ | $0{,}0004$ |

*(Ghi chú đối chiếu: Tại hàng $N_1 = 100\text{ vòng}$ lần 2, bản PDF báo cáo chốt giá trị $0{,}0840\text{ mV}$ cho $U_{\text{tb}} = 0{,}0838\text{ mV}$; trong file Excel xử lý nháp có ghi $0{,}08395\text{ mV}$ cho $U_{\text{tb}} = 0{,}08375\text{ mV}$. Cột $N_1$ được chuẩn hóa về đúng đơn vị `300; 200; 100 vòng` thay cho ký hiệu tắt `3; 2; 1` trên bảng nháp cũ).*

### 4.3. Đo biên độ $U$ và $dI/dt$ theo $I_{\max}$ (giữ $A = 0{,}0025\text{ m}^2$, $N_1 = 300\text{ vòng}$, $T = 2{,}0000\text{ s}$)
- Tăng dần $I_{\max}$ trên đồng hồ `Current Imax` từ $0{,}1\text{ A}$ đến $1{,}0\text{ A}$ (bước $0{,}1\text{ A}$). Dùng `Fit Function -> Best-fit Straight Line` trên đoạn thẳng $I(t)$ để đọc độ dốc $dI/dt$ và dùng `Draw Mean` đọc biên độ $U$.

**Bảng 4. Biên độ $U$ và tốc độ biến thiên $dI/dt$ theo $I_{\max}$ ($A = 0{,}0025\text{ m}^2$, $N_1 = 300\text{ vòng}$)**

| $I_{\max}$ ($\text{A}$) | $0{,}1000$ | $0{,}2000$ | $0{,}3000$ | $0{,}4000$ | $0{,}5000$ | $0{,}6000$ | $0{,}7000$ | $0{,}8000$ | $0{,}9000$ | $1{,}0000$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $dI/dt$ ($\text{A/s}$) | $0{,}1960$ | $0{,}3950$ | $0{,}5860$ | $0{,}7710$ | $0{,}9990$ | $1{,}1840$ | $1{,}3720$ | $1{,}5910$ | $1{,}8390$ | $1{,}9910$ |
| $U$ ($\text{mV}$) | $0{,}0490$ | $0{,}0988$ | $0{,}1505$ | $0{,}1995$ | $0{,}2480$ | $0{,}3040$ | $0{,}3500$ | $0{,}4070$ | $0{,}4480$ | $0{,}5051$ |

---

## 5. Xử lý số liệu, đồ thị và giải thích vật lý

### 5.1. Giải thích dạng đồ thị $U(t)$ theo $I(t)$ trên CASSY Lab 2
- Dòng điện qua Solenoid là sóng **tam giác** có chu kỳ $T = 2{,}0000\text{ s}$, biến thiên tuyến tính từ $-I_{\max}$ lên $+I_{\max}$ trong nửa chu kỳ $\Delta t = T/2 = 1{,}0000\text{ s}$, rồi giảm tuyến tính từ $+I_{\max}$ về $-I_{\max}$ trong nửa chu kỳ tiếp theo:
  $$\left|\frac{dI}{dt}\right| = \frac{I_{\max} - (-I_{\max})}{T/2} = \frac{4I_{\max}}{T} = \frac{4 \times 0{,}5000}{2{,}0000} = 1{,}0000\text{ A/s}$$
- Vì $U(t) = -\mu_0 \dfrac{N_2}{L} A N_1 \dfrac{dI}{dt}$:
  - Trong nửa chu kỳ $I(t)$ tăng đều ($\dfrac{dI}{dt} = +1{,}0000\text{ A/s}$ không đổi): $U(t) = -U_0$ là hằng số âm.
  - Trong nửa chu kỳ $I(t)$ giảm đều ($\dfrac{dI}{dt} = -1{,}0000\text{ A/s}$ không đổi): $U(t) = +U_0$ là hằng số dương.
- Do đó $U(t)$ có dạng **xung vuông** đối xứng qua trục thời gian, đổi dấu đúng tại các đỉnh của dòng tam giác $I(t)$. Trên ảnh chụp thực tế tại sườn đảo chiều có vát cạnh/làm tròn nhẹ và trễ rất nhỏ do độ tự cảm của cuộn dây và đáp ứng lọc thông thấp của bộ khuếch đại `µV box`.

### 5.2. Xử lý hồi quy tuyến tính và tính sai số cho 3 đồ thị
Dùng phương pháp bình phương tối thiểu $y = ax + b$ và sai số chuẩn của độ dốc $s_a = \sqrt{\dfrac{\sum (y_i - \hat{y}_i)^2}{(n - 2)\sum (x_i - \bar{x})^2}}$:

1. **Đồ thị 1 — $U_{\text{tb}}$ theo tiết diện $A$ (Bảng 2, $n = 3$):**
   - Phương trình hồi quy: $U_{\text{tb}} = 100{,}381\,A - 0{,}0022\ (\text{mV})$, hệ số xác định $R^2 = 0{,}9996$.
   - Hệ số góc thực nghiệm ($1\sigma$): $a_{\text{tn1}} = (100{,}4 \pm 2{,}0)\text{ mV/m}^2$ ($s_{a1} = 1{,}979\text{ mV/m}^2$).
   - Hệ số góc lý thuyết (chuẩn $\dfrac{dI}{dt} = 1{,}0000\text{ A/s}$):
     $$a_{\text{lt1}} = 1000 \cdot \mu_0 \cdot \frac{N_2}{L} \cdot N_1 \cdot \left|\frac{dI}{dt}\right| = 1000 \times 4\pi \times 10^{-7} \times \frac{120}{0{,}41} \times 300 \times 1{,}0000 = 110{,}34\text{ mV/m}^2$$
     *(Đối chiếu với giá trị đo $\dfrac{dI}{dt} = 0{,}9990\text{ A/s}$ ở Bảng 4 cho $a_{\text{lt1}} = 110{,}23\text{ mV/m}^2$).*
   - Độ lệch tương đối so với lý thuyết: $\delta_1 = \dfrac{|110{,}34 - 100{,}38|}{110{,}34} \times 100\% = 9{,}02\%$ *(hoặc $8{,}93\%$ khi đối chiếu với $0{,}9990\text{ A/s}$)*.

2. **Đồ thị 2 — $U_{\text{tb}}$ theo số vòng dây $N_1$ (Bảng 3, $n = 3$, trục $N_1 = 100; 200; 300\text{ vòng}$):**
   - Phương trình hồi quy: $U_{\text{tb}} = 0{,}0008212\,N_1 + 0{,}0013\ (\text{mV})$, hệ số xác định $R^2 = 0{,}99995$.
   - Hệ số góc thực nghiệm ($1\sigma$): $a_{\text{tn2}} = (0{,}000821 \pm 0{,}000006)\text{ mV/vòng} = (0{,}821 \pm 0{,}006)\ \mu\text{V/vòng}$.
   - Hệ số góc lý thuyết (chuẩn $\dfrac{dI}{dt} = 1{,}0000\text{ A/s}$):
     $$a_{\text{lt2}} = 1000 \cdot \mu_0 \cdot \frac{N_2}{L} \cdot A \cdot \left|\frac{dI}{dt}\right| = 1000 \times 4\pi \times 10^{-7} \times \frac{120}{0{,}41} \times 0{,}0025 \times 1{,}0000 = 0{,}0009195\text{ mV/vòng} = 0{,}9195\ \mu\text{V/vòng}$$
     *(Đối chiếu với giá trị đo $\dfrac{dI}{dt} = 0{,}9990\text{ A/s}$ cho $0{,}9186\ \mu\text{V/vòng}$)*.
   - Độ lệch tương đối so với lý thuyết: $\delta_2 = \dfrac{|0{,}9195 - 0{,}8212|}{0{,}9195} \times 100\% = 10{,}69\%$ *(hoặc $10{,}60\%$ khi đối chiếu với $0{,}9990\text{ A/s}$)*.

3. **Đồ thị 3 — $U$ theo tốc độ biến thiên $\dfrac{dI}{dt}$ (Bảng 4, $n = 10$):**
   - Phương trình hồi quy: $U = 0{,}2503\,\left(\dfrac{dI}{dt}\right) + 0{,}0025\ (\text{mV})$, hệ số xác định $R^2 = 0{,}9982$.
   - Hệ số góc thực nghiệm:
     - Theo $1\sigma$: $a_{\text{tn3}} = (0{,}250 \pm 0{,}004)\text{ mV/(A/s)}$ ($s_{a3} = 0{,}0037\text{ mV/(A/s)}$).
     - Theo khoảng tin cậy $95\%$ ($n - 2 = 8$, $t_{0{,}95;8} = 2{,}306$): $a_{\text{tn3}} = (0{,}250 \pm 0{,}009)\text{ mV/(A/s)}$.
   - Hệ số góc lý thuyết:
     $$a_{\text{lt3}} = 1000 \cdot \mu_0 \cdot \frac{N_2}{L} \cdot A \cdot N_1 = 1000 \times 4\pi \times 10^{-7} \times \frac{120}{0{,}41} \times 0{,}0025 \times 300 = 0{,}2758\text{ mV/(A/s)}$$
   - Độ lệch tương đối so với lý thuyết: $\delta_3 = \dfrac{|0{,}2758 - 0{,}2503|}{0{,}2758} \times 100\% = 9{,}25\%$.

### 5.3. Bảng 5: Tổng hợp và so sánh hệ số góc của 3 đường thẳng
| Chỉ số so sánh | Đường $U(A)$ ($\text{mV/m}^2$) | Đường $U(N_1)$ ($\text{mV/vòng}$) | Đường $U(dI/dt)$ ($\text{mV/(A/s)}$) |
| :--- | :---: | :---: | :---: |
| **Hệ số góc thực nghiệm** | $100{,}4 \pm 2{,}0$ | $0{,}000821 \pm 0{,}000006$ | $0{,}250 \pm 0{,}004$ ($1\sigma$) / $\pm 0{,}009$ ($95\%$) |
| **Hệ số góc lý thuyết** *(với $dI/dt = 1{,}0000\text{ A/s}$)* | $110{,}34$ *(hoặc $110{,}23$ tại $0{,}9990$)* | $0{,}0009195$ *(hoặc $0{,}0009186$)* | $0{,}2758$ |
| **Độ lệch tương đối (%)** | $9{,}02\%$ *(hoặc $8{,}93\%$)* | $10{,}69\%$ *(hoặc $10{,}60\%$)* | $9{,}25\%$ |

---

## 6. Nhận xét, biện luận vật lý và hướng dẫn chỉnh đồ thị
- **Kết luận định luật:** Cả ba đồ thị đều có hệ số xác định rất cao ($R^2 \ge 0{,}9982$), khẳng định $U$ tỉ lệ thuận bậc nhất với tiết diện $A$, số vòng $N_1$ và tốc độ biến thiên dòng $\dfrac{dI}{dt}$ đúng theo định luật Faraday.
- **Nguyên nhân hệ số góc thực nghiệm luôn nhỏ hơn lý thuyết khoảng $9\text{–}11\%$:**
  1. **Solenoid có chiều dài hữu hạn ($L = 0{,}41\text{ m}$, $d = 0{,}12\text{ m}$):** Công thức $(2)$ coi ống dây dài vô hạn, còn thực tế ngay tại tâm ống dây hữu hạn cảm ứng từ bị giảm theo hệ số hình học $k = \dfrac{L}{\sqrt{L^2 + d^2}} = \dfrac{0{,}41}{\sqrt{0{,}41^2 + 0{,}12^2}} = 0{,}9597$ (hụt sẵn $4{,}03\%$), và càng hụt thêm ở hai mép cuộn cảm ứng $N_1$ có chiều dài hữu hạn $50\text{ mm}$. Nếu hiệu chỉnh hệ số hữu hạn này, $a_{\text{lt3, hiệu chỉnh}} = 0{,}2758 \times 0{,}9597 = 0{,}2647\text{ mV/(A/s)}$, độ lệch thực nghiệm chỉ còn $5{,}45\%$.
  2. **Sai số định vị góc & vị trí cuộn cảm ứng:** Cuộn $N_1$ đặt lệch nhẹ khỏi trục tâm hoặc hơi nghiêng một góc $\theta$ làm từ thông giảm theo $\cos\theta$.
  3. **Nhiễu và sụt áp trên hộp đo `µV box`:** Tín hiệu cảm ứng rất nhỏ (chỉ khoảng $0{,}05\text{–}0{,}50\text{ mV}$) nên chịu ảnh hưởng của điện trở tiếp xúc chốt cắm, độ trôi điểm 0 của `µV box` và thao tác chọn vùng chuột `Draw Mean` / `Best-fit Straight Line` trên `CASSY Lab 2`.
- **Lưu ý chỉnh 3 đồ thị & ảnh chụp màn hình trước khi nộp bản Word:**
  - Bản HTML/PDF kèm theo đã vẽ lại trọn vẹn 3 đồ thị SVG chuẩn (dấu phẩy thập phân, trục hoành Đồ thị 2 đúng `100; 200; 300 vòng`, chú giải tách biệt điểm đo và đường hồi quy).
  - Nếu bạn giữ 5 ảnh chụp màn hình `CASSY Lab 2` trong bản Word, hãy cắt gọn viền màn hình ngoài, xoay thẳng trục và thêm chú thích 1 dòng dưới mỗi ảnh nêu rõ đường tam giác $I_2(t)$, đường xung vuông $U_{B1}(t)$ và giá trị `Draw Mean`.
