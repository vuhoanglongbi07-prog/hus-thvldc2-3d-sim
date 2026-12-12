# BIÊN BẢN TỔNG DUYỆT & ÔN THI VẤN ĐÁP — BÀI 1: SÓNG DỪNG TRÊN DÂY LECHER (`lab_01`)

> **Quy cách định dạng bản in / PDF:** Phông chữ **Times New Roman**, cỡ chữ **16 pt**, giãn dòng $1{,}3\text{–}1{,}5$, lề trái $3\text{ cm}$, lề phải/trên/dưới $2\text{ cm}$, thống nhất dấu phẩy (`,`) cho phần thập phân.

---

## 1. Thông tin học phần, thiết bị & trạng thái khóa cứng số liệu `lab_01`

- **Học phần:** Thực hành Vật lý đại cương 2 (`PHY2308 8`, Chiều T4) — ĐHKHTN (HUS)
- **Sinh viên thực hiện:** Vũ Hoàng Long — **MSV:** `25000741` — **Ngành:** Công Nghệ Bán Dẫn
- **Giảng viên hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Trạng thái hồ sơ `lab_01`:** Đã hoàn tất và khóa cứng số liệu gốc qua các bản chuẩn `specs/lab_01_bao_cao_hoan_chinh.md`, `specs/lab_01_bao_cao_hoan_chinh.html`, `specs/lab_01_audit.md` và `specs/lab_01_sim.json`. Tuyệt đối không sửa, xóa hoặc đổi giá trị các số đo gốc đã chốt.

### Cấu hình thiết bị chuẩn trên bàn thí nghiệm (Bảng 1)
1. **Máy phát cao tần dải decimet UHF:** tần số $f = 433{,}92\text{ MHz}$, công suất phát tối đa $3\text{ W}$, nguồn nuôi $220\text{ V}$, bắt buộc đặt chế độ phát sóng liên tục (**CW**).
2. **Vòng dipole phát:** trở kháng $Z = 200\ \Omega$, nối qua hai chốt $4\text{ mm}$ vào đầu vào hai thanh dẫn song song Lecher (kèm bộ anten dẫn/phản xạ $\lambda/2$ và dipole nhận $\lambda/2$ tích hợp điốt/đèn).
3. **Dây dẫn song song Lecher & thước đo:** hai thanh kim loại tròn đặt song song nằm ngang trên giá đỡ cách điện, chiều dài đoạn đo $88{,}2\text{ cm}$ (gốc $S = 0{,}00\text{ cm}$ ở phía gần máy phát, đầu cuối cơ học ở $S = 88{,}20\text{ cm}$); thước cuộn dài $2\text{ m}$ có ĐCNN $1\text{ mm}$.
4. **Đầu dò dòng điện:** cuộn cảm nhỏ nối bóng đèn, đặt giữa khe hai thanh dẫn sao cho **mặt phẳng vòng dây vuông góc với đường sức từ trường** và **không chạm vào thanh kim loại**.
5. **Đầu dò điện áp:** bóng đèn gắn hai chân kim loại trượt **tiếp xúc trực tiếp** lên hai thanh Lecher để đo hiệu điện thế giữa hai dây.
6. **Cụm đầu cuối dây Lecher ($x = 0$ trong công thức lý thuyết, tương ứng $S = 88{,}20\text{ cm}$ trên thước):** hỗ trợ 3 trạng thái kết thúc — (a) **đoản mạch** (cắm cầu nối chập kim loại), (b) **hở mạch** (rút cầu nối để trống), (c) **mắc điện trở thuần phối hợp trở kháng** ($R = Z_0$).

---

## 2. Số liệu gốc khóa cứng & kết quả hồi quy tuyến tính chuẩn ($a = \lambda/4$)

### 2.1. Số liệu đo gốc đã khóa cứng

**Bảng 2: Đầu cuối đoản mạch** ($N = 1, 3, 5$ là nút dòng; $N = 2, 4, 6$ là nút áp)

| $N$ | Kiểu nút | $S_1\text{ (cm)}$ (trái $\rightarrow$ phải) | $S_2\text{ (cm)}$ (phải $\rightarrow$ trái) | $\bar{S} = \frac{S_1 + S_2}{2}\text{ (cm)}$ | $\Delta S_{\text{tối}} = \frac{\lvert S_2 - S_1\rvert}{2}\text{ (cm)}$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | dòng | 5,30 | 8,70 | 7,00 | 1,70 |
| 2 | áp | 18,30 | 27,80 | 23,05 | 4,75 |
| 3 | dòng | 35,90 | 43,70 | 39,80 | 3,90 |
| 4 | áp | 52,30 | 61,80 | 57,05 | 4,75 |
| 5 | dòng | 67,60 | 77,40 | 72,50 | 4,90 |
| 6 | áp | 88,20 | 88,20 | 88,20 | 0,00 |

