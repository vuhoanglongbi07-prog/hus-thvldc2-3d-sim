# HỒ SƠ AUDIT & CẨM NANG VẤN ĐÁP HUS — BÀI 3 (`lab_03`)
## CHUYỂN ĐỘNG CỦA ĐIỆN TỬ TRONG ĐIỆN – TỪ TRƯỜNG, XÁC ĐỊNH TỈ SỐ $\frac{e}{m}$

---

## 1. HỒ SƠ BÀI THÍ NGHIỆM
- **Tên bài:** Bài 3 — Chuyển động của điện tử trong điện – từ trường, xác định tỉ số $\frac{e}{m}$ (THVLDC2 — ĐHKHTN ĐHQGHN).
- **Sinh viên:** Vũ Hoàng Long (`25000741`) — Lớp `PHY2308 8` (Chiều Thứ 4) — GVHD: PGS.TS Trịnh Thị Loan.
- **Bộ thiết bị thực tế trên bàn (`Screenshot 2026-11-27 211833.png`):**
  1. Hai bộ nguồn cao áp LEYBOLD $10\text{ kV}$ xếp chồng bên trái: nguồn trên hiển thị LED đỏ $5{,}0\text{ kV}$ cấp $U_p$ cho hai bản tụ phẳng; nguồn dưới hiển thị LED đỏ $4{,}0\text{ kV}$ cấp $U_A$ gia tốc anốt (mỗi nguồn có công tắc cam góc trên trái, núm xoay chỉnh áp góc trên phải, cụm giắc an toàn đỏ/xanh/đen bên dưới).
  2. Cụm trung tâm: đế trụ trắng gắn ống thủy tinh Thomson chứa súng điện tử, lưới tọa độ huỳnh quang ($x = 0\text{–}9\text{ cm}$), phần cổ ống tựa trên giá đỡ trắng có vòng kẹp xám ở bên phải, bao quanh đối xứng bởi cặp cuộn dây Helmholtz ($N = 320\text{ vòng}$, $I_{\max} = 2\text{ A}$) vỏ nhựa đỏ – cuộn đồng trên đế đen có hai giắc xanh dương phía dưới. Phía trên ống có giắc đỏ cắm bản tụ trên và cụm dây đen catốt/anốt. Trên mặt bàn trước bên trái có thước nhựa trong.
  3. Nguồn dòng DC hạ áp LEYBOLD bên phải có tay xách kim loại phía trên, $2$ màn hình LED xanh dương (hiển thị áp $05{,}3\text{ V}$ và dòng $0{,}41\text{ A}$), $4$ núm vặn `Coarse/Fine` và $2$ giắc ra đỏ/xanh cấp cho cặp cuộn Helmholtz.

---

## 2. TRẠNG THÁI KHÓA CỨNG SỐ LIỆU GỐC (PHƯƠNG ÁN A)
- **Nguồn khóa cứng:** `số liệu bài 3 chuẩn.xlsx` (giữ nguyên $100\%$ các giá trị đo $y$ ở Bảng 2, Bảng 3 và dòng $I_1, I_2, I_3$ ở Bảng 4).
- **Hằng số quy chuẩn HUS & Excel:**
  - $d = 0{,}055\text{ m}$ (đối chiếu Bảng 1 tài liệu mẫu: $50\text{ mm}$), $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$.
  - $N = 320\text{ vòng}$, $R = 0{,}067\text{ m}$ (đối chiếu Bảng 1 mẫu: $6{,}75\text{ cm}$), $C_B = 4{,}2945 \times 10^{-3}\text{ T/A}$.
- **Điểm đã đồng bộ sau rà soát:**
  - Bảng 5 cập nhật độ dốc $k_E$ khớp chính xác `SLOPE(y, x²)` trên Bảng 2 và Đồ thị 2: $0{,}0263;\ 0{,}0390;\ 0{,}0484;\ 0{,}0557\text{ cm/cm}^2$.
  - Đồ thị 3 tuân thủ triệt để lưu ý chấm bài HUS: chỉ vẽ điểm đo Bảng 3 và đường cong cung tròn:
