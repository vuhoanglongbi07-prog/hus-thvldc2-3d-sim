# BÁO CÁO THỰC HÀNH VẬT LÝ ĐẠI CƯƠNG II — BÀI 9: ĐO TRỞ KHÁNG BẰNG DAO ĐỘNG KÝ

> **Đơn vị:** Trường Đại học Khoa học Tự nhiên — ĐHQGHN (HUS-VNU)  
> **Định dạng chuẩn:** Times New Roman, cỡ chữ 16 • Số liệu gốc khóa cứng theo `Bang_So_Lieu_Bai_9 chuẩn.xlsx`

---

## 1. MỤC ĐÍCH THÍ NGHIỆM & DỤNG CỤ

### 1.1. Mục đích
- Sử dụng dao động ký tương tự 2 kênh ở chế độ `X–Y` để khảo sát độ lệch pha giữa dòng điện và hiệu điện thế trên điện trở thuần $R$, tụ điện $C$ và cuộn cảm $L$.
- Đo gián tiếp giá trị điện trở $R$, điện dung $C$, độ tự cảm riêng $L_1, L_2$ và hệ số hỗ cảm $M$ giữa hai cuộn dây thông qua phương pháp hồi quy tuyến tính đồ thị tỉ số biên độ điện áp $\frac{U_{x0}}{U_{y0}}$ theo điện trở mẫu $R_x$.

### 1.2. Thiết bị thực hành trên bàn thí nghiệm
1. **Máy phát hàm `EZ FG-7002C Sweep Function Generator`:** Phát sóng sin ổn định tần số $f = 1015\text{ Hz}$ (đo $R$), $f = 100\text{ Hz}$ (đo $C$), và $f = 2000\text{ Hz}$ (đo $L_1, L_2, L_+, L_-$).
2. **Dao động ký tương tự 2 kênh `EZ OS-5030 30MHz`:** Chế độ `X–Y`, kênh `CH1 (X)` đo $u_{R_x}(t)$, kênh `CH2 (Y)` đo $u_Z(t)$ chung điểm nối đất `GND` tại nút nối giữa $R_x$ và phần tử đo $Z$; mặt sau có cổng `Z` (`EXT BLANKING INPUT`, chốt 31).
3. **Hộp điện trở thập phân mẫu $R_x$** (vỏ bakelite đen, 4 núm xoay thập phân $\times 1000\ \Omega$, $\times 100\ \Omega$, $\times 10\ \Omega$, $\times 1\ \Omega$).
4. **Bảng cắm ma trận trắng `LEYBOLD STE`** gắn điện trở cần đo $R$ và tụ điện cần đo $C$.
5. **Hộp cuộn hỗ cảm hình trụ tròn bakelite nâu** có 4 cọc cắm cho hai cuộn dây đồng trục $L_1$ và $L_2$.

---

## 2. CƠ SỞ LÝ THUYẾT & 4 SƠ ĐỒ MẠCH ĐIỆN HỌC THUỘC (1 MẠCH = 1 HÌNH)

### 2.1. Công thức tổng quát theo chế độ `X–Y`
Mắc nối tiếp điện trở mẫu $R_x$ với phần tử cần đo có trở kháng $Z$ vào máy phát xoay chiều, chọn nút nối giữa $R_x$ và $Z$ làm điểm nối đất chung `GND` cho cả `CH1 (X)` và `CH2 (Y)`:
- Kênh `X` đo biên độ điện áp trên $R_x$: $U_{x0} = R_x I_0$.
- Kênh `Y` đo biên độ điện áp trên phần tử $Z$: $U_{y0} = Z I_0$.

Suy ra phương trình đường thẳng hồi quy ứng với từng đại lượng:
1. **Điện trở thuần $R$ ($\varphi = 0^\circ$, hình đoạn thẳng nghiêng):**
   $$R_x = R \cdot \frac{U_{x0}}{U_{y0}} \implies R = k_R$$
