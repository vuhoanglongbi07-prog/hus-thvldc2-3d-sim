# BÁO CÁO THỰC HÀNH VẬT LÝ ĐẠI CƯƠNG 2 — BÀI 6
## DAO ĐỘNG KÝ ĐIỆN TỬ VÀ MỘT SỐ ỨNG DỤNG

**Định dạng chuẩn:** Times New Roman, cỡ chữ 16pt — Công thức toán–vật lý LaTeX chuẩn sách giáo trình — Hệ thống Thực hành Vật lý Đại cương 2 (ĐHKHTN - ĐHQGHN / HUS).

---

## 1. MỤC ĐÍCH THÍ NGHIỆM

1. Tìm hiểu cấu tạo, nguyên lý hoạt động của ống phóng điện tử (OPĐT) và các nút điều khiển cơ bản trên dao động ký điện tử hai kênh (`CH1`, `CH2`, `TIME/DIV`, `VOLTS/DIV`, `CAL/VAR`, `X–Y`, `EXT BLANKING`).
2. Thực hành hiệu chỉnh thang thời gian bằng xung vuông chuẩn `PROBE ADJ` ($1\text{ kHz}$), xác định hệ số hiệu chỉnh $\alpha_x$.
3. Sử dụng dao động ký để đo biên độ $U_0$, chu kỳ $T$ và tần số $f$ của điện áp xoay chiều bằng ba phương pháp độc lập: **quét thời gian ($Y - t$)**, **hình Lissajous ($X - Y$)** và **đếm vết chốt Z (`EXT BLANKING`)**, sau đó so sánh độ tin cậy và đánh giá sai số.

---

## 2. CƠ SỞ LÝ THUYẾT & SƠ ĐỒ MẠCH ĐIỆN HỌC THUỘC

### 2.1. Cấu tạo ống phóng điện tử & Hệ thức đo trên dao động ký

Ống phóng điện tử gồm súng phóng điện tử (Catốt $K$, lưới điều khiển $G$, các Anốt gia tốc – hội tụ $A_1, A_2$), hai cặp bản cực làm lệch $Y_1, Y_2$ (theo phương đứng) và $X_1, X_2$ (theo phương ngang), cùng màn huỳnh quang $E$.

- **Đo biên độ điện áp tín hiệu ($U_0$):**

$$
U_0 = m_y \cdot K_y \cdot \alpha_y
$$

trong đó $m_y$ là số vạch chia theo trục $Y$, $K_y$ là độ nhạy `VOLTS/DIV`, $\alpha_y$ là hệ số hiệu chỉnh biên độ.

- **Đo chu kỳ ($T$) và tần số ($f$) theo chế độ quét răng cưa ($Y - t$):**

$$
T = m_x \cdot K_x \cdot \alpha_x, \qquad f = \frac{1}{T} = \frac{1}{m_x \cdot K_x \cdot \alpha_x}
$$

trong đó $m_x$ là số vạch chia ứng với một chu kỳ trên trục $X$, $K_x$ là hằng số thời gian `TIME/DIV`, và $\alpha_x = \frac{T_{\text{chuẩn}}}{n_x \cdot K_x}$ là hệ số hiệu chỉnh thời gian xác định từ xung vuông chuẩn `PROBE ADJ` ($f_{\text{chuẩn}} = 1\text{ kHz}$, $T_{\text{chuẩn}} = 1\text{ ms}$).

- **Đo tần số bằng phương pháp hình Lissajous ($X - Y$):** Đặt hai tín hiệu sin vuông góc lên hai kênh $X$ và $Y$. Khi hình Lissajous đứng yên, kẻ hai đường thẳng song song trục $x$, $y$ (không qua giao điểm) đếm số giao điểm $n_x$, $n_y$:

$$
\frac{f_x}{f_y} = \frac{n_y}{n_x} \quad \Longrightarrow \quad f_{\text{đo}} = f_{\text{máy phát}} \cdot \frac{n_y}{n_x}
$$

- **Đo tần số bằng phương pháp đếm vết chốt Z (`EXT BLANKING`):** Dùng mạch lệch pha $RC$ ($R = 10\text{ k}\Omega$, $C = 4\ \mu\text{F}$) tạo hai điện áp lệch pha $90^\circ$ đưa vào `CH1` và `CH2` ở chế độ `X–Y` để thu được đường tròn sáng trên màn hình. Đưa tín hiệu xung tần số $F$ từ máy phát chuẩn vào ngõ `Z` phía sau dao động ký để điều biến độ sáng (tắt sáng định kỳ), làm đường tròn bị ngắt thành $N$ vệt sáng đứng yên:

