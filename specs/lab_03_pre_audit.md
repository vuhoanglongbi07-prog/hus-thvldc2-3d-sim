# KIỂM TOÁN, ĐỐI CHIẾU CHÉO & DỰ THẢO SỬA BÁO CÁO — BÀI 3: CHUYỂN ĐỘNG CỦA ĐIỆN TỬ TRONG ĐIỆN – TỪ TRƯỜNG, XÁC ĐỊNH $\frac{e}{m}$ (`lab_03`)

- **Sinh viên:** Vũ Hoàng Long — **MSV:** `25000741` — **Ngành:** Công Nghệ Bán Dẫn
- **Học phần:** Thực hành Vật lý đại cương 2 (`PHY2308 8`, Chiều T4) — **GV hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Định dạng chuẩn bản hoàn chỉnh sẽ xuất:** Phông chữ **Times New Roman, cỡ chữ 16**, dấu phẩy (`,`) cho phần thập phân.

---

## 1. Phân loại các file nguồn trong folder Bài 3

| Tên file | Phân loại | Ghi chú sử dụng |
| :--- | :--- | :--- |
| `Bài 3_THVL2.pdf` | **Báo cáo thực hành của sinh viên** (15 trang) | Chứa Bảng 2, Bảng 3, Bảng 4, Bảng 5, Bảng 6 và 5 ảnh đồ thị chèn sẵn. |
| `số liệu bài 3 chuẩn.xlsx` | **Bảng tính Excel xử lý chuẩn** (`Số Liệu Bài 3`, 5 biểu đồ Scatter) | Trùng Bảng 2 với PDF, nhưng chứa bộ số liệu Bảng 3 & Bảng 4 khớp trực tiếp với 5 ảnh đồ thị trong PDF và cho kết quả $e/m$ sát lý thuyết hơn hẳn. |
| `Bài 3 _Chuyển động của điện từ trong điện - từ trường xác định e_m.pdf` | **Sách hướng dẫn thí nghiệm HUS** (trang 16–26, kèm ghi chú viết tay) | Chuẩn lý thuyết, sơ đồ mạch Hình 1–5, quy trình đo an toàn cao áp và ghi chú viết tay quan trọng trang 17: *"Fit đường tròn không được fit theo hàm bậc n"*. |
| `Screenshot 2026-11-27 211833.png` | **Ảnh chụp bàn thí nghiệm thực tế Bài 3** | Chuẩn bố cục 3D: 2 nguồn cao áp LEYBOLD 10 kV xếp chồng (LED đỏ `5.0 kV` trên, `4.0 kV` dưới) bên trái; ống Thomson tia xanh lá + cặp cuộn Helmholtz dây đồng đỏ (320 vòng, 2 A) trên đế trụ trắng LEYBOLD ở giữa; nguồn thấp áp DC LEYBOLD (LED xanh dương `05.3 V` / `0.41 A`) bên phải. |
| `[studocu.com] ... Nguyễn Trường Danh.pdf` | **Tài liệu tham khảo ngoài** | Chỉ dùng tham khảo cách trình bày nhận xét; không chép số liệu hoặc lỗi của tài liệu ngoài. |

---

## 2. Sàng lọc & đối chiếu chéo (Báo cáo – Excel – Sách HUS – Ảnh thực tế)

### 2.1. Các phát hiện nghiêm trọng bắt buộc sửa

