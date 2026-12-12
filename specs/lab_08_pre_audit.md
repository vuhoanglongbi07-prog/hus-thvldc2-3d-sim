# RÀ SOÁT & ĐỐI CHIẾU SỐ LIỆU BƯỚC 1 — BÀI 8 (`lab_08`)
**Tên bài:** Cộng hưởng điện trong các mạch điện xoay chiều (`RLC` nối tiếp & `L ∥ C` nối tiếp `R`)  
**Định dạng chuẩn:** Times New Roman, cỡ chữ 16pt — Công thức LaTeX chuẩn sách in — Dùng đúng thuật ngữ **sai số**.  
**Nguồn đối chiếu:**
1. `Bang_So_Lieu_Bai_8- bản chuẩn.xlsx` (2 sheet `RLC_Noi_Tiep` & `RLC_Song_Song`)
2. `Bài 8_THVL2.pdf` (báo cáo thực hành của sinh viên — 13 trang)
3. `Screenshot 2026-12-09 155024.png` (ảnh bàn thí nghiệm thực tế HUS: máy phát hàm `EZ FG-7002C` hiển thị `5.0109 kHz`, dao động ký `EZ OS-5030 30MHz`, bảng cắm ma trận trắng STE gắn cuộn dây `500 vòng` màu cam-nâu & `1000 vòng` màu đỏ sẫm, khối tụ xanh `1 µF ±5%` & `4,7 µF`, khối trở `100 Ω` / `10 Ω`)
4. `Tong_hop_9_Bao_cao_CHOT_CUOI.pdf` (tài liệu tham khảo chuẩn HUS phần Bài 8)

---

## 1. THÔNG SỐ THIẾT BỊ & TẦN SỐ CỘNG HƯỞNG LÝ THUYẾT (BẢNG 6)

Từ công thức độ tự cảm của cuộn dây chuẩn HUS ($\mu_0 = 1{,}26 \times 10^{-6}\text{ H/m}$, $\frac{A}{l} \approx 1{,}4 \times 10^{-2}\text{ m}$):

$$
L_{500} = 1{,}26 \times 10^{-6} \times 500^2 \times 1{,}4 \times 10^{-2} = 4{,}41\text{ mH}, \qquad L_{1000} = 4\,L_{500} = 17{,}64\text{ mH}
$$

Áp dụng công thức Thomson $f_{R,\text{lt}} = \frac{1}{2\pi\sqrt{LC}}$ cho 4 tổ hợp $(L, C)$:

| Tổ hợp $(N, C)$ | $L\ (\text{mH})$ | $f_{R,\text{lt}}\ (\text{Hz})$ | $f_{R,\text{nt}}$ đo (Bảng 2) | Sai số nối tiếp | $f_{R,\text{ss}}$ đo (Bảng 3) | Sai số song song |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $500\text{ vòng},\ 1{,}0\ \mu\text{F}$ | $4{,}41$ | **$2396{,}63$** | $2355{,}80$ ($U_{\max}=3{,}7\text{ V}$) | $-1{,}70\%$ | $2318{,}00$ ($U_{\min}=0{,}45\text{ V}$) | $-3{,}28\%$ |
| $500\text{ vòng},\ 4{,}7\ \mu\text{F}$ | $4{,}41$ | **$1105{,}48$** | $1110{,}90$ ($U_{\max}=4{,}3\text{ V}$) | $+0{,}49\%$ | $1073{,}60$ ($U_{\min}=2{,}80\text{ V}$) | $-2{,}88\%$ |
| $1000\text{ vòng},\ 1{,}0\ \mu\text{F}$ | $17{,}64$ | **$1198{,}31$** | $1178{,}00$ ($U_{\max}=3{,}8\text{ V}$) | $-1{,}70\%$ | $1147{,}00$ ($U_{\min}=0{,}50\text{ V}$) | $-4{,}28\%$ |
| $1000\text{ vòng},\ 4{,}7\ \mu\text{F}$ | $17{,}64$ | **$552{,}74$** | $556{,}95$ ($U_{\max}=3{,}9\text{ V}$) | $+0{,}76\%$ | $508{,}00$ ($U_{\min}=3{,}00\text{ V}$) | $-8{,}09\%$ |

- **Nhận xét vật lý:** Cả Excel và PDF khớp 100% ở Bảng 2, Bảng 3 và Bảng 6. Tần số cộng hưởng mạch song song luôn thấp hơn mạch nối tiếp ($2{,}9\% \div 8{,}1\%$) do điện trở thuần $r_L$ của cuộn dây làm dịch đỉnh trở kháng theo hệ số $\sqrt{1 - \frac{r_L^2 C}{L}}$.

---

## 2. ĐỐI CHIẾU BẢNG 4–7 (NỐI TIẾP) & BẢNG 5–8 (SONG SONG) — PHÁT HIỆN LỖI ĐẢO CỘT TRONG PDF

