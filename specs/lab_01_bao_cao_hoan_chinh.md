> **Quy cách định dạng bản in / Word:** Phông chữ **Times New Roman**, cỡ chữ **16 pt**, giãn dòng $1{,}3\text{–}1{,}5$, lề trái $3\text{ cm}$, lề phải/trên/dưới $2\text{ cm}$, thống nhất dùng dấu phẩy (`,`) cho phần thập phân. *(Có thể mở bản trình bày sẵn cùng thư mục tại [lab_01_bao_cao_hoan_chinh.html](file:///C:/Users/Long/.gemini/antigravity/scratch/hus-thvldc2-3d-sim/specs/lab_01_bao_cao_hoan_chinh.html) để xuất PDF hoặc mở bằng Word).*

---

**Họ và tên:** Vũ Hoàng Long &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Môn:** Thực hành Vật lý đại cương 2  
**MSV:** 25000741 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Mã lớp:** PHY2308 8 (Chiều T4)  
**Ngành:** Công Nghệ Bán Dẫn &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **GV hướng dẫn:** PGS.TS Trịnh Thị Loan  

# BÀI 1: SÓNG DỪNG TRÊN DÂY LECHER

| Nhận xét của giảng viên về công việc chuẩn bị | Nhận xét của giảng viên về công việc thực hành và xử lý số liệu |
| :--- | :--- |
| <br><br><br> | <br><br><br> |

---

## 1. Mục đích thí nghiệm
- Tạo sóng dừng dải decimet trên dây Lecher trong các trường hợp:
  - Đầu cuối của dây Lecher đoản mạch.
  - Đầu cuối của dây Lecher để hở.
  - Đầu cuối của dây Lecher mắc với một điện trở thuần (trở kháng sóng đặc trưng).
- Xác định bước sóng $\lambda$ và vận tốc lan truyền sóng điện từ $v$ dọc theo dây Lecher, đối chiếu với giá trị lý thuyết.

---

## 2. Cơ sở lý thuyết
- **Bản chất truyền sóng:** Dây Lecher gồm hai dây dẫn tiết diện tròn đặt song song, dùng để truyền sóng điện từ cao tần từ nơi phát đến nơi thu hoặc ra anten.
- Nếu khoảng cách $b$ giữa hai dây nhỏ hơn rất nhiều so với bước sóng ($b \ll \lambda$), sóng điện từ lan truyền dọc theo dây Lecher với vận tốc:
  $$v = \frac{1}{\sqrt{\varepsilon_0 \mu_0 \varepsilon \mu}} = \frac{c}{\sqrt{\varepsilon \mu}}$$
  trong đó $c = \frac{1}{\sqrt{\varepsilon_0 \mu_0}} = 299\,792\,458\text{ m/s}$ là vận tốc ánh sáng trong chân không; $\varepsilon, \mu$ lần lượt là hằng số điện môi và độ từ thẩm tương đối của môi trường xung quanh. Khi môi trường là không khí ($\varepsilon \approx 1$, $\mu \approx 1$), ta có $v \approx c$.
- Chọn gốc tọa độ $x = 0$ đặt tại **đầu cuối dây** (điểm phản xạ), chiều dương hướng theo chiều truyền sóng tới từ máy phát đến cuối dây (nên các điểm trên dây nằm ở vùng $x \le 0$). Sóng điện áp tới tại tọa độ $x$ có dạng:
  $$U_1 = U_0 \sin(\omega t - kx)$$
  với $\omega = 2\pi f$ là tần số góc và $k = \frac{2\pi}{\lambda}$ là số sóng.
- Sóng đứng hình thành do sự giao thoa giữa sóng tới và sóng phản xạ từ đầu cuối dây. Tùy theo trạng thái đầu cuối mà phân bố điện áp và dòng điện có các dạng sau:

### 2.1. Trường hợp 1: Đầu cuối đoản mạch (nối chập)
- Hiệu điện thế tại điểm nối chập bắt buộc bằng $0$, do đó sóng điện áp phản xạ bị ngược pha $180^\circ$ so với sóng tới:
  $$U_2 = -U_0 \sin(\omega t + kx)$$
  $$U = U_1 + U_2 = -2U_0 \sin(kx)\cos(\omega t)$$
- Ngược lại, tại đầu đoản mạch dòng điện vẫn đi qua cầu nối nên sóng dòng điện phản xạ cùng pha với sóng tới:
  $$I_1 = I_0 \sin(\omega t - kx), \qquad I_2 = I_0 \sin(\omega t + kx)$$
  $$I = I_1 + I_2 = 2I_0 \cos(kx)\sin(\omega t)$$
- **Hệ quả:** Tại đầu cuối đoản mạch ($x = 0$) hình thành **nút điện áp** và **bụng dòng điện**. Các nút điện áp (trùng bụng dòng) nằm tại $x = 0, -\frac{\lambda}{2}, -\lambda, -\frac{3\lambda}{2}, \dots$; còn các nút dòng điện (trùng bụng áp) nằm xen kẽ ở giữa. Khoảng cách giữa hai nút cùng loại liên tiếp là $\frac{\lambda}{2}$, còn khoảng cách giữa một nút dòng và một nút điện áp liền kề là $\frac{\lambda}{4}$ (vì $U$ và $I$ vuông pha $\frac{\pi}{2}$).

### 2.2. Trường hợp 2: Đầu cuối hở mạch (để trống)
- Tại đầu hở không có dòng điện chạy qua ($I_{\text{cuối}} = 0$), nên sóng dòng điện phản xạ ngược pha $180^\circ$ với sóng tới, trong khi sóng điện áp phản xạ cùng pha với sóng tới:
  $$U = U_1 + U_2 = 2U_0 \cos(kx)\sin(\omega t)$$
  $$I = I_1 + I_2 = -2I_0 \sin(kx)\cos(\omega t)$$
- **Hệ quả:** Tại đầu cuối hở mạch ($x = 0$) hình thành **bụng điện áp** và **nút dòng điện**. So với trường hợp đoản mạch, vị trí các nút dòng và nút điện áp đổi chỗ cho nhau.

### 2.3. Trường hợp 3: Đầu cuối mắc điện trở thuần phối hợp trở kháng
- Khi đầu cuối nối với điện trở thuần có giá trị bằng trở kháng sóng đặc trưng của dây Lecher, toàn bộ năng lượng sóng tới bị điện trở tiêu thụ, không có sóng phản xạ quay ngược lại.
- **Hệ quả:** Không có sự giao thoa nên **không hình thành sóng đứng**, trên dây không xuất hiện các vị trí nút dòng hay nút điện áp cố định.

---

## 3. Dụng cụ thí nghiệm

**Bảng 1: Dụng cụ thí nghiệm**

| STT | Tên dụng cụ | Số lượng |
| :---: | :--- | :---: |
| 1 | Máy phát sóng dải decimet UHF, tần số $433{,}92\text{ MHz}$, công suất phát tối đa $3\text{ W}$ (gồm bộ phát UHF, chân đế và nguồn nuôi) | 01 |
| 2 | Vòng dipole ($Z = 200\text{ }\Omega$) sử dụng làm anten phát | 01 |
| 3 | Anten dẫn và phản xạ $\lambda/2$, $1$ dipole nhận $\lambda/2$ tích hợp điốt, $1$ dipole nhận $\lambda/2$ tích hợp đèn | 01 |
| 4 | Vòng lưỡng cực điện và các thanh truyền sóng (dây Lecher) | 01 |
| 5 | Đèn hiển thị sự lan truyền sóng tại các nút (đầu dò dòng dùng cuộn cảm và đầu dò áp hai chân cắm) | 01 |
| 6 | Thước đo cuộn dài $2\text{ m}$ | 01 |

---

## 4. Lắp đặt và tiến hành đo

### 4.1. Nguyên tắc dò tìm sóng dừng
- **Dò nút/bụng dòng điện:** Dùng cuộn cảm nhỏ nối với bóng đèn đặt gần khoảng giữa hai thanh Lecher (mặt phẳng vòng dây vuông góc với mặt phẳng từ trường sinh ra bởi hai thanh). Tại vị trí bụng dòng, từ trường biến thiên mạnh nhất nên đèn sáng nhất; tại vị trí nút dòng, đèn tắt.
- **Dò nút/bụng điện áp:** Dùng đầu dò gồm bóng đèn gắn với hai chân cắm dẫn điện trượt tiếp xúc dọc theo hai thanh Lecher. Tại vị trí bụng áp, hiệu điện thế giữa hai dây đạt cực đại nên đèn sáng nhất; tại vị trí nút áp, đèn tắt.

### 4.2. Các bước lắp đặt thí nghiệm
1. Kẹp máy phát UHF lên đế trụ và đặt ở chế độ hoạt động sóng liên tục (**CW**).
2. Gắn các thanh dây dẫn song song Lecher vào giá đỡ sao cho thẳng và ổn định.
3. Cắm chốt $4\text{ mm}$ trên dây Lecher vào anten đầu ra của nguồn UHF.
4. Điều chỉnh độ cao của nguồn UHF sao cho hai thanh dây Lecher nằm ngang, song song với mặt bàn.
5. Gắn đầu dò lên giá đỡ (hoặc giữ ở phần cách điện), điều chỉnh độ cao sao cho phần đầu cong của đầu dò áp tiếp xúc đều hoặc cuộn cảm đầu dò dòng không chạm vào dây Lecher.

### 4.3. Kết quả đo thực nghiệm

#### 4.3.1. Dây Lecher với đầu cuối đoản mạch
- Cắm cầu nối chập vào đầu cuối của dây Lecher, bật nguồn UHF ($220\text{ V}$).
- Lần lượt trượt cuộn cảm (tìm nút dòng) và đầu dò hai chân (tìm nút điện áp) dọc theo dây từ trái sang phải để ghi tọa độ mép tắt $S_1$, sau đó trượt ngược từ phải sang trái để ghi tọa độ mép tắt $S_2$. Dùng đầu dò còn lại kiểm tra chéo bụng áp tại nút dòng và bụng dòng tại nút áp.

**Bảng 2: Vị trí $S$ của các nút dòng và nút điện áp trên dây Lecher đầu cuối đoản mạch**

| $N$ | Kiểu nút | $S_1\text{ (cm)}$ (trái $\rightarrow$ phải) | $S_2\text{ (cm)}$ (phải $\rightarrow$ trái) | $\bar{S} = \frac{S_1 + S_2}{2}\text{ (cm)}$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | dòng | 5,30 | 8,70 | 7,00 |
| 2 | áp | 18,30 | 27,80 | 23,05 |
| 3 | dòng | 35,90 | 43,70 | 39,80 |
| 4 | áp | 52,30 | 61,80 | 57,05 |
| 5 | dòng | 67,60 | 77,40 | 72,50 |
| 6 | áp | 88,20 | 88,20 | 88,20 |

#### 4.3.2. Dây Lecher với đầu cuối hở mạch
- Rút cầu nối ở đầu cuối dây Lecher để hở hoàn toàn, lặp lại thao tác dò hai chiều tương tự mục 4.3.1. Lưu ý thứ tự kiểu nút ở đầu cuối hở mạch đảo ngược so với đầu cuối đoản mạch ($N=1,3,5$ là nút điện áp; $N=2,4,6$ là nút dòng điện).

**Bảng 3: Vị trí $S$ của các nút dòng và nút điện áp trên dây Lecher đầu cuối hở mạch**

| $N$ | Kiểu nút | $S_1\text{ (cm)}$ (trái $\rightarrow$ phải) | $S_2\text{ (cm)}$ (phải $\rightarrow$ trái) | $\bar{S} = \frac{S_1 + S_2}{2}\text{ (cm)}$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | áp | 0,00 | 9,85 | 4,93 |
| 2 | dòng | 15,90 | 29,30 | 22,60 |
| 3 | áp | 34,30 | 43,20 | 38,75 |
| 4 | dòng | 50,30 | 59,30 | 54,80 |
| 5 | áp | 67,60 | 76,30 | 71,95 |
| 6 | dòng | 88,20 | 88,20 | 88,20 |

*(Ghi chú số liệu gốc đã chốt: Giữ nguyên $100\%$ số liệu đo thực tế từ `Bài 1_THVLDC2.pdf`, bao gồm cả hàng $N=6$ tại $88{,}20\text{ cm}$ và giá trị làm tròn $4{,}93\text{ cm}$ tại $N=1$ Bảng 3. Lưu ý đối chiếu với bảng tính nháp `bài 1.xlsx`: file Excel cũ chứa bộ số liệu khác, bỏ trống hàng $N=6$ khiến giá trị $\Delta S$ bị âm và đảo thứ tự nút dòng/áp ở Bảng 3 nên không dùng để tính kết quả chính thức).*

#### 4.3.3. Dây Lecher với đầu cuối mắc điện trở thuần
- Khi mắc điện trở thuần có giá trị bằng trở kháng sóng đặc trưng vào đầu cuối dây, quan sát dọc toàn bộ chiều dài dây Lecher thấy bóng đèn trên cả hai đầu dò không xuất hiện điểm tắt rõ rệt nào (không hình thành sóng đứng nên không xác định được vị trí nút dòng hay nút điện áp).

---

## 5. Xử lý số liệu

### 5.1. Cơ sở tính toán & quy ước sai số
- Vì các nút dòng và nút điện áp xuất hiện xen kẽ đều đặn với khoảng cách giữa hai nút liên tiếp bằng $\frac{\lambda}{4}$, tọa độ trung bình $\bar{S}$ của nút thứ $N$ phụ thuộc tuyến tính vào $N$ theo phương trình:
  $$\bar{S} = aN + b \qquad \text{với hệ số góc } a = \frac{\lambda}{4}$$
- Thay vì chỉ lấy hiệu hai nút đơn lẻ (dễ mắc sai số đọc thước lớn), ta dùng phương pháp **hồi quy tuyến tính bình phương tối thiểu** cho $n = 6$ điểm đo $(N, \bar{S})$ để tìm hệ số góc $a$ và sai số chuẩn của hệ số góc $s_a$:
  $$a = \frac{\sum_{i=1}^{n}(N_i - \bar{N})(\bar{S}_i - \bar{S}_{\text{tb}})}{\sum_{i=1}^{n}(N_i - \bar{N})^2}, \qquad s_a = \sqrt{\frac{\sum_{i=1}^{n}\left[\bar{S}_i - (aN_i + b)\right]^2}{(n - 2)\sum_{i=1}^{n}(N_i - \bar{N})^2}}$$
- Từ đó suy ra bước sóng $\lambda$, vận tốc truyền sóng $v$ và sai số của chúng (do tần số máy phát $f = 433{,}92\text{ MHz}$ cố định và độ bất định nhỏ hơn nhiều so với $\Delta\lambda$):
  $$\lambda = 4a, \qquad \Delta\lambda = 4\,\Delta a$$
  $$v = \lambda \cdot f, \qquad \Delta v = \Delta\lambda \cdot f$$
  *(Trong báo cáo trình bày song song sai số chuẩn $1\sigma$ với $\Delta a = s_a$, và nếu lấy theo khoảng tin cậy $95\%$ với bậc tự do $n - 2 = 4$, hệ số Student $t_{0{,}95;\,4} = 2{,}776$ thì $\Delta a_{95\%} = 2{,}776\,s_a$).*

### 5.2. Đồ thị biểu diễn sự phụ thuộc $\bar{S}(N)$ & lưu ý khi hoàn thiện đồ thị
*(Trong bản HTML định dạng sẵn tại [lab_01_bao_cao_hoan_chinh.html](file:///C:/Users/Long/.gemini/antigravity/scratch/hus-thvldc2-3d-sim/specs/lab_01_bao_cao_hoan_chinh.html), hai đồ thị đã được vẽ lại chuẩn để in hoặc chèn trực tiếp. Nếu tự xuất đồ thị từ Excel/Origin để dán vào bản Word cuối, cần chỉnh đủ 4 điểm sau cho cả hai hình:)*
1. Không nối các điểm đo bằng đoạn thẳng gấp khúc (đồ thị Bảng 2 bản cũ đang bị nối liền); chỉ hiện **6 điểm rời rạc** và vẽ riêng **đường hồi quy tuyến tính** (nét đứt).
2. Định dạng trục tung là số nguyên `0, 10, 20, ..., 100` (bỏ `.00` dư thừa) và ghi rõ tên trục `Vị trí trung bình các nút S̄ (cm)`, trục hoành `Thứ tự nút liên tiếp N`.
3. Thêm hộp chú giải phân biệt điểm đo thực nghiệm và đường hồi quy; bỏ viết tắt `TH`, bỏ khoảng trắng thừa trước dấu phẩy trong tiêu đề và thống nhất dấu phẩy (`,`) trong phương trình `y = ax + b` và `R²`.
4. Có thể bật thêm thanh sai số đứng theo nửa độ rộng vùng tối $|S_2 - S_1|/2$ để giáo viên dễ quan sát độ bất định ở từng nút.

- **Hình 1:** Đồ thị sự phụ thuộc của vị trí các nút dòng, điện áp liên tiếp $\bar{S}\text{ (cm)}$ vào thứ tự nút $N$ trong trường hợp **đầu cuối đoản mạch** (Bảng 2).
- **Hình 2:** Đồ thị sự phụ thuộc của vị trí các nút dòng, điện áp liên tiếp $\bar{S}\text{ (cm)}$ vào thứ tự nút $N$ trong trường hợp **đầu cuối hở mạch** (Bảng 3).

### 5.3. Tính toán cho Trường hợp 1: Đầu cuối đoản mạch (Bảng 2)
Từ $n = 6$ điểm đo của Bảng 2, phương trình đường hồi quy tuyến tính thu được là:
$$\bar{S} = 16{,}3314\,N - 9{,}2267 \qquad (R^2 = 0{,}9997)$$
- Hệ số góc: $a_2 = 16{,}3314\text{ cm}$, độ lệch chuẩn của hệ số góc: $s_{a2} = 0{,}1407\text{ cm}$.
- **Bước sóng thực nghiệm:**
  $$\lambda_2 = 4 \cdot a_2 = 4 \times 16{,}3314 = 65{,}3257\text{ cm} \approx 65{,}33\text{ cm} = 0{,}6533\text{ m}$$
  - Sai số theo độ lệch chuẩn ($1\sigma$): $\Delta\lambda_2 = 4 \times 0{,}1407 = 0{,}5628\text{ cm} \approx 0{,}6\text{ cm}$.
  - Sai số theo mức tin cậy $95\%$ ($t = 2{,}776$): $\Delta\lambda_{2,\,95\%} = 2{,}776 \times 0{,}5628 = 1{,}56\text{ cm} \approx 1{,}6\text{ cm}$.
  - **Kết quả làm tròn chuẩn chữ số có nghĩa:**
    $$\lambda_2 = (65{,}3 \pm 0{,}6)\text{ cm} \quad (\text{theo } 1\sigma) \qquad \text{hoặc} \qquad \lambda_2 = (65{,}3 \pm 1{,}6)\text{ cm} \quad (\text{tin cậy } 95\%)$$
- **Vận tốc truyền sóng trên dây Lecher** (với $f = 433{,}92\text{ MHz} = 433{,}92 \times 10^6\text{ Hz}$):
  $$v_2 = \lambda_2 \cdot f = 0{,}653257\text{ m} \times 433{,}92 \times 10^6\text{ Hz} = 2{,}8346 \times 10^8\text{ m/s}$$
  - Sai số vận tốc ($1\sigma$): $\Delta v_2 = 0{,}005628 \times 433{,}92 \times 10^6 = 0{,}0244 \times 10^8\text{ m/s} \approx 0{,}02 \times 10^8\text{ m/s}$.
  - Sai số vận tốc ($95\%$): $\Delta v_{2,\,95\%} = 0{,}0156 \times 433{,}92 \times 10^6 = 0{,}0678 \times 10^8\text{ m/s} \approx 0{,}07 \times 10^8\text{ m/s}$.
  - **Kết quả viết gọn:**
    $$v_2 = (2{,}83 \pm 0{,}02) \times 10^8\text{ m/s} \quad (\text{theo } 1\sigma) \qquad \text{hoặc} \qquad v_2 = (2{,}83 \pm 0{,}07) \times 10^8\text{ m/s} \quad (\text{tin cậy } 95\%)$$

### 5.4. Tính toán cho Trường hợp 2: Đầu cuối hở mạch (Bảng 3)
Từ $n = 6$ điểm đo của Bảng 3, phương trình đường hồi quy tuyến tính thu được là:
$$\bar{S} = 16{,}5850\,N - 11{,}1767 \qquad (R^2 = 0{,}9998)$$
- Hệ số góc: $a_3 = 16{,}5850\text{ cm}$, độ lệch chuẩn của hệ số góc: $s_{a3} = 0{,}1083\text{ cm}$.
- **Bước sóng thực nghiệm:**
  $$\lambda_3 = 4 \cdot a_3 = 4 \times 16{,}5850 = 66{,}3400\text{ cm} = 0{,}6634\text{ m}$$
  - Sai số theo độ lệch chuẩn ($1\sigma$): $\Delta\lambda_3 = 4 \times 0{,}1083 = 0{,}4333\text{ cm} \approx 0{,}4\text{ cm}$.
  - Sai số theo mức tin cậy $95\%$ ($t = 2{,}776$): $\Delta\lambda_{3,\,95\%} = 2{,}776 \times 0{,}4333 = 1{,}20\text{ cm}$.
  - **Kết quả làm tròn chuẩn chữ số có nghĩa:**
    $$\lambda_3 = (66{,}3 \pm 0{,}4)\text{ cm} \quad (\text{theo } 1\sigma) \qquad \text{hoặc} \qquad \lambda_3 = (66{,}3 \pm 1{,}2)\text{ cm} \quad (\text{tin cậy } 95\%)$$
- **Vận tốc truyền sóng trên dây Lecher:**
  $$v_3 = \lambda_3 \cdot f = 0{,}6634\text{ m} \times 433{,}92 \times 10^6\text{ Hz} = 2{,}8786 \times 10^8\text{ m/s}$$
  - Sai số vận tốc ($1\sigma$): $\Delta v_3 = 0{,}004333 \times 433{,}92 \times 10^6 = 0{,}0188 \times 10^8\text{ m/s} \approx 0{,}02 \times 10^8\text{ m/s}$.
  - Sai số vận tốc ($95\%$): $\Delta v_{3,\,95\%} = 0{,}0120 \times 433{,}92 \times 10^6 = 0{,}0522 \times 10^8\text{ m/s} \approx 0{,}05 \times 10^8\text{ m/s}$.
  - **Kết quả viết gọn:**
    $$v_3 = (2{,}88 \pm 0{,}02) \times 10^8\text{ m/s} \quad (\text{theo } 1\sigma) \qquad \text{hoặc} \qquad v_3 = (2{,}88 \pm 0{,}05) \times 10^8\text{ m/s} \quad (\text{tin cậy } 95\%)$$

### 5.5. Đối chiếu hồi quy 6 điểm ($N = 1..6$) và 5 điểm đầu ($N = 1..5$)
Vì hàng $N = 6$ ở cả hai bảng đều ghi $S_1 = S_2 = 88{,}20\text{ cm}$ (vị trí sát đầu cuối cơ học của thanh Lecher), ngoài kết quả chính thức dùng đủ $6$ điểm đo, ta tính đối chiếu thêm trường hợp chỉ hồi quy $5$ điểm đầu ($N = 1..5$, bậc tự do $n - 2 = 3$, hệ số Student $t_{0{,}95;\,3} = 3{,}182$) để kiểm tra mức độ ổn định của độ dốc:
- **Bảng 2 ($5$ điểm đầu):** $\bar{S} = 16{,}5000\,N - 9{,}6200$ ($R^2 = 0{,}9997$, $s_a = 0{,}1552\text{ cm}$).
  - $\lambda_2^{(5)} = 66{,}00\text{ cm}$; $\Delta\lambda_2^{(5)} = 0{,}62\text{ cm}$ ($1\sigma$) hoặc $1{,}98\text{ cm}$ ($95\%$) $\Rightarrow \lambda_2^{(5)} = (66{,}0 \pm 0{,}6)\text{ cm}$ ($1\sigma$) hoặc $(66{,}0 \pm 2{,}0)\text{ cm}$ ($95\%$).
  - $v_2^{(5)} = (2{,}86 \pm 0{,}03)\times 10^8\text{ m/s}$ ($1\sigma$) hoặc $(2{,}86 \pm 0{,}09)\times 10^8\text{ m/s}$ ($95\%$); độ lệch lý thuyết giảm từ $5{,}45\%$ xuống $4{,}47\%$.
- **Bảng 3 ($5$ điểm đầu):** $\bar{S} = 16{,}6250\,N - 11{,}2700$ ($R^2 = 0{,}9997$, $s_a = 0{,}1617\text{ cm}$).
  - $\lambda_3^{(5)} = 66{,}50\text{ cm}$; $\Delta\lambda_3^{(5)} = 0{,}65\text{ cm}$ ($1\sigma$) hoặc $2{,}06\text{ cm}$ ($95\%$) $\Rightarrow \lambda_3^{(5)} = (66{,}5 \pm 0{,}6)\text{ cm}$ ($1\sigma$) hoặc $(66{,}5 \pm 2{,}1)\text{ cm}$ ($95\%$).
  - $v_3^{(5)} = (2{,}89 \pm 0{,}03)\times 10^8\text{ m/s}$ ($1\sigma$) hoặc $(2{,}89 \pm 0{,}09)\times 10^8\text{ m/s}$ ($95\%$); độ lệch lý thuyết giảm nhẹ từ $3{,}98\%$ xuống $3{,}75\%$.

*Nhận xét đối chiếu:* Khi bỏ điểm $N=6$ ở mép đầu cuối dây, độ dốc tăng nhẹ lên gần với $\lambda_{\text{lt}}/4 = 17{,}27\text{ cm}$ hơn và độ lệch lý thuyết giảm đi (còn $4{,}47\%$ và $3{,}75\%$), trong khi sai số hồi quy ($s_a$ và nhất là khoảng tin cậy $95\%$ do giảm bậc tự do từ $4$ xuống $3$) lại tăng nhẹ. Sự sai khác giữa hồi quy $6$ điểm và $5$ điểm chỉ khoảng $0{,}2\text{–}0{,}7\text{ cm}$ (nằm gọn trong dải sai số phép đo), chứng tỏ toàn bộ dãy số liệu đều nhất quán và đáng tin cậy.

### 5.6. Đối chiếu với giá trị lý thuyết & Biện luận

- **Giá trị lý thuyết trong chân không / không khí khô:**
  $$v_{\text{lt}} \approx c = 299\,792\,458\text{ m/s} \approx 3{,}00 \times 10^8\text{ m/s}$$
  $$\lambda_{\text{lt}} = \frac{c}{f} = \frac{299\,792\,458}{433{,}92 \times 10^6} \approx 69{,}09\text{ cm} = 0{,}6909\text{ m} \qquad \left(\frac{\lambda_{\text{lt}}}{4} \approx 17{,}27\text{ cm}\right)$$

- **Bảng tổng hợp so sánh kết quả (quy tắc làm tròn thống nhất theo 1 chữ số có nghĩa của sai số chuẩn $1\sigma$ và giá trị tin cậy $95\%$):**

| Trường hợp | $\lambda\text{ (cm)}$ ($\pm 1\sigma$ / $\pm 95\%$) | $v\text{ (}\times 10^8\text{ m/s)}$ ($\pm 1\sigma$ / $\pm 95\%$) | Độ lệch tương đối ($\delta$) |
| :--- | :---: | :---: | :---: |
| **Đoản mạch — 6 điểm (chính thức)** | $65{,}3 \pm 0{,}6$ / $65{,}3 \pm 1{,}6$ | $2{,}83 \pm 0{,}02$ / $2{,}83 \pm 0{,}07$ | $5{,}45\%$ |
| **Đoản mạch — 5 điểm đầu (đối chiếu)** | $66{,}0 \pm 0{,}6$ / $66{,}0 \pm 2{,}0$ | $2{,}86 \pm 0{,}03$ / $2{,}86 \pm 0{,}09$ | $4{,}47\%$ |
| **Hở mạch — 6 điểm (chính thức)** | $66{,}3 \pm 0{,}4$ / $66{,}3 \pm 1{,}2$ | $2{,}88 \pm 0{,}02$ / $2{,}88 \pm 0{,}05$ | $3{,}98\%$ |
| **Hở mạch — 5 điểm đầu (đối chiếu)** | $66{,}5 \pm 0{,}6$ / $66{,}5 \pm 2{,}1$ | $2{,}89 \pm 0{,}03$ / $2{,}89 \pm 0{,}09$ | $3{,}75\%$ |
| **Trung bình 2 TH (6 điểm)** | $65{,}8 \pm 0{,}5$ | $2{,}86 \pm 0{,}02$ | $4{,}71\%$ |

- **Nhận xét & Biện luận nguyên nhân sai số:**
  1. Cả hai trường hợp đều cho hệ số xác định tuyến tính rất cao ($R^2 = 0{,}9997$ và $0{,}9998$), chứng tỏ các nút dòng và nút điện áp thực tế phân bố cách đều nhau một khoảng $\lambda/4$, hoàn toàn phù hợp với mô hình sóng đứng lý thuyết. Giá trị đo được ở hai cấu hình đoản mạch và hở mạch thống nhất với nhau và có độ lệch so với lý thuyết dưới $5{,}5\%$ ($5{,}45\%$ ở Bảng 2 và $3{,}98\%$ ở Bảng 3).
  2. **Vì sao giá trị thực nghiệm $\lambda_{\text{TN}}$ và $v_{\text{TN}}$ đều nhỏ hơn giá trị lý thuyết?**
     - Sóng điện từ lan truyền trong môi trường không khí phòng thí nghiệm (có độ ẩm, hằng số điện môi $\varepsilon > 1$) và đi qua gần các giá đỡ nhựa cách điện nên hằng số điện môi hiệu dụng $\varepsilon_{\text{eff}} > 1$, làm vận tốc truyền sóng $v = c/\sqrt{\varepsilon_{\text{eff}}}$ chậm hơn $c$, dẫn tới bước sóng thực tế $\lambda = v/f$ ngắn hơn $\lambda_{\text{lt}}$.
     - Bóng đèn trên đầu dò chỉ phát sáng khi hiệu điện thế hoặc dòng điện cảm ứng vượt qua một ngưỡng tối thiểu, tạo ra vùng tối rộng khoảng $8\text{–}13\text{ cm}$ quanh mỗi nút. Việc ước lượng ranh giới tắt đèn $S_1, S_2$ bằng mắt thường (đặc biệt khi đèn tắt dần không sắc nét ở những nút gần cuối dây do suy hao) gây ra sai số ngẫu nhiên.
     - Cơ thể người thao tác khi đứng gần dây Lecher hoặc đầu dò tạo ra điện dung ký sinh và nhiễu trường điện từ cục bộ; đồng thời việc đầu dò áp tiếp xúc trực tiếp lên thanh dẫn hay cuộn cảm đặt gần dây cũng gây tải nhẹ làm dịch nhẹ vị trí nút cục bộ.
     - Ngoài ra, ở vị trí nút cuối cùng ($N=6$, $S = 88{,}20\text{ cm}$) nằm sát đầu cuối thanh Lecher, vùng trường biên tại điểm kết thúc dây có thể khiến tâm vùng tối bị giới hạn bởi chiều dài cơ học của dây.