1. **Mâu thuẫn giữa bảng số liệu trong `Bài 3_THVL2.pdf` và `số liệu bài 3 chuẩn.xlsx` (kèm chính ảnh đồ thị trong PDF):**
   - **Bảng 2 & Bảng 5 (Điện trường, $U_A = 4{,}0\text{ kV}$):** Số liệu $y(x)$ trong PDF và Excel giống nhau $100\%$, nhưng Bảng 5 trong PDF ghi độ dốc $k_E = 0{,}0258;\ 0{,}0385;\ 0{,}0482;\ 0{,}0551\text{ cm/cm}^2$, trong khi ảnh đồ thị trang 8 (xuất từ Excel) lại hiển thị độ dốc đúng từ hàm `SLOPE` là $0{,}0263;\ 0{,}0390;\ 0{,}0484;\ 0{,}0557\text{ cm/cm}^2$.
   - **Bảng 3 & Bảng 6 (Từ trường, $U_A = 4{,}0\text{ kV}$, $U_p = 0\text{ V}$):**
     - Trong PDF: ghi $y$ lớn hơn (ví dụ tại $I = 0{,}10\text{ A}, x = 2\text{ cm}$ ghi $y = 0{,}15\text{ cm}$), ra $\bar{r} = 26{,}82;\ 21{,}38;\ 16{,}91;\ 13{,}14\text{ cm}$, độ dốc $k_r = 839{,}78\text{ m}^{-2}/\text{A}^2 \Longrightarrow \left(\frac{e}{m}\right)_1 = 3{,}64 \times 10^{11}\text{ C/kg}$ (lệch $+107{,}11\%$ so với $1{,}7588 \times 10^{11}\text{ C/kg}$).
     - Trong `số liệu bài 3 chuẩn.xlsx` **và chính 2 ảnh đồ thị trang 10–11 của PDF**: dùng bộ số đo $y$ nhỏ hơn (tại $x = 2\text{ cm}$ là $0{,}02;\ 0{,}03;\ 0{,}04;\ 0{,}05\text{ cm}$), ra $\bar{r} = 48{,}13;\ 37{,}02;\ 27{,}57;\ 21{,}07\text{ cm}$, độ dốc $k_r = 350{,}37\text{ m}^{-2}/\text{A}^2 \Longrightarrow \left(\frac{e}{m}\right)_1 = 1{,}52 \times 10^{11}\text{ C/kg}$ (**chỉ lệch $-13{,}59\%$**).
     - **Lưu ý thêm khi tính $\bar{r}$ ở Bảng 6 trong Excel:** Hàng $x = 1\text{ cm}$ có $y = 0\text{ cm}$ nên công thức $r = \frac{x^2+y^2}{2y}$ bị chia $0$ (`#DIV/0!` bị `IFERROR` chuyển thành rỗng `""`), `AVERAGE` tự động bỏ qua $x = 1\text{ cm}$ và lấy trung bình trên $8$ điểm ($x = 2\text{–}9\text{ cm}$). Tuy nhiên tại $x = 2\text{ cm}$, chỉ cần đọc lệch $0{,}01\text{ cm}$ quanh $y \approx 0{,}02\text{ cm}$ làm $r$ vọt lên $100{,}01\text{ cm}$ (vì $r$ rất nhạy khi $y$ nhỏ). Cần giải thích rõ điều này khi vấn đáp.
   - **Bảng 4 (Bộ lọc vận tốc, $U_p = 4{,}0\text{ kV}$):**
     - Trong PDF: ghi $I$ là $(0{,}59;\ 0{,}60;\ 0{,}58)\text{ A}$, $(0{,}44;\ 0{,}45;\ 0{,}45)\text{ A}$, $(0{,}38;\ 0{,}39;\ 0{,}38)\text{ A}$ $\Longrightarrow \bar{I} = 0{,}590;\ 0{,}447;\ 0{,}383\text{ A}$ ($k_v = 0{,}6406\text{ kV}^{-1}/\text{A}^2 \Longrightarrow \left(\frac{e}{m}\right)_2 = 5{,}17 \times 10^{10}\text{ C/kg}$ với $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$).
     - Trong `số liệu bài 3 chuẩn.xlsx` **và chính ảnh đồ thị trang 12 của PDF**: ghi $I$ là $(0{,}62;\ 0{,}62;\ 0{,}62)\text{ A}$, $(0{,}46;\ 0{,}47;\ 0{,}48)\text{ A}$, $(0{,}40;\ 0{,}40;\ 0{,}40)\text{ A}$ $\Longrightarrow \bar{I} = 0{,}620;\ 0{,}470;\ 0{,}400\text{ A}$ ($k_v = 0{,}5766\text{ kV}^{-1}/\text{A}^2 \Longrightarrow \left(\frac{e}{m}\right)_2 = 4{,}65 \times 10^{10}\text{ C/kg}$).

