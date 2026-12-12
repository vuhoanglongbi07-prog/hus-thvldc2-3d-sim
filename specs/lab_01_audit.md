# BÀI 1: SÓNG DỪNG TRÊN DÂY LECHER (`lab_01`) — BẢN CHUẨN HÓA ĐẦY ĐỦ 8 HẠNG MỤC & ÔN THI VẤN ĐÁP HUS

- **Học phần:** Thực hành Vật lý đại cương 2 (`PHY2308 8`, Chiều T4) — ĐHKHTN (HUS)
- **Sinh viên thực hiện:** Vũ Hoàng Long — **MSV:** `25000741` — **Ngành:** Công Nghệ Bán Dẫn
- **Giảng viên hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Bản báo cáo hoàn chỉnh đã chốt:** [lab_01_bao_cao_hoan_chinh.md](file:///C:/Users/Long/.gemini/antigravity/scratch/hus-thvldc2-3d-sim/specs/lab_01_bao_cao_hoan_chinh.md) (và bản in [lab_01_bao_cao_hoan_chinh.html](file:///C:/Users/Long/.gemini/antigravity/scratch/hus-thvldc2-3d-sim/specs/lab_01_bao_cao_hoan_chinh.html))
- **Quy cách định dạng bản báo cáo hoàn chỉnh:** Phông chữ **Times New Roman**, cỡ chữ **16 pt**, giãn dòng $1{,}3\text{–}1{,}5$, lề trái $3\text{ cm}$, lề phải/trên/dưới $2\text{ cm}$, thống nhất dùng dấu phẩy (`,`) cho phần thập phân.

---

## 1. Mục đích thí nghiệm
- Tạo và khảo sát sóng dừng dải decimet trên dây dẫn song song (dây Lecher) trong 3 trạng thái đầu cuối:
  1. Đầu cuối dây Lecher **đoản mạch** (nối chập bằng cầu nối kim loại).
  2. Đầu cuối dây Lecher **để hở** (tháo cầu nối).
  3. Đầu cuối dây Lecher **mắc điện trở thuần** có giá trị bằng trở kháng sóng đặc trưng.
- Xác định vị trí các nút dòng điện và nút điện áp, từ đó tính bước sóng $\lambda$ và vận tốc lan truyền sóng điện từ $v$ dọc theo dây Lecher, đối chiếu với giá trị lý thuyết ($c$ và $\lambda_{\text{lt}} = c/f$).

---

## 2. Cơ sở lý thuyết & công thức
- **Truyền sóng trên dây Lecher:** Dây Lecher gồm hai thanh kim loại tròn đặt song song, dẫn sóng điện từ cao tần theo chế độ sóng ngang điện từ (TEM) khi khoảng cách $b$ giữa hai dây thỏa mãn $b \ll \lambda$.
- **Vận tốc lan truyền sóng:**
  $$v = \frac{1}{\sqrt{\varepsilon_0 \mu_0 \varepsilon \mu}} = \frac{c}{\sqrt{\varepsilon \mu}}$$
  với $c = 299\,792\,458\text{ m/s}$, $\varepsilon$ và $\mu$ là hằng số điện môi và độ từ thẩm tương đối của môi trường xung quanh dây. Trong không khí khô ($\varepsilon \approx 1$, $\mu \approx 1$), $v \approx c$.
- **Quy ước gốc tọa độ trong lý thuyết:** Đặt gốc $x = 0$ tại **đầu cuối dây** (nơi xảy ra phản xạ), chiều dương hướng theo chiều sóng tới (từ máy phát tới đầu cuối), nên các điểm dọc dây tính từ đầu cuối ngược về nguồn ứng với $x \le 0$. Sóng điện áp tới có dạng:
  $$U_1 = U_0 \sin(\omega t - kx), \qquad \omega = 2\pi f, \qquad k = \frac{2\pi}{\lambda}$$
- **Trường hợp 1 — Đầu cuối đoản mạch:**
  - Tại đầu cuối ($x = 0$), hiệu điện thế bị ép bằng $0$ nên sóng điện áp phản xạ ngược pha $180^\circ$ với sóng tới, còn sóng dòng điện phản xạ cùng pha:
    $$U = U_1 + U_2 = -2U_0 \sin(kx)\cos(\omega t)$$
    $$I = I_1 + I_2 = 2I_0 \cos(kx)\sin(\omega t)$$
  - Tại đầu cuối $x = 0$ là **nút điện áp** và **bụng dòng điện**.
- **Trường hợp 2 — Đầu cuối hở mạch:**
  - Tại đầu cuối ($x = 0$), dòng điện không chạy qua ($I_{\text{cuối}} = 0$) nên sóng dòng điện phản xạ ngược pha $180^\circ$, còn sóng điện áp phản xạ cùng pha:
    $$U = 2U_0 \cos(kx)\sin(\omega t), \qquad I = -2I_0 \sin(kx)\cos(\omega t)$$
  - Tại đầu cuối $x = 0$ là **bụng điện áp** và **nút dòng điện** (vị trí nút dòng và nút áp đổi chỗ cho nhau so với khi đoản mạch).
- **Trường hợp 3 — Đầu cuối mắc điện trở thuần phối hợp trở kháng ($R = Z_0$):**
  - Toàn bộ năng lượng sóng tới bị điện trở tiêu thụ, không có sóng phản xạ ($\Gamma = 0$). Trên dây chỉ có sóng chạy, **không hình thành sóng dừng** nên không có nút dòng hay nút áp cố định.
- **Tính tuần hoàn của các nút:** Do $U$ và $I$ vuông pha $\pi/2$ theo không gian ($\sin kx$ và $\cos kx$), khoảng cách giữa hai nút cùng loại liên tiếp là $\frac{\lambda}{2}$, còn khoảng cách giữa một nút dòng và một nút điện áp liền kề là $\frac{\lambda}{4}$.

---

## 3. Các bước lắp đặt thí nghiệm

### 3.1. Danh sách dụng cụ (Bảng 1)
1. Máy phát sóng dải decimet UHF, tần số $f = 433{,}92\text{ MHz}$, công suất phát tối đa $3\text{ W}$ (gồm bộ phát UHF, chân đế và nguồn nuôi $220\text{ V}$).
2. Vòng dipole ($Z = 200\ \Omega$) dùng làm anten phát.
3. Anten dẫn và phản xạ $\lambda/2$, $1$ dipole nhận $\lambda/2$ tích hợp điốt, $1$ dipole nhận $\lambda/2$ tích hợp đèn.
4. Vòng lưỡng cực điện và hai thanh truyền sóng song song (dây Lecher, đoạn đo dài $88{,}2\text{ cm}$).
5. Đèn hiển thị sự lan truyền sóng tại các nút:
   - Đầu dò dòng điện: cuộn cảm nhỏ nối với bóng đèn (không chạm vào dây).
   - Đầu dò điện áp: bóng đèn gắn với hai chân cắm dẫn điện trượt tiếp xúc lên hai thanh Lecher.
6. Thước đo cuộn dài $2\text{ m}$ (chia độ đến $\text{mm}$).

### 3.2. Trình tự lắp đặt
1. Kẹp máy phát UHF chắc chắn lên đế trụ; kiểm tra núm chế độ đặt ở sóng liên tục (**CW**).
2. Gắn hai thanh dẫn song song Lecher vào giá đỡ cách điện sao cho thẳng, song song đều nhau và ổn định.
3. Cắm hai chốt $4\text{ mm}$ ở đầu vào dây Lecher chắc chắn vào anten/vòng dipole đầu ra của nguồn UHF.
4. Chỉnh độ cao máy phát UHF và giá đỡ để hai thanh Lecher nằm ngang, song song với mặt bàn thí nghiệm, kéo thước đo $2\text{ m}$ chạy dọc sát hệ dây (gốc $0\text{ cm}$ phía đầu dây gần máy phát, đầu cuối cơ học ở $88{,}20\text{ cm}$).
5. Lắp đầu dò vào giá đỡ trượt (hoặc cầm đúng phần tay cầm cách điện): chỉnh đầu dò áp sao cho hai chân cong tiếp xúc đều lên hai thanh dây; chỉnh cuộn cảm đầu dò dòng đặt giữa khe hai thanh, mặt phẳng vòng dây vuông góc với đường sức từ trường (không chạm kim loại vào thanh).

---

## 4. Các bước đo
1. **Trường hợp 1 — Đầu cuối đoản mạch (Bảng 2):**
   - Cắm cầu nối chập kim loại vào hai lỗ cuối của thanh Lecher rồi bật nguồn UHF ($220\text{ V}$).
   - Đặt đầu dò dòng (cuộn cảm) gần dây và trượt từ trái sang phải (tăng dần $S$) để xác định mép bắt đầu tắt đèn $S_1$; sau đó trượt ngược từ phải sang trái để xác định mép tắt phía bên kia $S_2$.
   - Làm tương tự với đầu dò điện áp (2 chân tiếp xúc) cho các nút áp nằm xen kẽ giữa các nút dòng.
   - Ở mỗi nút tìm được, có thể đặt đầu dò còn lại vào để kiểm tra chéo (nút dòng phải trùng bụng áp và ngược lại).
2. **Trường hợp 2 — Đầu cuối hở mạch (Bảng 3):**
   - Tắt hoặc giữ nguyên nguồn nhưng đứng tránh xa vùng dây khi tháo cầu nối ở đầu cuối dây Lecher để hở hoàn toàn.
   - Lặp lại phép dò hai chiều $S_1$ (trái $\rightarrow$ phải) và $S_2$ (phải $\rightarrow$ trái) cho cả 6 nút xen kẽ. Lưu ý thứ tự kiểu nút đảo ngược so với Bảng 2: $N = 1, 3, 5$ là nút điện áp; $N = 2, 4, 6$ là nút dòng điện.
3. **Trường hợp 3 — Đầu cuối mắc điện trở thuần phối hợp trở kháng:**
   - Mắc điện trở thuần có giá trị bằng trở kháng sóng đặc trưng $Z_0$ vào hai đầu cuối dây Lecher.
   - Trượt cả hai đầu dò dọc suốt chiều dài dây để quan sát độ sáng bóng đèn: đèn không xuất hiện điểm tắt rõ rệt nào (không có sóng đứng). Ghi nhận hiện tượng vào báo cáo.

---

## 5. Các lưu ý chỉ gặp khi làm thí nghiệm thực tế
1. **Vùng tối do ngưỡng sáng của bóng đèn:** Bóng đèn trên đầu dò cần dòng hoặc áp vượt ngưỡng mới sáng, nên quanh mỗi nút có một khoảng tối rộng $8\text{–}13\text{ cm}$ thay vì tắt tại một điểm mảnh. Bắt buộc dò hai chiều để lấy hai biên $S_1, S_2$ rồi chia đôi lấy tâm $\bar{S} = (S_1 + S_2)/2$; nếu chỉ dò một chiều sẽ bị dịch hệ thống khoảng $4\text{–}6\text{ cm}$.
2. **Nhiễu điện dung ký sinh từ tay người & vật dẫn:** Khi đưa tay trần hoặc thước kim loại lại gần hai thanh Lecher, tay người đóng vai trò như tụ ký sinh nối đất làm thay đổi phân bố trường, khiến vị trí tắt đèn nhảy lệch hoặc đèn sụt sáng mạnh. Chỉ được cầm vào phần nhựa cách điện và lùi người ra khi đọc thước.
3. **Góc đặt & tiếp xúc của đầu dò dòng:** Cuộn cảm phải giữ **vuông góc với mặt phẳng từ trường** (tức vuông góc với đường nối giữa hai dây tại khe giữa) và **không chạm vào dây dẫn**. Nếu xoay song song hoặc chạm dây, đèn sẽ tắt hết hoặc bị chập tải làm sai phân bố nút.
4. **Hiệu ứng đầu cuối cơ học ở nút $N = 6$:** Vị trí $88{,}20\text{ cm}$ nằm sát đầu cuối thanh Lecher nên vùng trường biên và giới hạn cơ học của thước/thanh làm $S_1$ và $S_2$ hội tụ tại $88{,}20\text{ cm}$.
5. **Cảnh giác lỗi in trong sách hướng dẫn HUS:**
   - Bảng 3 trong sách hướng dẫn in nhầm cột `Kiểu` giống hệt Bảng 2 (`Nút dòng` ở $N=1$); thực tế đầu cuối hở mạch phải đảo ngược ($N=1,3,5$ là nút áp; $N=2,4,6$ là nút dòng).
   - Mục `4.3.1b` sách in nhầm chữ *"từ trái qua phải"* cho lần đo ngược $S_2$ (thực chất phải là *"từ phải sang trái"*).

---

## 6. Cách điền số liệu lên bảng

### 6.1. Nguyên tắc ghi bảng trên lớp
- Ghi đủ 2 chiều trượt $S_1$ (trái $\rightarrow$ phải) và $S_2$ (phải $\rightarrow$ trái) với đơn vị $\text{cm}$, độ chia nhỏ nhất của thước $\text{mm}$ (nên có thể ghi tới $0{,}05\text{ cm}$ hoặc $0{,}1\text{ cm}$).
- Thống nhất dấu phẩy (`,`) thập phân khi trình bày báo cáo tiếng Việt.
- Kiểm tra ngay thứ tự xen kẽ nút dòng – nút áp:
  - Đoản mạch (Bảng 2): $N = 1, 3, 5$ là nút **dòng**; $N = 2, 4, 6$ là nút **áp**.
  - Hở mạch (Bảng 3): $N = 1, 3, 5$ là nút **áp**; $N = 2, 4, 6$ là nút **dòng**.

### 6.2. Số liệu gốc đã khóa cứng (giữ nguyên 100% từ `Bài 1_THVLDC2.pdf`)

**Bảng 2: Đầu cuối đoản mạch**

| $N$ | Kiểu nút | $S_1\text{ (cm)}$ (trái $\rightarrow$ phải) | $S_2\text{ (cm)}$ (phải $\rightarrow$ trái) | $\bar{S} = \frac{S_1 + S_2}{2}\text{ (cm)}$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | dòng | 5,30 | 8,70 | 7,00 |
| 2 | áp | 18,30 | 27,80 | 23,05 |
| 3 | dòng | 35,90 | 43,70 | 39,80 |
| 4 | áp | 52,30 | 61,80 | 57,05 |
| 5 | dòng | 67,60 | 77,40 | 72,50 |
| 6 | áp | 88,20 | 88,20 | 88,20 |

**Bảng 3: Đầu cuối hở mạch**

| $N$ | Kiểu nút | $S_1\text{ (cm)}$ (trái $\rightarrow$ phải) | $S_2\text{ (cm)}$ (phải $\rightarrow$ trái) | $\bar{S} = \frac{S_1 + S_2}{2}\text{ (cm)}$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | áp | 0,00 | 9,85 | 4,93 |
| 2 | dòng | 15,90 | 29,30 | 22,60 |
| 3 | áp | 34,30 | 43,20 | 38,75 |
| 4 | dòng | 50,30 | 59,30 | 54,80 |
| 5 | áp | 67,60 | 76,30 | 71,95 |
| 6 | dòng | 88,20 | 88,20 | 88,20 |

*(Ghi chú: Giá trị $4{,}93\text{ cm}$ ở hàng $N=1$ Bảng 3 là $(0{,}00 + 9{,}85)/2 = 4{,}925\text{ cm}$ làm tròn 2 chữ số thập phân theo bảng gốc. Tuyệt đối không dùng bộ số liệu nháp bị bỏ trống $N=6$ trong `bài 1.xlsx`.)*

---

## 7. Cách xử lý số liệu ở nhà, tư duy vật lý & đồ thị

### 7.1. Tư duy vật lý & công thức tính
- Do hai nút liên tiếp (1 nút dòng + 1 nút áp) cách nhau đúng $\frac{\lambda}{4}$, tọa độ trung bình của nút thứ $N$ tuân theo phương trình tuyến tính:
  $$\bar{S} = aN + b \qquad \text{với } a = \frac{\lambda}{4}$$
- Dùng **hồi quy tuyến tính bình phương tối thiểu** trên $n = 6$ cặp $(N_i, \bar{S}_i)$ để tận dụng toàn bộ các điểm đo và giảm ảnh hưởng sai số ngẫu nhiên ở từng nút:
  $$a = \frac{\sum_{i=1}^{n}(N_i - \bar{N})(\bar{S}_i - \bar{S}_{\text{tb}})}{\sum_{i=1}^{n}(N_i - \bar{N})^2}, \qquad s_a = \sqrt{\frac{\sum_{i=1}^{n}\left[\bar{S}_i - (aN_i + b)\right]^2}{(n - 2)\sum_{i=1}^{n}(N_i - \bar{N})^2}}$$
- Từ độ dốc $a$ và độ lệch chuẩn độ dốc $s_a$, tính bước sóng, vận tốc và sai số tương ứng (tần số máy phát cố định $f = 433{,}92\text{ MHz}$):
  $$\lambda = 4a, \qquad \Delta\lambda = 4\,\Delta a$$
  $$v = \lambda \cdot f, \qquad \Delta v = \Delta\lambda \cdot f$$
- Trình bày song song hai mức sai số để dễ đối chiếu khi vấn đáp:
  - Mức $1\sigma$: $\Delta a = s_a$.
  - Mức tin cậy $95\%$: $\Delta a_{95\%} = t_{0{,}95;\,n-2}\cdot s_a$ (với $n=6 \Rightarrow t_{0{,}95;\,4} = 2{,}776$; nếu xét đối chiếu $n=5 \Rightarrow t_{0{,}95;\,3} = 3{,}182$).
- **Quy tắc chữ số có nghĩa:** Làm tròn sai số về **1 chữ số có nghĩa** (hoặc 2 chữ số nếu chữ số đầu là 1 hoặc 2 khi cần chi tiết), rồi làm tròn giá trị đo tới cùng hàng thập phân với sai số.

### 7.2. Kết quả tính toán chi tiết & đối chiếu chéo
- **Giá trị lý thuyết trong chân không / không khí khô:**
  $$v_{\text{lt}} \approx c = 299\,792\,458\text{ m/s} \approx 3{,}00 \times 10^8\text{ m/s}$$
  $$\lambda_{\text{lt}} = \frac{c}{f} = \frac{299\,792\,458}{433{,}92 \times 10^6} \approx 69{,}09\text{ cm} = 0{,}6909\text{ m} \qquad \left(\frac{\lambda_{\text{lt}}}{4} \approx 17{,}27\text{ cm}\right)$$

1. **Trường hợp 1 — Đầu cuối đoản mạch (6 điểm Bảng 2):**
   - Đường hồi quy: $\bar{S} = 16{,}3314\,N - 9{,}2267$ ($R^2 = 0{,}9997$), $a_2 = 16{,}3314\text{ cm}$, $s_{a2} = 0{,}1407\text{ cm}$.
   - $\lambda_2 = 4 \times 16{,}3314 = 65{,}3257\text{ cm}$; $\Delta\lambda_2 (1\sigma) = 0{,}5628\text{ cm}$; $\Delta\lambda_{2,\,95\%} = 1{,}56\text{ cm}$.
   - Kết quả: $\lambda_2 = (65{,}3 \pm 0{,}6)\text{ cm}$ ($1\sigma$) hoặc $(65{,}3 \pm 1{,}6)\text{ cm}$ ($95\%$).
   - Vận tốc: $v_2 = (2{,}83 \pm 0{,}02) \times 10^8\text{ m/s}$ ($1\sigma$) hoặc $(2{,}83 \pm 0{,}07) \times 10^8\text{ m/s}$ ($95\%$).
   - Độ lệch tương đối so với lý thuyết: $\delta_2 = 5{,}45\%$.

2. **Trường hợp 2 — Đầu cuối hở mạch (6 điểm Bảng 3):**
   - Đường hồi quy: $\bar{S} = 16{,}5850\,N - 11{,}1767$ ($R^2 = 0{,}9998$), $a_3 = 16{,}5850\text{ cm}$, $s_{a3} = 0{,}1083\text{ cm}$.
   - $\lambda_3 = 4 \times 16{,}5850 = 66{,}3400\text{ cm}$; $\Delta\lambda_3 (1\sigma) = 0{,}4333\text{ cm}$; $\Delta\lambda_{3,\,95\%} = 1{,}20\text{ cm}$.
   - Kết quả: $\lambda_3 = (66{,}3 \pm 0{,}4)\text{ cm}$ ($1\sigma$) hoặc $(66{,}3 \pm 1{,}2)\text{ cm}$ ($95\%$).
   - Vận tốc: $v_3 = (2{,}88 \pm 0{,}02) \times 10^8\text{ m/s}$ ($1\sigma$) hoặc $(2{,}88 \pm 0{,}05) \times 10^8\text{ m/s}$ ($95\%$).
   - Độ lệch tương đối so với lý thuyết: $\delta_3 = 3{,}98\%$.

3. **Trung bình 2 trường hợp (6 điểm):**
   - $\bar{\lambda} = (65{,}8 \pm 0{,}5)\text{ cm}$, $\bar{v} = (2{,}86 \pm 0{,}02) \times 10^8\text{ m/s}$, độ lệch tương đối $\bar{\delta} = 4{,}71\%$.

4. **Kiểm tra đối chiếu khi chỉ hồi quy 5 điểm đầu ($N = 1..5$, bỏ điểm mép $N = 6 = 88{,}20\text{ cm}$):**
   - Bảng 2 ($5$ điểm): $\bar{S} = 16{,}5000\,N - 9{,}6200$ ($R^2 = 0{,}9997$, $s_a = 0{,}1552\text{ cm}$) $\Rightarrow \lambda_2^{(5)} = (66{,}0 \pm 0{,}6)\text{ cm}$ ($1\sigma$) / $(66{,}0 \pm 2{,}0)\text{ cm}$ ($95\%$); $v_2^{(5)} = (2{,}86 \pm 0{,}03)\times 10^8\text{ m/s}$ ($1\sigma$) / $(2{,}86 \pm 0{,}09)\times 10^8\text{ m/s}$ ($95\%$); $\delta = 4{,}47\%$.
   - Bảng 3 ($5$ điểm): $\bar{S} = 16{,}6250\,N - 11{,}2700$ ($R^2 = 0{,}9997$, $s_a = 0{,}1617\text{ cm}$) $\Rightarrow \lambda_3^{(5)} = (66{,}5 \pm 0{,}6)\text{ cm}$ ($1\sigma$) / $(66{,}5 \pm 2{,}1)\text{ cm}$ ($95\%$); $v_3^{(5)} = (2{,}89 \pm 0{,}03)\times 10^8\text{ m/s}$ ($1\sigma$) / $(2{,}89 \pm 0{,}09)\times 10^8\text{ m/s}$ ($95\%$); $\delta = 3{,}75\%$.
   - *Ý nghĩa đối chiếu:* Độ lệch giữa tính 6 điểm và 5 điểm chỉ khoảng $0{,}2\text{–}0{,}7\text{ cm}$ (nằm trong sai số phép đo), chứng tỏ toàn bộ dãy số liệu nhất quán.

### 7.3. Chuẩn trình bày 2 đồ thị $\bar{S}(N)$
- **Hình 1:** Đồ thị $\bar{S}(N)$ trường hợp đầu cuối đoản mạch (Bảng 2).
- **Hình 2:** Đồ thị $\bar{S}(N)$ trường hợp đầu cuối hở mạch (Bảng 3).
- **4 quy tắc bắt buộc khi vẽ:**
  1. Chỉ vẽ **6 điểm thực nghiệm rời rạc** (không nối gấp khúc giữa các điểm đo) và vẽ riêng **đường hồi quy tuyến tính nét đứt**.
  2. Định dạng trục tung là số nguyên `0, 10, 20, ..., 100` (bỏ `.00` dư thừa); ghi đầy đủ tên trục: `Vị trí trung bình các nút S̄ (cm)` và `Thứ tự nút liên tiếp N`.
  3. Có hộp chú giải phân biệt điểm đo và đường hồi quy; viết đúng dấu phẩy thập phân trên phương trình `y = ax + b` và `R²`; bỏ viết tắt `TH`.
  4. Bật thêm thanh sai số đứng theo nửa độ rộng vùng tối $|S_2 - S_1|/2$ để thể hiện trực quan độ bất định ở mỗi nút.

---

## 8. Sàng lọc, sửa đổi & chốt báo cáo
Bản hoàn chỉnh [lab_01_bao_cao_hoan_chinh.md](file:///C:/Users/Long/.gemini/antigravity/scratch/hus-thvldc2-3d-sim/specs/lab_01_bao_cao_hoan_chinh.md) đã khắc phục toàn bộ lỗi từ bài nộp cũ (`Bài 1_THVLDC2.pdf`) trong khi vẫn **khóa cứng 100% số liệu gốc**:
1. **Sửa lỗi chính tả, ký tự rác & cắt chữ:** Sửa `SÓNG ĐỨNG` thành `SÓNG DỪNG`, `dây Lêchr` thành `dây Lecher`; khôi phục đầy đủ Bảng 1 không mất chữ và đủ `STT`, `3 W`, `2 m`; xóa ký tự rác (`cm3.`, `f25,`, số `7` cuối trang 9) và khôi phục `× 10^8 m/s` bị cắt ở lề phải.
2. **Bổ sung phần thiếu so với sách hướng dẫn HUS:** Thêm mục `4.1` nguyên tắc dò sóng dừng, `4.2` quy trình lắp đặt 5 bước, và `4.3.3` kết quả Trường hợp 3 (đầu cuối mắc điện trở thuần phối hợp trở kháng).
3. **Chuẩn hóa sai số & chữ số có nghĩa:** Bổ sung đầy đủ $s_a$, $\Delta\lambda$, $\Delta v$ ở cả mức $1\sigma$ và tin cậy $95\%$, rút gọn kết quả từ 5 chữ số có nghĩa dư thừa về chuẩn 1 chữ số có nghĩa của sai số ($\lambda_2 = 65{,}3 \pm 0{,}6\text{ cm}$, $\lambda_3 = 66{,}3 \pm 0{,}4\text{ cm}$), bổ sung số lệch $3{,}98\%$ vào nhận xét và thống nhất dấu phẩy thập phân toàn bài.
4. **Sửa 2 đồ thị & loại trừ nguồn nhiễu ngoài:** Tách rời điểm đo và đường hồi quy, sửa nhãn trục/tiêu đề/chú giải, đồng thời bác bỏ số liệu lỗi trong `bài 1.xlsx` (bỏ trống $N=6$) và lỗi đánh máy của sách HUS/Studocu.

---

## 9. Bộ câu hỏi & hướng dẫn ôn thi vấn đáp HUS (Cấu trúc 3 tầng & Khuôn mẫu 5 tầng)

### Tầng 1 — Sơ đồ mạch, cấu tạo & phân loại thiết bị
1. **Câu hỏi:** Vẽ lại sơ đồ hệ đo sóng dừng trên dây Lecher đang dùng trên bàn thí nghiệm, nêu rõ chế độ máy phát và vai trò từng bộ phận.
   - **Trả lời chuẩn:** Máy phát cao tần UHF ($f = 433{,}92\text{ MHz}$, công suất tối đa $3\text{ W}$, đặt chế độ sóng liên tục **CW**) nối qua vòng dipole ($Z = 200\ \Omega$) và chốt $4\text{ mm}$ tới hai thanh dẫn song song nằm ngang (dây Lecher dài $88{,}2\text{ cm}$). Đầu cuối dây có 3 kiểu kết thúc: cầu nối đoản mạch, để hở, hoặc mắc điện trở thuần $Z_0$. Dọc dây dùng hai đầu dò: đầu dò dòng (cuộn cảm nhỏ + bóng đèn, không chạm dây) và đầu dò điện áp (hai chân kim loại trượt tiếp xúc + bóng đèn).
   - **Hỏi phụ:** Tại sao đầu dò dòng không chạm vào hai thanh Lecher còn đầu dò áp phải có hai chân chạm trực tiếp lên hai thanh?
   - **Bẫy:** Nhiều bạn trả lời chung chung "để đo cho dễ", quên bản chất vật lý: dòng điện chạy dọc dây sinh từ trường biến thiên xung quanh/giữa hai thanh nên đo qua **cảm ứng điện từ** (cuộn cảm đặt vuông góc mặt phẳng từ trường); còn điện áp là hiệu điện thế giữa hai dây tại cùng tọa độ nên phải nối hai chân song song qua hai thanh.

### Tầng 2 — Điều kiện vật lý & bản chất hiện tượng
2. **Câu hỏi:** Nêu điều kiện hình thành sóng dừng trên dây Lecher và cơ chế phản xạ ở đầu cuối đoản mạch so với đầu cuối hở mạch.
   - **Trả lời chuẩn:** Khoảng cách $b$ giữa hai dây phải rất nhỏ so với bước sóng ($b \ll \lambda$) để sóng truyền dọc dây theo dạng sóng ngang điện từ (TEM) với vận tốc $v = c/\sqrt{\varepsilon\mu} \approx c$. Sóng tới truyền đến đầu cuối rồi phản xạ lại, giao thoa với sóng tới tạo sóng dừng:
     - *Đoản mạch:* $U_{\text{cuối}} = 0 \Rightarrow$ sóng áp phản xạ ngược pha $180^\circ$ (tạo **nút áp** tại đầu cuối), sóng dòng phản xạ cùng pha (tạo **bụng dòng** tại đầu cuối).
     - *Hở mạch:* $I_{\text{cuối}} = 0 \Rightarrow$ sóng dòng phản xạ ngược pha $180^\circ$ (tạo **nút dòng** tại đầu cuối), sóng áp phản xạ cùng pha (tạo **bụng áp** tại đầu cuối).
   - **Hỏi phụ:** Giải thích vì sao khoảng cách từ một nút dòng tới một nút điện áp liền kề lại bằng $\lambda/4$, và vì sao trong công thức sách hướng dẫn gốc $x = 0$ lại đặt tại đầu cuối dây với $x \le 0$?
   - **Bẫy:** Nhầm lẫn nút áp trùng nút dòng, hoặc tưởng gốc $x = 0$ đặt tại máy phát giống thước đo $S = 0\text{ cm}$ trên bàn thí nghiệm.

3. **Câu hỏi:** Vì sao khi mắc điện trở thuần bằng trở kháng sóng đặc trưng vào đầu cuối thì không tìm thấy nút sóng nào?
   - **Trả lời chuẩn:** Khi $R = Z_0$ (phối hợp trở kháng), toàn bộ năng lượng sóng tới bị điện trở tiêu thụ hết, hệ số phản xạ $\Gamma = 0$, không có sóng phản xạ quay lại để giao thoa. Trên dây chỉ có sóng chạy nên biên độ hầu như không dao động theo chu kỳ không gian (chỉ giảm nhẹ do suy hao), đèn không tắt tại nút nào.
   - **Hỏi phụ:** Nếu mắc điện trở $R$ bất kỳ khác $Z_0$ (ví dụ $R = 3 Z_0$ hoặc $R = Z_0/3$) thì trên dây có hiện tượng gì?
   - **Bẫy:** Nghĩ rằng hễ có điện trở là mất hoàn toàn sóng dừng. Thực tế nếu $R \neq Z_0$ vẫn có phản xạ một phần ($\Gamma = \frac{R - Z_0}{R + Z_0} \neq 0$), tạo **sóng dừng một phần**: đèn vẫn có chỗ sáng hơn và tối hơn theo chu kỳ $\lambda/4$, nhưng tại cực tiểu đèn không tắt hẳn.

### Tầng 3 — Giải thích đồ thị & tín hiệu thực nghiệm
4. **Câu hỏi:** Vì sao đồ thị $\bar{S}(N)$ lại là đường thẳng $y = ax + b$, ý nghĩa của $a$ và vì sao tung độ gốc $b$ lại âm?
   - **Trả lời chuẩn:** Vì các nút dòng và nút áp nằm xen kẽ cách đều nhau từng khoảng $\lambda/4$, nên $\bar{S}_N = \bar{S}_1 + (N - 1)\frac{\lambda}{4} = \frac{\lambda}{4}N + \left(\bar{S}_1 - \frac{\lambda}{4}\right)$. Hệ số góc $a = \lambda/4 \Rightarrow \lambda = 4a$. Tung độ gốc $b = \bar{S}_1 - \lambda/4$ âm ($-9{,}23\text{ cm}$ ở Bảng 2 và $-11{,}18\text{ cm}$ ở Bảng 3) là hoàn toàn bình thường vì ta đánh số $N$ bắt đầu từ $1$ và gốc $0$ của thước đặt ở đầu phía nguồn phát chứ không trùng vị trí nút thứ $0$.
   - **Hỏi phụ:** Nếu vẽ đúng lý thuyết dọc toàn bộ dây, độ sáng cực đại của đèn ở các bụng liên tiếp có bằng nhau tuyệt đối không?
   - **Bẫy:** Không bằng nhau hoàn toàn; khi dịch dọc dây, biên độ suy giảm nhẹ do suy hao điện trở bề mặt thanh kim loại ở tần số cao $433{,}92\text{ MHz}$, tổn hao bức xạ ra không gian và ảnh hưởng ghép trường gần máy phát.

### Tầng 4 — Biến thể thao tác (*"Nếu làm khác đi được không?"*)
5. **Câu hỏi:** Tại sao phải dò hai chiều trái $\rightarrow$ phải ($S_1$) rồi phải $\rightarrow$ trái ($S_2$), mà không trượt một chiều cho nhanh?
   - **Trả lời chuẩn:** Bóng đèn chỉ phát sáng khi dòng/áp vượt một **ngưỡng sáng** nhất định, nên quanh tâm nút thực luôn tồn tại một **vùng tối rộng $8\text{–}13\text{ cm}$**. Nếu trượt một chiều và ghi ngay lúc đèn vừa tắt, ta luôn ghi nhầm *mép vùng tối* thay vì *tâm nút*, gây sai số hệ thống dịch chuyển vị trí nút. Dò cả hai phía để lấy $S_1, S_2$ rồi chia trung bình $\bar{S} = (S_1 + S_2)/2$ mới triệt tiêu độ rộng vùng tối và ra đúng tâm nút.
   - **Hỏi phụ:** Trong Bảng 3, hàng $N=1$ có $S_1 = 0{,}00\text{ cm}$, $S_2 = 9{,}85\text{ cm}$ — tại sao $S_1 = 0{,}00\text{ cm}$ có thể làm trung bình $\bar{S}_1$ hơi lệch?
   - **Bẫy:** Vì điểm $0{,}00\text{ cm}$ chạm đúng gốc thước (mép đầu dây), vùng tối phía bên trái có thể bị cụt do giới hạn cơ học của dây nên $S_1$ bị chặn ở $0{,}00\text{ cm}$.

6. **Câu hỏi:** Nếu chỉ đo khoảng cách giữa 2 nút rồi nhân lên, hoặc chỉ dùng một mình đầu dò điện áp để xác định $\lambda$ có được không?
   - **Trả lời chuẩn:** Về nguyên lý đều được (khoảng cách 2 nút cùng loại là $\lambda/2$), nhưng không nên làm thế vì: (1) Nếu chỉ lấy hiệu 2 nút, sai số ước lượng mắt thường ($\sim 0{,}5\text{–}1\text{ cm}$) gây sai số tương đối tới $3\text{–}6\%$; hồi quy 6 nút trên $5$ khoảng $\lambda/4$ giúp bình quân hóa sai số ngẫu nhiên; (2) Nếu chỉ dùng 1 đầu dò áp trên dây $88{,}2\text{ cm}$ với $\lambda/2 \approx 34{,}5\text{ cm}$, chỉ thu được $2\text{–}3$ nút, không đủ điểm hồi quy chính xác; dùng thêm bụng áp để bù điểm lại kém chính xác vì mắt phân biệt "đèn sáng nhất" khó hơn nhiều so với "đèn tắt hẳn".
   - **Hỏi phụ:** Nếu tăng tần số máy phát UHF lên gấp đôi ($f' = 2f$) trên cùng đoạn dây dài $88{,}2\text{ cm}$ thì số nút đo được thay đổi thế nào?
   - **Bẫy:** Bước sóng giảm một nửa ($\lambda' = \lambda/2$), khoảng cách hai nút kề nhau $\lambda'/4$ cũng giảm một nửa, nên số lượng nút xuất hiện trên cùng chiều dài dây tăng gấp đôi (từ $6$ lên khoảng $11\text{–}12$ nút).

### Tầng 5 — Sai số & Sự cố thực tế khi tín hiệu lệch chuẩn
7. **Câu hỏi:** Vì sao giá trị thực nghiệm của bạn ($\lambda_2 = 65{,}3\text{ cm}$, $\lambda_3 = 66{,}3\text{ cm}$) đều hơi nhỏ hơn bước sóng lý thuyết $\lambda_{\text{lt}} = 69{,}09\text{ cm}$ (vận tốc $v < c$)?
   - **Trả lời chuẩn:** Có 3 nguyên nhân vật lý chính: (1) Sóng truyền trong không khí ẩm phòng thí nghiệm và sát các giá đỡ nhựa cách điện có hằng số điện môi hiệu dụng $\varepsilon_{\text{eff}} > 1$, nên $v = c/\sqrt{\varepsilon_{\text{eff}}} < c$ và $\lambda = v/f < \lambda_{\text{lt}}$; (2) Điện dung/tự cảm ký sinh tại hai đầu dây, khớp cắm $4\text{ mm}$ và ảnh hưởng tải nhẹ của đầu dò áp tiếp xúc trực tiếp lên thanh dẫn; (3) Vùng tối rộng $8\text{–}13\text{ cm}$ làm việc ước lượng mép tắt bằng mắt thường có sai số ngẫu nhiên, cộng thêm nút $N = 6$ nằm sát đầu cuối cơ học $88{,}20\text{ cm}$.
   - **Hỏi phụ:** Khi đưa tay lại gần hai thanh Lecher hoặc xoay cuộn cảm song song với mặt phẳng hai dây, tín hiệu trên đèn thay đổi ra sao và xử lý thế nào?
   - **Bẫy:** Tay người tạo điện dung ký sinh nối đất khiến vùng tối nhảy lệch hoặc đèn sụt sáng mạnh $\rightarrow$ phải đứng lùi ra, chỉ cầm phần cách điện; cuộn cảm đặt song song mặt phẳng từ trường thì từ thông xuyên qua cuộn dây bằng $0 \rightarrow$ đèn tắt ở mọi vị trí $\rightarrow$ xoay cuộn cảm lại cho vuông góc với mặt phẳng từ trường và giữ khoảng hở đều không chạm thanh dây.