$$y = \bar{r} - \sqrt{\bar{r}^2 - x^2}$$
    **tuyệt đối không dùng hàm fit đa thức**.
  - Sửa lỗi đổi đơn vị $1\text{ kV}^{-1} = 10^{-3}\text{ V}^{-1}$ trong bộ lọc vận tốc: $\left(\frac{e}{m}\right)_2 = 4{,}65 \times 10^{10}\text{ C/kg}$ (bản nháp cũ nhân nhầm $10^{-6}$ dẫn đến ghi nhầm $10^{13}\text{ C/kg}$).

---

## 3. NGUYÊN LÝ VẬT LÝ & ĐIỀU KIỆN THÍ NGHIỆM
1. **Gia tốc điện tử:** Electron thoát khỏi catốt nóng được hiệu điện thế $U_A$ gia tốc tới vận tốc:
$$v_0 = \sqrt{2\left(\frac{e}{m}\right)U_A}$$
   (bỏ qua vận tốc ban đầu và hiệu ứng tương đối tính vì $e U_A \le 5\text{ keV} \ll m_0 c^2 = 511\text{ keV}$).
2. **Trong điện trường đều ($I = 0\text{ A}$):** Lực điện $e E$ vuông góc $\vec{v}_0$ làm quỹ đạo thành parabol:
$$y = \frac{E}{4 U_A} x^2 = k_E x^2 \Longrightarrow E_{\text{đo}} = 4 U_A k_E$$
   Vì hai bản tụ hữu hạn có mép hở nên sách HUS nhân hệ số hiệu chỉnh $0{,}75$: $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$.
3. **Trong từ trường đều ($U_p = 0\text{ V}$):** Điều kiện Helmholtz (khoảng cách hai cuộn bằng bán kính $R$) làm $\frac{\partial B}{\partial z} = 0$ và $\frac{\partial^2 B}{\partial z^2} = 0$ tại tâm, tạo vùng từ trường đều $B = C_B I$. Lực Lorentz đóng vai trò lực hướng tâm:
$$r = \frac{m v_0}{e B} \Longrightarrow \frac{1}{\bar{r}^2} = \frac{\left(\frac{e}{m}\right) C_B^2}{2 U_A}\,I^2 = k_r I^2$$
4. **Bộ lọc vận tốc ($\vec{E} \perp \vec{B}$):** Khi lực điện cân bằng lực từ $e E = e v_0 B$ (lực $\vec{F}_{\text{đ}}$ ngược chiều $\vec{F}_L$), electron đi thẳng qua lưới tọa độ ($y = 0\text{ cm}$):
$$\frac{1}{U_A} = \frac{2\left(\frac{e}{m}\right) C_B^2}{E^2}\,\bar{I}^2 = k_v \bar{I}^2$$

---

