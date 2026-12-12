# TÀI LIỆU ÔN TẬP & LUYỆN THI VẤN ĐÁP BÀI 6 — DAO ĐỘNG KÝ ĐIỆN TỬ VÀ MỘT SỐ ỨNG DỤNG

**Định dạng chuẩn:** Times New Roman, cỡ chữ 16pt — Công thức toán–vật lý LaTeX chuẩn sách giáo trình — Hệ thống ôn tập thực hành Vật lý Đại cương 2 (HUS).

---

## 1. MỤC ĐÍCH THÍ NGHIỆM

1. Nắm vững cấu tạo và nguyên tắc hoạt động của **ống phóng điện tử (OPĐT)** và các khối chức năng trên dao động ký hai kênh (`CH1`, `CH2`, `TIME/DIV`, `VOLTS/DIV`, `CAL/VAR`, `X–Y`, `EXT BLANKING`).
2. Thực hành hiệu chỉnh thang thời gian bằng xung vuông chuẩn `PROBE ADJ` ($1\text{ kHz}$), xác định hệ số hiệu chỉnh $\alpha_x$.
3. Đo biên độ $U_0$, chu kỳ $T$ và tần số $f$ của điện áp xoay chiều bằng ba phương pháp: **quét thời gian ($Y - t$)**, **hình Lissajous ($X - Y$)** và **đếm vết chốt Z (`EXT BLANKING`)**; so sánh độ chính xác và biện luận sai số.

---

## 2. CƠ SỞ LÝ THUYẾT & CÔNG THỨC TRỌNG TÂM

### 2.1. Ống phóng điện tử (OPĐT) và phép đo quét răng cưa ($Y - t$)

Chùm điện tử phát ra từ Catốt $K$, được điều khiển độ sáng qua lưới $G$, gia tốc và hội tụ bởi các Anốt $A_1, A_2$, đi qua hai cặp bản cực làm lệch $Y_1, Y_2$ (đứng) và $X_1, X_2$ (ngang) rồi đập vào màn huỳnh quang $E$. Khi đặt điện áp quét răng cưa chu kỳ $T_q$ lên cặp bản $X$ và tín hiệu đo chu kỳ $T_y$ lên cặp bản $Y$, dạng sóng đứng yên trên màn hình khi $T_q = n\,T_y$ ($n = 1, 2, 3\dots$).

- **Biên độ điện áp và chu kỳ/tần số:**

$$
U_0 = m_y \cdot K_y \cdot \alpha_y, \qquad T = m_x \cdot K_x \cdot \alpha_x, \qquad f = \frac{1}{T}
$$

- **Hệ số hiệu chỉnh thời gian $\alpha_x$** (dùng xung vuông chuẩn `PROBE ADJ` có $f_{\text{chuẩn}} = 1\text{ kHz} \Rightarrow T_{\text{chuẩn}} = 1\text{ ms}$):

$$
\alpha_x = \frac{T_{\text{chuẩn}}}{n_x \cdot K_x} = \frac{10{,}0}{10{,}8} = \frac{5{,}0}{5{,}4} = 0{,}9259 \approx 0{,}926
$$

### 2.2. Phương pháp hình Lissajous (Chế độ $X - Y$)

Tắt mạch quét răng cưa nội, đưa trực tiếp hai tín hiệu sin vuông góc lên `CH1` ($X$) và `CH2` ($Y$). Khi hình Lissajous đứng yên, kẻ đường thẳng song song trục $x$, $y$ không đi qua giao điểm và đếm số tiếp điểm/giao điểm $n_x$, $n_y$:

$$
\frac{f_x}{f_y} = \frac{n_y}{n_x} \quad \Longrightarrow \quad f_{\text{đo}} = f_{\text{máy phát}} \cdot \frac{n_y}{n_x}
$$

### 2.3. Phương pháp đếm vết chốt Z (`EXT BLANKING`)

