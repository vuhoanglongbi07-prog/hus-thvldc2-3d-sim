# RÀ SOÁT & BỔ SUNG TOÀN DIỆN BƯỚC 1 — BÀI 6 (`lab_06`)
**Tên bài:** Dao động ký điện tử (`OS-5030 30MHz`) và một số ứng dụng  
**Định dạng chuẩn:** Times New Roman, cỡ chữ 16pt — Công thức LaTeX chuẩn sách in — Dùng đúng thuật ngữ **sai số**.

---

## 1. TỔNG HỢP SỐ LIỆU GỐC ĐÃ KHÓA (GIỮ NGUYÊN 100%)

- **Bảng 2 ($\alpha_x$, `PROBE` $1\text{ kHz}$):** $n_x = 10{,}8\text{ vạch}$ ($0{,}1\text{ ms/vạch}$) và $5{,}4\text{ vạch}$ ($0{,}2\text{ ms/vạch}$) $\Rightarrow \alpha_x = \frac{10{,}0}{10{,}8} = \frac{5{,}0}{5{,}4} = \mathbf{0{,}9259 \approx 0{,}926}$ (bỏ trống $50\ \mu\text{s/vạch}$ vì $20\text{ vạch} > 10\text{ vạch}$ màn CRT).
- **Bảng 3 (Quét $Y - t$):** $\bar{U}_0 = \mathbf{0{,}758 \pm 0{,}003\text{ V}}$; $\bar{f}_{\text{VAR}} = \mathbf{86{,}46\text{ Hz}}$; $\bar{f}_{\text{CAL, trực tiếp}} = \mathbf{75{,}95 \pm 0{,}33\text{ Hz}}$ (mở ngoặc đối chiếu $82{,}03\text{ Hz}$ khi nhân thêm $\alpha_x = 0{,}9259$).
- **Bảng 4A (Lissajous `X–Y`):** $1/1: 75{,}32\text{ Hz}$; $1/3: 225{,}52 \to 75{,}17\text{ Hz}$; $2/3: 112{,}24 \to 74{,}83\text{ Hz}$; $3/4: 95{,}06 \to 71{,}30\text{ Hz}$ $\Rightarrow \bar{f}_{\text{Liss}} = \mathbf{74{,}15 \pm 1{,}92\text{ Hz}}$.
- **Bảng 4B (Đếm vết chốt Z — 15 phép đo gốc, $N = 1..5$):** $\bar{f}_Z = \mathbf{74{,}49 \pm 0{,}41\text{ Hz}}$; hồi quy tuyến tính:
  $$
  F(N) = 73{,}883\,N + 1{,}500\ (\text{Hz}), \qquad s_a = 0{,}447\text{ Hz}, \qquad R^2 = 0{,}99989
  $$

---

## 2. BẢNG TRA CỨU TOÀN DIỆN TỪNG NÚT, NÚM, CÔNG TẮC & CỔNG (PHỤC VỤ VẤN ĐÁP)

### 2.1. Máy phát hàm `EZ FG-7002C Sweep Function Generator` (Tầng trên bên trái)

