# TÀI LIỆU ÔN TẬP & LUYỆN THI VẤN ĐÁP BÀI 5 — DAO ĐỘNG ĐIỆN TỪ (MẠCH RC, DAO ĐỘNG TẮT DẦN LC & DAO ĐỘNG DUY TRÌ HARTLEY)

**Định dạng chuẩn:** Times New Roman, cỡ chữ 16pt — Công thức toán–vật lý LaTeX chuẩn sách giáo trình — Hệ thống ôn tập thực hành Vật lý Đại cương 2 (HUS).

---

## 1. MỤC ĐÍCH THÍ NGHIỆM

1. Khảo sát quá trình **nạp và phóng điện của tụ điện qua điện trở** trong mạch $RC$ bằng hệ đo giao tiếp máy tính **Sensor-CASSY 2**; xác định thực nghiệm hằng số thời gian $\tau = RC$ ở nhiều mức điện áp nguồn $U = 5 \div 10\text{ V}$ và kiểm chứng tính độc lập của $\tau$ đối với điện áp đặt vào.
2. Khảo sát **dao động điện từ tắt dần** trong mạch $RLC$ (cuộn cảm có lõi sắt từ ghép từ 2 nửa cuộn dây $L = 500\text{ H}$, tụ $C = 40\ \mu\text{F}$); đo các cực đại/cực tiểu điện áp theo thời gian, vẽ đồ thị tuyến tính $\ln\!\left(\frac{U_1}{U_i}\right)$ theo $t_i$ để xác định hệ số tắt dần $\delta$, tần số dao động tắt dần $f_{\text{tắt dần}}$ và độ lệch pha $\varphi$ giữa điện áp trên tụ $u_C(t)$ với dòng điện $i(t)$.
3. Lắp ráp và khảo sát **mạch tạo dao động điều hòa duy trì kiểu Hartley** dùng Transistor NPN hồi tiếp dương qua điểm giữa cuộn dây $L$; đo tần số dao động riêng $f_0$ và độ lệch pha $\varphi$ giữa $u_C$ và $i$, so sánh trực tiếp với mạch dao động tắt dần.

---

## 2. CƠ SỞ LÝ THUYẾT & CÔNG THỨC TRỌNG TÂM

### 2.1. Quá trình nạp – phóng tụ trong mạch $RC$

Áp dụng định luật Kirchhoff cho mạch $RC$ nối tiếp khi nạp tụ từ nguồn không đổi $U_0$:

$$
R \frac{\text{d}q}{\text{d}t} + \frac{q}{C} = U_0 \quad \Longrightarrow \quad u_C(t) = U_0 \left(1 - e^{-\frac{t}{\tau}}\right)
$$

Khi gạt khóa $K$ sang nhánh phóng điện (ngắn mạch qua điện trở $R$):

$$
u_C(t) = U_0 \, e^{-\frac{t}{\tau}}, \qquad \tau = R C
$$

Tại thời điểm $t = \tau$, điện áp trên tụ đạt $u_C(\tau) = U_0 \left(1 - e^{-1}\right) \approx 0{,}632\, U_0$ khi nạp và giảm còn $u_C(\tau) = U_0 \, e^{-1} \approx 0{,}368\, U_0$ khi phóng. Với bộ thông số chuẩn HUS ($R_{\text{RC}} = 100\text{ k}\Omega$, $C = 40\ \mu\text{F}$):

$$
\tau_{\text{lt}} = R_{\text{RC}} C = 100 \times 10^3 \times 40 \times 10^{-6} = 4{,}00\text{ s} = 4000\text{ ms}
$$

### 2.2. Dao động điện từ tắt dần trong mạch $RLC$

Phương trình vi phân của điện tích $q(t)$ trong mạch kín gồm $L$, $C$ và tổng điện trở thuần $R_{\Sigma}$:

$$
L \frac{\text{d}^2 q}{\text{d}t^2} + R_{\Sigma} \frac{\text{d}q}{\text{d}t} + \frac{q}{C} = 0
$$

Đặt tần số góc riêng $\omega_0 = \frac{1}{\sqrt{LC}}$ và hệ số tắt dần $\delta = \frac{R_{\Sigma}}{2L}$. Trong chế độ tắt dần yếu ($\delta < \omega_0$), nghiệm của điện áp trên tụ có dạng:

$$
u_C(t) = U_0 \, e^{-\delta t} \cos(\omega t + \varphi_0), \qquad \omega = \sqrt{\omega_0^2 - \delta^2}
$$

- **Tần số dao động tắt dần lý thuyết:**

$$
f_{\text{lt, tắt dần}} = \frac{\omega}{2\pi} = \frac{\sqrt{\omega_0^2 - \delta_{\text{lt}}^2}}{2\pi} = \sqrt{f_0^2 - \left(\frac{\delta_{\text{lt}}}{2\pi}\right)^2}
$$

- **Xác định $\delta$ bằng phương pháp hồi quy tuyến tính:** Với hai cực đại (hoặc cực tiểu) thứ $1$ và thứ $i$ cách nhau thời gian $t_i = (i - 1)T$:

$$
\frac{U_1}{U_i} = e^{\delta t_i} \quad \Longrightarrow \quad \ln\!\left(\frac{U_1}{U_i}\right) = \delta \, t_i
$$

Hệ số góc của đường thẳng $\ln\!\left(\frac{U_1}{U_i}\right)$ theo $t_i$ chính là hệ số tắt dần $\delta$.

- **Thông số lý thuyết chuẩn HUS:** $L = 500\text{ H}$, $R_{\Sigma} = 2 \times 150\ \Omega = 300\ \Omega$, $C = 40\ \mu\text{F}$:

$$
\delta_{\text{lt}} = \frac{300}{2 \times 500} = 0{,}3000\text{ s}^{-1}, \qquad f_0 = \frac{1}{2\pi\sqrt{500 \times 40 \times 10^{-6}}} = 1{,}1254\text{ Hz}, \qquad f_{\text{lt, tắt dần}} = 1{,}1244\text{ Hz}
$$

### 2.3. Dao động điện từ duy trì (Mạch Hartley)

Để bù hoàn toàn năng lượng tiêu hao do điện trở thuần $R_{\Sigma}$ và tổn hao lõi sắt từ, mạch Hartley dùng **Transistor NPN** lấy nguồn năng lượng một chiều $U_{\text{DC}}$ và trích một phần tín hiệu hồi tiếp dương cùng pha từ điểm giữa (tap giữa) của cuộn cảm $L$ đưa về cực gốc $B$. Khi hệ số khuếch đại đủ bù tổn hao ($\delta_{\text{hiệu dụng}} \to 0$), mạch dao động điều hòa bền vững với biên độ không đổi và tần số gần bằng tần số riêng $f_0 = 1{,}1254\text{ Hz}$; điện áp $u_C(t)$ và dòng điện $i(t) = C \frac{\text{d}u_C}{\text{d}t}$ vuông pha nhau ($\varphi_{\text{lt}} = 90^\circ$).

---

## 3. QUY TRÌNH LẮP RÁP THIẾT BỊ (BỘ LEYBOLD HUS)

1. **Chuẩn bị hệ đo máy tính:** Kết nối khối **Sensor-CASSY 2** với máy tính chạy phần mềm **CASSY Lab 2** qua cáp USB; kiểm tra nhận đủ 2 kênh đo `INPUT A` (đo dòng điện $i(t)$ qua shunt nội) và `INPUT B` (đo điện áp $u_C(t)$ song song hai bản tụ $C$).
2. **Kiểm tra bảng mạch và linh kiện chuẩn:** Đọc đúng thông số thực trên bảng mạch HUS: điện trở $R_{\text{RC}} = 100\text{ k}\Omega$, tụ điện $C = 40\ \mu\text{F}$, cuộn cảm lõi sắt ghép chữ U–I có điểm giữa tổng độ tự cảm $L = 500\text{ H}$ (mỗi nửa $150\ \Omega$, tổng $R_{\Sigma} = 300\ \Omega$), khóa chuyển mạch nạp/phóng $K$, khóa hồi tiếp $K_1$ và Transistor NPN.
3. **Sơ đồ 1 — Mạch $RC$:** Nối nguồn một chiều $U = 5 \div 10\text{ V}$ qua khóa chuyển mạch $K$ vào mạch nối tiếp $R_{\text{RC}} - C$. Nối kênh `INPUT B` song song hai đầu tụ $C$ (đúng cực tính đỏ `+`, đen `-`).
4. **Sơ đồ 2 — Mạch dao động tắt dần $LC$:** Giữ nguyên tụ $C = 40\ \mu\text{F}$, thay nhánh phóng qua $R$ bằng nhánh phóng qua cuộn dây $L = 500\text{ H}$ mắc nối tiếp với kênh dòng `INPUT A` của CASSY. Kênh `INPUT B` vẫn mắc song song hai đầu tụ $C$. Đảm bảo khóa hồi tiếp $K_1$ ở trạng thái **mở**.
5. **Sơ đồ 3 — Mạch dao động duy trì Hartley:** Cấp nguồn DC nuôi Transistor ($9 \div 15\text{ V}$), nối điểm giữa cuộn cảm $L$ vào nhánh hồi tiếp cực $B$ và đóng khóa $K_1$. Kiểm tra đúng chiều dây nối hai nửa cuộn cảm để tạo **hồi tiếp dương** (nếu đấu ngược cực một nửa cuộn dây sẽ thành hồi tiếp âm và mạch không tự kích dao động được).

