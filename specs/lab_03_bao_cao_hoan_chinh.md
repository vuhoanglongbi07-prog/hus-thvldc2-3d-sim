# BÁO CÁO THỰC HÀNH VẬT LÝ ĐẠI CƯƠNG II — BÀI 3
## CHUYỂN ĐỘNG CỦA ĐIỆN TỬ TRONG ĐIỆN – TỪ TRƯỜNG, XÁC ĐỊNH TỈ SỐ $\frac{e}{m}$

- **Họ và tên sinh viên:** Vũ Hoàng Long — **MSV:** `25000741`
- **Ngành:** Công Nghệ Bán Dẫn — **Lớp:** `PHY2308 8` (Chiều Thứ 4)
- **Giảng viên hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Trạng thái số liệu:** Đã khóa cứng $100\%$ số đo gốc theo `số liệu bài 3 chuẩn.xlsx` (Phương án A); cập nhật độ dốc hồi quy Bảng 5 khớp Đồ thị 2 ($k_E = 0{,}0263;\ 0{,}0390;\ 0{,}0484;\ 0{,}0557\text{ cm/cm}^2$) và chuẩn công thức sách hướng dẫn HUS ($d = 0{,}055\text{ m}$, $R = 0{,}067\text{ m}$, $C_B = 4{,}2945 \times 10^{-3}\text{ T/A}$, $E = 0{,}75\,\frac{U_p}{d}$).

---

## I. MỤC ĐÍCH THÍ NGHIỆM
1. Khảo sát quỹ đạo chuyển động của chùm điện tử (electron) phát ra từ súng điện tử trong:
   - Điện trường đều (tạo bởi hai bản tụ phẳng song song đặt hiệu điện thế $U_p$).
   - Từ trường đều (tạo bởi cặp cuộn dây Helmholtz đặt đối xứng, cấp dòng một chiều $I$).
   - Điện – từ trường vuông góc nhau (bộ lọc vận tốc khi $\vec{F}_{\text{đ}} + \vec{F}_L = \vec{0}$).
2. Xác định điện tích riêng $\frac{e}{m}$ của điện tử bằng hai phương pháp độc lập: phương pháp quỹ đạo tròn trong từ trường đều và phương pháp bộ lọc vận tốc; so sánh kết quả đo với giá trị chuẩn $\left(\frac{e}{m}\right)_{\text{lt}} = 1{,}7588 \times 10^{11}\text{ C/kg}$ và phân tích nguyên nhân gây ra sai số thực nghiệm.

---

## II. CƠ SỞ LÝ THUYẾT VÀ HỆ THỐNG CÔNG THỨC CHUẨN

### 1. Chuyển động trong điện trường đều ($U_p \neq 0$, $I = 0\text{ A}$)
Electron được gia tốc bởi hiệu điện thế anốt $U_A$ đạt vận tốc ban đầu:
$$v_0 = \sqrt{2\left(\frac{e}{m}\right)U_A}$$

Khi bay vào điện trường đều $\vec{E}$ giữa hai bản tụ phẳng cách nhau $d = 0{,}055\text{ m}$ (hiệu chỉnh hiệu ứng biên theo tài liệu HUS):
$$E_{\text{lt}} = 0{,}75 \cdot \frac{U_p}{d}$$

Quỹ đạo chuyển động của chùm điện tử là một nhánh parabol:
$$y = \frac{e E}{2 m v_0^2} x^2 = \frac{E}{4 U_A} x^2 = k_E x^2$$

Từ hệ số góc đường thẳng $y$ theo $x^2$, rút ra cường độ điện trường thực nghiệm (với $k_E$ đổi từ $\text{cm/cm}^2$ sang $\text{m}^{-1}$ theo $1\text{ cm/cm}^2 = 100\text{ m}^{-1}$):
$$E_{\text{đo}} = 4 U_A k_E$$

