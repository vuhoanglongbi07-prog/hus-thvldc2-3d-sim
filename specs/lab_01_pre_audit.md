# KIỂM TOÁN & ĐỐI CHIẾU CHÉO — BÀI 1: SÓNG DỪNG TRÊN DÂY LECHER (`lab_01`)

- **Sinh viên:** Vũ Hoàng Long — MSV: `25000741` — Ngành: Công Nghệ Bán Dẫn
- **Học phần:** Thực hành Vật lý đại cương 2 (`PHY2308 8`, Chiều T4) — **GV:** PGS.TS Trịnh Thị Loan
- **Nguồn khóa cứng số liệu gốc:** `Bài 1_THVLDC2.pdf`

---

## 1. Phân loại tài liệu trong folder `Bài 1`

| Tên file | Phân loại | Ghi chú sử dụng |
| :--- | :--- | :--- |
| `Bài 1_THVLDC2.pdf` | **Báo cáo thực hành của sinh viên** (9 trang) | Nguồn **khóa cứng** toàn bộ số liệu đo gốc (Bảng 2, Bảng 3), thông số sinh viên và cấu trúc bài làm hiện tại. |
| `bài 1.xlsx` | **Bảng tính Excel xử lý thử** (1 sheet, 2 biểu đồ) | Chứa bộ số liệu khác với PDF, bị bỏ trống `N=6`, đảo hàng Bảng 3 và tính sai trung bình. Chỉ dùng để đối chiếu và hỏi chốt. |
| `Bài 1-Sóng dừng trên dây lecher.pdf` | **Sách hướng dẫn thí nghiệm HUS** (7 trang ảnh chụp + ghi chú viết tay) | Chuẩn lý thuyết, bảng dụng cụ (Bảng 1), quy trình lắp đặt & đo đạc, quy ước ký hiệu và lưu ý của giảng viên trên lớp. |
| `[studocu.com] ... Nguyễn Trường Danh.pdf` | **Tài liệu tham khảo ngoài** (trang 2–8 là Bài 1) | Tham khảo cách đưa sai số hồi quy độ dốc (`Slope ± sai số chuẩn`) và cách lấy trung bình 2 trường hợp; **không** chép các lỗi đánh máy/tính sai trong tài liệu này. |

---

## 2. Sàng lọc & đối chiếu chéo (Báo cáo – Bảng số liệu – Sách hướng dẫn – Tham khảo)

### 2.1. Điểm đạt
- Bám đúng 2 trường hợp tạo sóng dừng chính (đầu cuối đoản mạch ở Bảng 2 và đầu cuối để hở ở Bảng 3), có ghi đầy đủ hai chiều dò $S_1$ (trái sang phải) và $S_2$ (phải sang trái) rồi lấy trung bình $\bar{S} = (S_1 + S_2)/2$.
- Biết dùng phương pháp **hồi quy tuyến tính $\bar{S}$ theo thứ tự nút $N$** để suy ra độ dốc $a \approx \lambda/4$, từ đó tính $\lambda = 4a$ và $v = \lambda f$ thay vì chỉ đo 1 khoảng $\lambda/2$ đơn lẻ.
- Hệ số xác định tuyến tính rất cao ($R^2 = 0{,}9997$ ở Bảng 2 và $R^2 = 0{,}9998$ ở Bảng 3); độ lệch so với bước sóng lý thuyết $\lambda_{\text{lt}} = c/f = 69{,}09\text{ cm}$ ở mức hợp lý ($5{,}45\%$ và $3{,}98\%$).
- Phần biện luận đã nêu được đúng 3 nguyên nhân vật lý thực tế: môi trường không khí có $\varepsilon > 1$, sai số ngẫu nhiên khi nhìn vùng đèn tắt bằng mắt thường, và điện dung ký sinh của cơ thể người thao tác.

### 2.2. Các điểm cần chỉnh & lỗi phải sửa ngay

