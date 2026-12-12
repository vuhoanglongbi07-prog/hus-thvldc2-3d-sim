# BÁO CÁO THỰC HÀNH VẬT LÝ ĐẠI CƯƠNG II — BÀI 5
## DAO ĐỘNG ĐIỆN TỪ (MẠCH RC, DAO ĐỘNG TẮT DẦN LC & DAO ĐỘNG DUY TRÌ HARTLEY)

- **Họ và tên sinh viên:** Vũ Hoàng Long — **MSV:** `25000741`
- **Ngành:** Công Nghệ Bán Dẫn — **Lớp:** `PHY2308 8` (Chiều Thứ 4)
- **Giảng viên hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Cấu hình số liệu đã chốt:** Chuẩn thiết bị HUS ($R_{\text{RC}} = 100\text{ k}\Omega$, $C = 40\ \mu\text{F}$, $L = 500\text{ H}$, $R_{\Sigma} = 300\ \Omega$); Bảng 2, 3, 4 giữ nguyên $100\%$ số đo gốc; Bảng 6 tần số Hartley khóa theo `Bài 5_THVL2.pdf` ($\bar{f} = 1{,}1013\text{ Hz}$, loại bỏ bộ $833\text{ Hz}$ sai tham số $0{,}9\text{ mH}$); góc lệch pha Bảng 5 & 6 theo Phương án A từ Excel ($\bar{\varphi}_5 = 89{,}47^\circ$, $\bar{\varphi}_6 = 90{,}03^\circ$).

---

## I. MỤC ĐÍCH THÍ NGHIỆM
1. Khảo sát quá trình phóng – nạp của tụ điện trong mạch $RC$ và xác định hằng số thời gian $\tau$, kiểm chứng $\tau$ không phụ thuộc vào hiệu điện thế nguồn $U$.
2. Khảo sát dao động điện từ tắt dần trong mạch $LC$ thực (có điện trở thuần $R_{\Sigma}$): xác định hệ số tắt dần $\delta$, tần số $f$ và độ lệch pha $\varphi$ giữa dòng điện $i(t)$ và hiệu điện thế $u_C(t)$ trên tụ.
3. Khảo sát dao động duy trì trong mạch tự dao động ba điểm điện cảm **Hartley** dùng Transistor NPN: xác định tần số riêng $f_0$, độ lệch pha $\varphi$ và giải thích cơ chế bù năng lượng tự động mỗi chu kỳ.

---

## II. CƠ SỞ LÝ THUYẾT VÀ HỆ THỐNG CÔNG THỨC CHUẨN

### 1. Quá trình nạp và phóng điện trong mạch $RC$
Khi nạp tụ $C$ qua điện trở $R_{\text{RC}}$ bằng nguồn một chiều $U_0$:
$$R_{\text{RC}}\,\frac{dq}{dt} + \frac{q}{C} = U_0$$
$$\Longrightarrow u_C(t) = U_0\left(1 - e^{-\frac{t}{\tau}}\right), \qquad i(t) = \frac{U_0}{R_{\text{RC}}}\,e^{-\frac{t}{\tau}}$$

Khi ngắt nguồn và cho tụ phóng điện qua $R_{\text{RC}}$:
$$u_C(t) = U_0\,e^{-\frac{t}{\tau}}, \qquad i(t) = -\frac{U_0}{R_{\text{RC}}}\,e^{-\frac{t}{\tau}}$$

Hằng số thời gian của mạch $RC$ chỉ phụ thuộc vào thông số linh kiện:
$$\tau = R_{\text{RC}} \cdot C$$
*(Tại $t = \tau$, điện áp nạp đạt $1 - e^{-1} \approx 63{,}2\%$ giá trị $U_0$, còn điện áp phóng giảm xuống $e^{-1} \approx 36{,}8\%$ giá trị $U_0$).*

### 2. Dao động điện từ tắt dần trong mạch $LC$ thực ($R_{\Sigma} > 0$)
Phương trình vi phân của hiệu điện thế trên tụ $u_C(t)$:
$$\frac{d^2 u_C}{dt^2} + \frac{R_{\Sigma}}{L}\,\frac{du_C}{dt} + \frac{1}{L C}\,u_C = 0$$