| Nút / Cổng | Loại | Chức năng khi đo sóng ($Y-t$ & Lissajous) | Thao tác khi tạo vết / đếm vết chốt Z |
| :--- | :---: | :--- | :--- |
| `POWER` | Nút nhấn | Bật/tắt nguồn máy phát hàm chuẩn | Bật trước khi đo, đợi màn LED xanh ổn định |
| `EXT COUNTER IN` | Cổng BNC | Nhận tín hiệu ngoài vào bộ đếm tần số | Không dùng nếu đang đếm tần số phát nội (`INT`) |
| `VCF IN` | Cổng BNC | Điều khiển tần số bằng điện áp ngoài | Để trống |
| `TTL/CMOS OUT` | Cổng BNC | Xuất xung vuông chuẩn logic TTL/CMOS | Có thể dùng cấp xung ngắt sắc nét vào chốt 31 ngõ `Z` |
| `OUTPUT` ($50\ \Omega$) | Cổng BNC | Xuất sóng sin chuẩn nối vào `CH2 (Y)` đo Lissajous | Cắm cáp đồng trục đen nối thẳng tới **chốt 31 ngõ `Z`** |
| `FREQUENCY` | Núm xoay | Tinh chỉnh tần số để giữ hình Lissajous đứng yên | Xoay chậm tăng $F$ để ngắt đường tròn thành $N = 1..5$ vết đứng yên |
| `SWEEP RATE` & `WIDTH (PULL)` | 2 núm xoay | Quét tự động dải tần (kéo ra mới kích hoạt) | **Bắt buộc đẩy sát vào** (tắt sweep) để tần số $F$ cố định |
| `SYM (PULL)` | Núm xoay | Kéo ra chỉnh độ đối xứng xung (duty cycle) | Đẩy vào giữ xung đối xứng 50% giúp vết sáng & khoảng tối đều nhau |
| `TTL(PUSH)/CMOS(PULL)` | Núm xoay | Chọn mức điện áp xung logic | Chọn mức đủ lớn nếu dùng cổng `TTL/CMOS OUT` |
| `DC OFFSET (PULL)` | Núm xoay | Cộng điện áp một chiều vào sóng ra | Đẩy vào ($0\text{ V}$ offset) khi đo Lissajous; có thể chỉnh nhẹ khi tối ưu ngưỡng cắt ngõ `Z` |
| `AMPL` & `ATT (−20 dB)` | Núm + nút | Chỉnh biên độ sóng sin khớp khung `CH2` | **Nhả nút `ATT`**, vặn `AMPL` lớn ($5\text{–}10\text{ V}_{\text{pp}}$) để đủ khóa lưới $G$ ngắt vết rõ |
| `COUNTER INT/EXT` | Nút nhấn | Chọn đếm tần số phát nội (`INT`) hay ngoài (`EXT`) | Giữ ở **`INT`** để màn LED xanh đọc trực tiếp tần số $F$ |
| `FREQUENCY RANGE (Hz)` | 6 nút nhấn | Chọn thang nhân tần số (`1`, `10`, `100`, `1K`...) | Chọn dải `100 Hz` hoặc `1 kHz` phủ gọn vùng $74 \div 370\text{ Hz}$ |
| `FUNCTION` | 3 nút nhấn | Chọn dạng sóng **Sin** cho Lissajous | Chọn **Sóng vuông** (hoặc Sin biên độ lớn) để ngắt vết sắc nét nhất |

### 2.2. Khối `SF Signal Generator + Amplifier` (Tầng dưới bên trái)

| Khu vực / Nút / Cổng | Chức năng khi đo sóng & Lissajous | Thao tác khi làm mạch đếm vết chốt Z |
| :--- | :--- | :--- |
| `Modulation` (`Switch`, `FM mod`, `Input`) | Điều biến biên độ/tần số (để tắt khi đo cơ bản) | Giữ tắt hoàn toàn để sóng sin đầu ra thuần nhất |
| Đĩa xoay lớn `0–10` & thang `Hz ×` | Đặt tần số nguồn xoay chiều cần đo ($\approx 75\text{ Hz}$) | Giữ cố định tần số cần đo suốt 5 bậc $N = 1..5$ |
| `Waveform` | Chọn **sóng hình sin** chuẩn | Bắt buộc để **hình sin** để mạch $RC$ tạo đúng đường tròn trên `X–Y` |
| `Amplitude` (Signal Gen) | Chỉnh biên độ ra ($U_0 \approx 0{,}758\text{ V}$) | Chỉnh đủ lớn để đường tròn sáng chiếm 4–6 ô màn CRT |
| `Output` (giắc chuối Đỏ / Đen) | Xuất nguồn cần đo vào `CH1` | Cắm **dây đỏ** tới đầu ngoài $R$ và **dây vàng** tới đầu ngoài $C$ trên bảng STE |
| `Amplifier` (`Amplitude`, `On/Off` đỏ, `In/Out`) | Khuếch đại công suất nếu cần tín hiệu lớn | Bật công tắc đỏ `On/Off` cấp nguồn cho cả cụm máy SF |

### 2.3. Dao động ký `EZ OS-5030 30MHz` (Đầy đủ 29 nút Hình 6 + Chốt 31 phía sau)

