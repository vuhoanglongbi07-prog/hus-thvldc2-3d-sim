# BÁO CÁO THỰC HÀNH VẬT LÝ ĐẠI CƯƠNG 2 — BÀI 8
## CỘNG HƯỞNG ĐIỆN TRONG CÁC MẠCH ĐIỆN XOAY CHIỀU

**Định dạng chuẩn:** Times New Roman, cỡ chữ 16pt — Công thức toán–vật lý LaTeX chuẩn sách giáo trình — Hệ thống Thực hành Vật lý Đại cương 2 (ĐHKHTN - ĐHQGHN / HUS).

---

## 1. MỤC ĐÍCH THÍ NGHIỆM

1. Khảo sát hiện tượng **cộng hưởng điện áp** trong mạch $RLC$ mắc nối tiếp và **cộng hưởng dòng điện** trong mạch $(L \parallel C)$ mắc nối tiếp điện trở đo dòng $R$; xác định thực nghiệm tần số cộng hưởng $f_R$ cho 4 tổ hợp $(L, C)$ và đối chiếu với công thức Thomson lý thuyết.
2. Đo điện áp $U_R$ trên điện trở đo dòng ($R = 100\ \Omega$ và $R = 10\ \Omega$) theo tần số $f \in [50;\ 20000]\text{ Hz}$ để tính và vẽ đặc tuyến trở kháng $Z_s(f)$ (mạch nối tiếp — lọc thông dải) và $Z_p(f)$ (mạch song song — lọc chặn dải).
3. Quan sát trực tiếp trên dao động ký `OS-5030` ở chế độ `X–Y` sự biến thiên độ lệch pha $\varphi$ giữa điện áp nguồn $u_E$ và dòng điện $i$ (qua $u_R$) khi tần số quét qua điểm cộng hưởng $f_R$.

---

## 2. CƠ SỞ LÝ THUYẾT & 2 SƠ ĐỒ MẠCH ĐIỆN CHUẨN GIÁO TRÌNH (1 MẠCH = 1 HÌNH)

### 2.1. Công thức tần số cộng hưởng, trở kháng và độ lệch pha

- **Độ tự cảm cuộn dây chuẩn HUS** ($\mu_0 = 1{,}26 \times 10^{-6}\text{ H/m}$, $\frac{A}{l} \approx 1{,}4 \times 10^{-2}\text{ m}$):

$$
L = \mu_0 N^2 \frac{A}{l} \quad \Longrightarrow \quad L_{500} = 4{,}41\text{ mH}, \qquad L_{1000} = 17{,}64\text{ mH}
$$

- **Tần số cộng hưởng lý thuyết (công thức Thomson):**

$$
f_{R,\text{lt}} = \frac{1}{2\pi\sqrt{LC}}
$$

- **Mạch $RLC$ mắc nối tiếp (lọc thông dải):** Trở kháng lý thuyết nhánh $LC$ và độ lệch pha toàn mạch:

$$
Z_{s,\text{lt}} = \left|2\pi f L - \frac{1}{2\pi f C}\right|, \qquad \varphi_s = \arctan\!\left(\frac{2\pi f L - \frac{1}{2\pi f C}}{R}\right)
$$

Tại $f = f_R$: $Z_{s,\text{lt}} \to 0$, dòng điện và $U_R$ đạt **cực đại**, $\varphi_s = 0^\circ$.

- **Mạch $(L \parallel C)$ nối tiếp $R$ (lọc chặn dải):** Trở kháng lý thuyết nhánh song song $L \parallel C$ và độ lệch pha:

$$
Z_{p,\text{lt}} = \frac{1}{\left|\frac{1}{2\pi f L} - 2\pi f C\right|}, \qquad \varphi_p = \arctan\!\left(\frac{1}{R\left(\frac{1}{2\pi f L} - 2\pi f C\right)}\right)
$$

Tại $f = f_R$: $Z_{p,\text{lt}} \to \infty$, dòng mạch chính và $U_R$ đạt **cực tiểu**, pha nhảy $180^\circ$ khi quét ngang $f_R$.