2. **Điện dung tụ điện $C$ ($\varphi = -90^\circ$, hình elip đứng):**
   $$\frac{U_{x0}}{U_{y0}} = \frac{R_x}{Z_C} = (2\pi f C)\, R_x = k_C R_x \implies C = \frac{k_C}{2\pi f}, \qquad \Delta C = \frac{\Delta k_C}{2\pi f}$$
3. **Độ tự cảm cuộn dây $L_1, L_2, L_+, L_-$ ($\varphi \approx +90^\circ$, elip hơi nghiêng do $r_L \ne 0$):**
   $$R_x = Z_L \cdot \frac{U_{x0}}{U_{y0}} = (2\pi f L) \cdot \frac{U_{x0}}{U_{y0}} = k_L \cdot \frac{U_{x0}}{U_{y0}} \implies L = \frac{k_L}{2\pi f}, \qquad \Delta L = \frac{\Delta k_L}{2\pi f}$$
4. **Hệ số hỗ cảm $M$ và hệ số ghép từ $k$ giữa hai cuộn $L_1, L_2$:**
   $$L_{\text{thuận}} = L_1 + L_2 + 2M, \qquad L_{\text{nghịch}} = L_1 + L_2 - 2M$$
   $$M = \frac{L_+ - L_-}{4}, \qquad \Delta M = \frac{\sqrt{\Delta L_+^2 + \Delta L_-^2}}{4}, \qquad k = \frac{|M|}{\sqrt{L_1 L_2}}$$

### 2.2. Bốn sơ đồ mạch điện chuẩn để học thuộc vẽ đi thi (1 mạch = 1 hình)
1. **Hình 1 — Mạch đo điện trở thuần $R$:** Máy phát cấp điện áp xoay chiều qua $R_x$ nối tiếp $R$. Nút nối giữa $R_x$ và $R$ nối về dây mát chung `GND` của cả hai kênh `CH1 (X)` và `CH2 (Y)`; `CH1` lấy điện áp trên $R_x$, `CH2` lấy điện áp trên $R$. Nhờ hai tín hiệu cùng pha ($\varphi = 0^\circ$), màn `X–Y` hiện đoạn thẳng nghiêng.
2. **Hình 2 — Mạch đo điện dung tụ điện $C$:** Thay $R$ bằng tụ điện $C$ trên bảng STE, giữ nguyên nút giữa $R_x\text{–}C$ làm điểm nối đất chung `GND` cho `CH1 (X)` và `CH2 (Y)`. Vì $u_C$ trễ pha $90^\circ$ so với $u_{R_x}$, màn `X–Y` hiện hình elip có hai trục song song trục tọa độ.
3. **Hình 3 — Mạch đo độ tự cảm cuộn dây $L_1$ (hoặc $L_2$):** Nối $R_x$ nối tiếp với hai cọc của cuộn $L_1$ (hoặc $L_2$) trên hộp cuộn hỗ cảm tròn; nút giữa $R_x\text{–}L$ nối `GND` chung của `CH1` và `CH2`. Do cuộn dây có điện trở thuần nhỏ $r_L$, elip trên màn `X–Y` hơi nghiêng nhẹ.
4. **Hình 4 — Mạch đo hỗ cảm $M$ (ghép nối tiếp thuận & nối tiếp nghịch $L_1, L_2$):** Mắc nối tiếp hai cuộn $L_1$ và $L_2$ bằng một dây cầu nối giữa hai cọc trên nắp hộp tròn, sau đó mắc cụm này nối tiếp với $R_x$ (nút giữa nối `GND`). Đảo vị trí hai đầu cuộn $L_2$ sẽ chuyển từ ghép nối tiếp thuận ($L_1 + L_2 + 2M$) sang ghép nối tiếp nghịch ($L_1 + L_2 - 2M$).

---

## 3. BẢNG SỐ LIỆU GỐC & XỬ LÝ HỒI QUY TUYẾN TÍNH (ĐÃ KHÓA THEO EXCEL)