2. **Lỗi tính nhầm bậc lũy thừa $10^3$ (sai $1000$ lần) & dùng tiếng Anh trong `Bài 3_THVL2.pdf`:**
   - **Trang 12:** Thay số:
     $$\frac{2 \times 4\,000 \times 839{,}78}{\left(4{,}295 \times 10^{-3}\right)^2} \approx 3{,}64 \times 10^{11}\text{ C/kg}$$
     nhưng báo cáo viết nhầm thành $3{,}64 \times 10^{14}\text{ C/kg}$ (sai $1000$ lần).
   - **Trang 13:** Đồ thị Excel có $k_v = 0{,}5766\text{ kV}^{-1}/\text{A}^2$; khi đổi từ $\text{kV}^{-1}$ sang $\text{V}^{-1}$ phải chia $1000$ thành $5{,}766 \times 10^{-4}\text{ V}^{-1}/\text{A}^2$, nhưng báo cáo đổi nhầm thành $5{,}766 \times 10^{-6}\text{ V}^{-1}/\text{A}^2$ rồi ra nhầm $4{,}65 \times 10^{13}\text{ C/kg}$ (đúng theo $5{,}766 \times 10^{-4}\text{ V}^{-1}/\text{A}^2$ phải là $4{,}65 \times 10^{10}\text{ C/kg}$).
   - **Trang 14 (Bảng tổng hợp):** Cột sai số ghi tiếng Anh (*"High ..."* và *"Moderate ..."*) thay vì con số $\%$ và thuật ngữ tiếng Việt **"sai số"**.

3. **Lỗi fit sai mô hình ở Đồ thị 3 (trang 10 PDF) theo đúng ghi chú của giảng viên:**
   - Trên trang 17 sách HUS có ghi tay rõ ràng: ***"Fit đường tròn không được fit theo hàm bậc $n$"***.
   - Đồ thị trang 10 trong báo cáo hiện đang dùng `Poly. (bậc 2)` ($y = 0{,}0181\,x^2 - 0{,}0305\,x + 0{,}011$, $R^2 = 1$) để fit cung tròn, đồng thời phần chú giải bị lặp thừa $2$ dòng `Poly. (I = 0,15 A)`.
   - **Sửa chuẩn:** Bỏ fit đa thức bậc $2$; vẽ điểm đo rời $(x, y)$ kèm **đường cung tròn lý thuyết** $y = \bar{r} - \sqrt{\bar{r}^2 - x^2}$ ứng với $\bar{r}$ đã tính cho từng mức dòng $I$.

4. **Lỗi chính tả, footnote rác, lặp bảng & thiếu quy trình an toàn trong `Bài 3_THVL2.pdf`:**
   - Trang 1: Tiêu đề viết nhầm **`ĐIỆN TỪ`** (đúng là **`ĐIỆN TỬ`** — chùm electron).
   - Trang 2–3: Dính số chú thích rác ở cuối câu (`phẳng1.`, `Helmholtz1.`, `tốc1.`, `giá đỡ2`, `2A)2`, `50mm)2`, `6,3VAC)2`, `5A)2`, `10`...).
   - Trang 4–5: Bảng 5 bị cắt mất phần đuôi nhãn ở lề trái (`(cm/c...`, `(V/m...`).
   - Trang 5–6 và 13–14: Lặp Bảng 6 tới hai lần không cần thiết.
   - Trang 8 & 12: Xuất hiện dấu chấm đầu dòng rỗng thừa dưới công thức.
   - **Thiếu toàn bộ phần lắp đặt mạch an toàn** (nối đất cực dương nguồn $U_A$, nối đất chốt giữa nguồn $U_p$, điện trở bảo vệ $100\text{ k}\Omega$ giữa $F_1$ và $C$, luôn vặn $U_p, U_A, I$ về $0$ trước khi tắt nguồn để bảo vệ đèn catốt nóng và ống thủy tinh mỏng Thomson).
   - **Điểm cần nắm khi giải thích sai số lớn ở phần Điện trường & Bộ lọc vận tốc:**
     - Chùm tia trên lưới huỳnh quang bắt đầu chịu tác dụng điện trường sau khe hẹp quanh vạch $x = 1\text{ cm}$ ($y(1) = 0\text{ cm}$), nên nếu hồi quy trực tiếp $y$ theo $x^2$ sẽ có hệ số tự do âm $b \approx -0{,}05\text{ cm}$, còn nếu dời gốc $x_{\text{hd}} = x - 1\text{ cm}$ độ dốc $k_E$ tăng thêm $\sim 25\%\text{–}35\%$.
     - Khi tính điện trường $E$ trong bộ lọc vận tốc: nếu dùng $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d} = 54\,545\text{ V/m}$ thì $\left(\frac{e}{m}\right)_2 \approx 4{,}65 \times 10^{10}\text{ C/kg}$ (thấp hơn lý thuyết $73{,}56\%$), còn nếu thay bằng giá trị $E_{\text{đo}} \approx 77\,467\text{ V/m}$ đo trực tiếp ở Bảng 5 tại $U_p = 4{,}0\text{ kV}$ thì:
       $$\left(\frac{e}{m}\right)_{2,\text{ đ/c}} = \frac{(77\,467)^2 \times 5{,}766 \times 10^{-4}}{2 \times (0{,}0042945)^2} \approx 9{,}38 \times 10^{10}\text{ C/kg}$$
       (gần bậc $10^{11}\text{ C/kg}$ hơn hẳn — rất đáng nêu trong phần biện luận vấn đáp).