### 2. Chuyển động trong từ trường đều ($U_p = 0\text{ V}$, $I \neq 0\text{ A}$)
Cặp cuộn dây Helmholtz gồm $N = 320\text{ vòng}$ mỗi cuộn, bán kính trung bình $R = 0{,}067\text{ m}$ đặt cách nhau một khoảng bằng $R$, tạo từ trường đều tại vùng trung tâm:
$$B = C_B I$$
$$C_B = \mu_0 \left(\frac{4}{5}\right)^{\frac{3}{2}} \frac{N}{R} = 4\pi \times 10^{-7} \cdot \left(\frac{4}{5}\right)^{\frac{3}{2}} \cdot \frac{320}{0{,}067} \approx 4{,}2945 \times 10^{-3}\text{ T/A}$$
*(Trong bảng tính Excel dùng $\mu_0 = 1{,}2566 \times 10^{-6}\text{ H/m}$ cho $C_B = 4{,}29445 \times 10^{-3}\text{ T/A}$).*

Dưới tác dụng của lực Lorentz, chùm electron chuyển động theo cung tròn bán kính $r$:
$$r = \frac{m v_0}{e B} = \frac{1}{B}\sqrt{\frac{2 U_A}{e/m}}$$

Từ tọa độ điểm $(x, y)$ trên quỹ đạo tròn đi qua gốc tọa độ $(0, 0)$ và tiếp tuyến trục $Ox$:
$$r = \frac{x^2 + y^2}{2 y}$$

Biến đổi về dạng tuyến tính giữa $\frac{1}{\bar{r}^2}$ và $I^2$:
$$\frac{1}{\bar{r}^2} = \frac{\left(\frac{e}{m}\right) C_B^2}{2 U_A}\,I^2 = k_r I^2$$
$$\Longrightarrow \left(\frac{e}{m}\right)_1 = \frac{2 U_A k_r}{C_B^2}$$

### 3. Chuyển động trong điện – từ trường vuông góc (bộ lọc vận tốc)
Khi đóng đồng thời điện trường $E$ và từ trường $B$ sao cho lực điện cân bằng lực từ trên trục ống ($y = 0\text{ cm}$), chùm tia đi thẳng:
$$e E = e v_0 B \Longrightarrow v_0 = \frac{E}{B} = \sqrt{2\left(\frac{e}{m}\right)U_A}$$

Bình phương hai vế và thay $B = C_B \bar{I}$ (khi giữ cố định $U_p = 4{,}0\text{ kV}$), thu được hệ thức tuyến tính giữa $\frac{1}{U_A}$ và $\bar{I}^2$:
$$\frac{1}{U_A} = \frac{2\left(\frac{e}{m}\right) C_B^2}{E^2}\,\bar{I}^2 = k_v \bar{I}^2$$
$$\Longrightarrow \left(\frac{e}{m}\right)_2 = \frac{k_v E^2}{2 C_B^2}$$

---

## III. BẢNG THÔNG SỐ THIẾT BỊ VÀ SỐ LIỆU ĐO GỐC (KHÓA CỨNG)

### Bảng 1. Thông số danh định của bộ thiết bị LEYBOLD (đối chiếu tài liệu)
| Đại lượng | Ký hiệu | Giá trị theo công thức chuẩn HUS & Excel | Giá trị ghi trong Bảng 1 tài liệu mẫu | Đơn vị |
| :--- | :---: | :---: | :---: | :---: |
| Số vòng dây mỗi cuộn Helmholtz | $N$ | $320$ | $320$ | vòng |
| Bán kính cuộn Helmholtz | $R$ | $0{,}067$ | $0{,}0675$ ($d_{\text{cuộn}} = 13{,}5\text{ cm}$) | $\text{m}$ |
| Khoảng cách hai bản tụ | $d$ | $0{,}055$ | $0{,}050$ ($50\text{ mm}$) | $\text{m}$ |
| Hằng số cuộn Helmholtz | $C_B$ | $4{,}2945 \times 10^{-3}$ | $4{,}26 \times 10^{-3}$ (ứng với $R = 6{,}75\text{ cm}$) | $\text{T/A}$ |