1. **Lỗi chính tả, ký tự rác & cắt chữ tràn lề trong `Bài 1_THVLDC2.pdf`:**
   - Tiêu đề trang 1 viết sai dấu thành **`SÓNG ĐỨNG`** (đúng là **`SÓNG DỪNG`**); mục 1 viết **`dây Lêchr`** (đúng là **`dây Lecher`**).
   - Bảng 1 (trang 3–4) bị tràn lề phải mất chữ hàng loạt (`Số l...`, `tần s...`, `nguồn n...`, `dipole nh...`, `thanh truy...`, `tại các...`) và thiếu 2 cột `STT`, thiếu thông số `công suất tối đa 3 W` và `dài 2 m` của thước cuộn theo sách hướng dẫn.
   - Trang 7 có ký tự rác dính vào công thức: `a_2 = 16,331cm3.`, `a_3 = 16,585cm3.`, `v = λ · f25,`.
   - Trang 8 bị cắt mất phần đuôi kết quả ở lề phải: `2,835 × 1...` (thiếu `0^8 m/s`) và `2,879 × 10...` (thiếu `^8 m/s`).
   - Trang 9 cuối ý 2 bị dính số `7`: `chốt tọa độ s1, s2 7.`.
   - Phần **Nhận xét** trang 8 chỉ nhắc `Cả hai trường hợp đều có sai số nhỏ (5,45%)` mà bỏ quên con số `3,98%` của Bảng 3.

2. **Thiếu sót về cấu trúc so với sách hướng dẫn HUS:**
   - Thiếu toàn bộ mục **4.1 Sự dò tìm sóng dừng**, **4.2 Lắp đặt thí nghiệm** (những bước giáo viên rất hay hỏi khi vấn đáp như đặt chế độ CW, giữ cuộn cảm vuông góc với dây, không chạm dây).
   - Thiếu phần ghi nhận kết quả **Trường hợp 3 (4.3.3): Dây Lecher kết thúc với trở kháng sóng đặc trưng / điện trở thuần** (không xuất hiện sóng đứng, không tìm được nút dòng hay nút áp).
   - Dữ liệu gốc ghi bảng dấu chấm thập phân (`5.30`), còn phần tính toán lại dùng dấu phẩy (`16,331`), cần thống nhất dấu `,` theo chuẩn tiếng Việt.

3. **Thiếu phần tính sai số phép đo & chữ số có nghĩa chưa chuẩn:**
   - Báo cáo hiện tại mới tính độ lệch tương đối so với lý thuyết ($\varepsilon_2 = 5{,}45\%$, $\varepsilon_3 = 3{,}98\%$) mà **chưa tính sai số của đại lượng đo trực tiếp từ hồi quy** ($\Delta a = s_a$ hoặc $t_{0{,}95;4}\cdot s_a$, suy ra $\Delta\lambda = 4\Delta a$ và $\Delta v = f\Delta\lambda$).
   - Chữ số có nghĩa bị viết thừa quá mức: $\lambda_2 = 65{,}324\text{ cm} = 0{,}65324\text{ m}$ (5 chữ số có nghĩa, trong khi thước đo chia tới mm và độ lệch chuẩn $\Delta\lambda_2 \approx 0{,}6\text{ cm}$). Theo chuẩn quy tắc làm tròn sai số thực nghiệm:
     - Theo độ lệch chuẩn ($1\sigma$): $\lambda_2 = (65{,}3 \pm 0{,}6)\text{ cm}$, $v_2 = (2{,}83 \pm 0{,}02) \times 10^8\text{ m/s}$; $\lambda_3 = (66{,}3 \pm 0{,}4)\text{ cm}$, $v_3 = (2{,}88 \pm 0{,}02) \times 10^8\text{ m/s}$.
     - Theo khoảng tin cậy 95% ($t_{0{,}95;4} = 2{,}776$): $\lambda_2 = (65{,}3 \pm 1{,}6)\text{ cm}$, $v_2 = (2{,}83 \pm 0{,}07) \times 10^8\text{ m/s}$; $\lambda_3 = (66{,}3 \pm 1{,}2)\text{ cm}$, $v_3 = (2{,}88 \pm 0{,}05) \times 10^8\text{ m/s}$.
   - Lưu ý thêm trong bản báo cáo PDF: công thức $a_2 = 16{,}331\text{ cm}$ nhân 4 ra $65{,}324\text{ cm}$, còn tính chính xác không làm tròn trung gian từ bảng số liệu là $a_2 = 16{,}33143\text{ cm} \Rightarrow \lambda_2 = 65{,}3257\text{ cm}$. Giá trị $4{,}93\text{ cm}$ ở hàng $N=1$ Bảng 3 là $(0{,}00 + 9{,}85)/2 = 4{,}925\text{ cm}$ làm tròn lên 2 chữ số thập phân.