---

## 4. TRÌNH TỰ THAO TÁC ĐO TRÊN CASSY LAB 2

1. **Đo hằng số thời gian $\tau$ (Bảng 2 — Mạch $RC$):**
   - Đặt điện áp nguồn lần lượt $U = 5;\ 6;\ 7;\ 8;\ 9;\ 10\text{ V}$.
   - Ở mỗi mức điện áp, bật chế độ ghi theo thời gian trên CASSY Lab 2 (khoảng thời gian lấy mẫu $\Delta t \approx 20\text{ ms}$, tổng thời gian ghi $15 \div 20\text{ s}$).
   - Gạt khóa $K$ sang vị trí **Nạp** đến khi đường cong $u_C(t)$ nằm ngang bão hòa, rồi gạt nhanh sang **Phóng** về $0\text{ V}$.
   - Dùng công cụ *Fit hàm mũ* ($U_0 e^{-t/\tau}$) hoặc đọc trực tiếp khoảng thời gian $\Delta t$ để $u_C$ giảm còn $36{,}8\%\,U_0$; lặp lại 3 lần ở mỗi mức điện áp.
2. **Đo dao động tắt dần $LC$ (Bảng 3, 4, 5):**
   - Nạp đầy tụ $C$ ở mức $U \approx 10\text{ V}$ rồi gạt khóa $K$ sang vị trí phóng qua cuộn dây $L$.
   - Trên đồ thị $u_C(t)$ và $i(t)$ của CASSY Lab 2, dùng công cụ con trỏ (*Coordinate / Peak*) đọc chính xác giá trị 6 cực đại liên tiếp $U_1 \dots U_6$ (Bảng 3) và 6 cực tiểu liên tiếp $U'_1 \dots U'_6$ (Bảng 4) trong 3 lần phóng.
   - Đo chu kỳ $T$ giữa hai đỉnh cùng pha liên tiếp ($T \approx 0{,}8699\text{ s}$) để tính tần số $f = 1/T$ và đo độ lệch thời gian $\Delta t_{\varphi}$ giữa đỉnh $u_C$ với đỉnh $i$ lân cận để suy ra góc lệch pha $\varphi = \frac{\Delta t_{\varphi}}{T} \cdot 360^\circ$ (Bảng 5).
3. **Đo dao động duy trì Hartley (Bảng 6):**
   - Đóng khóa hồi tiếp $K_1$, cấp nguồn DC ổn định cho Transistor để hệ tự kích dao động ổn định (biên độ không đổi theo thời gian).
   - Ghi lại 3 lần đo tần số $f$ (từ chu kỳ $T$ trên CASSY) và góc lệch pha $\varphi$ giữa $u_C(t)$ và $i(t)$.

---

## 5. LƯU Ý THỰC TẾ & CÁC LỖI THƯỜNG GẶP KHI LÀM THÍ NGHIỆM