$$
F = N \cdot f_{\text{đo}} \quad \Longrightarrow \quad f_{\text{đo}} = \frac{F}{N}
$$

### 2.2. Quy tắc học thuộc 4 sơ đồ mạch điện (1 mạch = 1 hình vẽ riêng)

1. **Hình 1 — Sơ đồ hiệu chỉnh $\alpha_x$ (`PROBE ADJ`):** Nối trực tiếp đầu dò `CH1` vào chốt `PROBE ADJ` ($1\text{ kHz}$, $0{,}2\text{ V}_{\text{pp}}$) trên mặt dao động ký; chế độ quét $Y - t$, `TIME/DIV` ở `0,1` và `0,2 ms/vạch`.
2. **Hình 2 — Sơ đồ đo $U_0, T, f$ chế độ quét $Y - t$:** Nối đầu ra nguồn xoay chiều cần đo vào `CH1` (dây đồng trục BNC, vỏ nối Mass); quan sát sóng sin ở hai trạng thái núm `VAR` và `CAL`.
3. **Hình 3 — Sơ đồ đo tần số bằng hình Lissajous (`X–Y`):** `CH1` (trục $X$) nối nguồn xoay chiều cần đo $f_{\text{đo}}$; `CH2` (trục $Y$) nối máy phát âm tần chuẩn $f_{\text{máy phát}}$ (chung Mass); bật chế độ `X–Y` chỉnh tỷ số $n_y/n_x = 1/1,\ 1/3,\ 2/3,\ 3/4$.
4. **Hình 4 — Sơ đồ đo tần số bằng phương pháp đếm vết chốt Z (`EXT BLANKING`):** Nguồn xoay chiều cần đo cấp qua mạch nối tiếp $R = 10\text{ k}\Omega$ – $C = 4\ \mu\text{F}$ trên bảng lưới STE; lấy điện áp trên $R$ đưa vào `CH1` ($X$), điện áp trên $C$ đưa vào `CH2` ($Y$) ở chế độ `X–Y` để tạo đường tròn sáng; đồng thời nối máy phát chuẩn tần số $F$ vào cổng `Z` phía sau dao động ký.

---

## 3. BẢNG SỐ LIỆU THỰC NGHIỆM (ĐÃ KHÓA)

### 3.1. Bảng 2 — Xác định hệ số hiệu chỉnh thời gian $\alpha_x$ (`PROBE ADJ` $1\text{ kHz}$, $T_{\text{chuẩn}} = 1\text{ ms}$)

| Độ nhạy thời gian $K_x$ | Số vạch lý thuyết $n_{\text{lt}}$ | Số vạch đo $n_x$ (gốc) | Hệ số $\alpha_x = \frac{T_{\text{chuẩn}}}{n_x K_x}$ | Ghi chú thực nghiệm |
| :--- | :---: | :---: | :---: | :--- |
| $50\ \mu\text{s/vạch}$ | $20{,}0$ | — | — | Bỏ trống do $20\text{ vạch}$ vượt khổ ngang $10\text{ vạch}$ màn CRT |
| $0{,}1\text{ ms/vạch}$ | $10{,}0$ | $10{,}8$ | $0{,}9259$ | $\alpha_{x,1} = \frac{10{,}0}{10{,}8} = \frac{25}{27} \approx 0{,}926$ |
| $0{,}2\text{ ms/vạch}$ | $5{,}0$ | $5{,}4$ | $0{,}9259$ | $\alpha_{x,2} = \frac{5{,}0}{5{,}4} = \frac{25}{27} \approx 0{,}926$ |
| **Trung bình** | — | — | **$\bar{\alpha}_x = 0{,}9259 \approx 0{,}926$** | Đính chính lỗi ghi nhầm `0,982` ở bản nháp cũ |

### 3.2. Bảng 3 — Xác định biên độ và tần số thế xoay chiều (Quét thời gian $Y - t$)

| Lần đo | $U_0\ (\text{V})$ | $T_{\text{VAR}}\ (\text{s})$ | $f_{\text{VAR}} = \frac{1}{T_{\text{VAR}}}\ (\text{Hz})$ | $T_{\text{CAL}}\ (\text{s})$ | $f_{\text{CAL, trực tiếp}} = \frac{1}{T_{\text{CAL}}}\ (\text{Hz})$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $0{,}760$ | $0{,}0115$ | $86{,}96$ | $0{,}0132$ | $75{,}76$ |
| $2$ | $0{,}755$ | $0{,}0116$ | $86{,}21$ | $0{,}0132$ | $75{,}76$ |
| $3$ | $0{,}760$ | $0{,}0116$ | $86{,}21$ | $0{,}0131$ | $76{,}34$ |
| **Trung bình** | **$0{,}758$** | **$0{,}0116$** | **$86{,}46$** | **$0{,}01317 \approx 0{,}0132$** | **$75{,}95$** |