Để tạo quỹ đạo tròn sáng trên màn hình `X–Y`, cho tín hiệu xoay chiều cần đo đi qua mạch nối tiếp $R = 10\text{ k}\Omega$ – $C = 4\ \mu\text{F}$ để tách ra hai điện áp $u_R$ và $u_C$ vuông pha nhau $90^\circ$ đưa vào `CH1` và `CH2`. Khi đưa thêm xung từ máy phát chuẩn tần số $F$ vào ngõ `Z` (điều biến điện thế lưới $G$ làm ngắt chùm điện tử định kỳ), đường tròn sáng bị chia thành $N$ vệt sáng đứng yên khi:

$$
F = N \cdot f_{\text{đo}} \quad \Longrightarrow \quad f_{\text{đo}} = \frac{F}{N}
$$

---

## 3. QUY TRÌNH LẮP RÁP 4 SƠ ĐỒ MẠCH ĐIỆN (1 MẠCH = 1 HÌNH) & TRA CỨU NÚT MÁY THỰC TẾ

### 3.1. Bảng tra cứu chi tiết từng nút, núm, công tắc & cổng (Khi đo sóng vs Khi tạo vết chốt Z)

- **Máy phát hàm `EZ FG-7002C Sweep Function Generator`:**
  - `POWER`: Bật nguồn máy phát chuẩn, đợi LED xanh 6 chữ số ổn định.
  - `OUTPUT` ($50\ \Omega$) & `TTL/CMOS OUT`: Khi đo Lissajous nối `OUTPUT` vào `CH2 (Y)`; khi đếm vết chốt Z nối `OUTPUT` (hoặc `TTL/CMOS OUT` cho xung vuông sắc nét) tới **chốt 31 ngõ `Z`** phía sau `OS-5030`.
  - `EXT COUNTER IN` & `VCF IN`: Đếm tần số ngoài (khi ấn `COUNTER EXT`) và điều khiển tần số bằng điện áp ngoài (để trống khi đếm vết nội).
  - `FREQUENCY` & `FREQUENCY RANGE (6 nút)` & `COUNTER INT/EXT`: Giữ `COUNTER` ở **`INT`** để màn LED xanh đọc trực tiếp tần số $F$; chọn dải `100 Hz`/`1 kHz` rồi xoay chậm `FREQUENCY` dừng hình Lissajous hoặc tạo đúng $N = 1..5$ vết sáng đứng yên.
  - `SWEEP RATE` & `WIDTH (PULL)`: **Bắt buộc đẩy sát vào** (tắt quét tự động) để tần số phát $F$ ổn định.
  - `SYM (PULL)`, `TTL(PUSH)/CMOS(PULL)`, `DC OFFSET (PULL)`: Đẩy sát vào giữ xung đối xứng 50% và không lệch DC khi đo Lissajous; có thể tinh chỉnh nhẹ `DC OFFSET` nếu cần tối ưu ngưỡng cắt tia ở ngõ `Z`.
  - `AMPL`, `ATT (−20 dB)` & `FUNCTION (3 nút)`: Khi đo Lissajous chọn sóng **Sin**; khi tạo vết chốt Z **nhả nút `ATT`**, chọn sóng **Vuông** (hoặc Sin biên độ lớn $5\text{–}10\text{ V}_{\text{pp}}$) để đủ khóa lưới $G$ ngắt vết sắc nét.

- **Khối `SF Signal Generator + Amplifier`:**
  - `Modulation` (`Switch`, `FM mod`, `Input`): Giữ tắt hoàn toàn để sóng sin đầu ra thuần nhất.
  - Đĩa chia lớn `0–10` & `Hz ×` (`0.1..10K`): Đặt cố định tần số nguồn cần đo ($\approx 75\text{ Hz}$) xuyên suốt các phép đo.
  - `Waveform` & `Amplitude` & `Output` (giắc chuối Đỏ/Đen): Bắt buộc chọn **sóng hình sin**; khi đo $Y-t$/Lissajous nối `Output` vào `CH1`; khi đếm vết chốt Z nối **dây đỏ** tới đầu ngoài $R$ và **dây vàng** tới đầu ngoài $C$ trên bảng STE.
  - `Amplifier` (`Amplitude`, công tắc đỏ `On/Off`, `Input`/`Output`): Bật công tắc đỏ `On/Off` cấp nguồn cho cả cụm máy SF.