### Bảng 2. Quỹ đạo electron trong điện trường đều ($U_A = 4{,}0\text{ kV}$, $I = 0\text{ A}$)
| $x$ ($\text{cm}$) | $x^2$ ($\text{cm}^2$) | $y$ tại $U_p = 2{,}0\text{ kV}$ ($\text{cm}$) | $y$ tại $U_p = 3{,}0\text{ kV}$ ($\text{cm}$) | $y$ tại $U_p = 4{,}0\text{ kV}$ ($\text{cm}$) | $y$ tại $U_p = 5{,}0\text{ kV}$ ($\text{cm}$) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $1$ | $0{,}00$ | $0{,}00$ | $0{,}00$ | $0{,}00$ |
| $2$ | $4$ | $0{,}10$ | $0{,}10$ | $0{,}12$ | $0{,}20$ |
| $3$ | $9$ | $0{,}19$ | $0{,}29$ | $0{,}35$ | $0{,}40$ |
| $4$ | $16$ | $0{,}35$ | $0{,}52$ | $0{,}70$ | $0{,}80$ |
| $5$ | $25$ | $0{,}55$ | $0{,}89$ | $1{,}10$ | $1{,}35$ |
| $6$ | $36$ | $0{,}85$ | $1{,}39$ | $1{,}70$ | $1{,}95$ |
| $7$ | $49$ | $1{,}25$ | $1{,}90$ | $2{,}30$ | — |
| $8$ | $64$ | $1{,}65$ | $2{,}40$ | — | — |
| $9$ | $81$ | $2{,}10$ | — | — | — |

### Bảng 3. Quỹ đạo electron trong từ trường đều ($U_A = 4{,}0\text{ kV}$, $U_p = 0\text{ V}$) — Khóa cứng theo `số liệu bài 3 chuẩn.xlsx`
| $x$ ($\text{cm}$) | $y$ ($0{,}10\text{ A}$) | $r$ ($\text{cm}$) | $y$ ($0{,}15\text{ A}$) | $r$ ($\text{cm}$) | $y$ ($0{,}20\text{ A}$) | $r$ ($\text{cm}$) | $y$ ($0{,}25\text{ A}$) | $r$ ($\text{cm}$) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $0{,}00$ | — | $0{,}00$ | — | $0{,}00$ | — | $0{,}00$ | — |
| $2$ | $0{,}02$ | $100{,}01$ | $0{,}03$ | $66{,}68$ | $0{,}04$ | $50{,}02$ | $0{,}05$ | $40{,}03$ |
| $3$ | $0{,}08$ | $56{,}29$ | $0{,}10$ | $45{,}05$ | $0{,}14$ | $32{,}21$ | $0{,}18$ | $25{,}09$ |
| $4$ | $0{,}18$ | $44{,}53$ | $0{,}22$ | $36{,}47$ | $0{,}30$ | $26{,}82$ | $0{,}40$ | $20{,}20$ |
| $5$ | $0{,}31$ | $40{,}48$ | $0{,}39$ | $32{,}25$ | $0{,}52$ | $24{,}30$ | $0{,}70$ | $18{,}21$ |
| $6$ | $0{,}48$ | $37{,}74$ | $0{,}60$ | $30{,}30$ | $0{,}81$ | $22{,}63$ | $1{,}10$ | $16{,}91$ |
| $7$ | $0{,}68$ | $36{,}37$ | $0{,}85$ | $29{,}25$ | $1{,}15$ | $21{,}88$ | $1{,}58$ | $16{,}30$ |
| $8$ | $0{,}92$ | $35{,}24$ | $1{,}15$ | $28{,}40$ | $1{,}55$ | $21{,}42$ | $2{,}15$ | $15{,}96$ |
| $9$ | $1{,}20$ | $34{,}35$ | $1{,}50$ | $27{,}75$ | $2{,}00$ | $21{,}25$ | $2{,}80$ | $15{,}86$ |
| **$\bar{r}$ ($\text{cm}$)** | | **$48{,}13$** | | **$37{,}02$** | | **$27{,}57$** | | **$21{,}07$** |