4. **Lỗi trong sách hướng dẫn HUS & tài liệu tham khảo (cần biết để tránh chép nhầm):**
   - **Sách hướng dẫn HUS:** Bảng 3 in nhầm lặp lại cột `Kiểu` y hệt Bảng 2 (`Nút dòng` ở $N=1$); thực tế với đầu cuối hở mạch, $N=1,3,5$ phải là **nút điện áp** và $N=2,4,6$ là **nút dòng điện** (đúng như phần ghi chú viết tay trong sách và báo cáo của bạn đã sửa đúng). Ngoài ra mục `4.3.1b` sách in nhầm *"dịch từ trái qua phải"* ở lần dò ngược (đúng phải là *"từ phải sang trái"*).
   - **File `bài 1.xlsx`:** Bỏ trống hàng $N=6$ nên công thức Excel tính `E15=0`, kéo `Delta S` xuống giá trị âm (`-55,95` và `-39,2`) làm trung bình sai hoàn toàn (`sai số 66,75%` và `67,98%`); đồng thời Bảng 3 trong Excel đang bị nhập chéo thứ tự giữa nút dòng và nút áp ở $N=1,2$ và $N=3,4$.
   - **File Studocu:** Đánh nhầm phương trình sóng phản xạ $U_2, I_2$ thành ký hiệu $U_1, I_1$; viết nhầm trung bình $\bar{\lambda} = (65{,}76 + 68{,}36)/2 = 67{,}6\text{ cm}$ (tính đúng là $67{,}06\text{ cm}$).

---

## 3. Hướng dẫn chỉnh sửa 2 đồ thị

Cả hai đồ thị trong `Bài 1_THVLDC2.pdf` đều cần chỉnh sửa các điểm sau (đã vẽ sẵn bản chuẩn trong file `specs/lab_01_bao_cao_hoan_chinh.html` để bạn đối chiếu hoặc cắt dán/in trực tiếp):

1. **Đồ thị Bảng 2 (Đầu cuối đoản mạch):**
   - **Lỗi hiện tại:** Excel đang chọn kiểu **nối các điểm đo bằng đoạn thẳng gấp khúc** (màu xanh liền) mà không tách biệt giữa *điểm thực nghiệm* và *đường hồi quy tuyến tính*.
   - **Cần sửa:** Chỉ hiển thị **6 điểm rời rạc** (marker tròn/vuông) cho số liệu đo $\bar{S}$, còn đường thẳng thể hiện sự phụ thuộc tuyến tính phải là **đường xu hướng hồi quy** (nét đứt mảnh) đi kèm phương trình `y = 16,331x - 9,227` và `R² = 0,9997`.
2. **Đồ thị Bảng 3 (Đầu cuối hở mạch):**
   - **Lỗi hiện tại:** Đã ẩn đường nối gấp khúc nhưng **thiếu chú giải (legend)** phân biệt điểm đo và đường hồi quy.
3. **Điểm chung cần sửa cho cả 2 đồ thị:**
   - **Trục tung:** Đang để `0.00` đến `100.00` (dư 2 chữ số `00` vô nghĩa và dùng dấu chấm). Đổi định dạng số thành số nguyên `0, 10, 20, ..., 100`.
   - **Nhãn trục & tiêu đề:** Đổi tên trục tung thành `Vị trí trung bình các nút S̄ (cm)` (gắn ký hiệu đại lượng rõ ràng), trục hoành thành `Thứ tự nút liên tiếp N`. Bỏ viết tắt `TH` trong tiêu đề thành `TRƯỜNG HỢP`, xóa khoảng trắng thừa trước dấu phẩy (`NÚT DÒNG, ĐIỆN ÁP`).
   - **Thống nhất dấu thập phân:** Đổi `16.331x - 9.2267` và `16.585x - 11.177` sang dấu phẩy tiếng Việt (`16,331x - 9,227`; `16,585x - 11,177`), thêm hộp chú giải ở góc trên bên trái.
   - **Gợi ý cộng điểm:** Nếu vẽ bằng Excel/Origin, có thể bật thanh sai số theo chiều dọc dựa trên nửa độ rộng vùng tối $\Delta S_{\text{tối}} = |S_2 - S_1|/2$ để giáo viên thấy rõ độ bất định của từng nút.