- **Dao động ký `EZ OS-5030 30MHz` (29 nút Hình 6 + Chốt 31 ngõ `Z`):**
  - `1. INTEN`, `2. FOCUS`, `26. TRACE ROTATION`: Chỉnh độ sáng vừa phải, lấy nét mảnh và căn ngang đường tia; **khi đếm vết chốt Z giảm nhẹ `INTEN`** đến ngưỡng vừa sáng để xung ngõ `Z` khóa lưới $G$ tạo khoảng tối ngắt vết rõ rệt.
  - `4 & 7. POSITION`, `10. ↔ POSITION`, `5. MODE`, `6. NORM/INV`, `3. X1/X5`: Đưa sóng hoặc tâm đường tròn về giữa lưới $(0,0)$; giữ `NORM` và `X1`.
  - `25 & 22. VOLTS/DIV + VARIABLE`, `24 & 21. AC/GND/DC`, `23 & 20. CH1(X)/CH2(Y)`, `27–29. GND`: Khi đo $U_0$ khóa kịch `VARIABLE` về `CAL`, gạt `GND` định mức 0 rồi gạt `AC`; **khi tạo đường tròn đếm vết** chỉnh `VOLTS/DIV` (và tinh chỉnh `VARIABLE`) của 2 kênh cho bán kính ngang bằng bán kính dọc.
  - `15. TIME/DIV`, `12–13. VARIABLE/CAL-VAR`, `11. X1/X10`, `8. TRIG LEVEL`, `9. SLOPE`, `14. TRIG MODE`, `19. SOURCE`, `18. EXT TRIG IN`: Khi đo $Y-t$ khóa `CAL` và chỉnh `TRIG LEVEL` khóa sóng đứng yên; **khi đo Lissajous & đếm vết** xoay `TIME/DIV` về nấc **`X–Y`**.
  - `16. POWER`, `17. PROBE (1 kHz)`, **Chốt 31 (`Z / EXT BLANKING` phía sau)**: Bật máy, hiệu chỉnh $\alpha_x$ qua `PROBE`, và nhận xung điều biến $F$ từ `EZ FG-7002C` vào chốt 31 ngõ `Z`.

### 3.2. Phân tích từng linh kiện & trình tự lắp 4 sơ đồ mạch (1 mạch = 1 hình)
1. **Sơ đồ 1 — Hiệu chỉnh $\alpha_x$ (`PROBE`):** Bật `POWER` trên `OS-5030`, chỉnh `INTEN` và `FOCUS`. Cắm dây BNC từ `CH1` vào chốt `17. PROBE` ($1\text{ kHz}$) trên mặt máy; đặt chế độ $Y - t$, đo $n_x$ ở thang `0,1` và `0,2 ms/vạch`.
2. **Sơ đồ 2 — Đo $U_0, T, f$ chế độ quét $Y - t$:** Cắm đầu ra `SF Signal Generator Output` ($\approx 75\text{ Hz}$) vào `CH1` (AC coupling, vỏ nối Mass). Chỉnh `VOLTS/DIV` và `TIME/DIV` đọc ở hai trạng thái `VAR` và `CAL`.
3. **Sơ đồ 3 — Đo tần số bằng hình Lissajous (`X–Y`):** Cắm `SF Signal Generator` vào `CH1 (X)`, cổng `OUTPUT` của `EZ FG-7002C` vào `CH2 (Y)` (chung Mass). Chuyển `TIME/DIV` sang `X–Y`, chỉnh `FREQUENCY` trên `EZ FG-7002C` giữ đứng yên các tỷ số $1/1,\ 1/3,\ 2/3,\ 3/4$.
4. **Sơ đồ 4 — Mạch phương pháp đếm vết chốt Z trên bảng lưới STE (Hình 7 & ảnh thực tế):**
   - **Nhận diện từng linh kiện & dây nối:** Điện trở gốm **$R = 10\text{ k}\Omega$** (đế cắm bên trái) mắc nối tiếp trực tiếp qua nút chung với tụ phim nâu **$C = 4\ \mu\text{F}$** (đế cắm bên phải); **dây đỏ** từ `SF Output (+)` nối đầu ngoài $R$, **dây vàng** từ `SF Output (−)` nối đầu ngoài $C$; **cả 2 kẹp cá sấu đen (Mass của `CH1` và `CH2`)** kẹp chung tại **nút giữa $R - C$**; **kẹp đỏ `CH1 (X)`** kẹp đầu ngoài $R$ đo $u_R$, **kẹp đỏ `CH2 (Y)`** kẹp đầu ngoài $C$ đo $-u_C$; **cáp đồng trục BNC** từ `EZ FG-7002C OUTPUT` vòng ra sau cắm vào **chốt 31 ngõ `Z` (`EXT BLANKING`)**.
   - **Giải thích tại sao mắc nối như vậy:** Mắc nối tiếp $R - C$ để chung dòng $i(t)$ làm $u_R$ và $u_C$ vuông pha $90^\circ$ tạo đường tròn trên `X–Y`; bắt buộc kẹp chung 2 Mass đen tại nút giữa $R - C$ vì vỏ 2 cổng BNC nối đất chung bên trong `OS-5030` (kẹp khác nút sẽ gây ngắn mạch $R$ hoặc $C$ làm xẹp đường tròn); đưa xung tần số $F$ vào chốt 31 ngõ `Z` tác động trực tiếp lên lưới $G$ để tắt/bật tia theo chu kỳ $1/F$, chia đường tròn thành $N = F/f_{\text{đo}}$ vệt sáng đứng yên.