- **Lệch giá trị $\tau$ thực tế ($-12{,}57\%$):** Tụ hóa/tụ phim công suất lớn $40\ \mu\text{F}$ thường có dung sai sản xuất $\pm 10\% \div 20\%$ và bị lão hóa theo thời gian, đồng thời nội trở vào của cổng `INPUT B` trên Sensor-CASSY mắc song song với tụ làm điện trở tương đương giảm nhẹ $\Rightarrow \tau_{\text{tn}} = 3{,}497\text{ s}$ thấp hơn $\tau_{\text{lt}} = 4{,}00\text{ s}$.
- **Hệ số tắt dần $\delta_{\text{tn}}$ lớn hơn $\delta_{\text{lt}}$ ($+42{,}27\%$):** Công thức $\delta_{\text{lt}} = \frac{R_{\Sigma}}{2L} = 0{,}3000\text{ s}^{-1}$ chỉ tính phần điện trở thuần một chiều $R_{\Sigma} = 300\ \Omega$ của dây đồng. Thực tế khi dao động xoay chiều trong cuộn cảm có **lõi sắt từ**, còn phát sinh tổn hao **dòng điện Foucault** (dòng xoáy), tổn hao **từ trễ** trong lõi thép, nội trở shunt của `INPUT A` và điện trở tiếp xúc giắc cắm, khiến tổng điện trở hiệu dụng tăng lên khoảng $427\ \Omega$ và kéo $\delta_{\text{tn}}$ lên $0{,}4268\text{ s}^{-1}$.
- **Lỗi đấu dây Hartley không dao động:** Nếu mạch chỉ tắt dần khi đóng $K_1$, nguyên nhân phổ biến nhất là đấu ngược pha một trong hai nửa cuộn cảm (tạo hồi tiếp âm thay vì hồi tiếp dương) hoặc điện áp nguồn nuôi Transistor quá thấp dưới ngưỡng phân cực.
- **Nhầm lẫn thông số trên tài liệu cũ:** Cần tránh ghi nhầm $L = 500\text{ mH}$ (đúng là $500\text{ H}$) hoặc nhầm kết quả $\delta = 0{,}4268\text{ s}^{-1}$ thành điện trở $426{,}8\ \Omega$ khi lập bảng lý thuyết.

---

## 6. HƯỚNG DẪN GHI CHÉP BẢNG SỐ LIỆU CHUẨN

- **Bảng 2 ($RC$):** Ghi đủ 3 lần đo $\tau_1, \tau_2, \tau_3$ (đơn vị $\text{ms}$) cho từng mức điện áp $U = 5 \dots 10\text{ V}$, sau đó tính trung bình từng dòng $\bar{\tau}_U$ và trung bình chung toàn bộ 18 phép đo $\bar{\tau}_{\text{tn}} = 3497{,}22\text{ ms} \approx 3{,}497\text{ s}$.
- **Bảng 3 & Bảng 4 ($LC$ tắt dần):** Ghi 3 lần đo biên độ cho từng đỉnh cực đại $i = 1 \dots 6$ (dương) và cực tiểu $i = 1 \dots 6$ (âm), tính $U_{\text{tb}}$, thời điểm tương ứng $t_i = (i - 1)T$ với $T = 0{,}8699\text{ s}$ và cột $\ln\!\left(\frac{U_1}{U_i}\right)$.
- **Bảng 5 & Bảng 6 ($f$ và $\varphi$):** Tách riêng rành mạch 3 lần đo tần số $f$ ($\text{Hz}$) và độ lệch pha $\varphi$ (độ) cho mạch tắt dần (Bảng 5) và mạch duy trì Hartley (Bảng 6); tuyệt đối không sao chép đè cột $\varphi$ giữa hai bảng.

---

## 7. HƯỚNG DẪN XỬ LÝ SỐ LIỆU & ĐÁNH GIÁ SAI SỐ

1. **Mạch $RC$:**
   - Giá trị trung bình 18 phép đo: $\bar{\tau}_{\text{tn}} = 3497{,}22\text{ ms} \approx 3{,}497\text{ s}$; độ lệch chuẩn mẫu $\sigma = 83{,}53\text{ ms}$; sai số chuẩn của trung bình $\sigma_{\bar{\tau}} = 19{,}69\text{ ms}$.
   - Sai số tương đối so với $\tau_{\text{lt}} = 4000\text{ ms}$:
     $$
     \varepsilon_{\tau} = \frac{3497{,}22 - 4000}{4000} \times 100\% = -12{,}57\%
     $$