---

## 4. [HỎI XÁC NHẬN SỐ LIỆU]

Trong bản báo cáo hoàn chỉnh, toàn bộ số liệu gốc của `Bài 1_THVLDC2.pdf` đã được **khóa cứng giữ nguyên 100%**. Bạn chỉ cần chốt giúp 3 điểm sau trước khi chuyển sang bước chuẩn hóa cấu hình mô phỏng (`Khung 1`):

1. **Chốt bộ số liệu chính thức giữa PDF và Excel:**
   - `Bài 1_THVLDC2.pdf` và `bài 1.xlsx` đang chứa **hai bộ số liệu đo gốc khác hẳn nhau** (ví dụ Bảng 2 nút 1: PDF là `5,30 / 8,70` còn Excel là `0 / 8`). Hiện tôi giữ nguyên bộ số liệu trong `Bài 1_THVLDC2.pdf` vì đây là bản báo cáo đầy đủ có đủ 6 nút. **Bạn xác nhận dùng bộ số liệu của `Bài 1_THVLDC2.pdf` làm bộ chuẩn duy nhất nhé?**
2. **Kiểm tra dòng `N = 6` ở cả Bảng 2 và Bảng 3 (`S₁ = 88,20 cm`, `S₂ = 88,20 cm`):**
   - Thấy cả hai bảng đều có `S₁ = S₂ = 88,20 cm` trùng khít nhau tới từng phần trăm cm (thường đây là vị trí giới hạn đầu cuối thanh dây Lecher khi nhìn thấy điểm nút sát đầu cuối hoặc lấy cố định tọa độ cuối dây).
   - *Tham khảo nếu chỉ hồi quy 5 điểm đầu ($N = 1..5$):*
     - Bảng 2: $a_2 = 16{,}500\text{ cm} \Rightarrow \lambda_2 = 66{,}00\text{ cm}$ (lệch lý thuyết còn $4{,}47\%$, $R^2 = 0{,}9997$).
     - Bảng 3: $a_3 = 16{,}625\text{ cm} \Rightarrow \lambda_3 = 66{,}50\text{ cm}$ (lệch lý thuyết còn $3{,}75\%$, $R^2 = 0{,}9997$).
   - **Bạn xác nhận giữ nguyên 6 điểm (kể cả `N=6 = 88,20 cm`) theo đúng bảng đã ghi để đối chiếu với đồ thị 6 điểm trong PDF, hay muốn tách xử lý riêng 5 điểm đầu?**
3. **Kiểm tra dòng `N = 1` Bảng 3 (`S₁ = 0,00 cm`, `S₂ = 9,85 cm`, `S̄ = 4,93 cm`):**
   - Giá trị `0,00 cm` chạm đúng gốc thước (mép đầu dây), nên nửa vùng tối có thể bị hụt về phía trái gốc `0`. Ngoài ra $(0{,}00 + 9{,}85)/2 = 4{,}925\text{ cm}$ được bạn làm tròn thành `4,93 cm`. **Giữ nguyên `4,93 cm` theo bảng gốc chứ?**

---

## 5. Ôn thi vấn đáp bám sát phong cách giáo viên HUS (5 tầng)