- **Công thức tính trở kháng thực nghiệm chuẩn giáo trình HUS** (với $U_E = 6{,}0\text{ V}$):

$$
Z_{\text{tn}} = \frac{U_E - U_R}{U_R} \cdot R
$$

### 2.2. Hai sơ đồ mạch điện chuẩn giáo trình HUS để học thuộc vẽ đi thi (1 mạch = 1 hình)

1. **Hình 1 — Mạch $RLC$ mắc nối tiếp:**
   - **Cấu tạo & đường đi dây:** Đầu vào từ máy phát `EZ FG-7002C` ($U_E = 6{,}0\text{ V}$) ở nhánh trái đi vào nút đỉnh và nối thẳng ra chốt đo $U_E$ ở nhánh phải $\rightarrow$ đi xuống qua cuộn cảm $L$ ($500$/$1000\text{ vòng}$) $\rightarrow$ nối tiếp qua tụ điện $C$ ($1{,}0$/$4{,}7\ \mu\text{F}$) $\rightarrow$ nút trích đo $U_R$ đưa sang nhánh phải $\rightarrow$ đi xuống qua điện trở mẫu $R$ ($100\ \Omega$/$10\ \Omega$) $\rightarrow$ nối về dây chung nối đất (`GND`) phía dưới.
   - **Vai trò linh kiện & lý do mắc nối:** Cuộn $L$ và tụ $C$ mắc nối tiếp tạo cộng hưởng điện áp ($Z_L = Z_C$ tại $f_R$). Điện trở mẫu $R$ mắc nối tiếp ở nhánh dưới sát `GND` để trích dòng điện toàn mạch qua điện áp $U_R = I \cdot R$ (đạt cực đại tại $f_R$). Chốt $U_E$ đo điện áp toàn mạch, chốt $U_R$ đo điện áp trên $R$, và cả hai cùng tham chiếu về dây nối đất chung `GND` để hai kênh dao động ký (`CH1`, `CH2`) dùng chung vỏ mát với máy phát mà **không làm ngắn mạch $L$ hoặc $C$**.

2. **Hình 2 — Mạch $RLC$ mắc song song ($(L \parallel C)$ nối tiếp $R$):**
   - **Cấu tạo & đường đi dây:** Đầu vào từ nguồn ở nhánh trái và chốt đo $U_E$ ở nhánh phải nối vào nút đỉnh $\rightarrow$ rẽ thành hai nhánh song song gồm cuộn cảm $L$ (nhánh trái) và tụ điện $C$ (nhánh phải) $\rightarrow$ chập lại tại nút trích đo $U_R$ đưa sang nhánh phải $\rightarrow$ đi xuống qua điện trở mẫu $R$ $\rightarrow$ về dây chung nối đất (`GND`) phía dưới.
   - **Vai trò linh kiện & lý do mắc nối:** Cụm $L \parallel C$ tạo khung cộng hưởng dòng điện có tổng trở $Z_p$ đạt cực đại tại $f_R$. Điện trở mẫu $R$ vẫn đặt sát dây chung `GND` để trích dòng mạch chính $I = U_R / R$ (giảm về cực tiểu tại $f_R$). Cách bố trí chốt $U_E$, $U_R$ và dây nối đất chung `GND` cho phép đo đồng thời $u_E(t)$ trên `CH1` và $u_R(t)$ trên `CH2` (kể cả khi bật chế độ `X–Y` quan sát độ lệch pha $\varphi = 0^\circ$ tại cộng hưởng) mà tuyệt đối an toàn, không chập mạch qua vỏ BNC.

---

## 3. BẢNG SỐ LIỆU THỰC NGHIỆM (ĐÃ KHÓA THEO EXCEL CHUẨN)

### 3.1. Bảng 2, Bảng 3 & Bảng 6 — Đối chiếu tần số cộng hưởng $f_R$ (Nối tiếp & Song song)