## 4. CÁC BẪY SỐ LIỆU, ĐỒ THỊ & BÁO CÁO HAY BỊ TRỪ ĐIỂM
1. **Bẫy Đồ thị 3 (chấm bài hay bắt lỗi nhất):** Fit đường cong $y(x)$ trong từ trường bằng đa thức bậc $2$ hay bậc $3$ của Excel. Về vật lý quỹ đạo là đường tròn $y = r - \sqrt{r^2 - x^2}$ (chỉ gần đúng parabol $\frac{x^2}{2r}$ khi $x \ll r$). Giải pháp đúng: vẽ điểm đo kèm đường tròn lý thuyết $y = \bar{r} - \sqrt{\bar{r}^2 - x^2}$.
2. **Bẫy điểm $x = 1\text{ cm}$ ($y = 0\text{ cm}$) khi tính $r = \frac{x^2 + y^2}{2y}$:** Công thức chia cho $2y$ nên $y = 0$ gây lỗi chia $0$ (`#DIV/0!`). Không được gán $r = 0$ hay đưa $x = 1\text{ cm}$ vào trung bình $\bar{r}$; chỉ lấy trung bình trên $x = 2\text{–}9\text{ cm}$ (trong Excel dùng `IFERROR`).
3. **Bẫy sai lệch nhạy tại $x = 2\text{ cm}$:** Tại $x = 2\text{ cm}$, $I = 0{,}10\text{ A}$, $y = 0{,}02\text{ cm}$ cho $r = 100{,}01\text{ cm}$ lớn hơn gấp đôi $r$ thực ($\sim 35\text{–}48\text{ cm}$), kéo $\bar{r}$ tăng mạnh. Khi vấn đáp phải giải thích rõ đó là do sai số đọc $\pm 0{,}01\text{ cm}$ bị khuếch đại qua mẫu số $2y$.
4. **Bẫy đổi đơn vị $k_E$ và $k_v$:**
   - $k_E$ tính theo $\text{cm/cm}^2 = \text{cm}^{-1}$ phải nhân $100$ để ra $\text{m}^{-1}$ trước khi tính $E_{\text{đo}} = 4 U_A k_E$ ($\text{V/m}$).
   - $k_v$ lấy từ đồ thị $\frac{1}{U_A}\ (\text{kV}^{-1})$ theo $\bar{I}^2$ phải nhân $10^{-3}$ để thành $\text{V}^{-1}/\text{A}^2$, không phải $10^{-6}$.
5. **Bẫy giữ thuật ngữ chuẩn:** Dùng **sai số** nhất quán trong toàn bộ báo cáo và trả lời miệng.

---

## 5. SỰ CỐ THỰC TẾ TRÊN BÀN THÍ NGHIỆM & CÁCH XỬ LÝ
1. **Đổi cực cặp cuộn Helmholtz (hoặc hai cuộn đấu ngược chiều nhau):**
   - *Hiện tượng:* Nếu đấu ngược cả hai cuộn so với điện trường, lực Lorentz cùng chiều lực điện làm tia lệch mạnh gấp đôi thay vì thẳng khi lọc vận tốc; nếu hai cuộn đấu ngược chiều nhau (tạo từ trường đối xứng triệt tiêu ở tâm), chùm tia gần như không cong hoặc uốn chữ S.
   - *Xử lý:* Kiểm tra sơ đồ nối tiếp hai cuộn Helmholtz cùng chiều dòng, đảo hai đầu giắc ra trên nguồn DC nếu lực từ không ngược chiều lực điện.
2. **Đặt $U_A$ quá thấp hoặc quên bật đốt nóng catốt:**
   - *Hiện tượng:* Không thấy vệt huỳnh quang xanh hoặc tia rất mờ, ngắn rồi đâm thẳng vào bản tụ trên khi tăng $U_p$.
   - *Xử lý:* Đưa nguồn gia tốc $U_A$ lên vùng $3{,}0\text{–}5{,}0\text{ kV}$, hạ $U_p$ và $I$ về $0$ để kiểm tra tia gốc đi thẳng qua $y = 0\text{ cm}$ trước khi đo.
3. **Chập/đứt mạch cao áp $U_p$ hoặc đọc nhầm $U_A$:**
   - *Hiện tượng:* Tăng núm $U_p$ nhưng tia không lệch, hoặc LED đỏ không lên số.
   - *Xử lý:* Kiểm tra giắc đỏ nối đỉnh bản tụ và công tắc nguồn cao áp màu cam trên mặt máy.

---

## 6. MÔ HÌNH 3D & ĐỐI CHIẾU PHẦN CỨNG TRÊN WEB (`Lab03.jsx`)
- **Dựng 3D trung thực với ảnh thật:** $2$ bộ nguồn cao áp LED đỏ xếp chồng bên trái ($U_p$, $U_A$), cụm ống Thomson + $2$ cuộn Helmholtz đỏ đen trên đế trắng ở giữa (hiển thị quỹ đạo chùm tia xanh phát sáng thực tế theo phương trình vi phân lực Lorentz + điện trường), và nguồn DC LED xanh dương bên phải + thước nhựa + $12$ `TerminalNode` + dây nối `Wire3D` cong tự nhiên tránh xuyên thiết bị.
- **2D HUD:** Màn huỳnh quang 2D tương tác kèm lưới chia $\text{cm}$, vạch tia xanh thực tế theo $U_A, U_p, I$, đồng hồ đo, bảng số liệu khóa cứng + $5$ đồ thị đối chiếu, chế độ nhiễu/sai số thực tế và tình huống tạo sự cố để sinh viên tự tìm lỗi.