---

## 4. TRÌNH TỰ THAO TÁC ĐO

1. **Bảng 2:** Ở chế độ `PROBE ADJ`, đọc $n_x = 10{,}8\text{ vạch}$ tại $0{,}1\text{ ms/vạch}$ và $n_x = 5{,}4\text{ vạch}$ tại $0{,}2\text{ ms/vạch}$ (thang $50\ \mu\text{s/vạch}$ vượt khổ $10\text{ vạch}$ nên không đo). Tính $\alpha_x = 0{,}9259$.
2. **Bảng 3:** Đo 3 lần biên độ đỉnh $U_0$ (`0,760; 0,755; 0,760 V`), chu kỳ ở chế độ `VAR` (`0,0115; 0,0116; 0,0116 s`) và chu kỳ ở chế độ khóa chuẩn `CAL` (`0,0132; 0,0132; 0,0131 s`).
3. **Bảng 4A (Lissajous):** Lần lượt chỉnh máy phát chuẩn đến khi hình đứng yên ở các tỷ số $1/1$ (`75,32 Hz`), $1/3$ (`225,52 Hz`), $2/3$ (`112,24 Hz`) và $3/4$ (`95,06 Hz`), đọc tần số trên máy đếm tần số.
4. **Bảng 4B (Đếm vết chốt Z):** Tăng dần tần số xung ngõ `Z` để đường tròn bị ngắt đứng yên thành $N = 1, 2, 3, 4, 5$ vệt sáng; lặp lại 3 lần đo ở mỗi bậc $N$ (15 phép đo gốc).

---

## 5. LƯU Ý THỰC TẾ & CÁC LỖI THƯỜNG GẶP

- **Quên khóa núm `VAR` về vị trí `CAL`:** Nếu núm tinh chỉnh đỏ `VAR` trên cụm `TIME/DIV` hoặc `VOLTS/DIV` không vặn kịch về nấc `CAL`, số đọc trên lưới vạch sẽ bị sai lệch mạnh (minh họa rõ ở Bảng 3: `VAR` cho $86{,}46\text{ Hz}$ lệch $+14\%$ so với `CAL` $75{,}95\text{ Hz}$).
- **Tránh cháy màn huỳnh quang:** Không để chùm điện tử đứng yên tại một điểm sáng quá gắt khi chuyển sang `X–Y` mà chưa có tín hiệu.
- **Lệch Mass khi mắc mạch $RC$:** Điểm nối chung giữa $R$ và $C$ phải là điểm Mass chung cho cả hai vỏ bọc BNC của `CH1` và `CH2`; nếu kẹp ngược cực một đầu dò sẽ gây chập ngắn mạch linh kiện $R$ hoặc $C$ khiến đường tròn xẹp thành đường thẳng.
- **Nhầm tỷ số bậc cao Lissajous:** Ở tỷ số $3/4$ hình có nhiều nút giao nên dễ nhầm khi hình quay chậm; cần tinh chỉnh thật chậm núm tần số máy phát.