**Bảng 3: Đầu cuối hở mạch** ($N = 1, 3, 5$ là nút áp; $N = 2, 4, 6$ là nút dòng)

| $N$ | Kiểu nút | $S_1\text{ (cm)}$ (trái $\rightarrow$ phải) | $S_2\text{ (cm)}$ (phải $\rightarrow$ trái) | $\bar{S} = \frac{S_1 + S_2}{2}\text{ (cm)}$ | $\Delta S_{\text{tối}} = \frac{\lvert S_2 - S_1\rvert}{2}\text{ (cm)}$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | áp | 0,00 | 9,85 | 4,93 | 4,925 |
| 2 | dòng | 15,90 | 29,30 | 22,60 | 6,70 |
| 3 | áp | 34,30 | 43,20 | 38,75 | 4,45 |
| 4 | dòng | 50,30 | 59,30 | 54,80 | 4,50 |
| 5 | áp | 67,60 | 76,30 | 71,95 | 4,35 |
| 6 | dòng | 88,20 | 88,20 | 88,20 | 0,00 |

**Trường hợp 3 — Đầu cuối mắc điện trở thuần phối hợp trở kháng ($R = Z_0$):**
> "Không xuất hiện vị trí tắt đèn rõ rệt dọc toàn bộ dây Lecher; không hình thành sóng đứng."

### 2.2. Công thức hồi quy & kết quả tính toán chính thức

- **Giá trị lý thuyết trong chân không / không khí khô:**
  $$v_{\text{lt}} \approx c = 299\,792\,458\text{ m/s} \approx 3{,}00 \times 10^8\text{ m/s}$$
  $$\lambda_{\text{lt}} = \frac{c}{f} = \frac{299\,792\,458}{433{,}92 \times 10^6} \approx 69{,}09\text{ cm} = 0{,}6909\text{ m} \qquad \left(\frac{\lambda_{\text{lt}}}{4} \approx 17{,}27\text{ cm}\right)$$
- **Phương pháp hồi quy tuyến tính ($n = 6$ điểm, bậc tự do $n - 2 = 4$, hệ số Student $t_{0{,}95;\,4} = 2{,}776$):**
  $$\bar{S} = aN + b \quad \text{với } a = \frac{\lambda}{4} \Rightarrow \lambda = 4a, \quad \Delta\lambda = 4\,\Delta a, \quad v = \lambda f, \quad \Delta v = f\,\Delta\lambda$$
  trong đó $\Delta a = s_a$ ở mức $1\sigma$ và $\Delta a_{95\%} = t_{0{,}95;\,n-2} \cdot s_a$ ở mức tin cậy $95\%$.

1. **Trường hợp 1 — Đoản mạch (6 điểm Bảng 2):**
   - Phương trình hồi quy: $\bar{S} = 16{,}3314\,N - 9{,}2267$ ($R^2 = 0{,}9997$), $a_2 = 16{,}3314\text{ cm}$, $s_{a2} = 0{,}1407\text{ cm}$.
   - $\lambda_2 = 65{,}3257\text{ cm} \Rightarrow (65{,}3 \pm 0{,}6)\text{ cm}$ ($1\sigma$) hoặc $(65{,}3 \pm 1{,}6)\text{ cm}$ ($95\%$).
   - $v_2 = (2{,}83 \pm 0{,}02) \times 10^8\text{ m/s}$ ($1\sigma$) hoặc $(2{,}83 \pm 0{,}07) \times 10^8\text{ m/s}$ ($95\%$), độ lệch lý thuyết $\delta_2 = 5{,}45\%$.

2. **Trường hợp 2 — Hở mạch (6 điểm Bảng 3):**
   - Phương trình hồi quy: $\bar{S} = 16{,}5850\,N - 11{,}1767$ ($R^2 = 0{,}9998$), $a_3 = 16{,}5850\text{ cm}$, $s_{a3} = 0{,}1083\text{ cm}$.
   - $\lambda_3 = 66{,}3400\text{ cm} \Rightarrow (66{,}3 \pm 0{,}4)\text{ cm}$ ($1\sigma$) hoặc $(66{,}3 \pm 1{,}2)\text{ cm}$ ($95\%$).
   - $v_3 = (2{,}88 \pm 0{,}02) \times 10^8\text{ m/s}$ ($1\sigma$) hoặc $(2{,}88 \pm 0{,}05) \times 10^8\text{ m/s}$ ($95\%$), độ lệch lý thuyết $\delta_3 = 3{,}98\%$.

3. **Trung bình 2 trường hợp (6 điểm):**
   - $\bar{\lambda} = (65{,}8 \pm 0{,}5)\text{ cm}$, $\bar{v} = (2{,}86 \pm 0{,}02) \times 10^8\text{ m/s}$, độ lệch trung bình $\bar{\delta} = 4{,}71\%$.