---

## 7. ĐỐI CHIẾU KẾT QUẢ & BIỆN LUẬN TỔNG QUÁT
- Phương pháp từ trường đều:
$$\left(\frac{e}{m}\right)_1 = (1{,}52 \pm 0{,}11) \times 10^{11}\text{ C/kg}$$
  (sai lệch $-13{,}59\%$ so với $1{,}7588 \times 10^{11}\text{ C/kg}$) — đạt độ tin cậy cao.
- Phương pháp bộ lọc vận tốc:
$$\left(\frac{e}{m}\right)_2 = 4{,}65 \times 10^{10}\text{ C/kg}$$
  (sai lệch $-73{,}56\%$ khi dùng $E_{\text{lt}}$; nếu dùng $E_{\text{đo}} = 77\,467\text{ V/m}$ thì đạt $9{,}38 \times 10^{10}\text{ C/kg}$, lệch $-46{,}67\%$) — cho thấy ảnh hưởng bình phương của sai lệch mô hình điện trường tụ phẳng hữu hạn và tung độ gốc hồi quy.

---

## 8. TRÌNH TỰ THỰC HÀNH CHUẨN KHI THI / THỰC TẬP
1. Kiểm tra sơ đồ đấu dây an toàn: $U_A$ vào catốt/anốt súng điện tử, $U_p$ vào hai bản tụ, nguồn DC nối tiếp hai cuộn Helmholtz; đưa các núm áp/dòng về $0$.
2. Bật nguồn đốt tim và đặt $U_A = 4{,}0\text{ kV}$, xác nhận tia gốc trùng trục $Ox$ ($y = 0\text{ cm}$).
3. Thí nghiệm 1 ($I = 0\text{ A}$): lần lượt đặt $U_p = 2{,}0;\ 3{,}0;\ 4{,}0;\ 5{,}0\text{ kV}$, đọc $y$ tại $x = 1\text{–}9\text{ cm}$.
4. Thí nghiệm 2 ($U_p = 0\text{ V}$): chỉnh $I = 0{,}10;\ 0{,}15;\ 0{,}20;\ 0{,}25\text{ A}$, đọc $y$ tại $x = 1\text{–}9\text{ cm}$.
5. Thí nghiệm 3 (bộ lọc vận tốc): đặt $U_p = 4{,}0\text{ kV}$, thay đổi $U_A = 3{,}0;\ 4{,}0;\ 5{,}0\text{ kV}$, chỉnh dòng $I$ sao cho chùm tia về lại đường thẳng $y = 0\text{ cm}$, đo $3$ lần lấy $\bar{I}$.

---

## 9. NGÂN HÀNG CÂU HỎI VẤN ĐÁP HUS 5 TẦNG (7 CÂU TRỌNG TÂM)