### Tầng 1 — Sơ đồ mạch, cấu tạo & thao tác lắp đặt
- **Sơ đồ hệ đo:** Máy phát cao tần UHF ($f = 433{,}92\text{ MHz}$, công suất tối đa $3\text{ W}$, đặt chế độ sóng liên tục **CW**) phát ra sóng điện từ qua **vòng dipole ($Z = 200\text{ }\Omega$)**, ghép cảm ứng vào hai thanh dẫn song song nằm ngang gọi là **dây Lecher** (dài $\sim 88{,}2\text{ cm}$). Đầu cuối dây có 3 chế độ kết nối: (a) **cầu nối đoản mạch**, (b) **để hở**, (c) **mắc điện trở thuần bằng trở kháng sóng đặc trưng**.
- **Hai bộ dò trượt dọc dây:**
  - *Đầu dò dòng điện:* Gồm **cuộn cảm nhỏ mắc nối tiếp bóng đèn**, đặt **vuông góc** với mặt phẳng hai dây để móc từ thông biến thiên của dòng điện $\vec{B}$ sinh ra giữa hai thanh. Đèn sáng cực đại tại **bụng dòng**, tắt tại **nút dòng**.
  - *Đầu dò điện áp:* Gồm **hai chân cắm dẫn điện nối với bóng đèn**, trượt trực tiếp tiếp xúc lên hai thanh Lecher để đo hiệu điện thế $U$ giữa hai dây. Đèn sáng cực đại tại **bụng áp**, tắt tại **nút áp**.
- **Câu thầy cô hay hỏi ngay:** *"Tại sao đầu dò dòng dùng cuộn cảm không chạm dây, còn đầu dò áp phải dùng hai chân chạm vào hai dây?"* -> Vì dòng điện chạy dọc dây sinh ra **từ trường xoay chiều** xung quanh và giữa hai dây (dò bằng cảm ứng điện từ qua cuộn dây, không cần chạm mạch), còn điện áp là **hiệu điện thế giữa hai dây** tại cùng tọa độ $x$ nên phải nối song song hai chân qua hai dây để có dòng rẽ qua bóng đèn.

### Tầng 2 — Điều kiện vật lý & bản chất hiện tượng
- **Điều kiện để truyền sóng chuẩn trên dây Lecher:** Khoảng cách $b$ giữa hai dây phải rất nhỏ so với bước sóng ($b \ll \lambda$, ở đây $b \approx \text{vài cm} \ll \lambda \approx 69{,}1\text{ cm}$). Khi đó sóng truyền theo chế độ sóng ngang điện từ (TEM), vận tốc dọc dây $v = c/\sqrt{\varepsilon\mu} \approx c$ trong không khí.
- **Bẫy gốc tọa độ $x=0$ trong công thức sách hướng dẫn:** Trong công thức (2) và (3) ($U = -2U_0 \sin(kx)\cos(\omega t)$, $I = 2I_0 \cos(kx)\sin(\omega t)$), gốc $x=0$ được chọn tại **đầu cuối dây** (nơi phản xạ), với chiều $x$ hướng theo sóng tới nên tọa độ trên dây tính từ đầu cuối ngược về nguồn là $x \le 0$ ($x = 0, -\lambda/2, -\lambda\dots$).
- **Cơ chế phản xạ tại đầu cuối:**
  - *Đoản mạch:* Tại đầu nối chập, $U_{\text{cuối}} = 0$ nên sóng điện áp phản xạ **ngược pha $180^\circ$** với sóng tới $\Rightarrow$ tạo **nút áp** tại đầu cuối; còn dòng điện không bị chặn, sóng dòng phản xạ **cùng pha** $\Rightarrow$ tạo **bụng dòng** tại đầu cuối.
  - *Hở mạch:* Tại đầu hở, $I_{\text{cuối}} = 0$ nên sóng dòng phản xạ **ngược pha $180^\circ$** $\Rightarrow$ tạo **nút dòng** tại đầu cuối; còn sóng điện áp phản xạ **cùng pha** $\Rightarrow$ tạo **bụng áp** tại đầu cuối.
  - *Mắc điện trở thuần phối hợp trở kháng ($R = Z_0$):* Toàn bộ năng lượng sóng tới bị tiêu thụ trên điện trở, hệ số phản xạ $\Gamma = 0$, không có sóng phản xạ $\Rightarrow$ chỉ còn sóng chạy, **không hình thành sóng dừng** (độ sáng đèn gần như đều dọc dây, chỉ giảm nhẹ do suy hao).