Trong chế độ tắt dần yếu ($\delta < \omega_0$), nghiệm có dạng:
$$u_C(t) = U_0\,e^{-\delta t}\cos(\omega t + \varphi_0)$$
với hệ số tắt dần $\delta$, tần số góc $\omega$ và tần số $f$:
$$\delta = \frac{R_{\Sigma}}{2 L}, \qquad \omega = \sqrt{\frac{1}{L C} - \delta^2}, \qquad f = \frac{\omega}{2\pi} = \frac{1}{2\pi}\sqrt{\frac{1}{L C} - \delta^2}$$

Xét các đỉnh biên độ cùng dấu liên tiếp $U_i$ tại các thời điểm $t_i = (i - 1)T$:
$$\ln\left(\frac{U_1}{U_i}\right) = \delta \cdot t_i = \delta \cdot (i - 1)T$$
Do đó độ dốc đường hồi quy tuyến tính $\ln\left(\frac{U_1}{U_i}\right)$ theo $t_i$ chính là hệ số tắt dần thực nghiệm $\delta_{\text{tn}}$.

### 3. Dao động duy trì trong mạch tự dao động Hartley
Mạch Hartley sử dụng cuộn cảm trích giữa (ba điểm điện cảm) lấy tín hiệu hồi tiếp dương đưa về cực nền (Base) của Transistor NPN. Khi Transistor mở nhịp nhàng theo chu kỳ dao động, nguồn DC ($9\text{–}15\text{ V}$) bơm năng lượng bù đúng bằng phần nhiệt lượng tiêu hao $i^2 R_{\Sigma}$ trên khung $LC$, giúp dao động duy trì biên độ ổn định:
$$u_C(t) = U_0\cos(\omega_0 t + \varphi_0), \qquad f_0 = \frac{1}{2\pi\sqrt{L C}}$$
Trong khung dao động gần điều hòa, dòng điện $i(t)$ và hiệu điện thế tụ $u_C(t)$ lệch pha nhau góc lý thuyết $\varphi_{\text{lt}} = \frac{\pi}{2} = 90^\circ$.

---

## III. DỤNG CỤ THÍ NGHIỆM VÀ SỐ LIỆU ĐO (KHÓA CỨNG)

### Bảng 1. Danh mục dụng cụ thí nghiệm LEYBOLD — HUS
| STT | Tên dụng cụ | Số lượng | Thông số chuẩn HUS |
| :---: | :--- | :---: | :--- |
| $1$ | Cuộn cảm kép lõi thép có điểm trích giữa | $01$ | $L = 500\text{ H}$, $R_{\Sigma} = 2 \times 150 = 300\ \Omega$, $I_{\max} = 0{,}2\text{ A}$ |
| $2$ | Tụ điện phóng – nạp | $01$ | $C = 40\ \mu\text{F}$, chịu áp tối đa $100\text{ V}$ |
| $3$ | Điện trở thuần mạch $RC$ | $01$ | $R_{\text{RC}} = 100\text{ k}\Omega = 100\,000\ \Omega \pm 5\%$ |
| $4$ | Transistor NPN & bảng mạch Hartley | $01$ | Hệ số khuếch đại $\beta = 100\text{–}300$, khóa $K$ và $K_1$ |
| $5$ | Bộ giao diện Sensor-CASSY 2 | $01$ | `INPUT A` đo dòng $i(t)$, `INPUT B` đo điện áp $u_C(t)$ |
| $6$ | Nguồn DC & máy tính chạy CASSY Lab 2 | $01$ | Nguồn $0\text{–}30\text{ V}$ DC, thu thập sóng & tính lệch pha |