### Câu 1: Vì sao trong Bảng 5 giá trị $E_{\text{đo}}$ lại lớn hơn $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$ tới $30\%\text{–}55\%$?
1. **Chốt ý:** Do mô hình $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$ chỉ là ước lượng trung bình cho hai bản tụ hữu hạn, trong khi thực tế điện trường có hiệu ứng rìa phình ra ngoài và điểm $x = 1\text{ cm}$ trên lưới chưa hẳn là điểm bắt đầu chịu lực điện thực sự.
2. **Giải thích vật lý:** Bản tụ phẳng kích thước hữu hạn không tạo điện trường đều hoàn toàn từ $x = 1\text{ cm}$ trở đi; ngoài mép bản tụ vẫn có điện trường tản làm tia bị lệch sớm hơn trước khi tới vạch $x = 1\text{ cm}$, hoặc bản thân góc nghiêng parabol tại gốc $x = 1\text{ cm}$ khác $0$.
3. **Đối chiếu số liệu:** Tại $U_p = 4{,}0\text{ kV}$, $k_E = 0{,}0484\text{ cm/cm}^2$ cho $E_{\text{đo}} = 77\,467\text{ V/m}$, cao hơn $E_{\text{lt}} = 54\,545\text{ V/m}$ ($+42{,}02\%$). Trong Bảng 1 mẫu tài liệu còn ghi $d = 50\text{ mm}$ (nhỏ hơn $55\text{ mm}$), làm $E_{\text{lt}}$ tăng khoảng $10\%$.
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu chọn gốc tọa độ hiệu dụng dịch lùi lại $1\text{ cm}$ (dùng $x_{\text{hd}} = x - 1\text{ cm}$), độ dốc $\frac{y}{x_{\text{hd}}^2}$ sẽ tăng thêm $25\%\text{–}35\%$ và khi đó phương trình chỉ phản ánh phần tích phân lực dọc quãng đường trong tụ chứ không phải điện trường đều lý tưởng.
5. **Bắt lỗi hay gặp:** Nghĩ rằng $E_{\text{đo}} > E_{\text{lt}}$ nghĩa là máy cao áp phát vượt áp ghi trên màn hình; thực chất điện áp nguồn đúng nhưng mô hình tụ phẳng dài vô hạn và mốc $x = 1\text{ cm}$ bị lệch hệ thống.

### Câu 2: Tại sao ở Đồ thị 3 không được fit đa thức bậc $2$ hay bậc $n$ trong Excel mà phải vẽ cung tròn?
1. **Chốt ý:** Vì trong từ trường đều thuần túy, lực Lorentz luôn vuông góc với vận tốc nên quỹ đạo bắt buộc là **cung tròn** bán kính $r = \frac{m v_0}{e B}$, không phải parabol.
2. **Giải thích vật lý:** Điện trường cho gia tốc $\vec{a}$ có phương cố định (parabol $y = k_E x^2$), còn từ trường cho gia tốc hướng tâm $|\vec{a}| = \frac{v_0^2}{r}$ có phương luôn quay theo tiếp tuyến quỹ đạo:
$$x^2 + (r - y)^2 = r^2 \Longrightarrow y = r - \sqrt{r^2 - x^2}$$
3. **Đối chiếu số liệu:** Chỉ khi $x \ll r$ mới khai triển xấp xỉ $y \approx \frac{x^2}{2r}$, nhưng tại $I = 0{,}25\text{ A}$ ($\bar{r} = 21{,}07\text{ cm}$) và $x = 9\text{ cm}$, sai khác giữa cung tròn ($y = 2{,}02\text{ cm}$) và $\frac{x^2}{2r}$ ($1{,}92\text{ cm}$) đã lộ rõ, chưa kể nếu fit đa thức tự do thì hệ số không mang ý nghĩa vật lý của bán kính cong $\bar{r}$.
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu đổi sang ống chùm tròn $360^\circ$ (ống khí hiếm loãng thấy trọn đường tròn đường kính $2r$), ta đo trực tiếp đường kính $2r$ sẽ loại bỏ hoàn toàn sai số chia cho $2y$ nhỏ ở $x = 2\text{ cm}$.
5. **Bắt lỗi hay gặp:** Bấm nút *Add Trendline → Polynomial* trong Excel cho nhanh khi vẽ Đồ thị 3 — lỗi này bị giảng viên gạch trực tiếp khi chấm báo cáo Bài 3.