4. **Kiểm tra đối chiếu 5 điểm đầu ($N = 1..5$, bỏ điểm mép $N = 6 = 88{,}20\text{ cm}$, bậc tự do $n - 2 = 3$, $t_{0{,}95;\,3} = 3{,}182$):**
   - **Đoản mạch (5 điểm):** $\bar{S} = 16{,}5000\,N - 9{,}6200$ ($R^2 = 0{,}9997$, $s_a = 0{,}1552\text{ cm}$); $\lambda_2^{(5)} = (66{,}0 \pm 0{,}6)\text{ cm}$ ($1\sigma$) / $(66{,}0 \pm 2{,}0)\text{ cm}$ ($95\%$); $v_2^{(5)} = (2{,}86 \pm 0{,}03)\times 10^8\text{ m/s}$ ($1\sigma$) / $(2{,}86 \pm 0{,}09)\times 10^8\text{ m/s}$ ($95\%$); độ lệch $\delta = 4{,}47\%$.
   - **Hở mạch (5 điểm):** $\bar{S} = 16{,}6250\,N - 11{,}2700$ ($R^2 = 0{,}9997$, $s_a = 0{,}1617\text{ cm}$); $\lambda_3^{(5)} = (66{,}5 \pm 0{,}6)\text{ cm}$ ($1\sigma$) / $(66{,}5 \pm 2{,}1)\text{ cm}$ ($95\%$); $v_3^{(5)} = (2{,}89 \pm 0{,}03)\times 10^8\text{ m/s}$ ($1\sigma$) / $(2{,}89 \pm 0{,}09)\times 10^8\text{ m/s}$ ($95\%$); độ lệch $\delta = 3{,}75\%$.
   - *Kết luận đối chiếu:* Hai cách tính chỉ chênh $0{,}2\text{–}0{,}7\text{ cm}$ (nằm gọn trong sai số đo), khẳng định số liệu gốc nhất quán hoàn toàn.

---

## 3. Bẫy số liệu, đồ thị & tài liệu tham khảo

1. **Lỗi in trong sách hướng dẫn HUS:**
   - Bảng 3 trong sách hướng dẫn in lặp nhầm cột `Kiểu` y hệt Bảng 2 (`Nút dòng` ở $N=1$); thực tế đầu cuối hở mạch phải đảo ngược ($N=1,3,5$ là **nút áp**, $N=2,4,6$ là **nút dòng**).
   - Mục `4.3.1b` sách in nhầm *"dịch từ trái qua phải"* cho lần dò ngược $S_2$; thao tác đúng là dịch **từ phải sang trái**.
2. **Bẫy file nháp `bài 1.xlsx`:** Chứa bộ số liệu khác hẳn với báo cáo PDF gốc (`0 / 8` thay vì `5,30 / 8,70`), bỏ trống hàng $N=6$ khiến công thức Excel tính `Delta S` ra số âm (`-55,95` và `-39,2`) làm sai lệch kết quả tới $66{,}75\%$–$67{,}98\%$, đồng thời đảo chéo thứ tự nút dòng/áp ở Bảng 3. Tuyệt đối không dùng file nháp này.
3. **Bẫy tài liệu Studocu:** Đánh nhầm ký hiệu sóng phản xạ $U_2, I_2$ thành $U_1, I_1$ và tính nhầm trung bình $\bar{\lambda} = (65{,}76 + 68{,}36)/2 = 67{,}6\text{ cm}$ (đúng phải là $67{,}06\text{ cm}$).
4. **Tung độ gốc $b$ âm ($-9{,}23\text{ cm}$ và $-11{,}18\text{ cm}$):** Hoàn toàn đúng về toán học và vật lý vì thứ tự $N$ đánh từ $1$ (không phải $0$), còn gốc thước $S = 0$ đặt phía máy phát không trùng với nút thứ $0$ nào (khác hẳn gốc lý thuyết $x = 0$ đặt tại đầu cuối dây với $x \le 0$).
5. **Cụt gốc thước tại $N = 1$ Bảng 3:** $S_1 = 0{,}00\text{ cm}$, $S_2 = 9{,}85\text{ cm} \Rightarrow (0{,}00 + 9{,}85)/2 = 4{,}925\text{ cm}$, làm tròn thành $4{,}93\text{ cm}$ theo bảng gốc. Mép trái của vùng tối bị chặn cơ học ngay tại gốc $0{,}00\text{ cm}$ của đầu thước.
6. **Điểm mép đầu cuối $N = 6 = 88{,}20\text{ cm}$:** Cả hai bảng đều ghi $S_1 = S_2 = 88{,}20\text{ cm}$ do nằm sát đầu cuối cơ học của thanh Lecher (đối chiếu hồi quy 5 điểm chứng minh sai khác không đáng kể).
7. **Vùng tối $8\text{–}13\text{ cm}$ và phép dò hai chiều ($S_1, S_2$):** Bóng đèn chỉ sáng khi dòng hoặc áp vượt ngưỡng sáng tối thiểu nên quanh mỗi nút luôn xuất hiện vùng tối rộng $8\text{–}13\text{ cm}$. Nếu chỉ trượt một chiều sẽ ghi nhầm mép vùng tối, gây sai số hệ thống dịch $4\text{–}6\text{ cm}$; bắt buộc dò hai chiều $S_1, S_2$ rồi chia đôi $\bar{S} = (S_1 + S_2)/2$.
8. **4 quy tắc trình bày đồ thị $\bar{S}(N)$:**
   - Không nối gấp khúc 6 điểm đo; chỉ vẽ **6 điểm thực nghiệm rời rạc** và vẽ riêng **đường hồi quy tuyến tính nét đứt**.
   - Định dạng trục tung là số nguyên `0, 10, 20, ..., 100` (bỏ `.00` dư thừa); ghi rõ tên trục `Vị trí trung bình các nút S̄ (cm)` và `Thứ tự nút liên tiếp N`.
   - Có hộp chú giải phân biệt điểm đo với đường hồi quy; dùng dấu phẩy thập phân trên phương trình `y = ax + b` và `R²`; không viết tắt `TH`.
   - Nên kèm thanh sai số đứng $\Delta S_{\text{tối}} = |S_2 - S_1|/2$ để thể hiện trực quan độ bất định ở mỗi nút.