| Nhóm | Số & Tên nút/cổng | Chức năng khi đo $Y-t$ & Lissajous | Thao tác khi tạo vết / đếm vết chốt Z |
| :--- | :--- | :--- | :--- |
| **Tia CRT** | `1. INTEN`, `2. FOCUS`, `26. TRACE ROTATION` | Chỉnh sáng vừa phải, lấy nét mảnh, căn đường tia nằm ngang | **Giảm nhẹ `INTEN`** đến ngưỡng vừa sáng để xung ngõ `Z` khóa lưới $G$ tạo khoảng tối ngắt vết sắc nét |
| **Vị trí & Chế độ** | `4 & 7. POSITION`, `10. ↔ POSITION`, `5. MODE`, `6. NORM/INV`, `3. X1/X5` | Đưa sóng về giữa lưới; chọn `CH1`/`DUAL` | Đưa tâm đường tròn về đúng gốc $(0,0)$ giữa màn hình; giữ `NORM` và `X1` |
| **Kênh đứng** | `25 & 22. VOLTS/DIV` + `VARIABLE`, `24 & 21. AC/GND/DC`, `23 & 20. CH1(X)/CH2(Y)`, `27–29. GND` | Khóa `VARIABLE` về `CAL` đo $U_0$; gạt `GND` định mức 0 rồi gạt `AC` | Chỉnh `VOLTS/DIV` (và tinh chỉnh `VARIABLE`) của `CH1` và `CH2` sao cho **bán kính ngang = bán kính dọc** (hình tròn đều, không méo elip) |
| **Quét & Trigger** | `15. TIME/DIV`, `12–13. VARIABLE / CAL-VAR`, `11. X1/X10`, `8. TRIG LEVEL`, `9. SLOPE`, `14. TRIG MODE`, `19. SOURCE`, `18. EXT TRIG IN` | Khóa `CAL` đo $T$ ($Y-t$); chỉnh `TRIG LEVEL` khóa sóng đứng yên | Xoay `TIME/DIV` về hẳn nấc **`X–Y`** (tắt mạch quét răng cưa nội) |
| **Nguồn & Chuẩn & Z** | `16. POWER`, `17. PROBE (1 kHz)`, **Chốt 31 (`Z / EXT BLANKING` phía sau)** | Bật máy; cắm `CH1` vào `PROBE` hiệu chỉnh $\alpha_x$ | Cắm cáp BNC từ `EZ FG-7002C OUTPUT` vào **chốt 31 ngõ `Z`** để điều biến độ sáng tạo $N$ vết |

---

## 3. PHÂN TÍCH ĐẦY ĐỦ 4 GIAI ĐOẠN THỰC HÀNH & CẤU TẠO MẠCH ĐẾM VẾT TRÊN BẢNG STE

1. **Giai đoạn 1 — Nhận biết mặt máy & Hiệu chỉnh `PROBE` (Bảng 2):** Làm quen 29 nút trên `OS-5030`, chỉnh `INTEN/FOCUS`, nối `CH1` vào chốt `17. PROBE` ($1\text{ kHz}$) đo $n_x$ ở `0,1` và `0,2 ms/vạch` $\Rightarrow \alpha_x = 0{,}9259$.
2. **Giai đoạn 2 — Đo $U_0, T, f$ chế độ quét $Y - t$ (Bảng 3):** Đưa sóng sin từ `SF Signal Generator` vào `CH1`, đo biên độ $U_0 = 0{,}758\text{ V}$, đối chứng sai lệch khi để `VAR` ($86{,}46\text{ Hz}$) so với khóa `CAL` ($75{,}95\text{ Hz}$).
3. **Giai đoạn 3 — Đo tần số bằng hình Lissajous `X–Y` (Bảng 4A):** Đưa nguồn SF vào `CH1 (X)`, `EZ FG-7002C` vào `CH2 (Y)`, xoay `TIME/DIV` sang `X–Y`, dừng hình ở $1/1,\ 1/3,\ 2/3,\ 3/4 \Rightarrow \bar{f}_{\text{Liss}} = 74{,}15\text{ Hz}$.
4. **Giai đoạn 4 — Mạch phương pháp đếm vết trên bảng lưới STE (`image_c1c19a.jpg` & Hình 7):**
   - **Chỉ rõ từng linh kiện & dây nối thực tế:**
     - **Điện trở $R = 10\text{ k}\Omega$:** Khối đế cắm bên trái (thân trở gốm vạch màu nâu–đen–cam).
     - **Tụ điện $C = 4\ \mu\text{F}$:** Khối đế cắm ngay bên phải $R$ (thân tụ phim màu nâu đỏ).
     - **Cầu nối / Nút chung $R - C$:** Hai lỗ cắm kề nhau nối tiếp trực tiếp một đầu $R$ với một đầu $C$ trên lưới STE.
     - **Dây nguồn SF (đỏ & vàng):** Dây đỏ nối `SF Output (+)` vào đầu ngoài của $R$; dây vàng nối `SF Output (−)` vào đầu ngoài của $C$.
     - **Hai que đo BNC đen (`CH1` & `CH2`):**
       - **Cả 2 kẹp cá sấu màu đen (Mass)** cùng kẹp chung vào **nút giữa $R - C$**.
       - **Kẹp cá sấu màu đỏ của `CH1 (X)`** kẹp vào **đầu ngoài $R$** $\Rightarrow$ đo $u_X = u_R$.
       - **Kẹp cá sấu màu đỏ của `CH2 (Y)`** kẹp vào **đầu ngoài $C$** $\Rightarrow$ đo $u_Y = -u_C$.
     - **Cáp BNC từ `EZ FG-7002C OUTPUT`:** Vòng ra sau máy cắm vào **chốt 31 ngõ `Z` (`EXT BLANKING`)**.
   - **Giải thích vật lý tại sao mắc nối như vậy:**
     1. Mắc nối tiếp $R - C$ để chung dòng $i(t) \Rightarrow u_R$ cùng pha $i$, còn $u_C$ trễ pha $90^\circ$ so với $i \Rightarrow$ hai tín hiệu vuông pha nhau tạo quỹ đạo tròn trên `X–Y`.
     2. Phải kẹp chung cả 2 kẹp Mass đen tại nút giữa $R - C$ vì vỏ hai cổng BNC `CH1` và `CH2` đã nối đất chung bên trong `OS-5030`; nếu đặt 2 kẹp đen ở hai nút khác nhau sẽ lập tức làm ngắn mạch $R$ hoặc $C$ khiến hình tròn xẹp thành đường thẳng.
     3. Đưa xung $F$ vào chốt 31 ngõ `Z` tác động trực tiếp lên lưới $G$ để tắt/bật tia theo chu kỳ $1/F$, chia vòng tròn thành đúng $N = F/f_{\text{đo}}$ vệt sáng đứng yên.