- **Vì sao khoảng cách giữa nút dòng và nút áp kề nhau là $\lambda/4$?** Vì trên sóng dừng, thành phần điện áp và dòng điện **vuông pha nhau $\pi/2$** cả về không gian ($\sin kx$ và $\cos kx$) lẫn thời gian ($\cos \omega t$ và $\sin \omega t$). Khoảng cách hai nút cùng loại liên tiếp là $\lambda/2$, nên khoảng cách giữa nút dòng và nút áp liền kề bằng đúng nửa đoạn đó, tức $\lambda/4$.
- **So sánh nhanh Bảng 2 và Bảng 3:** Khi chuyển từ đầu cuối đoản mạch sang đầu cuối hở mạch, các vị trí nút dòng và nút áp **đổi chỗ cho nhau** (trên thực tế bảng đo của bạn thấy ngay: Bảng 2 có nút dòng ở $\sim 7\text{ cm}; 39{,}8\text{ cm}; 72{,}5\text{ cm}$, còn Bảng 3 ở các vị trí tương ứng $\sim 4{,}9\text{ cm}; 38{,}8\text{ cm}; 72{,}0\text{ cm}$ lại là nút áp).

### Tầng 3 — Giải thích đồ thị & tín hiệu thực nghiệm
- **Vì sao đồ thị $\bar{S}$ theo $N$ có dạng đường thẳng $S = aN + b$?** Do các nút (dòng và áp xen kẽ) phân bố cách đều nhau từng khoảng $\Delta S = \lambda/4$, nên tọa độ nút thứ $N$ có dạng $S_N = S_1 + (N - 1)\frac{\lambda}{4} = \frac{\lambda}{4}N + \left(S_1 - \frac{\lambda}{4}\right)$.
- **Ý nghĩa hệ số góc $a$ và tung độ gốc $b$:**
  - Hệ số góc $a = \lambda/4 \Rightarrow \lambda = 4a$.
  - Tung độ gốc $b = S_1 - \lambda/4$ mang giá trị âm (khoảng $-9{,}2\text{ cm}$ ở Bảng 2 và $-11{,}2\text{ cm}$ ở Bảng 3) là hoàn toàn bình thường, bởi $N$ được đánh số từ $1$ (không phải $0$) và gốc thước $s=0$ đặt tại đầu thước phía nguồn phát chứ không trùng vào vị trí nút lý thuyết nào.
- **Đặc điểm biên độ tín hiệu dọc dây:** Khi đi từ đầu cuối về phía nguồn (hoặc dọc dây), độ sáng của đèn ở các bụng liên tiếp có xu hướng **giảm nhẹ / thay đổi không hoàn toàn bằng nhau** do suy hao năng lượng trên điện trở kim loại của thanh dẫn (hiệu ứng bề mặt ở tần số cao $433{,}92\text{ MHz}$) và tổn hao bức xạ ra không gian, cộng thêm ảnh hưởng ghép trường gần máy phát.

### Tầng 4 — Câu hỏi biến thể (*"Nếu làm khác đi được không?"*)
1. ***"Tại sao không đo khoảng cách giữa 2 nút rồi nhân 2 cho nhanh, mà phải đo tới 6 nút và vẽ đồ thị hồi quy?"***
   - Trả lời: Vì mỗi lần xác định nút là ước lượng tâm vùng tối bằng mắt thường, sai số đọc dễ tới $\pm 0{,}5\text{ cm}$ đến $\pm 1\text{ cm}$. Nếu chỉ lấy hiệu 2 nút ($L = \lambda/2$), sai số $\sim 1\text{ cm}$ tương đương sai số tới $3\%$–$6\%$. Khi đo $N=6$ điểm trải dài $5$ khoảng $\lambda/4$ rồi hồi quy bình phương tối thiểu, mọi sai số ngẫu nhiên tại từng nút được bình quân hóa, đồng thời tận dụng cả nút dòng lẫn nút áp (tăng gấp đôi số điểm đo trên cùng chiều dài dây $88{,}2\text{ cm}$).