2. **Hệ số tắt dần $\delta$ (hồi quy tuyến tính OLS $\ln(U_1/U_i) = \delta t_i + b$):**
   - Nhánh cực đại (Bảng 3): $\delta_1 = 0{,}4325 \pm 0{,}0070\text{ s}^{-1}$, $b_1 = -0{,}0238$, $R^2 = 0{,}9990$.
   - Nhánh cực tiểu (Bảng 4): $\delta_2 = 0{,}4211 \pm 0{,}0057\text{ s}^{-1}$, $b_2 = -0{,}0178$, $R^2 = 0{,}9993$.
   - Trung bình thực nghiệm: $\delta_{\text{tn}} = \frac{\delta_1 + \delta_2}{2} = 0{,}4268\text{ s}^{-1}$.
   - Sai số tương đối so với $\delta_{\text{lt}} = 0{,}3000\text{ s}^{-1}$:
     $$
     \varepsilon_{\delta} = \frac{0{,}4268 - 0{,}3000}{0{,}3000} \times 100\% = +42{,}27\%
     $$
3. **Tần số & độ lệch pha:**
   - Bảng 5 ($LC$ tắt dần): $\bar{f}_5 = 1{,}1482\text{ Hz}$ (sai số $+2{,}12\%$ so với $f_{\text{lt, tắt dần}} = 1{,}1244\text{ Hz}$; nếu thay $\delta_{\text{tn}} = 0{,}4268\text{ s}^{-1}$ thì $f_{\text{lt}}^* = 1{,}1233\text{ Hz}$, sai số $+2{,}21\%$); $\bar{\varphi}_5 = 89{,}47^\circ$ (sai số $-0{,}59\%$ so với $90^\circ$).
   - Bảng 6 (Hartley): $\bar{f}_6 = 1{,}1013\text{ Hz}$ (sai số $-2{,}14\%$ so với $f_0 = 1{,}1254\text{ Hz}$); $\bar{\varphi}_6 = 90{,}03^\circ$ (sai số $+0{,}04\%$ so với $90^\circ$).

---

## 8. NHẬT KÝ RÀ SOÁT & KHÓA SỐ LIỆU BÁO CÁO BÀI 5

- **Chuẩn hóa thông số thiết bị HUS:** Đã đính chính các lỗi in/ghi chép cũ ($500\text{ mH} \to 500\text{ H}$, $R_{\Sigma} = 300\ \Omega$, $\tau_{\text{lt}} = 4{,}00\text{ s}$, $\delta_{\text{lt}} = 0{,}3000\text{ s}^{-1}$, $f_{\text{lt, tắt dần}} = 1{,}1244\text{ Hz}$, $f_0 = 1{,}1254\text{ Hz}$).
- **Khóa Bảng 6 theo bản đo đúng:** Giữ bộ tần số Hartley từ `Bài 5_THVL2.pdf` (`1,1070; 1,0900; 1,1070 Hz`, trung bình `1,1013 Hz`, sai số `-2,14%`), loại bỏ hoàn toàn bộ số `833 Hz` trong file Excel cũ bị tính nhầm với $L = 0{,}9\text{ mH}$.
- **Khóa độ lệch pha $\varphi$ theo Phương án A (Excel):** Tách rõ hai phép đo độc lập cho Bảng 5 (`89,5°; 89,2°; 89,7°` $\Rightarrow 89{,}47^\circ$) và Bảng 6 (`90,1°; 90,1°; 89,9°` $\Rightarrow 90{,}03^\circ$), tránh lỗi copy trùng `92,33°` giữa hai bảng như bản PDF cũ.

---

## 9. NGÂN HÀNG CÂU HỎI VẤN ĐÁP HUS (5 TẦNG TƯ DUY)

### Câu 1 (Tầng 1 — Bản chất vật lý): Ý nghĩa vật lý của hằng số thời gian $\tau = RC$ là gì? Tại sao khi thay đổi điện áp nguồn từ $5\text{ V}$ lên $10\text{ V}$ thì $\tau$ vẫn gần như không đổi?
- **Trả lời chuẩn:** Hằng số thời gian $\tau = RC$ đặc trưng cho tốc độ nạp/phóng điện của tụ điện trong mạch $RC$: sau khoảng thời gian đúng bằng $\tau$, điện áp trên tụ tăng lên đạt $1 - e^{-1} \approx 63{,}2\%$ giá trị nguồn $U_0$ (khi nạp) hoặc giảm còn $e^{-1} \approx 36{,}8\%$ giá trị ban đầu (khi phóng). Vì phương trình vi phân $RC\frac{\text{d}u_C}{\text{d}t} + u_C = U_0$ là phương trình tuyến tính có hằng số đặc trưng chỉ phụ thuộc vào cấu tạo linh kiện $R$ và $C$, nên $\tau$ hoàn toàn độc lập với biên độ điện áp nguồn $U_0$. Thực nghiệm ở Bảng 2 xác nhận điều này khi $\bar{\tau}$ dao động rất hẹp quanh $3497{,}22\text{ ms}$ ($\sigma = 83{,}53\text{ ms}$) trên toàn dải $5 \div 10\text{ V}$.
- **Câu hỏi đào sâu:** Nếu thay tụ $C = 40\ \mu\text{F}$ bằng tụ lớn gấp đôi thì đồ thị phóng điện thay đổi thế nào?
- **Bẫy vấn đáp:** Đừng nói "tụ nạp đầy hoàn toàn sau thời gian $\tau$" — sau $1\tau$ tụ mới nạp được $63{,}2\%$, phải sau khoảng $5\tau$ mới coi là bão hòa ($> 99{,}3\%$).