---

## 4. Khung 5 tầng ôn thi vấn đáp chuẩn HUS — Bài 1

Theo chuẩn `specs/oral_exam_style_hus.md`, giảng viên chấm vấn đáp khai thác đủ 5 tầng từ cấu tạo, điều kiện vật lý, đồ thị, biến thể *"Nếu làm khác đi được không?"* đến sai số & sự cố thực nghiệm:

### Tầng 1 — Sơ đồ mạch, cấu tạo & hai đầu dò
- **Kiến thức cần nắm:** Máy phát UHF ($433{,}92\text{ MHz}$, tối đa $3\text{ W}$, đặt chế độ sóng liên tục **CW**) cấp sóng qua vòng dipole ($Z = 200\ \Omega$) và hai chốt $4\text{ mm}$ tới hai thanh dẫn song song Lecher dài $88{,}2\text{ cm}$ nằm ngang trên giá cách điện; thước cuộn $2\text{ m}$ (ĐCNN $1\text{ mm}$) chạy dọc dây; đầu cuối chuyển đổi giữa cầu nối đoản mạch, hở mạch và điện trở thuần $R = Z_0$.
- **Bẫy hay mắc:**
  - Vẽ hai dây Lecher cắm trực tiếp vào nguồn một chiều mà quên **vòng dipole / mạch ghép** cao tần.
  - Không giải thích được lý do thực hành: **đầu dò dòng** dùng cuộn cảm đặt vuông góc đường sức từ trường ở khe giữa **không chạm dây** (đo qua cảm ứng điện từ), còn **đầu dò áp** phải dùng hai chân kim loại **tiếp xúc trực tiếp** lên hai thanh để lấy hiệu điện thế giữa hai dây.

### Tầng 2 — Điều kiện vật lý, chế độ TEM & phản xạ tại $x = 0$
- **Điều kiện hình thành sóng dừng:** Khoảng cách $b$ giữa hai dây phải rất nhỏ so với bước sóng ($b \ll \lambda$, ở đây vài cm so với $\lambda \approx 69{,}09\text{ cm}$) để truyền sóng ngang điện từ **TEM** với vận tốc $v = c/\sqrt{\varepsilon\mu} \approx c$. Sóng tới truyền đến đầu cuối phản xạ lại, giao thoa với sóng tới tạo nút và bụng cố định.
- **Bẫy gốc tọa độ $x = 0$:** Trong lý thuyết ($U = -2U_0 \sin kx \cos\omega t$, $I = 2I_0 \cos kx \sin\omega t$), gốc $x = 0$ đặt tại **đầu cuối dây** (nơi phản xạ) với chiều dương hướng theo sóng tới, nên các điểm trên dây ứng với $x \le 0$ — ngược chiều với gốc thước $S = 0$ đặt phía máy phát.
- **Đổi trạng thái đầu cuối:**
  - *Đoản mạch:* $U_{\text{cuối}} = 0 \Rightarrow$ sóng áp phản xạ ngược pha $180^\circ$ (**nút áp** tại $x=0$), sóng dòng phản xạ cùng pha (**bụng dòng** tại $x=0$).
  - *Hở mạch:* $I_{\text{cuối}} = 0 \Rightarrow$ sóng dòng phản xạ ngược pha $180^\circ$ (**nút dòng** tại $x=0$), sóng áp phản xạ cùng pha (**bụng áp** tại $x=0$). Vị trí nút dòng và nút áp đổi chỗ cho nhau (Bảng 2 vs Bảng 3).
  - *Phối hợp trở kháng ($R = Z_0$):* Hệ số phản xạ $\Gamma = 0$, không có sóng phản xạ nên chỉ có sóng chạy, **không có sóng dừng**.