2. ***"Tại sao phải dò hai lần từ trái sang phải ($S_1$) rồi từ phải sang trái ($S_2$)?"***
   - Trả lời: Bóng đèn chỉ phát sáng khi dòng/áp vượt quá một **ngưỡng phát sáng (ngưỡng tắt)** nhất định. Vì thế quanh điểm nút thực (cường độ bằng 0) có một **vùng tối rộng vài centimet** (như số liệu đo: $S_2 - S_1 \approx 8\text{–}13\text{ cm}$). Nếu chỉ dò một chiều, ta luôn ghi nhầm *mép* của vùng tối thay vì *tâm* nút, gây ra sai số hệ thống dịch chuyển toàn bộ tọa độ. Dò từ hai phía để bắt hai biên vùng tắt $S_1, S_2$ rồi lấy trung bình $\bar{S} = (S_1 + S_2)/2$ giúp tìm đúng tâm đối xứng của nút.
3. ***"Chỉ dùng 1 đầu dò (ví dụ chỉ dùng đầu dò điện áp) để đo cả bước sóng $\lambda$ có được không?"***
   - Trả lời: **Được về mặt nguyên lý** (vì khoảng cách giữa hai nút áp liên tiếp là $\lambda/2$, hoặc từ nút áp đến bụng áp là $\lambda/4$). Tuy nhiên trên đoạn dây dài $88{,}2\text{ cm}$ với $\lambda/2 \approx 34{,}5\text{ cm}$, chỉ dùng nút áp chỉ bắt được 2 đến 3 điểm, không đủ số điểm để hồi quy chính xác. Ngoài ra mắt người phân biệt điểm *"đèn tối hẳn"* (nút) nhạy hơn nhiều so với điểm *"đèn sáng nhất"* (bụng, dễ bị bão hòa độ sáng). Do đó dùng xen kẽ cả nút dòng và nút áp vừa tăng số điểm gấp đôi (6 điểm), vừa luôn đo tại điểm tắt đèn sắc nét hơn.
4. ***"Nếu đầu cuối mắc một điện trở $R$ bất kỳ (không bằng trở kháng sóng đặc trưng $Z_0$, ví dụ $R \gg Z_0$ hoặc $R \ll Z_0$) thì sao?"***
   - Trả lời: Vẫn có phản xạ một phần ($\Gamma = \frac{R - Z_0}{R + Z_0} \neq 0$), khi đó trên dây là **sóng dừng một phần** (kết hợp sóng chạy và sóng đứng): đèn vẫn có chỗ sáng hơn và chỗ tối hơn, nhưng tại cực tiểu **đèn không tắt hẳn** như trường hợp đoản mạch hay hở mạch hoàn toàn.

### Tầng 5 — Sai số & Sự cố thực tế trên bàn thí nghiệm
- **Vì sao $\lambda_{\text{TN}}$ ($65{,}3\text{ cm}$ và $66{,}3\text{ cm}$) luôn hơi nhỏ hơn $\lambda_{\text{lt}}$ ($69{,}09\text{ cm}$)?**
  1. Sóng truyền trong không khí và gần các giá đỡ điện môi nhựa/gỗ có hằng số điện môi hiệu dụng $\varepsilon_{\text{eff}} > 1 \Rightarrow v = c/\sqrt{\varepsilon_{\text{eff}}} < c \Rightarrow \lambda = v/f < \lambda_{\text{lt}}$.
  2. Độ tự cảm/điện dung ký sinh ở hai đầu nối và vùng ghép gần đầu ra máy phát làm dịch pha nhẹ phân bố nút ở gần gốc $s=0$.
  3. Sự ghép tải của chính đầu dò (khi đặt cuộn cảm quá sát hoặc hai chân đầu dò áp chạm dây) làm thay đổi nhẹ phân bố điện trường/từ trường cục bộ.
- **Sự cố hay gặp & cách xử lý:**
  - *Đưa tay hoặc thước kim loại lại gần dây Lecher:* Tay người đóng vai trò như một bản tụ ký sinh nối đất, làm thay đổi điện dung phân bố dọc dây khiến vị trí tắt đèn nhảy lệch đột ngột hoặc đèn sụt sáng mạnh. **Xử lý:** Đứng lùi ra xa dây, chỉ cầm vào phần cách điện của đầu dò và không dùng thước kim loại áp sát dây khi đang đọc độ sáng đèn.
  - *Cuộn cảm đầu dò dòng chạm vào thanh Lecher hoặc xoay song song với mặt phẳng dây:* Gây chập/nhiễu tải hoặc mất từ thông xuyên qua cuộn dây nên đèn tắt hoàn toàn ở mọi nơi. **Xử lý:** Giữ cuộn cảm vuông góc với mặt phẳng hai dây, cách dây một khoảng đều nhỏ nhưng không chạm kim loại.
  - *Đèn không sáng ở bất kỳ đâu trên dây:* Kiểm tra nguồn $220\text{ V}$, công tắc nguồn UHF, chế độ **CW** (nếu để chế độ khác hoặc công suất về 0 sẽ không có sóng mang liên tục), và kiểm tra xem hai thanh dây Lecher có cắm chắc vào chốt `4 mm` trên ăng-ten đầu ra của máy phát hay chưa.