| Tổ hợp $(N, C)$ | $L\ (\text{mH})$ | $f_{R,\text{lt}}\ (\text{Hz})$ | $f_{R,\text{nt}}\ (\text{Hz})$ (Bảng 2) | $U_{\max}\ (\text{V})$ | Sai số nối tiếp | $f_{R,\text{ss}}\ (\text{Hz})$ (Bảng 3) | $U_{\min}\ (\text{V})$ | Sai số song song |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $500\text{ vòng},\ 1{,}0\ \mu\text{F}$ | $4{,}41$ | $2396{,}63$ | $2355{,}80$ | $3{,}70$ | $-1{,}70\%$ | $2318{,}00$ | $0{,}45$ | $-3{,}28\%$ |
| $500\text{ vòng},\ 4{,}7\ \mu\text{F}$ | $4{,}41$ | $1105{,}48$ | $1110{,}90$ | $4{,}30$ | $+0{,}49\%$ | $1073{,}60$ | $2{,}80$ | $-2{,}88\%$ |
| $1000\text{ vòng},\ 1{,}0\ \mu\text{F}$ | $17{,}64$ | $1198{,}31$ | $1178{,}00$ | $3{,}80$ | $-1{,}70\%$ | $1147{,}00$ | $0{,}50$ | $-4{,}28\%$ |
| $1000\text{ vòng},\ 4{,}7\ \mu\text{F}$ | $17{,}64$ | $552{,}74$ | $556{,}95$ | $3{,}90$ | $+0{,}76\%$ | $508{,}00$ | $3{,}00$ | $-8{,}09\%$ |

### 3.2. Bảng 4 & Bảng 7 — Mạch $RLC$ nối tiếp ($N = 1000\text{ vòng},\ C = 1{,}0\ \mu\text{F},\ U_E = 6{,}0\text{ V}$)

| $f\ (\text{Hz})$ | $U_R\ (\text{V})$ ($100\ \Omega$) | $U_R\ (\text{V})$ ($10\ \Omega$) | $Z_s\ (\Omega)$ ($100\ \Omega$) | $Z_s\ (\Omega)$ ($10\ \Omega$) | $Z_{s,\text{lt}}\ (\Omega)$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $50$ | $0{,}30$ | $0{,}05$ | $1900{,}0$ | $1190{,}0$ | $3177{,}6$ |
| $200$ | $1{,}10$ | $0{,}15$ | $445{,}5$ | $390{,}0$ | $773{,}6$ |
| $500$ | $2{,}80$ | $0{,}32$ | $114{,}3$ | $177{,}5$ | $262{,}9$ |
| $1000$ | $4{,}35$ | $0{,}75$ | $37{,}9$ | $70{,}0$ | $48{,}3$ |
| $1220$ ($f_R$) | **$4{,}50$** | **$0{,}80$** | **$33{,}3$** | **$65{,}0$** | **$4{,}8$** |
| $1500$ | $4{,}30$ | $0{,}70$ | $39{,}5$ | $75{,}7$ | $60{,}1$ |
| $2000$ | $3{,}60$ | $0{,}50$ | $66{,}7$ | $110{,}0$ | $142{,}1$ |
| $5000$ | $1{,}50$ | $0{,}20$ | $300{,}0$ | $290{,}0$ | $522{,}3$ |
| $10000$ | $0{,}80$ | $0{,}10$ | $650{,}0$ | $590{,}0$ | $1092{,}4$ |
| $20000$ | $0{,}40$ | $0{,}05$ | $1400{,}0$ | $1190{,}0$ | $2208{,}8$ |

### 3.3. Bảng 5 & Bảng 8 — Mạch $(L \parallel C)$ nối tiếp $R$ (Đã sửa lỗi đảo cột theo Excel chuẩn)