- **Tại sao nút dòng và nút áp kề nhau cách $\lambda/4$?** Do $U$ và $I$ vuông pha $\pi/2$ theo không gian ($\sin kx$ và $\cos kx$): hai nút cùng loại cách nhau $\lambda/2$, nên nút dòng và nút áp liền kề cách nhau đúng $\lambda/4$.

### Tầng 3 — Giải thích đồ thị $\bar{S}(N)$ & suy hao biên độ
- **Phương trình tuyến tính:** Vì các nút xen kẽ cách đều nhau từng đoạn $\lambda/4$, ta có $\bar{S}_N = \bar{S}_1 + (N - 1)\frac{\lambda}{4} = \frac{\lambda}{4}N + \left(\bar{S}_1 - \frac{\lambda}{4}\right) = aN + b$. Do đó $a = \lambda/4 \Rightarrow \lambda = 4a$, còn $b = \bar{S}_1 - \lambda/4$ mang dấu âm ($-9{,}23\text{ cm}$ và $-11{,}18\text{ cm}$) là hoàn toàn tự nhiên.
- **Độ sáng ở các bụng liên tiếp có bằng nhau tuyệt đối không?** Không; biên độ suy giảm nhẹ dọc dây do điện trở bề mặt kim loại ở tần số cao $433{,}92\text{ MHz}$, tổn hao bức xạ ra không gian và ảnh hưởng ghép trường gần máy phát.
- **Vì sao chọn đọc nút (đèn tắt) thay vì đọc bụng (đèn sáng nhất)?** Quanh nút, độ dốc tương đối của biên độ sắc nét và mắt người phân biệt ranh giới tắt sáng dễ hơn nhiều so với phân biệt đỉnh bão hòa sáng của bóng đèn ở bụng.

### Tầng 4 — 5 câu hỏi biến thể (*"Nếu làm khác đi được không?"*)
1. ***Chỉ trượt một chiều từ trái sang phải lấy tọa độ tắt đèn cho nhanh có được không?***
   - Không được. Vì bóng đèn có ngưỡng phát sáng nên quanh nút có vùng tối rộng $8\text{–}13\text{ cm}$; trượt một chiều sẽ ghi nhầm **mép vùng tối** thay vì **tâm nút**, gây sai số hệ thống dịch $4\text{–}6\text{ cm}$. Phải dò hai chiều $S_1, S_2$ rồi chia đôi $\bar{S} = (S_1 + S_2)/2$.
2. ***Chỉ đo khoảng cách giữa 2 nút liên tiếp rồi nhân 2 (hoặc nhân 4) thay vì đo 6 nút rồi hồi quy có được không?***
   - Về lý thuyết có thể tính, nhưng mỗi lần ước lượng mắt thường có sai số đọc $\pm 0{,}5\text{–}1\text{ cm}$, nếu chỉ trừ 2 nút sẽ tạo sai số tương đối tới $3\text{–}6\%$. Đo đủ 6 nút xen kẽ qua $5$ khoảng $\lambda/4$ rồi hồi quy bình phương tối thiểu giúp bình quân hóa sai số ngẫu nhiên ở từng nút và giữ $R^2 \ge 0{,}9997$.
3. ***Chỉ dùng một mình đầu dò điện áp (bỏ đầu dò dòng) để đo bước sóng $\lambda$ được không?***
   - Về nguyên lý được (hai nút áp cách nhau $\lambda/2$), nhưng trên dây dài $88{,}2\text{ cm}$ với $\lambda/2 \approx 34{,}5\text{ cm}$ chỉ bắt được $2\text{–}3$ nút áp nên không đủ điểm hồi quy tin cậy; nếu đo thêm bụng áp để tăng điểm lại rất khó nhìn chính xác cực đại sáng bằng mắt.
4. ***Mắc điện trở thuần $R \neq Z_0$ (ví dụ $R = 3Z_0$ hoặc $R = Z_0/3$) vào đầu cuối thì hiện tượng ra sao?***
   - Vẫn xảy ra phản xạ một phần với hệ số phản xạ $\Gamma = \frac{R - Z_0}{R + Z_0} \neq 0$, tạo ra **sóng dừng một phần** (sóng chạy chồng sóng đứng): đèn vẫn sáng rõ hơn ở bụng và tối hơn ở nút theo chu kỳ $\lambda/4$, nhưng tại cực tiểu **đèn không tắt hẳn**.