Cố định $N = 1000\text{ vòng}$ ($L = 17{,}64\text{ mH}$), $C = 1{,}0\ \mu\text{F}$, giữ biên độ nguồn $U_E = 6{,}0\text{ V}$. Công thức tính trở kháng thực nghiệm theo chuẩn giáo trình HUS:

$$
Z_{\text{tn}} = \frac{U_E - U_R}{U_R} \cdot R
$$

### 2.1. Mạch RLC nối tiếp (Bảng 4 & Bảng 7 — Khớp 100% giữa Excel và PDF)

| $f\ (\text{Hz})$ | $U_R\ (\text{V})$ ($R=100\ \Omega$) | $U_R\ (\text{V})$ ($R=10\ \Omega$) | $Z_s\ (\Omega)$ ($R=100\ \Omega$) | $Z_s\ (\Omega)$ ($R=10\ \Omega$) | $Z_{s,\text{lt}} = \left|2\pi f L - \frac{1}{2\pi f C}\right|\ (\Omega)$ |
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

### 2.2. Mạch $(L \parallel C)$ nối tiếp $R$ (Bảng 5 & Bảng 8 — **PHÁT HIỆN LỖI HOÁN ĐỔI CỘT TRONG PDF!**)

| $f\ (\text{Hz})$ | $U_R\ (\text{V})$ ($R=100\ \Omega$) | $U_R\ (\text{V})$ ($R=10\ \Omega$) | $Z_p$ đúng theo Excel ($R=100\ \Omega$) | $Z_p$ đúng theo Excel ($R=10\ \Omega$) | Lỗi phát hiện trong `Bài 8_THVL2.pdf` | $Z_{p,\text{lt}}\ (\Omega)$ |
| :---: | :---: | :---: | :---: | :---: | :--- | :---: |
| $50$ | $2{,}10$ | $0{,}50$ | **$185{,}7$** | **$110{,}0$** | **Bị đảo cột** (`110,0` & `185,7`) | $5{,}6$ |
| $200$ | $2{,}10$ | $0{,}50$ | **$185{,}7$** | **$110{,}0$** | **Bị đảo cột** (`110,0` & `185,7`) | $22{,}8$ |
| $500$ | $1{,}90$ | $0{,}32$ | $215{,}8$ | $177{,}5$ | Khớp | $67{,}1$ |
| $1000$ | $0{,}75$ | $0{,}35$ | $700{,}0$ | $161{,}4$ | Khớp *(lưu ý $U_R$ tăng nhẹ 0,32→0,35 V)* | $365{,}1$ |
| $1220$ ($f_R$) | **$0{,}50$** | **$0{,}10$** | **$1100{,}0$** | **$590{,}0$** | Khớp | **$3702{,}5$** |
| $1500$ | $1{,}30$ | $0{,}20$ | $361{,}5$ | $290{,}0$ | Khớp | $293{,}3$ |
| $2000$ | $1{,}90$ | $0{,}30$ | $215{,}8$ | $190{,}0$ | Khớp | $124{,}1$ |
| $5000$ | $2{,}40$ | $0{,}50$ | **$150{,}0$** | **$110{,}0$** | **Bị ghi nhầm** (`140,0` / `150,0` lệch dòng) | $33{,}8$ |
| $10000$ | $2{,}50$ | $0{,}55$ | $140{,}0$ | $99{,}1$ | Khớp | $16{,}1$ |
| $20000$ | $2{,}55$ | $0{,}60$ | **$135{,}3$** | **$90{,}0$** | **Bị đảo cột** (`90,0` & `135,3`) | $8{,}0$ |

- **Lưu ý vật lý quan trọng cho phần biện luận sai số:**
  1. Công thức $Z = \frac{U_E - U_R}{U_R} \cdot R$ của giáo trình HUS là phép tính gần đúng theo biên độ vô hướng (bỏ qua độ lệch pha giữa $u_R$ và $u_{LC}$; công thức véctơ chính xác với $LC$ lý tưởng là $Z_{\text{véctơ}} = R\sqrt{(U_E/U_R)^2 - 1}$). Ngoài ra, nội trở nguồn $50\ \Omega$ của `EZ FG-7002C` và điện trở thuần $r_L$ của cuộn dây làm sụt áp thực tế khi dòng lớn.
  2. Giá trị $U_R = 2{,}55\text{ V}$ tại $20000\text{ Hz}$ ($R = 100\ \Omega$) khớp chính xác con số `2.55` trên màn hình điện thoại ngay trong ảnh thực tế `Screenshot 2026-12-09 155024.png`!

---

## 3. KẾ HOẠCH 3 SƠ ĐỒ MẠCH 2D HỌC THUỘC (1 MẠCH = 1 HÌNH) & MÔ HÌNH 3D BÀI 8