### 3.3. Bảng 4A — Xác định tần số bằng phương pháp hình Lissajous (`X–Y`)

| Tỷ số $N = \frac{n_y}{n_x}$ | Tần số máy phát chuẩn $f_{\text{máy phát}}\ (\text{Hz})$ | Tần số cần đo $f_{\text{đo}} = f_{\text{máy phát}} \cdot \frac{n_y}{n_x}\ (\text{Hz})$ | Nhận xét |
| :---: | :---: | :---: | :--- |
| $1/1$ | $75{,}32$ | $75{,}32$ | Đường elip/tròn đứng yên, khớp ảnh máy đếm `75,260 Hz` |
| $1/3$ | $225{,}52$ | $75{,}17$ | Hình 3 múi dọc đứng yên rất ổn định |
| $2/3$ | $112{,}24$ | $74{,}83$ | Hình tỷ lệ $2:3$ ổn định |
| $3/4$ | $95{,}06$ | $71{,}30$ | Lệch thấp ~4,7% do hình nhiều nút dễ trôi pha khi giữ đứng yên |
| **Trung bình** | — | **$\bar{f}_{\text{Liss}} = 74{,}15 \pm 1{,}92\text{ Hz}$** | *(3 điểm đầu rất chụm: $75{,}11 \pm 0{,}25\text{ Hz}$)* |

### 3.4. Bảng 4B — Xác định tần số bằng phương pháp đếm vết chốt Z (`EXT BLANKING`)

| Số vết $N$ | $F_1\ (\text{Hz})$ | $F_2\ (\text{Hz})$ | $F_3\ (\text{Hz})$ | $\bar{F}\ (\text{Hz})$ | $f_{\text{đo}} = \frac{\bar{F}}{N}\ (\text{Hz})$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $74{,}83$ | $74{,}85$ | $74{,}83$ | $74{,}84$ | $74{,}84$ |
| $2$ | $150{,}70$ | $148{,}47$ | $146{,}64$ | $148{,}60$ | $74{,}30$ |
| $3$ | $226{,}23$ | $225{,}43$ | $222{,}71$ | $224{,}79$ | $74{,}93$ |
| $4$ | $298{,}15$ | $297{,}23$ | $298{,}40$ | $297{,}93$ | $74{,}48$ |
| $5$ | $370{,}01$ | $369{,}83$ | $368{,}93$ | $369{,}59$ | $73{,}92$ |
| **Trung bình** | — | — | — | — | **$\bar{f}_Z = 74{,}49 \pm 0{,}41\text{ Hz}$** |

---

## 4. XỬ LÝ SỐ LIỆU, HỒI QUY TUYẾN TÍNH & ĐÁNH GIÁ SAI SỐ

### 4.1. Biên độ điện áp $U_0$ và tần số đo trực tiếp (Bảng 3)

- **Biên độ $U_0$:**

$$
\bar{U}_0 = \frac{0{,}760 + 0{,}755 + 0{,}760}{3} = 0{,}758\text{ V}, \qquad \sigma_{U_0} = 0{,}003\text{ V} \quad \Longrightarrow \quad U_0 = (0{,}758 \pm 0{,}003)\text{ V}
$$

- **Tần số ở chế độ `VAR` (chưa khóa `CAL`):**

$$
\bar{f}_{\text{VAR}} = \frac{86{,}96 + 86{,}21 + 86{,}21}{3} = 86{,}46\text{ Hz}
$$

Do núm `VAR` không đặt tại vị trí chuẩn `CAL`, trục thời gian bị co giãn nên tần số đọc bị sai lệch lớn so với giá trị thực.

- **Tần số ở chế độ `CAL` (Phương án 2A — giữ trực tiếp và mở ngoặc đối chiếu $\alpha_x$):**

$$
\bar{f}_{\text{CAL}} = \frac{75{,}76 + 75{,}76 + 76{,}34}{3} = 75{,}95\text{ Hz}, \qquad \sigma_{f,\text{CAL}} = 0{,}33\text{ Hz}
$$