---

## 6. HƯỚNG DẪN GHI CHÉP BẢNG SỐ LIỆU CHUẨN

- **Bảng 2:** Ghi số vạch $n_x$ đến $0{,}1\text{ vạch}$, ghi rõ lý do bỏ trống thang $50\ \mu\text{s/vạch}$ và tính chính xác $\alpha_x = 0{,}9259$.
- **Bảng 3:** Tách rành mạch cột `VAR` và `CAL` cho cả $T$ và $f$; không trộn lẫn hay sao chép đè giữa hai chế độ.
- **Bảng 4A & 4B:** Ghi nguyên trạng số đọc từ máy đếm tần số (`Hz`) cho từng tỷ số $n_y/n_x$ và từng bậc $N = 1..5$ (đủ 3 lần đo mỗi bậc ở Bảng 4B).

---

## 7. HƯỚNG DẪN XỬ LÝ SỐ LIỆU & ĐÁNH GIÁ SAI SỐ

1. **Biên độ $U_0$:** $\bar{U}_0 = 0{,}758 \pm 0{,}003\text{ V}$.
2. **Quét thời gian $Y - t$ (Bảng 3 — Phương án 2A):** $\bar{f}_{\text{CAL, trực tiếp}} = 75{,}95 \pm 0{,}33\text{ Hz}$ (mở ngoặc đối chiếu $82{,}03\text{ Hz}$ nếu nhân thêm $\alpha_x = 0{,}9259$); chế độ `VAR` cho $86{,}46\text{ Hz}$ (sai lệch do chưa hiệu chuẩn `CAL`).
3. **Lissajous (Bảng 4A):** $\bar{f}_{\text{Liss}} = 74{,}15 \pm 1{,}92\text{ Hz}$ (3 điểm đầu rất chụm $75{,}11 \pm 0{,}25\text{ Hz}$; điểm $3/4$ cho $71{,}30\text{ Hz}$ lệch $-4{,}7\%$ do trôi pha).
4. **Đếm vết chốt Z (Bảng 4B):** $\bar{f}_Z = 74{,}49 \pm 0{,}41\text{ Hz}$ ($\sigma_{\bar{f}_Z} = 0{,}18\text{ Hz}$); hồi quy tuyến tính $F(N) = 73{,}883\,N + 1{,}500\text{ Hz}$ ($s_a = 0{,}447\text{ Hz}$, $R^2 = 0{,}99989$).

---

## 8. NHẬT KÝ RÀ SOÁT & KHÓA SỐ LIỆU BÀI 6

- **Đính chính Bảng 2:** Sửa lỗi tính nhầm `0,982` ở PDF cũ thành giá trị đúng $\alpha_x = 0{,}9259 \approx 0{,}926$.
- **Khóa Bảng 3 theo Phương án 2A:** Lấy đủ 3 lần đo `VAR` & `CAL` từ `Bài 6_THVL2.pdf`, giữ $f_{\text{CAL, trực tiếp}} = 75{,}95\text{ Hz}$ khớp với máy đếm `75,260 Hz` và mở ngoặc đối chiếu $82{,}03\text{ Hz}$ khi nhân $\alpha_x$.
- **Làm sạch Bảng 4A:** Bỏ cột `fx = 80,0 Hz` tự mâu thuẫn trong PDF cũ, giữ trọn 4 điểm đo gốc (`74,15 ± 1,92 Hz`).
- **Khóa Bảng 4B:** Giữ đủ 15 phép đo gốc (3 lần $\times$ 5 bậc $N = 1..5$) của PDF, bổ sung đường hồi quy tuyến tính $F(N)$ chuẩn mực.

---

## 9. NGÂN HÀNG CÂU HỎI VẤN ĐÁP HUS (5 TẦNG TƯ DUY)