### Câu 2 (Tầng 2 — Phân tích sai số): Tại sao hệ số tắt dần thực nghiệm $\delta_{\text{tn}} = 0{,}4268\text{ s}^{-1}$ lại lớn hơn tới $+42{,}27\%$ so với lý thuyết $\delta_{\text{lt}} = 0{,}3000\text{ s}^{-1}$?
- **Trả lời chuẩn:** Công thức $\delta_{\text{lt}} = \frac{R_{\Sigma}}{2L} = \frac{300}{2 \times 500} = 0{,}3000\text{ s}^{-1}$ chỉ mới kể đến điện trở thuần một chiều của hai nửa cuộn dây đồng ($300\ \Omega$). Khi mạch dao động thực tế, cuộn dây $500\text{ H}$ sử dụng lõi sắt từ ghép chữ U–I nên xuất hiện thêm **tổn hao dòng điện Foucault** (dòng điện xoáy trong các lá thép), **tổn hao từ trễ** do đảo từ liên tục, cộng thêm điện trở shunt của kênh dòng `INPUT A` và điện trở tiếp xúc dây nối. Tổng tổn hao này tương đương một điện trở phụ khoảng $127\ \Omega$, làm điện trở hiệu dụng tăng lên $\approx 427\ \Omega$ và kéo $\delta_{\text{tn}}$ tăng lên $0{,}4268\text{ s}^{-1}$.
- **Câu hỏi đào sâu:** Nếu tháo bỏ thanh sắt chữ I phía trên lõi từ thì $\delta$ và $f$ sẽ thay đổi ra sao?
- **Bẫy vấn đáp:** Tuyệt đối không đổ lỗi chung chung do "đọc nhầm thước" hay "sai số ngẫu nhiên", vì sai số $+42{,}27\%$ là **sai số hệ thống** mang bản chất vật lý rõ rệt (và hai hệ số tương quan hồi quy đều rất cao $R^2 = 0{,}9990$ và $0{,}9993$).

### Câu 3 (Tầng 2 — Xử lý số liệu): Tại sao phải đo cả 6 cực đại (Bảng 3) lẫn 6 cực tiểu (Bảng 4) và vẽ đồ thị $\ln(U_1/U_i)$ theo $t_i$ thay vì chỉ lấy hai đỉnh đầu chia nhau?
- **Trả lời chuẩn:** Nếu chỉ lấy tỷ số hai đỉnh $U_1, U_2$ thì sai số đọc con trỏ tại một điểm sẽ phóng đại trực tiếp vào $\delta$, đồng thời không phát hiện được độ lệch điểm không (offset DC) của cảm biến điện áp. Việc hồi quy tuyến tính qua 6 đỉnh liên tiếp vừa triệt tiêu nhiễu ngẫu nhiên (cho $R^2 \ge 0{,}9990$), vừa kiểm tra xem đường bao có đúng quy luật hàm mũ $e^{-\delta t}$ hay không. Đo song song cả nhánh cực đại ($\delta_1 = 0{,}4325\text{ s}^{-1}$) và nhánh cực tiểu ($\delta_2 = 0{,}4211\text{ s}^{-1}$) rồi lấy trung bình $\delta_{\text{tn}} = 0{,}4268\text{ s}^{-1}$ giúp khử sai lệch bất đối xứng của đường gốc $0\text{ V}$.
- **Câu hỏi đào sâu:** Độ chênh lệch giữa $|U_1| = 6{,}39\text{ V}$ (cực đại) và $|U'_1| = 7{,}59\text{ V}$ (cực tiểu) nói lên điều gì?
- **Bẫy vấn đáp:** Ở Bảng 4 các giá trị $U_i$ đều mang dấu âm, nhưng tỷ số $\frac{U_1}{U_i} = \frac{-7{,}59}{-5{,}33} > 0$ nên $\ln(U_1/U_i)$ vẫn dương và tăng tuyến tính theo $t_i$.