### Bảng 2. Hằng số thời gian $\tau$ của mạch $RC$ ($R_{\text{RC}} = 100\text{ k}\Omega$, $C = 40\ \mu\text{F}$)
| $U$ ($\text{V}$) | $\tau_1$ ($\text{ms}$) | $\tau_2$ ($\text{ms}$) | $\tau_3$ ($\text{ms}$) | $\bar{\tau}$ ($\text{ms}$) |
| :---: | :---: | :---: | :---: | :---: |
| $5$ | $3700$ | $3525$ | $3500$ | $3575{,}0$ |
| $6$ | $3400$ | $3450$ | $3450$ | $3433{,}3$ |
| $7$ | $3450$ | $3400$ | $3450$ | $3433{,}3$ |
| $8$ | $3650$ | $3500$ | $3450$ | $3533{,}3$ |
| $9$ | $3600$ | $3575$ | $3500$ | $3558{,}3$ |
| $10$ | $3450$ | $3450$ | $3450$ | $3450{,}0$ |

### Bảng 3. Biên độ các cực đại dương liên tiếp (Dao động tắt dần $LC$, $T = 0{,}8699\text{ s}$)
| Đỉnh $i$ | $U_1$ ($\text{V}$) | $U_2$ ($\text{V}$) | $U_3$ ($\text{V}$) | $U_{\text{tb}}$ ($\text{V}$) | $\frac{U_{\text{tb},1}}{U_{\text{tb},i}}$ | $\ln\left(\frac{U_{\text{tb},1}}{U_{\text{tb},i}}\right)$ | $t_i = (i-1)T$ ($\text{s}$) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $6{,}42$ | $6{,}32$ | $6{,}43$ | $6{,}39$ | $1{,}000$ | $0{,}0000$ | $0{,}0000$ |
| $2$ | $4{,}52$ | $4{,}43$ | $4{,}57$ | $4{,}51$ | $1{,}418$ | $0{,}3492$ | $0{,}8699$ |
| $3$ | $3{,}16$ | $3{,}05$ | $3{,}17$ | $3{,}13$ | $2{,}044$ | $0{,}7148$ | $1{,}7398$ |
| $4$ | $2{,}18$ | $2{,}11$ | $2{,}23$ | $2{,}17$ | $2{,}940$ | $1{,}0785$ | $2{,}6097$ |
| $5$ | $1{,}45$ | $1{,}43$ | $1{,}53$ | $1{,}47$ | $4{,}347$ | $1{,}4695$ | $3{,}4796$ |
| $6$ | $0{,}94$ | $0{,}94$ | $1{,}02$ | $0{,}97$ | $6{,}610$ | $1{,}8886$ | $4{,}3495$ |

### Bảng 4. Biên độ các cực tiểu âm liên tiếp (Dao động tắt dần $LC$, $T = 0{,}8699\text{ s}$)
| Đỉnh $i$ | $U_1$ ($\text{V}$) | $U_2$ ($\text{V}$) | $U_3$ ($\text{V}$) | $U_{\text{tb}}$ ($\text{V}$) | $\frac{U_{\text{tb},1}}{U_{\text{tb},i}}$ | $\ln\left(\frac{U_{\text{tb},1}}{U_{\text{tb},i}}\right)$ | $t_i = (i-1)T$ ($\text{s}$) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $1$ | $-7{,}57$ | $-7{,}56$ | $-7{,}64$ | $-7{,}59$ | $1{,}000$ | $0{,}0000$ | $0{,}0000$ |
| $2$ | $-5{,}38$ | $-5{,}25$ | $-5{,}37$ | $-5{,}33$ | $1{,}423$ | $0{,}3529$ | $0{,}8699$ |
| $3$ | $-3{,}82$ | $-3{,}71$ | $-3{,}84$ | $-3{,}79$ | $2{,}003$ | $0{,}6945$ | $1{,}7398$ |
| $4$ | $-2{,}64$ | $-2{,}56$ | $-2{,}69$ | $-2{,}63$ | $2{,}886$ | $1{,}0598$ | $2{,}6097$ |
| $5$ | $-1{,}81$ | $-1{,}72$ | $-1{,}84$ | $-1{,}79$ | $4{,}240$ | $1{,}4446$ | $3{,}4796$ |
| $6$ | $-1{,}23$ | $-1{,}15$ | $-1{,}25$ | $-1{,}21$ | $6{,}273$ | $1{,}8362$ | $4{,}3495$ |

