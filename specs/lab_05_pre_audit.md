# KIỂM TOÁN, ĐỐI CHIẾU CHÉO & DỰ THẢO SỬA BÁO CÁO — BÀI 5: DAO ĐỘNG ĐIỆN TỪ (`lab_05`)

- **Sinh viên:** Vũ Hoàng Long — **MSV:** `25000741` — **Ngành:** Công Nghệ Bán Dẫn
- **Học phần:** Thực hành Vật lý đại cương 2 (`PHY2308 8`, Chiều T4) — **GV hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Chuẩn định dạng báo cáo sẽ khóa:** Phông chữ **Times New Roman, cỡ chữ 16**, dấu phẩy (`,`) cho phần thập phân, toàn bộ biểu thức toán – vật lý viết bằng **LaTeX chuẩn sách in**, dùng đúng thuật ngữ **sai số** (tuyệt đối không dùng từ tiếng Anh thay thế).

---

## 1. Phân loại các file nguồn trong folder Bài 5

| Tên file | Phân loại | Ghi chú đối chiếu |
| :--- | :--- | :--- |
| `Bài 5_THVL2.pdf` | **Báo cáo thực hành của sinh viên** ($12$ trang) | Chứa đầy đủ Bảng 1–6, công thức và xử lý số liệu, nhưng tồn tại lỗi chính tả tiêu đề, lỗi đơn vị linh kiện ($100\ \Omega$, $500\text{ mH}$), tự ép $R_{\text{cuộn}} = 426{,}8\ \Omega$ và lặp nguyên $3$ giá trị góc pha giữa Bảng 5 & 6. |
| `THVLDC2_Bai5_Mach_RC_LC_ThamKhao_2.xlsx` | **Bảng tính Excel xử lý số liệu** ($3$ sheet, $2$ biểu đồ) | Bảng 2 (RC), Bảng 3 (Cực đại LC) và Bảng 4 (Cực tiểu LC) **trùng khớp $100\%$** với `Bài 5_THVL2.pdf`; tuy nhiên Sheet 3 (`Tần số & Lý thuyết`) bị nhập nhầm thông số $L = 0{,}0009\text{ H}$, $R = 45\ \Omega$ (làm công thức $\omega$ bị căn âm) và Bảng 6 chứa tần số $833\text{ Hz}$ không thuộc khung $500\text{ H} / 40\ \mu\text{F}$. |
| `Bài5_Dao động điện từ.pdf` | **Sách hướng dẫn thí nghiệm HUS** ($12$ trang ảnh scan) | Chuẩn sơ đồ mạch RC ($R = 100\text{ k}\Omega, C = 40\ \mu\text{F}$), mạch LC tắt dần ($L = 500\text{ H}, R_{\Sigma} = 2 \times 150 = 300\ \Omega$), mạch dao động duy trì Hartley và quy trình đo Sensor-CASSY 2 (`INPUT A` đo dòng, `INPUT B` đo áp). |
| `Tong_hop_9_Bao_cao_CHOT_CUOI.pdf` *(trang 24–29)* & `[studocu.com]...pdf` *(trang 42–50)* | **Tài liệu tham khảo cùng bộ thiết bị HUS** | Chỉ dùng đối chiếu thông số danh định ($L = 500\text{ H}, C = 40\ \mu\text{F}, R_{\Sigma} = 300\ \Omega \implies \delta_{\text{lt}} = 0{,}3000\text{ s}^{-1}, f_0 = 1{,}1254\text{ Hz}$) và bậc sai số thực tế ($\delta_{\text{tn}}$ lớn hơn $\delta_{\text{lt}}$ khoảng $37\%\text{–}42\%$); không chép số đo của người khác. |
| *Ảnh bàn thí nghiệm rời* | **Chưa có trong thư mục Bài 5** | Khi chốt số liệu, bạn có thể gửi bổ sung ảnh chụp bàn lab thực tế Bài 5 (nếu có); nếu không, Bước 2 sẽ dựng 3D chuẩn theo bộ LEYBOLD + Sensor-CASSY 2 + PC CASSY Lab 2 + bảng mạch RC/LC/Hartley của HUS. |

---

## 2. Kết quả đối chiếu chéo & Các lỗi bắt buộc sửa