*(Ghi chú đối chiếu phục vụ vấn đáp: Trong file `Bài 3_THVL2.pdf` trước khi chuẩn hóa từng điểm đo, bảng cũ ghi độ lệch $y$ lớn hơn như $0{,}15;\ 0{,}25;\ \dots\text{ cm}$ tại $I = 0{,}10\text{ A}$, dẫn đến $\bar{r} = 26{,}82;\ 21{,}38;\ 16{,}91;\ 13{,}14\text{ cm}$ và kết quả $\left(\frac{e}{m}\right)_1$ bị thổi phồng tới $3{,}64 \times 10^{11}\text{ C/kg}$ — lệch hơn $+107\%$. Bộ số liệu chuẩn trong `số liệu bài 3 chuẩn.xlsx` cho kết quả vật lý hợp lý hơn hẳn).*

### Bảng 4. Kết quả đo trong điện – từ trường vuông góc tại $U_p = 4{,}0\text{ kV}$ — Khóa cứng theo `số liệu bài 3 chuẩn.xlsx`
| $U_A$ ($\text{kV}$) | $\frac{1}{U_A}$ ($\text{kV}^{-1}$) | $I_1$ ($\text{A}$) | $I_2$ ($\text{A}$) | $I_3$ ($\text{A}$) | $\bar{I}$ ($\text{A}$) | $\bar{I}^2$ ($\text{A}^2$) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $3{,}0$ | $0{,}333$ | $0{,}62$ | $0{,}62$ | $0{,}62$ | $0{,}620$ | $0{,}3844$ |
| $4{,}0$ | $0{,}250$ | $0{,}46$ | $0{,}47$ | $0{,}48$ | $0{,}470$ | $0{,}2209$ |
| $5{,}0$ | $0{,}200$ | $0{,}40$ | $0{,}40$ | $0{,}40$ | $0{,}400$ | $0{,}1600$ |

*(Ghi chú đối chiếu: Bảng cũ trong `Bài 3_THVL2.pdf` có $\bar{I} = 0{,}590;\ 0{,}447;\ 0{,}383\text{ A}$).*

---

## IV. XỬ LÝ SỐ LIỆU, ĐỒ THỊ VÀ TÍNH TOÁN KẾT QUẢ

### 1. Xác định cường độ điện trường thực nghiệm $E_{\text{đo}}$ (Bảng 5)
Áp dụng hồi quy tuyến tính $y = k_E x^2 + b$ trên tập số liệu Bảng 2 (với $U_A = 4\,000\text{ V}$, $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$ với $d = 0{,}055\text{ m}$):

| $U_p$ ($\text{kV}$) | Hệ số góc $k_E$ ($\text{cm/cm}^2$) | Sai số $\Delta k_E$ ($\text{cm/cm}^2$) | Hệ số $R^2$ | $E_{\text{đo}} = 4 U_A k_E$ ($\text{V/m}$) | $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$ ($\text{V/m}$) | Sai lệch tương đối |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $2{,}0$ | $0{,}0263$ | $0{,}0005$ | $0{,}9979$ | $42\,125$ | $27\,273$ | $+54{,}46\%$ |
| $3{,}0$ | $0{,}0390$ | $0{,}0006$ | $0{,}9984$ | $62\,443$ | $40\,909$ | $+52{,}64\%$ |
| $4{,}0$ | $0{,}0484$ | $0{,}0006$ | $0{,}9993$ | $77\,467$ | $54\,545$ | $+42{,}02\%$ |
| $5{,}0$ | $0{,}0557$ | $0{,}0011$ | $0{,}9984$ | $89\,164$ | $68\,182$ | $+30{,}77\%$ |

*(Lưu ý kiểm tra chéo: bản PDF cũ gõ nhầm độ dốc ở bảng thành $0{,}0258;\ 0{,}0385;\ 0{,}0482;\ 0{,}0551$; các giá trị ở Bảng 5 trên là kết quả khớp chính xác từ `SLOPE(y, x²)` trên Bảng 2 và trùng khớp $100\%$ với Đồ thị 2).*