| $f\ (\text{Hz})$ | $U_R\ (\text{V})$ ($100\ \Omega$) | $U_R\ (\text{V})$ ($10\ \Omega$) | $Z_p\ (\Omega)$ ($100\ \Omega$) | $Z_p\ (\Omega)$ ($10\ \Omega$) | $Z_{p,\text{lt}}\ (\Omega)$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $50$ | $2{,}10$ | $0{,}50$ | **$185{,}7$** | **$110{,}0$** | $5{,}6$ |
| $200$ | $2{,}10$ | $0{,}50$ | **$185{,}7$** | **$110{,}0$** | $22{,}8$ |
| $500$ | $1{,}90$ | $0{,}32$ | $215{,}8$ | $177{,}5$ | $67{,}1$ |
| $1000$ | $0{,}75$ | $0{,}35$ | $700{,}0$ | $161{,}4$ | $365{,}1$ |
| $1220$ ($f_R$) | **$0{,}50$** | **$0{,}10$** | **$1100{,}0$** | **$590{,}0$** | **$3702{,}5$** |
| $1500$ | $1{,}30$ | $0{,}20$ | $361{,}5$ | $290{,}0$ | $293{,}3$ |
| $2000$ | $1{,}90$ | $0{,}30$ | $215{,}8$ | $190{,}0$ | $124{,}1$ |
| $5000$ | $2{,}40$ | $0{,}50$ | **$150{,}0$** | **$110{,}0$** | $33{,}8$ |
| $10000$ | $2{,}50$ | $0{,}55$ | $140{,}0$ | $99{,}1$ | $16{,}1$ |
| $20000$ | $2{,}55$ | $0{,}60$ | **$135{,}3$** | **$90{,}0$** | $8{,}0$ |

*(Ghi chú: Tại mốc $500\text{–}1000\text{ Hz}$ của cột $R = 10\ \Omega$, $U_R$ dao động nhẹ $0{,}32 \to 0{,}35\text{ V}$ do sai số đọc biên độ nhỏ trên lưới CRT; giá trị $Z_p$ ở 4 mốc `50, 200, 5000, 20000 Hz` đã được khôi phục đúng cột theo `Bang_So_Lieu_Bai_8- bản chuẩn.xlsx`.)*

---

## 4. BIỆN LUẬN SAI SỐ & KẾT LUẬN

1. **Tần số cộng hưởng:** Mạch nối tiếp bám rất sát lý thuyết Thomson (sai số $-1{,}70\% \div +0{,}76\%$); mạch song song thấp hơn $2{,}88\% \div 8{,}09\%$ do điện trở thuần $r_L$ của cuộn dây làm dịch đỉnh cộng hưởng xuống $f_{R,\text{ss}} = f_R\sqrt{1 - \frac{r_L^2 C}{L}}$.
2. **Đặc tuyến trở kháng $Z_s(f)$ và $Z_p(f)$:**
   - Mạch nối tiếp có đồ thị hình chữ V (cực tiểu $33{,}3\text{–}65{,}0\ \Omega$ tại $1220\text{ Hz}$, đóng vai trò **bộ lọc thông dải**).
   - Mạch song song có đỉnh nhọn hướng lên (cực đại $1100{,}0\ \Omega$ tại $1220\text{ Hz}$, đóng vai trò **bộ lọc chặn dải / bẫy sóng**).
   - **Giải thích sự chênh lệch giữa $Z_{\text{tn}}$ và $Z_{\text{lt}}$:** (i) Công thức $Z = \frac{U_E - U_R}{U_R} \cdot R$ là phép gần đúng vô hướng bỏ qua góc lệch pha giữa $u_R$ và $u_{LC}$ (công thức véctơ chuẩn là $Z_{\text{véctơ}} = R\sqrt{(U_E/U_R)^2 - 1}$); (ii) Nội trở ra $50\ \Omega$ của máy phát `EZ FG-7002C` và điện trở thuần $r_L$ của cuộn dây đồng gây sụt áp phụ, khiến $Z_s$ tại cộng hưởng không về $0\ \Omega$ và $Z_p$ không tiến tới $\infty$.
3. **Độ lệch pha $\varphi$:** Quan sát trên `OS-5030` chế độ `X–Y` xác nhận tại cộng hưởng $\varphi = 0^\circ$ (đoạn thẳng nghiêng), mạch nối tiếp đổi dấu mượt từ $-90^\circ \to 0^\circ \to +90^\circ$, còn mạch song song có bước nhảy pha $180^\circ$ khi quét ngang $f_R$.