### 3.1. Bảng 2 — Đo điện trở thuần $R$ ($f = 1015\text{ Hz}$, độ nhạy $0{,}5\text{ V/div}$)

| $R_x\ (\Omega)$ | $U_{x0,1}\text{ (V)}$ | $U_{x0,2}\text{ (V)}$ | $U_{x0,3}\text{ (V)}$ | $\bar{U}_{x0}\text{ (V)}$ | $U_{y0,1}\text{ (V)}$ | $U_{y0,2}\text{ (V)}$ | $U_{y0,3}\text{ (V)}$ | $\bar{U}_{y0}\text{ (V)}$ | $\bar{U}_{x0}/\bar{U}_{y0}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 100 | 0,60 | 0,62 | 0,63 | 0,617 | 5,60 | 5,50 | 5,70 | 5,600 | 0,1101 |
| 200 | 1,10 | 1,09 | 1,111 | 1,100 | 5,20 | 5,10 | 5,30 | 5,200 | 0,2116 |
| 300 | 1,50 | 1,60 | 1,40 | 1,500 | 4,80 | 4,90 | 4,70 | 4,800 | 0,3125 |
| 400 | 1,90 | 2,00 | 1,80 | 1,900 | 4,50 | 4,60 | 4,40 | 4,500 | 0,4222 |
| 500 | 2,20 | 2,30 | 2,10 | 2,200 | 4,20 | 4,30 | 4,10 | 4,200 | 0,5238 |
| 600 | 2,40 | 2,50 | 2,30 | 2,400 | 4,00 | 4,10 | 3,90 | 4,000 | 0,6000 |
| 700 | 2,70 | 2,80 | 2,60 | 2,700 | 3,80 | 3,90 | 3,70 | 3,800 | 0,7105 |
| 800 | 3,00 | 3,10 | 2,90 | 3,000 | 3,60 | 3,70 | 3,50 | 3,600 | 0,8333 |
| 900 | 3,10 | 3,20 | 3,00 | 3,100 | 3,40 | 3,50 | 3,60 | 3,500 | 0,8857 |
| 1000 | 3,50 | 3,60 | 3,40 | 3,500 | 3,20 | 3,30 | 3,10 | 3,200 | 1,0938 |
| 1100 | 3,40 | 3,50 | 3,40 | 3,433 | 3,10 | 3,20 | 3,00 | 3,100 | 1,1075 |
| 1200 | 3,60 | 3,70 | 3,50 | 3,600 | 2,80 | 2,90 | 2,70 | 2,800 | 1,2857 |
| 1300 | 3,70 | 3,80 | 3,60 | 3,700 | 2,79 | 2,89 | 2,69 | 2,790 | 1,3262 |
| 1400 | 3,80 | 3,90 | 3,70 | 3,800 | 2,70 | 2,80 | 2,60 | 2,700 | 1,4074 |
| 1500 | 4,00 | 4,10 | 3,90 | 4,000 | 2,69 | 2,79 | 2,59 | 2,690 | 1,4870 |
| 1600 | 4,10 | 4,20 | 4,00 | 4,100 | 2,60 | 2,70 | 2,50 | 2,600 | 1,5769 |
| 1700 | 4,20 | 4,30 | 4,10 | 4,200 | 2,50 | 2,60 | 2,40 | 2,500 | 1,6800 |
| 1800 | 4,30 | 4,40 | 4,20 | 4,300 | 2,50 | 2,60 | 2,40 | 2,500 | 1,7200 |
| 1900 | 4,38 | 4,48 | 4,28 | 4,380 | 2,30 | 2,40 | 2,20 | 2,300 | 1,9043 |
| 2000 | 4,40 | 4,50 | 4,30 | 4,400 | 2,20 | 2,30 | 2,10 | 2,200 | 2,0000 |