### 2. Xác định $\frac{e}{m}$ bằng phương pháp từ trường đều (Bảng 6)
Từ giá trị $\bar{r}$ ở Bảng 3, lập bảng phụ thuộc tuyến tính giữa $\frac{1}{\bar{r}^2}$ và $I^2$:

| $I$ ($\text{A}$) | $I^2$ ($\text{A}^2$) | $\bar{r}$ ($\text{cm}$) | $\bar{r}$ ($\text{m}$) | $\frac{1}{\bar{r}^2}$ ($\text{m}^{-2}$) |
| :---: | :---: | :---: | :---: | :---: |
| $0{,}10$ | $0{,}0100$ | $48{,}13$ | $0{,}4813$ | $4{,}32$ |
| $0{,}15$ | $0{,}0225$ | $37{,}02$ | $0{,}3702$ | $7{,}30$ |
| $0{,}20$ | $0{,}0400$ | $27{,}57$ | $0{,}2757$ | $13{,}16$ |
| $0{,}25$ | $0{,}0625$ | $21{,}07$ | $0{,}2107$ | $22{,}53$ |

- Hồi quy tuyến tính $\frac{1}{\bar{r}^2} = k_r I^2 + b$:
  - $k_r = 350{,}37 \pm 26{,}17\text{ m}^{-2}/\text{A}^2$, tung độ gốc $b = +0{,}0005\text{ m}^{-2}$, $R^2 = 0{,}9890$.
- Thay $U_A = 4\,000\text{ V}$ và $C_B = 4{,}2945 \times 10^{-3}\text{ T/A}$ vào công thức:
$$\left(\frac{e}{m}\right)_1 = \frac{2 U_A k_r}{C_B^2} = \frac{2 \times 4\,000 \times 350{,}37}{\left(4{,}2945 \times 10^{-3}\right)^2} \approx 1{,}52 \times 10^{11}\text{ C/kg}$$
- Sai số từ độ dốc hồi quy ($\Delta k_r = 26{,}17\text{ m}^{-2}/\text{A}^2$):
$$\Delta \left(\frac{e}{m}\right)_1 = \left(\frac{e}{m}\right)_1 \cdot \frac{\Delta k_r}{k_r} = 1{,}52 \times 10^{11} \times \frac{26{,}17}{350{,}37} \approx 0{,}11 \times 10^{11}\text{ C/kg}$$
- **Kết quả Phương pháp 1:**
$$\left(\frac{e}{m}\right)_1 = (1{,}52 \pm 0{,}11) \times 10^{11}\text{ C/kg}$$
(sai lệch so với giá trị chuẩn $1{,}7588 \times 10^{11}\text{ C/kg}$ là **$-13{,}59\%$**).

### 3. Xác định $\frac{e}{m}$ bằng bộ lọc vận tốc (Đồ thị 5)
- Từ Bảng 4 ($U_p = 4{,}0\text{ kV}$), hồi quy tuyến tính $\frac{1}{U_A}$ theo $\bar{I}^2$:
  - Độ dốc: $k_v = 0{,}5766\text{ kV}^{-1}/\text{A}^2 = 5{,}766 \times 10^{-4}\text{ V}^{-1}/\text{A}^2$, tung độ gốc $b = 0{,}1140\text{ kV}^{-1}$, $R^2 = 0{,}9869$.
- Với giá trị điện trường chuẩn theo sách HUS:
$$E_{\text{lt}} = 0{,}75 \cdot \frac{4\,000}{0{,}055} \approx 54\,545{,}5\text{ V/m}$$
$$\left(\frac{e}{m}\right)_2 = \frac{k_v E_{\text{lt}}^2}{2 C_B^2} = \frac{5{,}766 \times 10^{-4} \times (54\,545{,}5)^2}{2 \times \left(4{,}2945 \times 10^{-3}\right)^2} \approx 4{,}65 \times 10^{10}\text{ C/kg}$$
  - Sai lệch so với giá trị chuẩn: **$-73{,}56\%$**.