---

## 6. Gợi ý các điểm mấu chốt để dựng mô phỏng 3D & HUD (`Khung 1`–`Khung 2`)

- **Thiết bị & cổng kết nối cần dựng Procedural 3D:**
  1. **Máy phát UHF 433,92 MHz** trên đế trụ (công tắc nguồn, núm/công tắc chế độ `CW`, công suất tối đa `3 W`, cổng đầu ra ăng-ten `UHF_OUT`).
  2. **Vòng dipole ($Z = 200\text{ }\Omega$)** nối với chốt `4 mm` dẫn vào **2 thanh dây dẫn song song Lecher** nằm ngang dài `88,2 cm`, gắn thước đo cuộn dọc theo hệ dây (đọc tọa độ $s$ từ `0` đến `88,2 cm`).
  3. **Cụm đầu cuối dây Lecher** cho phép chuyển đổi trực tiếp 3 cấu hình: `Đoản mạch` (cắm cầu nối chập), `Hở mạch` (tháo cầu nối), `Trở kháng đặc trưng R = Z0` (cắm khối điện trở thuần).
  4. **Hai đầu dò trượt độc lập** (có thể bật/tắt hoặc chọn cầm từng đầu dò):
     - *Đầu dò dòng điện:* Cuộn cảm + bóng đèn nhỏ, có thanh chỉnh **góc nghiêng** ($\theta$ so với pháp tuyến mặt phẳng dây) và **khoảng cách $h$** tới dây.
     - *Đầu dò điện áp:* Đế trượt tiếp xúc 2 chân cắm lên hai thanh Lecher + bóng đèn chỉ thị.
- **Mô hình vật lý & hiển thị đèn trên HUD:**
  - Tại tọa độ $s \in [0; 88{,}2\text{ cm}]$: tính cường độ tương đối $|I(s)|$ và $|U(s)|$ theo công thức sóng dừng có suy hao nhẹ ($\alpha$) và hiệu ứng ngưỡng tắt đèn (khi cường độ nhỏ hơn ngưỡng sáng $I_{\text{th}}$ thì đèn tắt, tạo đúng **vùng tối rộng $\sim 8\text{–}10\text{ cm}$** giúp người học tập dò hai biên $S_1, S_2$ thay vì chỉ hiện 1 điểm toán học sắc nhọn!).
  - **Nút mô phỏng sự cố & nhiễu thực tế:**
    - *Nhiễu & sai số thực tế:* Thêm dao động ngưỡng sáng và hiệu ứng không khí $\varepsilon_{\text{eff}} > 1$ làm $\lambda_{\text{sim}}$ giảm nhẹ đúng như số liệu thực.
    - *Tạo sự cố trên lab:* (1) Bàn tay người tiến lại gần dây làm méo vùng tối và sụt sáng; (2) Cuộn cảm đặt sai góc (song song mặt phẳng dây) hoặc chạm dây; (3) Đầu cuối đang cắm điện trở $Z_0$ hoặc quên rút cầu nối khi đo bảng hở mạch.
- **2D HUD hỗ trợ thi vấn đáp:**
  - Bảng ghi tự động $(N, S_1, S_2, \bar{S})$, đồng hồ/thanh trạng thái độ sáng đèn tức thời theo vị trí con trượt $s$, đồ thị $\bar{S}(N)$ tự vẽ đường hồi quy và tính $\lambda, \Delta\lambda, v, \Delta v$, cùng tab 8 mục & hỏi đáp 5 tầng HUS.