5. ***Tăng tần số máy phát UHF lên gấp đôi ($f' = 2f$) trên cùng đoạn dây $88{,}2\text{ cm}$ thì số nút thay đổi thế nào?***
   - Bước sóng giảm một nửa ($\lambda' = \lambda/2$), khoảng cách $\lambda'/4$ giữa hai nút kề nhau giảm một nửa, nên số lượng nút xuất hiện trên cùng chiều dài dây $88{,}2\text{ cm}$ tăng gấp đôi (từ $6$ nút lên khoảng $11\text{–}12$ nút).

### Tầng 5 — Sai số thực nghiệm & phân tích nguyên nhân
- **Tại sao $\lambda_{\text{TN}}$ ($65{,}3\text{ cm}$ đoản mạch; $66{,}3\text{ cm}$ hở mạch) và $\bar{v} = 2{,}86 \times 10^8\text{ m/s}$ đều nhỏ hơn lý thuyết ($\lambda_{\text{lt}} = 69{,}09\text{ cm}$, $c \approx 3{,}00 \times 10^8\text{ m/s}$)?**
  1. Không khí phòng thí nghiệm có độ ẩm và các giá đỡ nhựa cách điện ở gần thanh dẫn tạo ra hằng số điện môi hiệu dụng $\varepsilon_{\text{eff}} > 1$, nên $v = c/\sqrt{\varepsilon_{\text{eff}}} < c$ và $\lambda = v/f < \lambda_{\text{lt}}$.
  2. Điện dung/tự cảm ký sinh tại hai đầu dây, khớp cắm $4\text{ mm}$ và ảnh hưởng ghép tải nhẹ của đầu dò áp tiếp xúc trực tiếp lên thanh dẫn làm dịch nhẹ pha phân bố nút.
  3. Ngưỡng tắt sáng của bóng đèn tạo vùng tối rộng $8\text{–}13\text{ cm}$ (ước lượng mắt thường ở nút xa cuối dây có sai số ngẫu nhiên) và điểm nút $N=6$ nằm sát đầu cuối cơ học $88{,}20\text{ cm}$.
- **Quy tắc báo cáo sai số chuẩn HUS:** Trình bày đồng thời sai số hồi quy $1\sigma$ ($\Delta\lambda = 4s_a$) và khoảng tin cậy $95\%$ ($\Delta\lambda_{95\%} = t_{0{,}95;4}\cdot 4s_a$ với $t_{0{,}95;4} = 2{,}776$); làm tròn sai số về 1 chữ số có nghĩa (hoặc 2 chữ số nếu cần chi tiết ở mức $95\%$) và làm tròn giá trị đo đồng bộ tới cùng hàng thập phân.

---

## 5. Chuỗi câu hỏi phụ 3 tầng & 7 tình huống sự cố thực tế trên bàn lab

### 5.1. Ba chuỗi câu hỏi phụ 3 tầng (Hỏi xoáy liên hoàn)

- **Chuỗi A — Sơ đồ ghép nối, điều kiện sóng dừng & nhiễu bàn đo:**
  - *Tầng 1:* Vẽ lại sơ đồ hệ đo dây Lecher (nguồn UHF $433{,}92\text{ MHz}$ CW, vòng dipole $200\ \Omega$, chốt $4\text{ mm}$, hai thanh $88{,}2\text{ cm}$, 2 đầu dò). Vì sao đầu dò dòng không chạm dây còn đầu dò áp phải chạm 2 chân?
  - *Tầng 2:* Giải thích cơ chế phản xạ ở đầu cuối đoản mạch vs hở mạch; vì sao trong Bảng 2 $N=1$ là nút dòng còn Bảng 3 $N=1$ lại là nút áp, và vì sao nút dòng – nút áp kề nhau cách $\lambda/4$?
  - *Tầng 3:* Nếu mắc $R = 3Z_0$ hoặc $R = Z_0$ thì đèn thay đổi thế nào? Nếu đang đo mà cứ đưa tay lại gần dây thì đèn sụt sáng và nhảy vị trí tắt thì xử lý ra sao?

- **Chuỗi B — Vùng tối $8\text{–}13\text{ cm}$, đồ thị $\bar{S}(N)$ & biến thể đo:**
  - *Tầng 1:* Mô tả thao tác dò hai biên $S_1$ (trái $\rightarrow$ phải) và $S_2$ (phải $\rightarrow$ trái) để ghi bảng số liệu.
  - *Tầng 2:* Vì sao đồ thị $\bar{S}(N)$ là đường thẳng nhưng tung độ gốc $b$ lại âm ($-9{,}23\text{ cm}$ và $-11{,}18\text{ cm}$), và vì sao ở Bảng 3 hàng $N=1$ có $S_1 = 0{,}00\text{ cm}, S_2 = 9{,}85\text{ cm}, \bar{S} = 4{,}93\text{ cm}$?
  - *Tầng 3:* *"Nếu chỉ đo 2 nút rồi nhân lên, hoặc bỏ hẳn đầu dò dòng chỉ dùng đầu dò áp, hoặc tăng tần số lên gấp đôi $2f$ thì kết quả và độ chính xác đổi thế nào?"*

- **Chuỗi C — Kiểm tra chéo 6 điểm vs 5 điểm & chẩn đoán sự cố thiết bị:**
  - *Tầng 1:* Tại sao hàng $N = 6$ ở cả Bảng 2 và Bảng 3 đều ghi $88{,}20\text{ cm}$? Nêu quy trình kiểm tra dây nối và chế độ nguồn UHF khi mới ngồi vào bàn thí nghiệm.
  - *Tầng 2:* Khi bỏ $N=6$ chỉ hồi quy $N=1..5$ ($t_{0{,}95;3} = 3{,}182$), vì sao $\lambda$ nhích từ $65{,}3\text{ cm}$ lên $66{,}0\text{ cm}$ nhưng khoảng tin cậy $95\%$ lại rộng ra từ $\pm 1{,}6\text{ cm}$ lên $\pm 2{,}0\text{ cm}$?
  - *Tầng 3:* Trên bàn đo gặp tình huống: (1) đèn đầu dò dòng tắt ở mọi nơi dù máy phát vẫn bật; hoặc (2) tháo cầu nối sang đo Bảng 3 nhưng vẫn thấy $N=1$ là nút dòng — sinh viên xử lý từng lỗi thế nào?

### 5.2. Tổng hợp 7 tình huống sự cố thực tế (`specs/lab_01_sim.json`)

| STT | Mã sự cố (`lab_01_sim.json`) | Hiện tượng quan sát trên đèn / đồ thị | Nguyên nhân vật lý / thao tác sai | Cách xử lý & câu trả lời miệng chuẩn |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `hand_capacitance` (*Nhiễu điện dung tay người / thước kim loại*) | Vị trí vùng tối nhảy lệch ($\sim 2{,}4\text{ cm}$), độ sáng đèn sụt và dao động mạnh khi đọc số | Cơ thể người hoặc thước kim loại gần dây tạo tụ ký sinh nối đất, làm nhiễu trường điện từ quanh dây | Đứng lùi người ra xa dây, chỉ cầm đúng phần vỏ nhựa cách điện của đầu dò và không kề thước kim loại sát dây |
| 2 | `coil_parallel_orientation` (*Đặt cuộn cảm song song mặt phẳng dây*) | Bóng đèn đầu dò dòng tắt tối ở mọi vị trí dọc dây Lecher | Mặt phẳng vòng cuộn cảm đặt song song đường sức từ trường nên từ thông biến thiên qua vòng dây bằng $0$, triệt tiêu suất điện động cảm ứng | Xoay cuộn cảm cho mặt phẳng vòng dây vuông góc với đường sức từ trường giữa hai thanh ở khe giữa |
| 3 | `coil_touching_rail` (*Cuộn cảm đầu dò dòng chạm vào thanh Lecher*) | Phân bố nút bị méo, vị trí tắt lệch ($\sim -1{,}8\text{ cm}$), đèn chập chờn và sụt sáng | Cuộn cảm chạm kim loại gây nhiễu tải và chập cục bộ làm biến dạng sóng dừng trên dây | Nâng nhẹ cuộn cảm lên giữa khe hai thanh, giữ khoảng hở đều vài milimet và không chạm vào dây |
| 4 | `matched_load_connected` (*Đang mắc điện trở phối hợp trở kháng $R = Z_0$*) | Đèn sáng gần như đều, chỉ tắt dần nhẹ theo suy hao dọc dây, không có điểm nút ($SWR = 1{,}0$) | Điện trở $R = Z_0$ hấp thụ hết năng lượng sóng tới ($\Gamma = 0$), không có sóng phản xạ nên chỉ có sóng chạy | Kiểm tra đầu cuối dây: đây là kết quả đúng của Trường hợp 3; nếu đang đo Bảng 2 hoặc Bảng 3 thì phải tháo điện trở $Z_0$ ra |
| 5 | `forgot_remove_short_bridge` (*Quên rút cầu nối đoản mạch khi đo hở mạch*) | Khi đo Bảng 3 vẫn thấy $N = 1, 3, 5$ là nút dòng và $N = 2, 4, 6$ là nút áp giống hệt Bảng 2 | Đầu cuối vẫn bị nối chập bởi cầu kim loại nên điều kiện phản xạ $U_{\text{cuối}} = 0$ không đổi | Rút hoàn toàn cầu nối đoản mạch ở đầu cuối $88{,}20\text{ cm}$ để hai thanh dây hở hoàn toàn rồi đo lại Bảng 3 |
| 6 | `loose_4mm_connector` (*Tiếp xúc kém ở chốt $4\text{ mm}$ hoặc 2 chân đầu dò áp*) | Đèn tối hẳn, chập chờn hoặc vùng tối mở rộng bất thường dù máy phát đã bật nguồn $220\text{ V}$ | Chốt $4\text{ mm}$ cắm lỏng vào vòng dipole gây suy hao công suất ghép, hoặc hai chân đầu dò áp bám không đều lên thanh Lecher | Ấn chặt cả hai chốt $4\text{ mm}$ từ vòng dipole vào thanh Lecher; kiểm tra độ bám tiếp xúc của hai chân đầu dò áp |
| 7 | `mistake_wrong_cw` (*Không đặt chế độ CW / chưa bật nguồn $220\text{ V}$ / công suất $0\text{ W}$*) | Không có sóng mang cao tần ổn định, bóng đèn tối hoặc không hiện vùng sáng – tối tuần hoàn rõ rệt | Máy phát UHF để sai chế độ (không phải sóng liên tục **CW**), công tắc $220\text{ V}$ tắt hoặc núm công suất đặt ở $0\text{ W}$ | Kiểm tra công tắc nguồn $220\text{ V}$, gạt đúng chế độ sóng liên tục **CW** và chỉnh công suất phát phù hợp ($\le 3\text{ W}$) |

---

## 6. Khuôn mẫu chấm & gợi ý trả lời vấn đáp HUS (Rubric tự luyện)

Khi sinh viên tự luyện hoặc trả lời trên giao diện hỏi đáp của ứng dụng mô phỏng:
1. **Cách chấm theo 3 tiêu chí bắt buộc:**
   - **Ý bắt buộc cần có:** Nêu đúng đại lượng/điều kiện vật lý cốt lõi (ví dụ: $b \ll \lambda$ cho TEM, $x = 0$ tại đầu cuối với $x \le 0$, $a = \lambda/4$, $\Delta\lambda = 4\Delta a$, hai biên $S_1, S_2$ khử vùng tối $8\text{–}13\text{ cm}$, $\varepsilon_{\text{eff}} > 1$ làm $v < c$).
   - **Bẫy thường gặp cần tránh:** Luôn dùng đúng thuật ngữ tiếng Việt **sai số** (không viết xen từ ngoại lai tiếng Anh); không nhầm bước sóng là khoảng cách 2 nút liên tiếp ($\lambda/2$ hay $\lambda/4$); không nhầm Bảng 3 theo lỗi in sách HUS; không lấy số liệu nháp `bài 1.xlsx`.
   - **Cách diễn đạt tự nhiên như sinh viên làm thực hành thật:** Trình bày ngắn gọn, đi thẳng từ quan sát bóng đèn / thước đo trên bàn thí nghiệm rồi gắn về công thức và nguyên nhân vật lý, dẫn đúng số liệu đã đo của mình ($\lambda_2 = 65{,}3 \pm 0{,}6\text{ cm}$, $\lambda_3 = 66{,}3 \pm 0{,}4\text{ cm}$, $R^2 = 0{,}9997\text{–}0{,}9998$).
2. **Mẫu câu trả lời tự nhiên gợi ý (tham khảo nhanh):**
   - *Về hai đầu dò:* "Thưa cô, khi đo em dùng hai đầu dò khác nhau vì dòng điện chạy dọc hai thanh sinh ra từ trường xoay chiều ở khe giữa, nên đầu dò dòng dùng cuộn cảm đặt vuông góc đường sức từ trường và không chạm dây; còn điện áp là hiệu điện thế giữa hai thanh nên đầu dò áp phải chạm hai chân lên hai dây."
   - *Về vùng tối và sai số:* "Bóng đèn có ngưỡng tắt sáng nên quanh mỗi nút có vùng tối rộng $8\text{–}13\text{ cm}$, vì vậy em phải trượt cả hai chiều $S_1, S_2$ rồi chia đôi lấy tâm nút. Khi xử lý số liệu, em hồi quy tuyến tính $\bar{S} = aN + b$ trên cả 6 điểm nên thu được $\lambda_2 = 65{,}3 \pm 0{,}6\text{ cm}$ và $\lambda_3 = 66{,}3 \pm 0{,}4\text{ cm}$, thấp hơn lý thuyết $69{,}09\text{ cm}$ chủ yếu do hằng số điện môi hiệu dụng $\varepsilon_{\text{eff}} > 1$ của không khí ẩm và giá đỡ nhựa, cùng sai số ngưỡng đèn và điện dung ký sinh."