- **Ghi chú trung thực số đo gốc:** Ô $U_{x0,3} = 1{,}111\text{ V}$ tại $200\ \Omega$ và mốc $1100\ \Omega$ ($\bar{U}_{x0} = 3{,}433\text{ V}$) được giữ nguyên theo sổ đo gốc, phản ánh sai số đọc vạch chia mắt thường trên màn CRT.
- **Kết quả hồi quy tuyến tính ($n = 20$):**
  $$R_x = 1017{,}35\,\frac{U_{x0}}{U_{y0}} - 28{,}32, \qquad R^2 = 0{,}99648$$
  $$R = 1017{,}35 \pm 14{,}26\ \Omega$$

---

### 3.2. Bảng 3 — Đo điện dung tụ điện $C$ ($f = 100\text{ Hz}$, độ nhạy $1{,}0\text{ V/div}$)

| $R_x\ (\Omega)$ | $U_{x0,1}\text{ (V)}$ | $U_{x0,2}\text{ (V)}$ | $U_{x0,3}\text{ (V)}$ | $\bar{U}_{x0}\text{ (V)}$ | $U_{y0,1}\text{ (V)}$ | $U_{y0,2}\text{ (V)}$ | $U_{y0,3}\text{ (V)}$ | $\bar{U}_{y0}\text{ (V)}$ | $\bar{U}_{x0}/\bar{U}_{y0}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1000 | 1,50 | 1,60 | 1,40 | 1,500 | 6,20 | 6,30 | 6,10 | 6,200 | 0,2419 |
| 2000 | 2,80 | 2,90 | 2,70 | 2,800 | 5,70 | 5,80 | 5,60 | 5,700 | 0,4912 |
| 3000 | 3,70 | 3,80 | 3,60 | 3,700 | 5,20 | 5,30 | 5,10 | 5,200 | 0,7115 |
| 4000 | 4,50 | 4,60 | 4,40 | 4,500 | 4,60 | 4,70 | 4,50 | 4,600 | 0,9783 |
| 5000 | 4,80 | 4,90 | 4,70 | 4,800 | 4,20 | 4,30 | 4,20 | 4,233 | 1,1339 |
| 6000 | 5,20 | 5,30 | 5,10 | 5,200 | 3,60 | 3,70 | 3,50 | 3,600 | 1,4444 |
| 7000 | 5,60 | 5,70 | 5,50 | 5,600 | 3,30 | 3,40 | 3,20 | 3,300 | 1,6970 |

- **Giải thích dừng ở $7000\ \Omega$:** Tại $R_x \ge 8000\ \Omega$, phần lớn điện áp nguồn rơi trên $R_x$ khiến $U_{y0}$ giảm nhỏ và đường elip dẹt mạnh làm tăng sai số đọc; bộ 7 điểm gốc ($1000\text{–}7000\ \Omega$) đã đạt độ tuyến tính cao ($R^2 = 0{,}99681$).
- **Tính điện dung $C$ và sai số:**
  $$k_C = (2{,}3907 \pm 0{,}0605)\times 10^{-4}\ \Omega^{-1}, \qquad R^2 = 0{,}99681$$
  $$C = \frac{k_C}{2\pi f} = \frac{2{,}3907\times 10^{-4}}{2\pi \cdot 100} = 3{,}8049\times 10^{-7}\text{ F} = 0{,}3805\ \mu\text{F}$$
  $$\Delta C = \frac{\Delta k_C}{2\pi f} = \frac{6{,}05\times 10^{-6}}{2\pi \cdot 100} = 0{,}0096\ \mu\text{F} \implies C = 0{,}380 \pm 0{,}010\ \mu\text{F}$$

---

### 3.3. Bảng 4 & Bảng 5 — Đo độ tự cảm $L_1$ và $L_2$ ($f = 2000\text{ Hz}$, độ nhạy $0{,}5\text{ V/div}$)