5. **Lưu ý độ lệch nhỏ giữa các trang trong sách hướng dẫn HUS:**
   - Trang 18 sách HUS ghi $d = 5{,}5\text{ cm}$ ($0{,}055\text{ m}$), còn Bảng 1 trang 21 ghi *"Khoảng cách giữa các bản tụ $50\text{ mm}$"*.
   - Trang 19 ghi bán kính Helmholtz $R = 6{,}7\text{ cm}$, còn Bảng 1 trang 21 ghi đường kính $13{,}5\text{ cm}$ ($R = 6{,}75\text{ cm}$).
   - Bản Excel và báo cáo hiện dùng $d = 0{,}055\text{ m}$, $R = 0{,}067\text{ m}$ ($C_B = 4{,}2945 \times 10^{-3}\text{ T/A}$).

---

## 3. Điểm cần chỉnh trên 5 đồ thị (trong Excel & PDF)

1. **Đồ thị 1 ($y$ theo $x$ trong điện trường):** Bỏ các đường nối đa thức tự động trùng tên `Poly.`, chỉ giữ $4$ đường parabol $y = k_E x^2$ (hoặc nối trơn theo dữ liệu) + chú giải gọn, thống nhất dấu phẩy thập phân.
2. **Đồ thị 2 ($y$ theo $x^2$ trong điện trường):** Đồng bộ các phương trình trên hình ($k_E = 0{,}0263;\ 0{,}0390;\ 0{,}0484;\ 0{,}0557\text{ cm/cm}^2$) khớp với Bảng 5, thêm $R^2$ và chú giải rõ $4$ mức $U_p$.
3. **Đồ thị 3 ($y$ theo $x$ trong từ trường — BẮT BUỘC SỬA):** Xóa toàn bộ đường fit đa thức bậc $2$ (`Poly.`) và dòng chú giải bị lặp `Poly. (I = 0,15 A)`; thay bằng **$4$ đường cung tròn lý thuyết** $y = \bar{r} - \sqrt{\bar{r}^2 - x^2}$ ứng với $\bar{r}$ đã tính ở Bảng 6.
4. **Đồ thị 4 ($\frac{1}{\bar{r}^2}$ theo $I^2$):** Sửa tên trục chuẩn ký hiệu ($I^2\ (\text{A}^2)$ và $\frac{1}{\bar{r}^2}\ (\text{m}^{-2})$), dùng dấu phẩy thập phân, cập nhật đúng số liệu Bảng 6 sau khi chốt bộ Excel hay PDF.
5. **Đồ thị 5 ($\frac{1}{U_A}$ theo $\bar{I}^2$):** Chú thích rõ trục tung đơn vị $\text{kV}^{-1}$ để không đổi nhầm bậc lũy thừa $10^{-6}$ như bản cũ (độ dốc $\text{kV}^{-1}/\text{A}^2$ chia $1000$ mới thành $\text{V}^{-1}/\text{A}^2$).

---

## 4. [HỎI XÁC NHẬN SỐ LIỆU]

1. **Chọn bộ số liệu gốc cho Bảng 3 (Từ trường) và Bảng 4 (Bộ lọc vận tốc) — mâu thuẫn giữa PDF và Excel:**
   - Trong cùng bộ tài liệu của bạn đang tồn tại $2$ bản:
     - **Phương án A (Khuyến nghị):** Khóa cứng theo file **`số liệu bài 3 chuẩn.xlsx`** (khớp $100\%$ với $3$ ảnh đồ thị trang 10, 11, 12 trong `Bài 3_THVL2.pdf`, cho $\left(\frac{e}{m}\right)_1 = 1{,}52 \times 10^{11}\text{ C/kg}$ lệch lý thuyết chỉ **$-13{,}59\%$**, và $\left(\frac{e}{m}\right)_2 = 4{,}65 \times 10^{10}\text{ C/kg}$), đồng thời chú thích ngắn phần chênh lệch với bản bảng trong PDF cũ.
     - **Phương án B:** Khóa cứng theo các bảng số trong **`Bài 3_THVL2.pdf`** (Bảng 3 cho $\frac{e}{m} = 3{,}64 \times 10^{11}\text{ C/kg}$, lệch **$+107{,}11\%$**; Bảng 4 cho $5{,}17 \times 10^{10}\text{ C/kg}$), và vẽ lại toàn bộ $3$ đồ thị cho khớp với bảng PDF.
   - Bạn chốt chọn **Phương án A (Excel chuẩn)** hay **Phương án B (bảng PDF)**?