### Bảng 5 & Bảng 6. Tần số $f$ và độ lệch pha $\varphi$ (Dao động tắt dần & Duy trì Hartley)
| Đại lượng | Lần 1 | Lần 2 | Lần 3 | Trung bình | Giá trị lý thuyết | Sai số tương đối |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Bảng 5 — $f$ tắt dần ($\text{Hz}$)** | $1{,}1520$ | $1{,}1430$ | $1{,}1495$ | **$1{,}1482$** | $1{,}1244$ *(hoặc $1{,}1233^*$)* | **$+2{,}12\%$** *(+$2{,}21\%^*$)* |
| **Bảng 5 — $\varphi$ tắt dần ($^\circ$)** *(PA A)* | $89{,}5^\circ$ | $89{,}2^\circ$ | $89{,}7^\circ$ | **$89{,}47^\circ$** | $90{,}00^\circ$ | **$-0{,}59\%$** |
| **Bảng 6 — $f$ Hartley ($\text{Hz}$)** *(PDF)* | $1{,}1070$ | $1{,}0900$ | $1{,}1070$ | **$1{,}1013$** | $1{,}1254$ | **$-2{,}14\%$** |
| **Bảng 6 — $\varphi$ Hartley ($^\circ$)** *(PA A)* | $90{,}1^\circ$ | $90{,}1^\circ$ | $89{,}9^\circ$ | **$90{,}03^\circ$** | $90{,}00^\circ$ | **$+0{,}04\%$** |

*(Ghi chú đối chiếu: Bảng 6 loại bỏ bộ tần số $833\text{ Hz}$ bị nhập nhầm thông số cuộn $0{,}9\text{ mH}$ ở file Excel; góc pha dùng Phương án A tách biệt $2$ phép đo, thay cho $3$ số lặp `96°; 92°; 89°` = $92{,}33^\circ$ ở bản nháp PDF cũ).*

---

## IV. XỬ LÝ SỐ LIỆU VÀ TÍNH TOÁN TỪNG BƯỚC

### 1. Hằng số thời gian mạch $RC$
- Trung bình toàn bộ $18$ lần đo từ Bảng 2:
$$\bar{\tau}_{\text{tn}} = 3497{,}22\text{ ms} \approx 3{,}497\text{ s}, \qquad \sigma = 83{,}53\text{ ms}, \qquad \sigma_{\bar{\tau}} = 19{,}69\text{ ms}$$
- Giá trị lý thuyết từ $R_{\text{RC}} = 100\text{ k}\Omega$ và $C = 40\ \mu\text{F}$:
$$\tau_{\text{lt}} = R_{\text{RC}} \cdot C = 100\,000 \times 40 \times 10^{-6} = 4{,}00\text{ s} = 4000\text{ ms}$$
- Sai số tương đối:
$$\varepsilon_{\tau} = \frac{\bar{\tau}_{\text{tn}} - \tau_{\text{lt}}}{\tau_{\text{lt}}} \times 100\% = \frac{3497{,}22 - 4000}{4000} \times 100\% = -12{,}57\%$$
- **Nhận xét:** $\tau$ hầu như không đổi ($\sim 3{,}43\text{–}3{,}58\text{ s}$) khi tăng điện áp nguồn từ $5\text{ V}$ lên $10\text{ V}$, khẳng định hằng số thời gian chỉ phụ thuộc $R$ và $C$.

### 2. Hệ số tắt dần $\delta$ của mạch $LC$ thực (Bảng 3 & 4)
- Từ hồi quy tuyến tính $\ln\left(\frac{U_1}{U_i}\right) = \delta t + b$:
  - Dãy cực đại (Bảng 3): $\delta_1 = 0{,}4325 \pm 0{,}0070\text{ s}^{-1}$ ($b_1 = -0{,}0238$, $R^2 = 0{,}9990$).
  - Dãy cực tiểu (Bảng 4): $\delta_2 = 0{,}4211 \pm 0{,}0057\text{ s}^{-1}$ ($b_2 = -0{,}0178$, $R^2 = 0{,}9993$).