| $R_x\ (\Omega)$ | $\bar{U}_{x0}\ (L_1)$ | $\bar{U}_{y0}\ (L_1)$ | $\bar{U}_{x0}/\bar{U}_{y0}\ (L_1)$ | $\bar{U}_{x0}\ (L_2)$ | $\bar{U}_{y0}\ (L_2)$ | $\bar{U}_{x0}/\bar{U}_{y0}\ (L_2)$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 100 | 2,20 | 5,40 | 0,4074 | 2,20 | 5,20 | 0,4231 |
| 200 | 3,60 | 4,50 | 0,8000 | 3,50 | 4,20 | 0,8333 |
| 300 | 4,40 | 3,80 | 1,1579 | 4,40 | 3,60 | 1,2222 |
| 400 | 5,10 | 3,20 | 1,5938 | 5,00 | 3,10 | 1,6129 |
| 500 | 5,40 | 2,80 | 1,9286 | 5,20 | 2,60 | 2,0000 |
| 600 | 5,60 | 2,50 | 2,2400 | 5,50 | 2,30 | 2,3913 |
| 700 | 6,00 | 2,10 | 2,8571 | 5,80 | 2,10 | 2,7619 |
| 800 | 6,20 | 2,00 | 3,1000 | 5,90 | 1,90 | 3,1053 |
| 900 | 6,30 | 1,70 | 3,7059 | 6,00 | 1,80 | 3,3333 |

- **Cuộn cảm $L_1$:** $k_{L_1} = 247{,}24 \pm 6{,}83\ \Omega$ ($R^2 = 0{,}99469$):
  $$L_1 = \frac{247{,}24}{2\pi \cdot 2000} = 19{,}68\text{ mH}, \qquad \Delta L_1 = \frac{6{,}83}{2\pi \cdot 2000} = 0{,}54\text{ mH} \implies L_1 = 19{,}68 \pm 0{,}54\text{ mH}$$
- **Cuộn cảm $L_2$:** $k_{L_2} = 268{,}06 \pm 5{,}61\ \Omega$ ($R^2 = 0{,}99694$):
  $$L_2 = \frac{268{,}06}{2\pi \cdot 2000} = 21{,}33\text{ mH}, \qquad \Delta L_2 = \frac{5{,}61}{2\pi \cdot 2000} = 0{,}45\text{ mH} \implies L_2 = 21{,}33 \pm 0{,}45\text{ mH}$$
- Tổng độ tự cảm riêng của hai cuộn: $L_1 + L_2 = 19{,}68 + 21{,}33 = 41{,}01\text{ mH}$.

---

### 3.4. Bảng 6 & Bảng 7 — Khảo sát hỗ cảm $M$ ($L_+$ và $L_-$, $f = 2000\text{ Hz}$)

| $R_x\ (\Omega)$ | $\bar{U}_{x0}\ (L_+)$ | $\bar{U}_{y0}\ (L_+)$ | $\bar{U}_{x0}/\bar{U}_{y0}\ (L_+)$ | $\bar{U}_{x0}\ (L_-)$ | $\bar{U}_{y0}\ (L_-)$ | $\bar{U}_{x0}/\bar{U}_{y0}\ (L_-)$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 100 | 2,20 | 5,30 | 0,4151 | 0,90 | 6,30 | 0,1429 |
| 200 | 3,60 | 4,60 | 0,7826 | 1,70 | 6,00 | 0,2833 |
| 300 | 4,40 | 3,80 | 1,1579 | 2,30 | 5,267 | 0,4367 |
| 400 | 5,00 | 3,20 | 1,5625 | 3,00 | 5,50 | 0,5455 |
| 500 | 5,20 | 2,80 | 1,8571 | 3,50 | 5,10 | 0,6863 |
| 600 | 5,40 | 2,40 | 2,2500 | 4,00 | 4,90 | 0,8163 |
| 700 | 5,80 | 2,20 | 2,6364 | 4,30 | 4,50 | 0,9556 |
| 800 | 5,90 | 2,00 | 2,9500 | 4,50 | 4,20 | 1,0714 |
| 900 | 6,10 | 1,80 | 3,3889 | 4,80 | 4,00 | 1,2000 |