2. **Đồng bộ Bảng 5 (độ dốc $k_E$ phần Điện trường):**
   - Số liệu đo gốc Bảng 2 giống nhau $100\%$ ở cả PDF và Excel, nhưng Bảng 5 trong PDF đang gõ độ dốc lệch vài chữ số cuối ($0{,}0258;\ 0{,}0385;\ 0{,}0482;\ 0{,}0551\text{ cm/cm}^2$) so với hàm `SLOPE` đúng trên đồ thị ($0{,}0263;\ 0{,}0390;\ 0{,}0484;\ 0{,}0557\text{ cm/cm}^2$).
   - Đồng ý giữ nguyên $100\%$ số đo gốc Bảng 2 và cập nhật Bảng 5 theo kết quả tính `SLOPE` chính xác ($0{,}0263;\ 0{,}0390;\ 0{,}0484;\ 0{,}0557\text{ cm/cm}^2$) để khớp tuyệt đối với Đồ thị 2 không?

3. **Hằng số thiết bị ($d = 5{,}5\text{ cm}$, $R = 6{,}7\text{ cm}$, hệ số $0{,}75$):**
   - Sách HUS ghi trong công thức là $d = 5{,}5\text{ cm}$, $R = 6{,}7\text{ cm}$, $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$ (nhưng Bảng 1 lại ghi $50\text{ mm}$ và đường kính $13{,}5\text{ cm}$).
   - Đồng ý giữ chuẩn tính toán theo công thức sách HUS & Excel ($d = 0{,}055\text{ m}$, $R = 0{,}067\text{ m}$, $C_B = 4{,}2945 \times 10^{-3}\text{ T/A}$, $E_{\text{lt}} = 0{,}75\,\frac{U_p}{d}$) và chỉ ghi chú đối chiếu Bảng 1 + phép tính đối chiếu dùng $E_{\text{đo}}$ ở mục Biện luận?

---

## 5. Ghi chú bám ảnh thực tế cho mô phỏng 3D Bài 3 (`Screenshot 2026-11-27 211833.png`)
- **Trái bàn:** Hai bộ **nguồn cao áp LEYBOLD 10 kV** xếp chồng đứng lên nhau; bộ trên hiển thị LED đỏ **`5.0 kV`** (cấp $U_p$ hoặc $U_A$), bộ dưới hiển thị LED đỏ **`4.0 kV`**, mỗi bộ có công tắc nguồn cam góc trên trái, núm xoay chỉnh điện áp góc trên phải và các giắc cắm 4 mm đỏ/xanh/đen an toàn phía dưới.
- **Giữa bàn:** Đế chân chữ nhật trắng LEYBOLD đỡ **ống phát xạ tia điện tử Thomson** (bầu thủy tinh nằm ngang có lưới chia tọa độ `x, y` và chùm tia huỳnh quang **màu xanh lá** uốn cong bên trong, nối với hộp trụ ngang màu xám nhạt đỡ cổ ống trên trụ đứng trắng) và **cặp cuộn Helmholtz** 320 vòng dây đồng đỏ (`2A`) đặt kẹp đối xứng hai bên bầu ống Thomson, có đầu cắm điện áp bản tụ đỏ phía trên và cụm chốt nối cuộn Helmholtz đen/xanh phía dưới.
- **Phải bàn:** Bộ **nguồn cấp thấp áp DC LEYBOLD** có quai xách kim loại trên nóc, hai màn LED xanh dương hiển thị điện áp & dòng điện (`05.3 V` / `0.41 A`), 4 núm vặn chỉnh thô/tinh (`Coarse/Fine`) và cặp chốt xuất đỏ/xanh ở góc dưới phải cấp dòng cho cặp cuộn Helmholtz (kèm 2 dây nguồn đốt nóng catốt đen cắm vào đuôi ống Thomson).
- **Mép trước bàn:** Thước nhựa trong suốt dài đặt ở góc dưới trái để đối chiếu.