---

## 4. DANH MỤC 4 SƠ ĐỒ MẠCH 2D LUYỆN VẼ ĐI THI (1 MẠCH = 1 HÌNH RIÊNG BIỆT)

1. **Hình 1:** Sơ đồ hiệu chỉnh $\alpha_x$ bằng chốt `17. PROBE` ($1\text{ kHz}$) vào `CH1`.
2. **Hình 2:** Sơ đồ đo $U_0, T, f$ chế độ quét $Y - t$ (`SF Output` vào `CH1`, AC coupling).
3. **Hình 3:** Sơ đồ đo tần số bằng hình Lissajous (`SF` vào `CH1 (X)`, `EZ FG-7002C` vào `CH2 (Y)`, chung Mass, chế độ `X–Y`).
4. **Hình 4 (Hình 7 thực tế):** Sơ đồ mạch đếm vết chốt Z (`SF` cấp $R = 10\text{ k}\Omega$ nối tiếp $C = 4\ \mu\text{F}$; 2 Mass đen chung nút giữa $R-C$; đỏ `CH1` lấy $u_R$; đỏ `CH2` lấy $u_C$; `EZ FG-7002C` cấp xung $F$ vào chốt 31 ngõ `Z`).

---

## 5. [HỎI XÁC NHẬN SỐ LIỆU & PHẠM VI BỔ SUNG BƯỚC 2]

1. **Bảng tra cứu nút/cổng đầy đủ (2.1–2.3):** Đồng ý đưa trọn bộ bảng tra cứu 2 cột (*Khi đo $Y-t$/Lissajous* vs *Khi tạo vết/đếm vết chốt Z*) vào `specs/lab_06_audit.md` (xuất lại PDF `lab_06_audit_va_vandap.pdf`) và cập nhật thẻ tra cứu chi tiết hơn trong `Lab06.jsx`?
2. **Phần giải thích mạch đếm vết & 4 sơ đồ 2D học thuộc:** Giữ nguyên toàn bộ số liệu gốc đã khóa (Mục 1), đồng bộ phần chú thích từng linh kiện ($R$ gốm, $C$ phim nâu, 2 kẹp Mass đen nút giữa, dây đỏ/vàng SF, cáp chốt 31 ngõ Z) vào cả báo cáo PDF lẫn tab **Sơ đồ & Nút máy** trên HUD `Lab06.jsx`?