- **Cách mắc 1 (nhãn $L_+$):** $k_{L_+} = 272{,}02 \pm 2{,}69\ \Omega$ ($R^2 = 0{,}99931$) $\implies L_+ = 21{,}65 \pm 0{,}21\text{ mH}$.
- **Cách mắc 2 (nhãn $L_-$):** $k_{L_-} = 758{,}81 \pm 7{,}72\ \Omega$ ($R^2 = 0{,}99928$) $\implies L_- = 60{,}38 \pm 0{,}61\text{ mH}$ (giữ nguyên mốc $300\ \Omega$ với $\bar{U}_{y0} = 5{,}267\text{ V}$ theo sổ đo gốc).
- **Tính hệ số hỗ cảm $M$ và sai số $\Delta M$:**
  $$M = \frac{L_+ - L_-}{4} = \frac{21{,}65 - 60{,}38}{4} = -9{,}68\text{ mH}$$
  $$\Delta M = \frac{\sqrt{\Delta L_+^2 + \Delta L_-^2}}{4} = \frac{\sqrt{0{,}21^2 + 0{,}61^2}}{4} = 0{,}16\text{ mH} \implies |M| = 9{,}68 \pm 0{,}16\text{ mH}$$
- **Kiểm chứng & biện luận đảo cực tính:**
  - Ta thấy $\frac{L_+ + L_-}{2} = \frac{21{,}65 + 60{,}38}{2} = 41{,}02\text{ mH}$, khớp gần như tuyệt đối với $L_1 + L_2 = 41{,}01\text{ mH}$.
  - Vì $L_- = 60{,}38\text{ mH} > L_1 + L_2$ còn $L_+ = 21{,}65\text{ mH} < L_1 + L_2$, chứng tỏ trong thực tế chiều quấn dây của hai cuộn trên hộp tròn ngược với ký hiệu nhãn sơ đồ: **Cách mắc 2 (nhãn $L_-$) là ghép nối tiếp thuận** (từ thông cộng hưởng tăng cường $L_1 + L_2 + 2|M|$), còn **Cách mắc 1 (nhãn $L_+$) là ghép nối tiếp nghịch** (từ thông triệt tiêu $L_1 + L_2 - 2|M|$).
  - Hệ số ghép từ giữa hai cuộn dây: $k = \frac{|M|}{\sqrt{L_1 L_2}} = \frac{9{,}68}{\sqrt{19{,}68 \times 21{,}33}} \approx 0{,}473$.

---

## 4. NHẬN XÉT NGUYÊN NHÂN SAI SỐ & KẾT LUẬN

1. **Nguyên nhân sai số:**
   - Cuộn dây thực tế có điện trở thuần dây quấn $r_L \ne 0$ nên độ lệch pha $\varphi < 90^\circ$, làm hình elip trên màn CRT hơi nghiêng trục.
   - Độ phân giải đọc mắt thường trên lưới chia vạch CRT ($\pm 0{,}5\text{–}1$ vạch nhỏ nhất) gây ra các sai lệch nhẹ như mốc $1100\ \Omega$ ở Bảng 2 và mốc $300\ \Omega$ ở Bảng 7.
   - Điện dung ký sinh của cáp đồng trục BNC và điện trở tiếp xúc trong hộp thập phân $R_x$.
2. **Kết luận tổng hợp:**
   - $R = 1017{,}35 \pm 14{,}26\ \Omega$ ($R^2 = 0{,}9965$); $C = 0{,}380 \pm 0{,}010\ \mu\text{F}$ ($R^2 = 0{,}9968$).
   - $L_1 = 19{,}68 \pm 0{,}54\text{ mH}$; $L_2 = 21{,}33 \pm 0{,}45\text{ mH}$; $L_+ = 21{,}65 \pm 0{,}21\text{ mH}$; $L_- = 60{,}38 \pm 0{,}61\text{ mH}$.
   - $|M| = 9{,}68 \pm 0{,}16\text{ mH}$ ($M = -9{,}68 \pm 0{,}16\text{ mH}$ theo nhãn gốc), hệ số ghép từ $k \approx 0{,}473$.