### Câu 1 (Tầng 1 — Cấu tạo OPĐT): Nêu vai trò của lưới $G$, cặp bản cực $X_1, X_2$, cặp bản cực $Y_1, Y_2$ và điện áp quét răng cưa trong dao động ký?
- **Trả lời chuẩn:** Lưới điều khiển $G$ (đặt thế âm so với Catốt $K$) điều tiết mật độ dòng điện tử đi tới màn huỳnh quang, tức điều chỉnh **độ sáng vệt sáng** (và dùng để điều biến độ sáng qua ngõ `Z`). Cặp bản $Y_1, Y_2$ đặt nằm ngang tạo điện trường thẳng đứng làm lệch tia điện tử theo trục $Y$ (tỷ lệ điện áp tín hiệu); cặp bản $X_1, X_2$ đặt thẳng đứng làm lệch tia theo trục $X$. Điện áp quét răng cưa đặt lên cặp bản $X$ kéo điểm sáng quét đều từ trái sang phải theo thời gian rồi giật nhanh về đầu dòng, giúp trải dạng sóng $u(t)$ ra màn hình.
- **Câu hỏi đào sâu:** Nếu điện áp quét răng cưa có sườn xuống (thời gian hồi tia) quá chậm thì hình ảnh trên màn hình bị ảnh hưởng gì?
- **Bẫy vấn đáp:** Rất nhiều sinh viên nhầm hướng đặt vật lý của hai cặp bản cực: cặp bản $Y$ đặt **nằm ngang** để tạo điện trường **thẳng đứng**, còn cặp bản $X$ đặt **thẳng đứng** để tạo điện trường **nằm ngang**.

### Câu 2 (Tầng 2 — Hiệu chỉnh & Thang đo): Tại sao ở Bảng 2 không đo được thang $50\ \mu\text{s/vạch}$? Vì sao giá trị đo ở chế độ `VAR` ($86{,}46\text{ Hz}$) lại lệch mạnh so với chế độ `CAL` ($75{,}95\text{ Hz}$)?
- **Trả lời chuẩn:** Xung vuông chuẩn `PROBE ADJ` có chu kỳ $T_{\text{chuẩn}} = 1\text{ ms} = 1000\ \mu\text{s}$. Ở thang $50\ \mu\text{s/vạch}$, một chu kỳ chiếm tới $\frac{1000}{50} = 20\text{ vạch}$, vượt gấp đôi bề ngang $10\text{ vạch}$ của màn hình CRT nên không thể quan sát trọn 1 chu kỳ để đếm $n_x$. Ở chế độ `VAR`, núm tinh chỉnh thời gian không nằm ở vị trí chuẩn `CAL`, làm tốc độ quét ngang bị co giãn khỏi giá trị ghi trên mặt máy (`TIME/DIV`), dẫn đến chu kỳ đọc bị thu ngắn ($0{,}0116\text{ s}$) và tần số tính ra bị đội lên $86{,}46\text{ Hz}$.
- **Câu hỏi đào sâu:** Trong thực hành, khi nào ta mới cố tình xoay núm `VAR` ra khỏi vị trí `CAL`?
- **Bẫy vấn đáp:** Chỉ dùng `VAR` khi muốn so sánh tương đối hình dạng sóng hoặc làm khít một số nguyên vạch để đo độ lệch pha, tuyệt đối phải khóa kịch về `CAL` khi đọc giá trị tuyệt đối của $T$ hay $U_0$.