### Câu 4 (Tầng 3 — Nguyên lý mạch điện): Trong mạch dao động duy trì Hartley, Transistor đóng vai trò gì? Điều kiện để mạch tự kích và duy trì dao động điều hòa là gì?
- **Trả lời chuẩn:** Trong mạch Hartley, khung dao động $LC$ vẫn quyết định tần số dao động $f_0 = \frac{1}{2\pi\sqrt{LC}}$, còn **Transistor NPN** đóng vai trò là van khuếch đại tích cực lấy năng lượng từ nguồn một chiều $U_{\text{DC}}$ để bù đúng bằng phần năng lượng tiêu hao trên điện trở và lõi sắt sau mỗi chu kỳ. Hai điều kiện bắt buộc (tiêu chuẩn Barkhausen) để tự kích dao động là: (1) **Điều kiện biên độ**: hệ số khuếch đại vòng $K \beta \ge 1$ (bù đủ tổn hao); (2) **Điều kiện pha**: tín hiệu hồi tiếp trích từ điểm giữa cuộn dây $L$ đưa về cực $B$ phải là **hồi tiếp dương** (cùng pha với dao động trong khung $LC$, tổng dịch pha vòng bằng $2k\pi$).
- **Câu hỏi đào sâu:** Điều gì xảy ra nếu ta đảo ngược hai đầu dây của một nửa cuộn cảm trong mạch Hartley?
- **Bẫy vấn đáp:** Transistor **không tạo ra tần số dao động** mà chỉ làm nhiệm vụ bù năng lượng; tần số vẫn do $L$ và $C$ chi phối (chỉ giảm nhẹ $-2{,}14\%$ do điện dung ký sinh của Transistor và ảnh hưởng bão hòa lõi từ).

### Câu 5 (Tầng 3 — Quan hệ pha): Tại sao về mặt lý thuyết độ lệch pha giữa điện áp trên tụ $u_C(t)$ và dòng điện $i(t)$ bằng $90^\circ$? Trong mạch tắt dần $LC$, góc lệch pha thực tế có đúng bằng $90^\circ$ không?
- **Trả lời chuẩn:** Với dao động điều hòa không tắt dần (mạch Hartley lý tưởng), $u_C(t) = U_0 \cos(\omega_0 t)$ nên $i(t) = C\frac{\text{d}u_C}{\text{d}t} = -\omega_0 C U_0 \sin(\omega_0 t) = \omega_0 C U_0 \cos(\omega_0 t + 90^\circ)$, tức dòng điện sớm pha hơn điện áp đúng $90^\circ$ (thực nghiệm Bảng 6 đo được $90{,}03^\circ$, sai số chỉ $+0{,}04\%$). Trong mạch tắt dần $LC$, do có thừa số suy giảm $e^{-\delta t}$, đạo hàm sinh thêm số hạng $-\delta u_C$: $i(t) = C e^{-\delta t}[-\delta \cos(\omega t) - \omega \sin(\omega t)]$, làm góc lệch pha tăng nhẹ thành $\varphi = 90^\circ + \arctan(\delta/\omega) \approx 93{,}4^\circ$. Tuy nhiên vì đo trên CASSY bằng cách so sánh khoảng cách giữa các đỉnh cực trị trong chế độ tắt dần yếu ($\delta \ll \omega$), kết quả thực nghiệm Bảng 5 thu được $89{,}47^\circ$ (lệch $-0{,}59\%$ so với $90^\circ$).
- **Câu hỏi đào sâu:** Nếu không biết trước đồ thị nào là $u_C$ và đồ thị nào là $i$ trên màn hình CASSY Lab 2, nhìn vào thứ tự xuất hiện các đỉnh làm sao phân biệt được?
- **Bẫy vấn đáp:** Đỉnh dòng điện $i(t)$ luôn xuất hiện **trước** đỉnh điện áp $u_C(t)$ một khoảng $\approx T/4$ (dòng sớm pha hơn điện áp trên tụ).