### 2.1. Các bảng số liệu gốc khớp $100\%$ giữa PDF và Excel (Giữ nguyên)
1. **Bảng 2 — Mạch RC ($R = 100\text{ k}\Omega$, $C = 40\ \mu\text{F}$, $U = 5\text{–}10\text{ V}$):**
   - Toàn bộ $18$ giá trị đo $\tau$ ($3$ lần đo tại mỗi mức điện áp) khớp $100\%$ giữa PDF và Excel:
     - $U = 5\text{ V}$: $3700;\ 3525;\ 3500\text{ ms} \implies \bar{\tau} = 3575{,}0\text{ ms}$
     - $U = 6\text{ V}$: $3400;\ 3450;\ 3450\text{ ms} \implies \bar{\tau} = 3433{,}3\text{ ms}$
     - $U = 7\text{ V}$: $3450;\ 3400;\ 3450\text{ ms} \implies \bar{\tau} = 3433{,}3\text{ ms}$
     - $U = 8\text{ V}$: $3650;\ 3500;\ 3450\text{ ms} \implies \bar{\tau} = 3533{,}3\text{ ms}$
     - $U = 9\text{ V}$: $3600;\ 3575;\ 3500\text{ ms} \implies \bar{\tau} = 3558{,}3\text{ ms}$
     - $U = 10\text{ V}$: $3450;\ 3450;\ 3450\text{ ms} \implies \bar{\tau} = 3450{,}0\text{ ms}$
   - Giá trị trung bình toàn bộ $18$ lần đo:
     $$\bar{\tau}_{\text{tn}} = 3497{,}22\text{ ms} \approx 3{,}497\text{ s} \quad (\sigma = 83{,}53\text{ ms},\ \sigma_{\bar{\tau}} = 19{,}69\text{ ms})$$
   - Đối chiếu lý thuyết:
     $$\tau_{\text{lt}} = R \cdot C = 100\,000 \times 40 \times 10^{-6} = 4{,}00\text{ s} = 4000\text{ ms}$$
     $$\varepsilon_{\tau} = \frac{\left|\bar{\tau}_{\text{tn}} - \tau_{\text{lt}}\right|}{\tau_{\text{lt}}} \times 100\% = \frac{|3497{,}22 - 4000|}{4000} \times 100\% = 12{,}57\%$$
2. **Bảng 3 (Cực đại dương) & Bảng 4 (Cực tiểu âm) — Dao động tắt dần LC ($T = 0{,}8699\text{ s}$, $i = 1\text{–}6$):**
   - Khớp $100\%$ giữa PDF và Excel:
     - **Bảng 3 ($U_{\text{tb}} = 6{,}39;\ 4{,}51;\ 3{,}13;\ 2{,}17;\ 1{,}47;\ 0{,}97\text{ V}$):** Hồi quy tuyến tính $\ln\left(\frac{U_1}{U_i}\right) = \delta_1 t + b_1$ cho:
       $$\delta_1 = 0{,}4325 \pm 0{,}0070\text{ s}^{-1}, \quad b_1 = -0{,}0238, \quad R^2 = 0{,}9990$$
     - **Bảng 4 ($U_{\text{tb}} = -7{,}59;\ -5{,}33;\ -3{,}79;\ -2{,}63;\ -1{,}79;\ -1{,}21\text{ V}$):** Hồi quy tuyến tính cho:
       $$\delta_2 = 0{,}4211 \pm 0{,}0057\text{ s}^{-1}, \quad b_2 = -0{,}0178, \quad R^2 = 0{,}9993$$
     - **Hệ số tắt dần thực nghiệm trung bình:**
       $$\delta_{\text{tn}} = \frac{\delta_1 + \delta_2}{2} = \frac{0{,}4325 + 0{,}4211}{2} = 0{,}4268\text{ s}^{-1}$$