- **Lưu ý quy đổi đơn vị & đối chiếu $E_{\text{đo}}$:**
  1. Trong bản nháp cũ (`Bài 3_THVL2.pdf`), khi đổi $k_v$ từ $\text{kV}^{-1}/\text{A}^2$ sang $\text{V}^{-1}/\text{A}^2$ đã bị nhân nhầm hệ số $10^{-6}$ thành $10^{13}$ trong công thức viết tay; phép quy đổi đúng là $1\text{ kV}^{-1} = 10^{-3}\text{ V}^{-1}$, cho bậc $10^{10}\text{ C/kg}$.
  2. Nếu thay $E_{\text{lt}}$ bằng điện trường đo được ở Bảng 5 tại $U_p = 4{,}0\text{ kV}$ ($E_{\text{đo}} = 77\,467\text{ V/m}$):
$$\left(\frac{e}{m}\right)_{2,\text{ đ/c}} = \frac{5{,}766 \times 10^{-4} \times (77\,467)^2}{2 \times \left(4{,}2945 \times 10^{-3}\right)^2} \approx 9{,}38 \times 10^{10}\text{ C/kg}$$
  (sai lệch giảm xuống còn $-46{,}67\%$), giải thích phần lớn sai lệch hệ thống đến từ điện trường biên không đều bên trong hai bản tụ phẳng hữu hạn.

### 4. Lưu ý về 5 đồ thị trong bản báo cáo
- **Đồ thị 1 ($y$ theo $x$, điện trường đều):** $4$ đường parabol $y = k_E x^2$ với các điểm đo thực nghiệm từ Bảng 2.
- **Đồ thị 2 ($y$ theo $x^2$, điện trường đều):** $4$ đường thẳng hồi quy tuyến tính có độ dốc $k_E = 0{,}0263;\ 0{,}0390;\ 0{,}0484;\ 0{,}0557\text{ cm/cm}^2$.
- **Đồ thị 3 ($y$ theo $x$, từ trường đều):** Theo đúng lưu ý chấm bài của giảng viên (*"Fit đường tròn không được fit theo hàm bậc $n$"*), chỉ vẽ các điểm đo thực nghiệm và đường cong quỹ đạo tròn lý thuyết:
$$y = \bar{r} - \sqrt{\bar{r}^2 - x^2}$$
ứng với từng giá trị $\bar{r}$, **tuyệt đối không dùng hàm fit đa thức**.
- **Đồ thị 4 ($\frac{1}{\bar{r}^2}$ theo $I^2$):** Đường thẳng hồi quy $y = 350{,}37\,x + 0{,}0005$ ($R^2 = 0{,}9890$).
- **Đồ thị 5 ($\frac{1}{U_A}$ theo $\bar{I}^2$):** Đường thẳng hồi quy $y = 0{,}5766\,x + 0{,}1140$ ($R^2 = 0{,}9869$).

*(Ghi chú ảnh/đồ thị đính kèm: Giữ nguyên các phần ghi chú bố trí 5 đồ thị SVG chuẩn trên bản HTML/PDF để dễ đối chiếu và chỉnh sửa thêm nếu cần).*

---

## V. NHẬN XÉT VÀ PHÂN TÍCH NGUYÊN NHÂN SAI SỐ
1. **Sai số trong thí nghiệm điện trường đều ($E_{\text{đo}}$ lớn hơn $E_{\text{lt}}$ từ $30{,}8\%$ đến $54{,}5\%$):**
   - Trong ống phóng tia điện tử, hai bản tụ phẳng có chiều dài hữu hạn và hở hai đầu, do đó đường sức điện trường bị phình ra ngoài rìa (hiệu ứng rìa) và phần điện trường tác dụng dọc quỹ đạo lệch khác so với mô hình tụ phẳng lý tưởng $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$.
   - Giá trị $x = 1\text{ cm}$ được chọn làm mốc tiếp xúc gần mép bản tụ ($y = 0{,}00\text{ cm}$); nếu xét gốc hiệu dụng dịch về phía trước ($x_{\text{hiệu dụng}} \approx x - 1\text{ cm}$), độ dốc $k_E$ thay đổi đáng kể.
   - Bề dày vệt sáng trên màn huỳnh quang khoảng $1\text{–}2\text{ mm}$ và sai số thị sai khi đọc tọa độ $(x, y)$ ở các giá trị $x$ nhỏ ($x = 2\text{ cm}$, $y \approx 0{,}10\text{ cm}$) làm tỉ lệ sai số đọc tương đối khá lớn.