### Câu 3: Vì sao ở $x = 2\text{ cm}$ ($I = 0{,}10\text{ A}$), bán kính $r$ tính ra tới $100{,}01\text{ cm}$ trong khi tại $x = 9\text{ cm}$ chỉ là $34{,}35\text{ cm}$? Có nên bỏ điểm $x = 2\text{ cm}$ không?
1. **Chốt ý:** Do công thức $r = \frac{x^2 + y^2}{2y}$ có $y$ ở mẫu số rất nhạy với sai số đọc tại $x$ nhỏ; tuy nhiên vẫn giữ bộ điểm chuẩn Bảng 3 theo quy trình lấy trung bình thống kê (trừ $x = 1\text{ cm}$ có $y = 0\text{ cm}$).
2. **Giải thích vật lý:** Sai số tuyệt đối khi nhìn vệt huỳnh quang dày $\sim 1\text{ mm}$ là $\Delta y \approx 0{,}01\text{–}0{,}05\text{ cm}$. Khi $y = 0{,}02\text{ cm}$ thì $\frac{\Delta r}{r} \approx \frac{\Delta y}{y} \ge 50\%$, khiến $r$ vọt lên $100{,}01\text{ cm}$. Ngược lại ở $x = 8\text{–}9\text{ cm}$, $y \approx 1\text{ cm}$ nên sai số tỉ đối nhỏ hơn $50$ lần.
3. **Đối chiếu số liệu:** Chính các điểm $x = 2\text{ cm}$ làm $\bar{r} = 48{,}13\text{ cm}$ lớn hơn giá trị vùng ổn định ($35\text{–}38\text{ cm}$), kéo $\frac{1}{\bar{r}^2}$ giảm và làm $\left(\frac{e}{m}\right)_1 = 1{,}52 \times 10^{11}\text{ C/kg}$ thấp hơn $1{,}7588 \times 10^{11}\text{ C/kg}$ ($-13{,}59\%$).
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu thay vì lấy trung bình cộng từng điểm $r_i$, ta hồi quy trực tiếp $x^2 + y^2 = 2\bar{r}\,y$ (hoặc khớp bình phương tối thiểu $(x_i, y_i)$ vào đường tròn đi qua gốc), trọng số tự nhiên sẽ dồn vào các điểm $x$ lớn có $y$ rõ nét, cho $\bar{r}$ gần $\sim 36\text{ cm}$ và $\left(\frac{e}{m}\right)_1$ sát $1{,}76 \times 10^{11}\text{ C/kg}$ hơn nhiều.
5. **Bắt lỗi hay gặp:** Điền $r = 0$ tại $x = 1\text{ cm}$ ($y = 0\text{ cm}$) vào cột tính trung bình `AVERAGE`, làm $\bar{r}$ sai lệch nghiêm trọng.

### Câu 4: Tại sao kết quả $\left(\frac{e}{m}\right)_2$ ở bộ lọc vận tốc lại lệch tới $-73{,}56\%$ ($4{,}65 \times 10^{10}\text{ C/kg}$)? Làm sao kiểm chứng nguyên nhân ngay trên số liệu đã đo?
1. **Chốt ý:** Vì $\left(\frac{e}{m}\right)_2 = \frac{k_v E^2}{2 C_B^2}$ phụ thuộc bình phương của $E$, nên sai lệch của $E_{\text{lt}}$ so với điện trường tác dụng thực $E_{\text{đo}}$ bị nhân đôi về bậc sai số, cộng thêm tung độ gốc hồi quy khác $0$ ($b = 0{,}1140\text{ kV}^{-1}$).
2. **Giải thích vật lý:** Để chùm tia đi thẳng ($y = 0\text{ cm}$), lực từ phải cân bằng **đúng trường thực** mà electron cảm nhận trên đường bay ($E_{\text{thực}}$), chứ không phải giá trị lý thuyết $E_{\text{lt}}$. Khi hiệu ứng rìa và độ rộng chùm làm $E_{\text{đo}} > E_{\text{lt}}$, thay $E_{\text{lt}}$ nhỏ hơn vào công thức bình phương sẽ dìm kết quả $\left(\frac{e}{m}\right)_2$ xuống rất thấp.
3. **Đối chiếu số liệu:** Dùng $E_{\text{lt}} = 54\,545{,}5\text{ V/m}$ cho $4{,}65 \times 10^{10}\text{ C/kg}$, nhưng nếu thay chính $E_{\text{đo}} = 77\,467\text{ V/m}$ đo từ Bảng 5 tại $U_p = 4{,}0\text{ kV}$ vào thì $\left(\frac{e}{m}\right)_2$ tăng ngay lên $9{,}38 \times 10^{10}\text{ C/kg}$ (tăng hơn gấp đôi, rút gần một nửa sai lệch). Ngoài ra cần chú ý lỗi quy đổi đơn vị trong nháp cũ ($10^{-3}$ chứ không phải $10^{-6}$).
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu dùng đồng thời nhiều mức $U_p$ khác nhau tại cùng $U_A$ và vẽ $E_{\text{thực}}$ theo $B = C_B I$ với hệ số $v_0 = \frac{E_{\text{thực}}}{B}$, hoặc tính $\left(\frac{e}{m}\right)_2 = \frac{E_{\text{đo}}^2}{2 U_A C_B^2 I^2}$ tại từng điểm cân bằng, độ tin cậy sẽ tăng hơn hồi quy $3$ điểm có điểm $0$ bị trôi.
5. **Bắt lỗi hay gặp:** Đổi nhầm $k_v$ từ $\text{kV}^{-1}/\text{A}^2$ sang $\text{V}^{-1}/\text{A}^2$ thành $10^{-6}$ làm đáp số nhảy vọt lên $10^{13}\text{ C/kg}$ mà không nhận ra thứ nguyên vô lý.