### Câu 3 (Tầng 2 — Phương pháp Lissajous): Trình bày cách đếm $n_x, n_y$ trên hình Lissajous và giải thích vì sao điểm tỷ số $3/4$ ở Bảng 4A ($71{,}30\text{ Hz}$) có sai lệch lớn hơn 3 điểm đầu?
- **Trả lời chuẩn:** Kẻ hai đường thẳng bất kỳ song song với trục hoành $x$ và trục tung $y$ sao cho không đi qua các điểm tự cắt hay tiếp điểm đặc biệt của đường cong, rồi đếm số giao điểm với đường song song trục $x$ là $n_x$ và với đường song song trục $y$ là $n_y$; khi đó $\frac{f_x}{f_y} = \frac{n_y}{n_x}$. Ở tỷ số $3/4$, hình Lissajous có nhiều múi đan xen nên chỉ cần độ lệch pha nhỏ hoặc tần số máy phát trôi nhẹ là hình quay rất nhanh, dẫn đến dễ dừng lệch tần số ở `95,06 Hz` ($71{,}30\text{ Hz}$, lệch $-4{,}7\%$ so với nhóm $75\text{ Hz}$).
- **Câu hỏi đào sâu:** Nếu hình Lissajous ở tỷ số $1/1$ biến đổi liên tục từ đoạn thẳng nghiêng sang elip, sang đường tròn rồi lại về đoạn thẳng ngược chiều thì chứng tỏ điều gì?
- **Bẫy vấn đáp:** Hình quay chậm chứng tỏ $f_x$ và $f_y$ **gần bằng nhau nhưng chưa bằng nhau tuyệt đối** (độ lệch pha thay đổi đều theo thời gian với tần số phách $\Delta f = |f_x - f_y|$).

### Câu 4 (Tầng 3 — Phương pháp đếm vết chốt Z): Trong Sơ đồ 4, vai trò của mạch $R = 10\text{ k}\Omega$ và $C = 4\ \mu\text{F}$ là gì? Tại sao tín hiệu máy phát chuẩn phải đưa vào ngõ `Z` phía sau máy?
- **Trả lời chuẩn:** Trong mạch nối tiếp $R - C$, dòng điện là chung nên điện áp $u_R$ cùng pha với dòng điện còn $u_C$ chậm pha hơn dòng điện đúng $90^\circ$. Khi đưa $u_R$ vào `CH1` ($X$) và $u_C$ vào `CH2` ($Y$) ở chế độ `X–Y` rồi chỉnh hệ số khuếch đại hai kênh cho biên độ ngang bằng biên độ dọc, hai dao động vuông pha cùng tần số sẽ tổng hợp thành một **đường tròn sáng** trên màn hình. Ngõ `Z` (`EXT BLANKING`) nối trực tiếp vào mạch điều biến thế lưới $G$: mỗi chu kỳ xung tần số $F$ đưa vào ngõ `Z` sẽ ngắt sáng chùm điện tử một lần, chia đường tròn thành $N = F/f_{\text{đo}}$ vệt sáng rõ nét.
- **Câu hỏi đào sâu:** Nếu ta nối ngược cực một trong hai đầu dò BNC vào mạch $RC$ thì trên màn hình xuất hiện hiện tượng gì?
- **Bẫy vấn đáp:** Vỏ ngoài của cả hai cổng BNC `CH1` và `CH2` đều nối chung đất (Mass) bên trong dao động ký; nếu kẹp sai vị trí sẽ làm ngắn mạch trực tiếp tụ $C$ hoặc điện trở $R$, khiến một kênh mất tín hiệu và đường tròn xẹp thành một đoạn thẳng!

### Câu 5 (Tầng 3 — So sánh 3 phương pháp): Trong 3 phương pháp đã làm (quét $Y - t$, Lissajous, đếm vết chốt Z), phương pháp nào cho kết quả ổn định và đáng tin cậy nhất? Vì sao?
- **Trả lời chuẩn:** Phương pháp **đếm vết chốt Z** ($\bar{f}_Z = 74{,}49 \pm 0{,}41\text{ Hz}$, $R^2 = 0{,}99989$) là ổn định và tin cậy nhất, tiếp theo là Lissajous bậc thấp ($75{,}11 \pm 0{,}25\text{ Hz}$). Lý do là cả hai phương pháp so sánh hình học này đều dựa vào **trạng thái đứng yên cực nhạy** của hình vẽ và đọc tần số trực tiếp từ máy đếm số, loại bỏ hoàn toàn sai số chủ quan khi ước lượng từng $0{,}1\text{ vạch}$ mm trên màn lưới CRT như ở chế độ quét $Y - t$ ($75{,}95\text{ Hz}$).
- **Câu hỏi đào sâu:** Khi đo tần số rất cao gấp 10 lần tần số nguồn cần đo, nên chọn Lissajous hay đếm vết chốt Z?
- **Bẫy vấn đáp:** Với tỷ số lớn ($N = 5 \dots 10$), hình Lissajous rối đặc rất khó đếm $n_x, n_y$, còn phương pháp đếm vết chốt Z chỉ cần đếm $N$ đoạn sáng rời trên một vòng tròn nên dễ đọc và ít nhầm hơn nhiều.