- Trung bình thực nghiệm:
$$\delta_{\text{tn}} = \frac{\delta_1 + \delta_2}{2} = \frac{0{,}4325 + 0{,}4211}{2} = 0{,}4268\text{ s}^{-1}$$
- Lý thuyết theo thông số chuẩn HUS ($L = 500\text{ H}$, $R_{\Sigma} = 2 \times 150 = 300\ \Omega$):
$$\delta_{\text{lt}} = \frac{R_{\Sigma}}{2 L} = \frac{300}{2 \times 500} = 0{,}3000\text{ s}^{-1}$$
- Sai số tương đối:
$$\varepsilon_{\delta} = \frac{\delta_{\text{tn}} - \delta_{\text{lt}}}{\delta_{\text{lt}}} \times 100\% = \frac{0{,}4268 - 0{,}3000}{0{,}3000} \times 100\% = +42{,}27\%$$

### 3. Tần số và độ lệch pha (Bảng 5 & 6)
- **Dao động tắt dần (Bảng 5):**
$$f_{\text{lt, tắt dần}} = \frac{1}{2\pi}\sqrt{\frac{1}{L C} - \delta_{\text{lt}}^2} = \frac{1}{2\pi}\sqrt{\frac{1}{500 \times 40 \times 10^{-6}} - 0{,}3000^2} = 1{,}1244\text{ Hz}$$
$$\varepsilon_{f,\text{ tắt dần}} = \frac{1{,}1482 - 1{,}1244}{1{,}1244} \times 100\% = +2{,}12\%$$
*(Đối chiếu: nếu thay $\delta_{\text{tn}} = 0{,}4268\text{ s}^{-1}$ vào căn thức thì $f_{\text{lt}}^* = 1{,}1233\text{ Hz}$, sai số $+2{,}21\%$; sự chênh lệch chỉ $0{,}0011\text{ Hz}$ vì $\delta^2 \ll \frac{1}{LC} = 50\text{ s}^{-2}$).*

- **Dao động duy trì Hartley (Bảng 6):**
$$f_0 = \frac{1}{2\pi\sqrt{L C}} = \frac{1}{2\pi\sqrt{500 \times 40 \times 10^{-6}}} = 1{,}1254\text{ Hz}$$
$$\varepsilon_{f_0} = \frac{1{,}1013 - 1{,}1254}{1{,}1254} \times 100\% = -2{,}14\%$$

---

## V. NHẬN XÉT VÀ PHÂN TÍCH NGUYÊN NHÂN SAI SỐ
1. **Sai số hằng số thời gian mạch $RC$ ($-12{,}57\%$):** Điện dung thực tế của tụ hóa/tụ giấy $40\ \mu\text{F}$ thường có dung sai $\pm 10\text{–}20\%$, cộng thêm điện trở vào song song của cổng đo `INPUT B` trên Sensor-CASSY 2 và dòng rò tụ làm điện trở tương đương giảm nhẹ khiến $\bar{\tau}_{\text{tn}} < \tau_{\text{lt}}$.
2. **Sai số hệ số tắt dần $\delta$ ($+42{,}27\%$):** Công thức $\delta_{\text{lt}} = \frac{R_{\Sigma}}{2L}$ chỉ tính điện trở thuần một chiều $300\ \Omega$ của dây đồng, trong khi mạch thực còn chịu tổn hao từ trễ và dòng Foucault trong lõi thép cuộn cảm $500\text{ H}$, điện trở tiếp xúc khóa $K$, dây cắm và nội trở cảm biến dòng `INPUT A`.
3. **Độ chính xác cao của tần số và góc pha ($|\varepsilon_f| \approx 2{,}1\%$, $|\varepsilon_\varphi| \le 0{,}59\%$):** Do $\delta^2 \ll \omega_0^2$, hệ số tắt dần hầu như không làm lệch tần số riêng; hai đồ thị $\ln\left(\frac{U_1}{U_i}\right)$ theo $t$ đạt $R^2 \ge 0{,}9990$, khẳng định biên độ suy giảm đúng quy luật hàm mũ $e^{-\delta t}$ và mạch Hartley bù năng lượng ổn định quanh tần số Thomson $f_0 = 1{,}1254\text{ Hz}$.