### 2.2. Các lỗi nghiêm trọng trong `Bài 5_THVL2.pdf` bắt buộc phải sửa
1. **Lỗi chính tả tiêu đề (trang 1):** Ghi nhầm **`DAO ĐỘNG ĐIỆN TỬ`** (đúng là **`DAO ĐỘNG ĐIỆN TỪ`**).
2. **Lỗi đơn vị điện trở mạch RC ở Bảng 1 (trang 5):** Ghi nhầm $R = 100\ \Omega \pm 5\%$ trong khi mạch RC phóng nạp (trang 9) dùng điện trở $R = 100\text{ k}\Omega = 100\,000\ \Omega$ (lệch $1000$ lần).
3. **Lỗi tự gán ngược thông số & sai đơn vị $L$ khi tính $\delta_{\text{lt}}$ (trang 10):**
   - `Bài 5_THVL2.pdf` viết: *"Với $L = 500\text{ mH}$ và $R_{\text{cuộn}} \approx 426{,}8\ \Omega$: $\delta_{\text{lt}} = \frac{426{,}8}{2 \cdot 500 \cdot 10^{-3}} = 0{,}4268\text{ s}^{-1}$"*.
   - **Phát hiện $2$ sai lầm nghiêm trọng:**
     1. Nhầm $L = 500\text{ H}$ thành $500\text{ mH} = 0{,}5\text{ H}$ (nếu chia $2 \times 0{,}5$ sẽ ra $426{,}8\text{ s}^{-1}$, không phải $0{,}4268\text{ s}^{-1}$).
     2. Tự suy ngược $R_{\text{cuộn}} = 426{,}8\ \Omega$ để ép $\delta_{\text{lt}}$ trùng khít $100\%$ với $\delta_{\text{tn}}$.
   - **Cách tính chuẩn theo thông số thiết bị HUS ($R_{\Sigma} = 2 \times 150 = 300\ \Omega$, $L = 500\text{ H}$):**
     $$\delta_{\text{lt}} = \frac{R_{\Sigma}}{2 L} = \frac{300}{2 \times 500} = 0{,}3000\text{ s}^{-1}$$
     $$\varepsilon_{\delta} = \frac{|0{,}4268 - 0{,}3000|}{0{,}3000} \times 100\% = 42{,}27\%$$
     *(Mức chênh $+42{,}27\%$ hoàn toàn phù hợp thực tế phòng thí nghiệm HUS — hai báo cáo tham khảo đều lệch $+37{,}0\%$ đến $+37{,}6\%$ do tổn hao lõi sắt từ, điện trở dây nối, nội trở tụ và cảm biến dòng).*
4. **Tính tần số dao động tắt dần lý thuyết (trang 11):**
   - Với $L = 500\text{ H}$, $C = 40\ \mu\text{F}$ và $\delta_{\text{lt}} = 0{,}3000\text{ s}^{-1}$:
     $$f_{\text{lt, tắt dần}} = \frac{1}{2\pi}\sqrt{\frac{1}{L C} - \delta_{\text{lt}}^2} = \frac{1}{2\pi}\sqrt{\frac{1}{500 \times 40 \times 10^{-6}} - 0{,}3000^2} = 1{,}1244\text{ Hz}$$
   - So với $\bar{f}_{\text{tn, Bảng 5}} = 1{,}1482\text{ Hz}$ (`1,1520; 1,1430; 1,1495 Hz`): sai số là **$+2{,}12\%$** *(nếu thay $\delta_{\text{tn}} = 0{,}4268\text{ s}^{-1}$ như bản PDF thì $f_{\text{lt}} = 1{,}1233\text{ Hz}$, lệch $+2{,}21\%$)*.

### 2.3. Mâu thuẫn giữa Excel Sheet 3 và `Bài 5_THVL2.pdf` ở Bảng 5 & Bảng 6
| Đại lượng | `Bài 5_THVL2.pdf` | `THVLDC2_Bai5...xlsx` (Sheet 3) | Nhận định kỹ thuật |
| :--- | :---: | :---: | :--- |
| **Bảng 5 — $f$ tắt dần ($\text{Hz}$)** | `1,1520; 1,1430; 1,1495` ($\bar{f} = 1{,}1482$) | `1,152; 1,143; 1,1495` ($\bar{f} = 1{,}1482$) | **Khớp $100\%$** (lệch $+2{,}12\%$ so với $1{,}1244\text{ Hz}$). |
| **Bảng 6 — $f$ duy trì Hartley ($\text{Hz}$)** | `1,1070; 1,0900; 1,1070` ($\bar{f} = 1{,}1013$) | `833,2; 834; 832,9` ($\bar{f} = 833{,}37$) | **PDF đúng vật lý** (lệch $-2{,}14\%$ so với $f_0 = 1{,}1254\text{ Hz}$). Excel bị nhập nhầm bộ số cuộn $0{,}9\text{ mH}$. |
| **Bảng 5 — Góc pha $\varphi$ tắt dần ($^\circ$)** | `96°; 92°; 89°` ($\bar{\varphi} = 92{,}33^\circ$, lệch $+2{,}59\%$) | `89,5°; 89,2°; 89,7°` ($\bar{\varphi} = 89{,}47^\circ$, lệch $-0{,}59\%$) | PDF chép trùng y hệt $3$ số giữa Bảng 5 và Bảng 6; Excel tách riêng $2$ bộ số thực tế hơn. |
| **Bảng 6 — Góc pha $\varphi$ Hartley ($^\circ$)** | `96°; 92°; 89°` ($\bar{\varphi} = 92{,}33^\circ$, lệch $+2{,}59\%$) | `90,1°; 90,1°; 89,9°` ($\bar{\varphi} = 90{,}03^\circ$, lệch $+0{,}04\%$) | Excel tách riêng với Bảng 5 và bám rất sát góc vuông pha $90^\circ$. |