### Câu 6 (Tầng 4 — Xử lý tình huống thực nghiệm): Khi làm thực tế, em đóng khóa $K_1$ sang chế độ Hartley nhưng màn hình CASSY chỉ hiện một đường thẳng nằm ngang hoặc dao động tắt dần như mạch $LC$. Em kiểm tra và xử lý theo trình tự nào?
- **Trả lời chuẩn:** Kiểm tra lần lượt 4 điểm theo thứ tự xác suất cao nhất: (1) Kiểm tra nguồn DC nuôi Transistor đã bật và đặt đúng dải $9 \div 15\text{ V}$ chưa; (2) Kiểm tra khóa $K_1$ đã đóng chắc và giắc nối điểm giữa cuộn dây $L$ có lỏng không; (3) **Đảo lại hai đầu dây của một nửa cuộn cảm hồi tiếp** — đây là lỗi phổ biến nhất khiến hồi tiếp dương biến thành hồi tiếp âm làm dập tắt dao động; (4) Kiểm tra khe hở lõi sắt từ chữ U–I (nếu lõi lắp hở mạnh làm giảm $L$ và giảm hệ số ghép hỗ cảm $M$ giữa hai nửa cuộn dây, khiến hệ số hồi tiếp $\beta$ không đủ ngưỡng tự kích).
- **Câu hỏi đào sâu:** Nếu tăng điện áp nguồn DC nuôi Transistor quá cao thì dạng sóng trên CASSY Lab 2 có còn là hình sin đẹp không?
- **Bẫy vấn đáp:** Tăng quá cao sẽ làm Transistor rơi vào vùng bão hòa/cắt ngắt, đỉnh sóng hình sin bị **xén bằng (clipping)** và phát sinh nhiều họa âm bậc cao.

### Câu 7 (Tầng 5 — So sánh & Phản biện số liệu): So sánh tần số đo được ở Bảng 5 ($\bar{f}_5 = 1{,}1482\text{ Hz}$) và Bảng 6 ($\bar{f}_6 = 1{,}1013\text{ Hz}$). Tại sao theo lý thuyết $f_{\text{tắt dần}} < f_0$, nhưng thực nghiệm lại cho $\bar{f}_5 > \bar{f}_6$?
- **Trả lời chuẩn:** Về mặt lý thuyết tuyến tính thuần túy, $f_{\text{lt, tắt dần}} = 1{,}1244\text{ Hz}$ chỉ nhỏ hơn $f_0 = 1{,}1254\text{ Hz}$ đúng $0{,}0010\text{ Hz}$ ($0{,}09\%$) — sự chênh lệch này nhỏ hơn nhiều so với sai số thực tế của mạch ($\approx 2\%$). Trong thực nghiệm: (1) Ở chế độ tắt dần (Bảng 5), biên độ dòng điện giảm nhanh về gần $0$, lõi sắt từ làm việc ở vùng từ trường yếu nơi độ từ thẩm hiệu dụng $\mu$ nhỏ hơn một chút nên $L_{\text{thực}}$ giảm nhẹ, kéo $\bar{f}_5$ lên $1{,}1482\text{ Hz}$ ($+2{,}12\%$); (2) Ở chế độ Hartley (Bảng 6), ngoài điện dung $C$ còn có điện dung tiếp giáp ký sinh của Transistor và mạch phân cực mắc song song vào khung dao động, đồng thời biên độ dòng duy trì lớn làm độ từ thẩm lõi sắt tăng nhẹ $\Rightarrow L_{\text{thực}} C_{\text{thực}}$ tăng lên một chút, kéo $\bar{f}_6$ giảm xuống $1{,}1013\text{ Hz}$ ($-2{,}14\%$).
- **Câu hỏi đào sâu:** Trong file Excel cũ từng xuất hiện giá trị $833\text{ Hz}$ cho Bảng 6; dựa vào vật lý làm sao em phát hiện ngay con số đó bị sai?
- **Bẫy vấn đáp:** Với cùng cuộn dây $L = 500\text{ H}$ và tụ $C = 40\ \mu\text{F}$, tần số riêng chỉ khoảng $1{,}125\text{ Hz}$ (chu kỳ gần $0{,}9\text{ s}$). Con số $833\text{ Hz}$ lệch tới gần $740$ lần là do gõ nhầm độ tự cảm $L = 0{,}9\text{ mH}$ trong công thức Excel, hoàn toàn không khớp với hệ thiết bị HUS.