### Câu 5: Trong bộ lọc vận tốc, khi tăng $U_A$ từ $3{,}0\text{ kV}$ lên $5{,}0\text{ kV}$ (giữ nguyên $U_p = 4{,}0\text{ kV}$), dòng điện cân bằng $\bar{I}$ phải tăng hay giảm? Vì sao?
1. **Chốt ý:** $\bar{I}$ **giảm** khi tăng $U_A$.
2. **Giải thích vật lý:** Điều kiện đi thẳng là $v_0 = \frac{E}{B} = \frac{E}{C_B I}$. Khi tăng hiệu điện thế gia tốc $U_A$, vận tốc $v_0 = \sqrt{2\left(\frac{e}{m}\right)U_A}$ tăng lên; vì lực Lorentz $F_L = e v_0 B$ tăng tỉ lệ thuận với $v_0$ trong khi lực điện $e E$ giữ nguyên ($U_p$ không đổi), nên để giữ $F_L = F_{\text{đ}}$ ta bắt buộc phải **giảm $B$**, tức là **giảm $I$** theo quy luật $I \propto \frac{1}{\sqrt{U_A}}$.
3. **Đối chiếu số liệu:** Trong Bảng 4, khi $U_A$ tăng $3{,}0 \rightarrow 4{,}0 \rightarrow 5{,}0\text{ kV}$, dòng $\bar{I}$ giảm đúng xu hướng: $0{,}620 \rightarrow 0{,}470 \rightarrow 0{,}400\text{ A}$.
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu giữ $U_A$ cố định và tăng $U_p$, khi đó $v_0$ không đổi nhưng $E$ tăng, nên cần tăng $I$ tỉ lệ thuận với $U_p$ để giữ cân bằng.
5. **Bắt lỗi hay gặp:** Nhầm lẫn cho rằng hạt bay nhanh hơn thì cần từ trường lớn hơn để giữ nó thẳng; thực chất từ trường càng lớn càng bẻ cong hạt mạnh hơn.