*(Đối chiếu khi nhân thêm hệ số hiệu chỉnh $\alpha_x = 0{,}9259$: $T_{\text{hiệu chỉnh}} = \alpha_x \bar{T}_{\text{CAL}} = 0{,}01219\text{ s} \Rightarrow f_{\text{CAL, hiệu chỉnh}} = 82{,}03\text{ Hz}$.)* Giá trị $f_{\text{CAL, trực tiếp}} = 75{,}95\text{ Hz}$ phù hợp rất sát với máy đếm tần số thực tế (`75,260 Hz`) và hai phương pháp gián tiếp bên dưới.

### 4.2. Tần số theo phương pháp hình Lissajous (Bảng 4A)

$$
\bar{f}_{\text{Liss}} = \frac{75{,}32 + 75{,}17 + 74{,}83 + 71{,}30}{4} = 74{,}15\text{ Hz}, \qquad \sigma_{\text{Liss}} = 1{,}92\text{ Hz}
$$

Độ phân tán lớn chủ yếu đến từ điểm tỷ số $3/4$ ($71{,}30\text{ Hz}$, lệch $-4{,}7\%$ so với nhóm $75\text{ Hz}$) vì hình Lissajous nhiều nút rất nhạy với sự trôi pha nhẹ giữa hai máy phát; nếu xét riêng 3 điểm đầu ($1/1,\ 1/3,\ 2/3$), độ chụm rất cao ($75{,}11 \pm 0{,}25\text{ Hz}$).

### 4.3. Tần số theo phương pháp đếm vết chốt Z & Hồi quy tuyến tính $F(N)$ (Bảng 4B)

- **Tính trung bình 5 bậc $N = 1..5$:**

$$
\bar{f}_Z = \frac{74{,}84 + 74{,}30 + 74{,}93 + 74{,}48 + 73{,}92}{5} = 74{,}49\text{ Hz}, \qquad \sigma_Z = 0{,}41\text{ Hz}, \qquad \sigma_{\bar{f}_Z} = \frac{0{,}41}{\sqrt{5}} = 0{,}18\text{ Hz}
$$

- **Hồi quy tuyến tính phương pháp bình phương tối thiểu $F(N) = a\,N + b$:**

$$
F(N) = 73{,}883\,N + 1{,}500\ (\text{Hz}), \qquad s_a = 0{,}447\text{ Hz}, \qquad R^2 = 0{,}99989
$$

Hệ số góc $a = 73{,}88 \pm 0{,}45\text{ Hz}$ và $R^2 = 0{,}99989$ xác nhận chặt chẽ quy luật tỷ lệ thuận $F = N f_{\text{đo}}$.

### 4.4. So sánh ba phương pháp đo tần số

| Phương pháp đo | Kết quả tần số ($\text{Hz}$) | Độ lệch so với $\bar{f}_Z = 74{,}49\text{ Hz}$ | Đánh giá kỹ thuật |
| :--- | :---: | :---: | :--- |
| Quét thời gian $Y - t$ (`CAL` trực tiếp) | $75{,}95 \pm 0{,}33$ | $+1{,}96\%$ | Trực quan dạng sóng sin nhưng phụ thuộc độ chia vạch mm trên màn CRT |
| Hình Lissajous (`X–Y`, 4 tỷ số) | $74{,}15 \pm 1{,}92$ | $-0{,}46\%$ | Nhạy nhờ trạng thái dừng hình, nhưng bậc cao ($3/4$) dễ trôi pha |
| Đếm vết chốt Z (`EXT BLANKING`, 5 bậc) | **$74{,}49 \pm 0{,}41$** | **$0{,}00\%$** | **Ổn định và tin cậy nhất** ($R^2 = 0{,}99989$, sai số ngẫu nhiên thấp nhất) |

---

## 5. KẾT LUẬN

Cả ba phương pháp đo tần số trên dao động ký điện tử đều cho kết quả nhất quán quanh dải **$74{,}15 \div 75{,}95\text{ Hz}$** (sai khác giữa các phương pháp dưới $2\%$, khớp tốt với máy đếm tần số trên bàn thí nghiệm `75,260 Hz`). Phương pháp **đếm vết chốt Z** ($\bar{f}_Z = 74{,}49 \pm 0{,}41\text{ Hz}$) và **Lissajous bậc thấp** ($75{,}11 \pm 0{,}25\text{ Hz}$) loại bỏ được sai số ước lượng vạch chia trên lưới màn hình CRT nên đạt độ ổn định cao hơn phép đo quét thời gian trực tiếp.