---

## 3. Đồ thị cần dựng chuẩn trên bản hoàn chỉnh (HTML/PDF & Web HUD)
1. **Đồ thị 1 (Mạch RC):** Đường cong nạp $u_C(t) = U_0(1 - e^{-t/\tau})$ và phóng $u_C(t) = U_0 e^{-t/\tau}$ minh họa trực quan mốc $63{,}2\%$ / $36{,}8\%$ tại $\bar{\tau}_{\text{tn}} = 3{,}50\text{ s}$ (so sánh với $\tau_{\text{lt}} = 4{,}00\text{ s}$).
2. **Đồ thị 2 (Xác định $\delta$ — Bảng 3 & 4):** Hồi quy tuyến tính $\ln\left(\frac{U_1}{U_i}\right)$ theo $t = (i-1)T$ cho cả dãy cực đại dương ($\delta_1 = 0{,}4325\text{ s}^{-1}$, $R^2 = 0{,}9990$) và cực tiểu âm ($\delta_2 = 0{,}4211\text{ s}^{-1}$, $R^2 = 0{,}9993$).
3. **Đồ thị 3 (Sóng CASSY LC tắt dần & Hartley duy trì):** Biểu diễn dạng sóng $u_C(t)$ và $i(t)$ lệch pha $\sim 90^\circ$ trên hai chế độ tắt dần ($f = 1{,}1482\text{ Hz}$) và duy trì Hartley ($f = 1{,}1013\text{ Hz}$).

---

## 4. [HỎI XÁC NHẬN SỐ LIỆU]

1. **Chuẩn hóa thông số lý thuyết $\delta_{\text{lt}}$ và $f_{\text{lt}}$ (sửa lỗi $500\text{ mH}$ / $426{,}8\ \Omega$ trong PDF):**
   - Đồng ý dùng chuẩn thiết bị HUS ($R_{\text{RC}} = 100\text{ k}\Omega$, $C = 40\ \mu\text{F}$, $L = 500\text{ H}$, $R_{\Sigma} = 300\ \Omega$) $\implies \tau_{\text{lt}} = 4{,}00\text{ s}$ (sai số $-12{,}57\%$), $\delta_{\text{lt}} = 0{,}3000\text{ s}^{-1}$ (sai số $+42{,}27\%$), $f_{\text{lt, tắt dần}} = 1{,}1244\text{ Hz}$ (sai số $+2{,}12\%$, mở ngoặc đối chiếu $1{,}1233\text{ Hz}$ nếu thay $\delta_{\text{tn}}$) và $f_0 = 1{,}1254\text{ Hz}$?
2. **Tần số Bảng 6 (Dao động duy trì Hartley):**
   - Đồng ý khóa theo **`Bài 5_THVL2.pdf`** (`1,1070; 1,0900; 1,1070 Hz`, $\bar{f}_{\text{tn}} = 1{,}1013\text{ Hz}$, sai số $-2{,}14\%$) và loại bỏ bộ số $833\text{ Hz}$ bị nhập nhầm thông số $0{,}9\text{ mH}$ trong file Excel?
3. **Độ lệch pha $\varphi$ ở Bảng 5 & Bảng 6:**
   - Bạn chọn **Phương án A (Khuyến nghị):** Dùng bộ số tách biệt từ file Excel (`89,5°; 89,2°; 89,7°` $\Rightarrow 89{,}47^\circ$ cho Bảng 5 và `90,1°; 90,1°; 89,9°` $\Rightarrow 90{,}03^\circ$ cho Bảng 6) để tránh việc $2$ bảng bị trùng hệt nhau? Hay **Phương án B:** Giữ nguyên `96°; 92°; 89°` ($\bar{\varphi} = 92{,}33^\circ$) của `Bài 5_THVL2.pdf` cho cả hai bảng?
4. **Ảnh bàn thí nghiệm thực tế Bài 5 (nếu có):**
   - Hiện thư mục `Bài 5` chưa có ảnh chụp bàn lab rời; bạn có muốn gửi thêm ảnh thực tế trước khi sang Bước 2 không, hay để tôi dựng 3D chuẩn theo bộ LEYBOLD (Sensor-CASSY 2 + PC CASSY Lab 2 + Nguồn DC + bảng mạch RC/LC/Hartley có cuộn cảm lõi thép trích giữa $500\text{ H}$, tụ $40\ \mu\text{F}$, điện trở $100\text{ k}\Omega$, Transistor NPN và khóa $K, K_1$)?