2. **Sai số trong phương pháp từ trường đều ($\left(\frac{e}{m}\right)_1 = 1{,}52 \times 10^{11}\text{ C/kg}$, lệch $-13{,}59\%$):**
   - Kết quả $(1{,}52 \pm 0{,}11) \times 10^{11}\text{ C/kg}$ bám khá sát giá trị chuẩn $1{,}7588 \times 10^{11}\text{ C/kg}$.
   - Tại $x = 2\text{ cm}$, độ lệch $y$ rất nhỏ ($0{,}02\text{–}0{,}05\text{ cm}$), trong khi công thức $r = \frac{x^2 + y^2}{2y}$ có $y$ ở mẫu số nên sai số đọc $0{,}01\text{ cm}$ ở $x = 2\text{ cm}$ làm $r$ vọt lên $100{,}01\text{ cm}$ (kéo giá trị trung bình $\bar{r}$ tăng lên, làm $\frac{1}{\bar{r}^2}$ giảm xuống và làm $\left(\frac{e}{m}\right)_1$ nhỏ hơn giá trị lý thuyết).
   - Ngoài ra còn có ảnh hưởng của từ trường Trái Đất ($\sim 4\text{–}5 \times 10^{-5}\text{ T}$), độ không đồng nhất nhẹ ở rìa vùng Helmholtz khi $x$ tiến ra $8\text{–}9\text{ cm}$, và sai số đồng hồ đo dòng $I$ ($\pm 0{,}01\text{ A}$).
3. **Sai số lớn ở phương pháp bộ lọc vận tốc ($\left(\frac{e}{m}\right)_2 = 4{,}65 \times 10^{10}\text{ C/kg}$, lệch $-73{,}56\%$):**
   - Vì $\left(\frac{e}{m}\right)_2 \propto E^2$, mọi sai số của mô hình $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$ đều bị bình phương lên (nếu dùng $E_{\text{đo}} = 77\,467\text{ V/m}$ thì giá trị tăng gấp đôi lên $9{,}38 \times 10^{10}\text{ C/kg}$).
   - Khi cân bằng $y = 0\text{ cm}$, mắt người khó nhận biết điểm cân bằng tuyệt đối dọc theo toàn bộ chiều dài màn $x = 1\text{–}9\text{ cm}$ vì $E$ và $B$ phân bố không đồng nhất giống hệt nhau dọc theo trục ống (thường chùm tia hơi cong chữ S nhẹ ở đầu và cuối).
   - Hệ số $k_v$ xác định từ $3$ điểm ($U_A = 3{,}0;\ 4{,}0;\ 5{,}0\text{ kV}$) có tung độ gốc hồi quy khác $0$ rõ rệt ($b = 0{,}1140\text{ kV}^{-1}$), phản ánh độ lệch điểm $0$ của nguồn cao áp hoặc dòng dư/từ trường nền.
4. **So sánh hai phương pháp:**
   - Phương pháp quỹ đạo tròn trong từ trường đều (Phương pháp 1) cho kết quả tin cậy hơn nhiều ($1{,}52 \times 10^{11}\text{ C/kg}$, lệch $-13{,}59\%$) vì chỉ phụ thuộc từ trường Helmholtz đồng nhất cao và không bị chi phối bởi hiệu ứng rìa của điện trường giữa hai bản tụ phẳng hữu hạn.