### Câu 6 (Tầng 4 — Xử lý tình huống thực tế): Khi chuyển sang Sơ đồ 4 (đếm vết chốt Z), màn hình chỉ hiện hình elip méo dẹt thay vì đường tròn, hoặc đường tròn sáng liên tục không bị ngắt vết. Em xử lý thế nào?
- **Trả lời chuẩn:** Nếu hình là elip dẹt: kiểm tra xem góc lệch pha đã gần $90^\circ$ chưa và chỉnh núm `VOLTS/DIV` (hoặc `VAR` biên độ) của `CH1`, `CH2` sao cho bán kính ngang bằng bán kính dọc; đồng thời kiểm tra hai vỏ Mass BNC phải cùng đặt tại điểm giữa nối giữa $R$ và $C$. Nếu đường tròn sáng liên tục không ngắt vết: tăng biên độ điện áp xung ra của máy phát nối vào ngõ `Z` (cần đủ lớn để khóa lưới $G$, thường $5 \div 10\text{ V}_{\text{pp}}$) và kiểm tra giắc cắm `EXT BLANKING` phía sau máy đã cắm chặt chưa.
- **Câu hỏi đào sâu:** Nếu giảm độ sáng `INTENSITY` quá thấp trong khi dùng ngõ `Z` thì chuyện gì xảy ra?
- **Bẫy vấn đáp:** Mức ngưỡng cắt của lưới $G$ sẽ ăn sâu làm các vệt sáng bị đứt vụn quá ngắn hoặc tắt hẳn toàn bộ màn hình.

### Câu 7 (Tầng 5 — Biện luận sai số tổng hợp): Trong Bảng 3, nếu nhân thêm hệ số hiệu chỉnh $\alpha_x = 0{,}9259$ vào $T_{\text{CAL}}$ thì ra $82{,}03\text{ Hz}$, trong khi không nhân ra $75{,}95\text{ Hz}$ lại khớp sát máy đếm `75,260 Hz` và Bảng 4B (`74,49 Hz`). Em giải thích sự chênh lệch này ra sao?
- **Trả lời chuẩn:** Hệ số $\alpha_x = 0{,}9259$ ở Bảng 2 được đo ở dải thời gian nhanh ($0{,}1$–$0{,}2\text{ ms/vạch}$, tần số $1\text{ kHz}$), còn ở Bảng 3 ta đo tín hiệu $75\text{ Hz}$ ở thang chậm hơn nhiều ($2$–$5\text{ ms/vạch}$). Trong dao động ký tương tự CRT, mỗi dải thang `TIME/DIV` sử dụng tụ định thời quét riêng có dung sai khác nhau nên hệ số hiệu chỉnh $\alpha_x$ ở thang $0{,}1\text{ ms/vạch}$ không hoàn toàn giống thang $2\text{ ms/vạch}$. Việc giữ $f_{\text{CAL, trực tiếp}} = 75{,}95\text{ Hz}$ và mở ngoặc đối chiếu $82{,}03\text{ Hz}$ vừa trung thực với số liệu đo thực tế (`75,260 Hz`), vừa thể hiện rõ hiểu biết về sai số hệ thống theo từng thang đo của dao động ký tương tự.
- **Câu hỏi đào sâu:** Để khử hoàn toàn sự lệch thang này khi đo $75\text{ Hz}$ bằng quét $Y - t$, ta cần hiệu chỉnh $\alpha_x$ bằng tín hiệu chuẩn nào?
- **Bẫy vấn đáp:** Phải dùng một tín hiệu chuẩn có tần số cùng bậc độ lớn (ví dụ $50\text{ Hz}$ hoặc $100\text{ Hz}$ từ máy phát chuẩn/máy đếm số) đo ở **đúng cùng thang `TIME/DIV`** đang dùng để đo tín hiệu cần khảo sát.