1. **3 sơ đồ mạch 2D tách biệt (1 mạch = 1 hình SVG trong báo cáo PDF & tab `Sơ đồ 2D` của HUD):**
   - **Hình 1:** Mạch **RLC nối tiếp** (`EZ FG-7002C` cấp $U_E = 6\text{ V}$ vào $L - C - R$ nối tiếp; `OS-5030` `CH1` đo $u_R$ trên $R$, vỏ Mass tại đầu cuối $R$ — đặc tính lọc thông dải).
   - **Hình 2:** Mạch **$(L \parallel C)$ nối tiếp $R$** (`EZ FG-7002C` cấp $U_E = 6\text{ V}$ vào cụm song song $L \parallel C$ nối tiếp điện trở đo dòng $R$; `OS-5030` `CH1` đo $u_R$ — đặc tính lọc chặn dải).
   - **Hình 3:** Mạch quan sát **độ lệch pha $\varphi$ chế độ `X–Y`** (`CH1 [X]` đo $u_R$ cùng pha dòng $i$; `CH2 [Y]` đo $u_E$ toàn mạch; chung Mass tại đầu cuối $R$ — tại cộng hưởng hình Lissajous co thành đoạn thẳng nghiêng $\varphi = 0^\circ$).
2. **2 đồ thị SVG chuẩn trong báo cáo PDF & HUD:**
   - **Đồ thị 1:** Đặc tuyến trở kháng $Z_s(f)$ (mạch nối tiếp — hình chữ V, cực tiểu tại $f_R \approx 1220\text{ Hz}$, so sánh $R = 100\ \Omega$, $R = 10\ \Omega$ và lý thuyết).
   - **Đồ thị 2:** Đặc tuyến trở kháng $Z_p(f)$ (mạch song song — đỉnh nhọn hướng lên, cực đại tại $f_R \approx 1220\text{ Hz}$, so sánh $R = 100\ \Omega$, $R = 10\ \Omega$ và lý thuyết).
3. **Mô phỏng 3D `src/labs/Lab08.jsx` bám sát `Screenshot 2026-12-09 155024.png`:**
   - Tái sử dụng chuẩn `CanvasTexture` độ phân giải cao của **`EZ FG-7002C`** (trái) và **`EZ OS-5030 30MHz`** (phải), kết hợp **bảng lưới trắng STE phía trước** gắn **2 cuộn dây đồng `500 vòng` (cam-nâu) & `1000 vòng` (đỏ sẫm)**, **khối tụ nhựa xanh trong `1 µF` / `4,7 µF`** và **khối điện trở `100 Ω` / `10 Ω`** + dây đồng trục BNC đen & dây chuối cong rủ tự nhiên (`CatmullRomCurve3 + TubeGeometry`).

---

## 4. [HỎI XÁC NHẬN SỐ LIỆU]

Mời bạn chốt nhanh 3 mục sau trước khi triển khai Bước 2 cho Bài 8 (`lab_08`):

1. **Khóa toàn bộ số liệu gốc theo `Bang_So_Lieu_Bai_8- bản chuẩn.xlsx`:**
   - Giữ nguyên 100% Bảng 2 (nối tiếp 4 cặp), Bảng 3 (song song 4 cặp), Bảng 4 & 7 (nối tiếp 10 tần số) và Bảng 5 (song song 10 tần số, bao gồm điểm $0{,}32 \to 0{,}35\text{ V}$ ở $500\text{–}1000\text{ Hz}$ kèm chú thích sai số đọc biên độ nhỏ).
   - **Sửa lỗi hoán đổi cột ở Bảng 8 trong `Bài 8_THVL2.pdf`** (tại `50, 200, 5000, 20000 Hz`) về đúng kết quả tính từ Excel (`185,7 / 110,0`; `185,7 / 110,0`; `150,0 / 110,0`; `135,3 / 90,0 Ω`)?
2. **Công thức tính $Z_s, Z_p$:** Giữ đúng công thức chuẩn giáo trình HUS $Z = \frac{U_E - U_R}{U_R} \cdot R$ cho toàn bộ Bảng 7 & Bảng 8 để khớp tuyệt đối với bảng tính, đồng thời bổ sung phần giải thích vật lý ngắn gọn về phép gần đúng vô hướng vs véctơ và ảnh hưởng của nội trở nguồn $50\ \Omega$ + điện trở cuộn dây $r_L$?
3. **Cấu trúc Bước 2:** Xuất báo cáo hoàn chỉnh (`.md`, `.html`, `.pdf`) kèm **3 sơ đồ mạch 2D tách biệt (1 mạch = 1 hình)** + **2 đồ thị $Z_s(f), Z_p(f)$**, tài liệu audit & vấn đáp PDF, `lab_08_sim.json`, và dựng mô phỏng 3D `Lab08.jsx` (có thanh chọn nhanh 3 cấu hình + bảng nút điều khiển `OS-5030` & `EZ FG-7002C` + tab `Sơ đồ 2D`)?