### Câu 6: Nếu đảo cực hai đầu dây nối từ nguồn DC vào cặp cuộn Helmholtz (hoặc đấu hai cuộn ngược chiều nhau) thì trên màn huỳnh quang sẽ thấy gì?
1. **Chốt ý:** Nếu đảo cực cả hai cuộn cùng lúc, chùm tia trong thí nghiệm 2 sẽ cong ngược hướng ban đầu (lên trên thay vì xuống dưới hoặc ngược lại), còn trong bộ lọc vận tốc thì **không thể cân bằng về $y = 0\text{ cm}$** mà càng lệch mạnh hơn. Nếu hai cuộn đấu ngược chiều nhau, từ trường tâm triệt tiêu ($B \approx 0\text{ T}$), tia đi gần như thẳng.
2. **Giải thích vật lý:** Trong bộ lọc vận tốc, điều kiện cân bằng đòi hỏi $\vec{F}_L = -e\left(\vec{v}_0 \times \vec{B}\right)$ ngược chiều $\vec{F}_{\text{đ}} = -e\vec{E}$. Đổi chiều dòng cả hai cuộn làm $\vec{B} \to -\vec{B}$, khiến $\vec{F}_L$ quay $180^\circ$ và cộng hưởng cùng chiều với $\vec{F}_{\text{đ}}$, làm độ lệch tia tăng gấp đôi khi tăng $I$.
3. **Đối chiếu số liệu:** Tại $U_A = 4{,}0\text{ kV}$, $U_p = 4{,}0\text{ kV}$, nếu đúng cực thì tăng $I$ từ $0 \to 0{,}47\text{ A}$ tia sẽ hạ dần từ $y(7\text{ cm}) = 2{,}30\text{ cm}$ về $0{,}00\text{ cm}$; nếu ngược cực thì tia bị bẻ vọt ra ngoài màn hình trước $x = 5\text{ cm}$.
4. **Biến thể *"Nếu làm khác đi được không?"*:** Có thể giữ nguyên dây cuộn Helmholtz và đảo cực điện áp $U_p$ trên hai bản tụ — hiệu quả cân bằng hoàn toàn tương đương theo quy tắc bàn tay trái.
5. **Bắt lỗi hay gặp:** Vặn tăng mãi dòng $I$ khi thấy tia không chịu thẳng lại mà không kiểm tra chiều lực lệch đã đi đúng hướng về trục $y = 0\text{ cm}$ hay đang lệch xa thêm.

### Câu 7: Vì sao cặp cuộn Helmholtz lại phải đặt cách nhau một khoảng đúng bằng bán kính $R$ của cuộn dây?
1. **Chốt ý:** Khoảng cách $D = R$ là điều kiện hình học tối ưu (điều kiện Helmholtz) để triệt tiêu cả đạo hàm bậc $1$ và bậc $2$ của từ trường dọc trục tại trung điểm, tạo vùng từ trường đều rộng nhất xung quanh ống tia điện tử.
2. **Giải thích vật lý:** Dọc trục đối xứng $Oz$ qua tâm hai cuộn dây đồng trục cách nhau $2z_0$: tại $z = 0$, $B(z)$ đối xứng nên $\frac{dB}{dz}(0) = 0$. Chọn $2z_0 = R$ thì $\frac{d^2B}{dz^2}(0) = 0$ luôn (chỉ còn từ số hạng bậc $4$ trở đi), cho cảm ứng từ tâm:
$$B_0 = \mu_0 \left(\frac{4}{5}\right)^{\frac{3}{2}} \frac{N I}{R}$$
3. **Đối chiếu số liệu:** Với $N = 320$, $R = 0{,}067\text{ m}$ (số liệu chuẩn HUS), hệ số $\left(\frac{4}{5}\right)^{3/2} \approx 0{,}71554$ cho $C_B = 4{,}2945 \times 10^{-3}\text{ T/A}$. Nếu dùng $R = 0{,}0675\text{ m}$ trong Bảng 1 mẫu thì $C_B = 4{,}26 \times 10^{-3}\text{ T/A}$ (chênh $\sim 0{,}8\%$).
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu kéo hai cuộn xa nhau hơn ($D > R$), từ trường tại tâm sẽ bị lõm yếu ở giữa và mạnh ở hai bên gần mặt cuộn (phân bố yên ngựa), làm bán kính cong $r$ thay đổi theo $x$ và làm hỏng tính chất quỹ đạo tròn.
5. **Bắt lỗi hay gặp:** Nhầm công thức một cuộn dây tại tâm ($B = \frac{\mu_0 N I}{2R}$) hoặc quên nhân nhân tử $\left(\frac{4}{5}\right)^{3/2}$ cho hai cuộn dây đặt tại $\pm \frac{R}{2}$.
