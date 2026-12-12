# Kiểm định số liệu & Ôn tập vấn đáp HUS — Bài 9: Đo trở kháng bằng dao động ký (`lab_09`)

> **Quy chuẩn dự án:** Times New Roman, cỡ chữ 16 • Công thức LaTeX chuẩn sách in • Khóa cứng số liệu gốc theo `Bang_So_Lieu_Bai_9 chuẩn.xlsx` • Văn phong tự nhiên như sinh viên làm thực hành thật.

---

## 1. Kết quả kiểm định số liệu gốc (Đã khóa 100% theo Excel)

- **Bảng 2 ($R$, $f = 1015\text{ Hz}$, $n = 20$):** $R = 1017{,}35 \pm 14{,}26\ \Omega$, $R^2 = 0{,}99648$. Giữ nguyên ô $1{,}111\text{ V}$ tại $200\ \Omega$ và mốc $1100\ \Omega$ ($\bar{U}_{x0} = 3{,}433\text{ V}$) theo sổ đo gốc.
- **Bảng 3 ($C$, $f = 100\text{ Hz}$, $n = 7$):** $C = 0{,}380 \pm 0{,}010\ \mu\text{F}$, $R^2 = 0{,}99681$. Giữ nguyên 7 điểm gốc ($1000\text{–}7000\ \Omega$), không bịa thêm 2 hàng trống $8000\ \Omega, 9000\ \Omega$ do trên $7000\ \Omega$ elip dẹt mạnh làm tăng sai số đọc.
- **Bảng 4 & Bảng 5 ($L_1, L_2$, $f = 2000\text{ Hz}$, $n = 9$):**
  $$L_1 = 19{,}68 \pm 0{,}54\text{ mH}\ (R^2 = 0{,}99469), \qquad L_2 = 21{,}33 \pm 0{,}45\text{ mH}\ (R^2 = 0{,}99694)$$
- **Bảng 6 & Bảng 7 ($L_+, L_-$ và hỗ cảm $M$, $f = 2000\text{ Hz}$, $n = 9$):**
  $$L_+ = 21{,}65 \pm 0{,}21\text{ mH}\ (R^2 = 0{,}99931), \qquad L_- = 60{,}38 \pm 0{,}61\text{ mH}\ (R^2 = 0{,}99928)$$
  $$M = \frac{L_+ - L_-}{4} = -9{,}68 \pm 0{,}16\text{ mH} \implies |M| = 9{,}68 \pm 0{,}16\text{ mH}, \qquad k = \frac{|M|}{\sqrt{L_1 L_2}} \approx 0{,}473$$
- **Kiểm chứng tự nhất quán:** $L_1 + L_2 = 41{,}01\text{ mH} \approx \frac{L_+ + L_-}{2} = 41{,}02\text{ mH}$.

---

## 2. Bộ 7 câu hỏi luyện thi vấn đáp HUS (Chuẩn 5 tầng)

### Câu 1: Vì sao trong sơ đồ đo trở kháng chế độ `X–Y` lại phải nối điểm mát chung `GND` của `CH1` và `CH2` vào đúng nút giữa $R_x$ và phần tử cần đo $Z$?
1. **Kết luận trực tiếp:** Để đo đồng thời hai hiệu điện thế $u_{R_x}$ và $u_Z$ trên hai phần tử mắc nối tiếp mà không làm chập mạch một trong hai phần tử.
2. **Cơ sở kỹ thuật:** Vỏ BNC ngoài của `CH1` và `CH2` trên dao động ký `OS-5030` được nối thông nhau ở bên trong máy (`GND` chung).
3. **Hệ quả:** Khi nối vỏ mát chung vào nút giữa $R_x\text{–}Z$, lõi `CH1` đo điện áp trên $R_x$ (cùng pha với $i$, ngược dấu quy ước) và lõi `CH2` đo điện áp trên $Z$.
4. **Lưu ý nguồn phát:** Máy phát hàm `EZ FG-7002C` cấp vào hai đầu ngoài $R_x\text{–}Z$ (cần đảm bảo không nối trùng mát nguồn vào đầu kia của $Z$ làm chập mạch).
5. **Mẹo ghi nhớ:** "Muốn đo áp hai linh kiện nối tiếp cùng lúc bằng 2 kênh dao động ký, luôn kẹp dây đen chung vào nút giữa hai linh kiện".

### Câu 2: Làm thế nào phân biệt ngay trên màn hình `X–Y` đâu là điện trở thuần $R$, đâu là tụ điện $C$, và đâu là cuộn cảm thực tế $L$?
1. **Điện trở thuần $R$:** $u_{R_x}$ và $u_R$ cùng pha ($\varphi = 0^\circ$) nên quỹ đạo trên màn `X–Y` là một **đoạn thẳng nghiêng** (góc $45^\circ$ khi $R_x = R$ và hai kênh cùng thang `VOLTS/DIV`).
2. **Tụ điện $C$:** $u_C$ trễ pha $90^\circ$ so với dòng điện ($u_{R_x}$) và tổn hao gần như bằng 0 nên trên màn hiện **hình elip thẳng đứng** (hai trục chính song song trục tọa độ `Ox, Oy`; khi $R_x = Z_C$ elip trở thành đường tròn).
3. **Cuộn cảm thực tế $L$:** Do cuộn dây đồng luôn có điện trở thuần dây quấn $r_L \ne 0$, góc lệch pha $\varphi = \arctan\left(\frac{\omega L}{r_L}\right) < 90^\circ$, nên hình elip trên màn `X–Y` **hơi bị nghiêng trục** so với tụ điện $C$.

### Câu 3: Tại sao khi đo tụ điện $C$ lại chọn tần số thấp $f = 100\text{ Hz}$ (và $R_x$ tới $7000\ \Omega$), còn khi đo cuộn cảm $L_1, L_2$ lại chọn tần số cao $f = 2000\text{ Hz}$ (và $R_x$ chỉ $100\text{–}900\ \Omega$)?
1. **Nguyên tắc chọn tần số:** Để phép đo tỉ số $\frac{U_{x0}}{U_{y0}}$ có sai số nhỏ nhất, giá trị trở kháng cần đo $Z$ phải **cùng bậc độ lớn** với dải điện trở mẫu $R_x$ (tốt nhất để $\frac{U_{x0}}{U_{y0}} \in [0{,}2;\, 3{,}5]$).
2. **Với tụ điện $C \approx 0{,}380\ \mu\text{F}$:** Ở $f = 100\text{ Hz}$, dung kháng $Z_C = \frac{1}{2\pi \cdot 100 \cdot 0{,}380\times 10^{-6}} \approx 4188\ \Omega$, nằm gọn giữa dải $R_x = 1000\text{–}7000\ \Omega$. Nếu dùng $2000\text{ Hz}$, $Z_C$ tụt xuống chỉ còn $\sim 209\ \Omega$ quá nhỏ.
3. **Với cuộn cảm $L \approx 20\text{ mH}$:** Ở $f = 2000\text{ Hz}$, cảm kháng $Z_L = 2\pi \cdot 2000 \cdot 0{,}020 \approx 251\ \Omega$, rất khớp với dải $R_x = 100\text{–}900\ \Omega$ (đồng thời làm tỉ số $\omega L / r_L$ lớn hơn hẳn để giảm ảnh hưởng của điện trở thuần $r_L$).

### Câu 4: Tại sao kết quả đo $M = \frac{L_+ - L_-}{4} = -9{,}68\text{ mH}$ lại mang dấu âm? Như vậy phép đo có bị sai không?
1. **Kết luận:** Phép đo **hoàn toàn chính xác**, dấu âm chỉ phản ánh sự **đảo cực tính chiều quấn dây** giữa hai cách mắc thực tế so với nhãn đặt trước.
2. **Kiểm chứng số liệu:** Ta có $L_1 + L_2 = 19{,}68 + 21{,}33 = 41{,}01\text{ mH}$. Trong khi đó Cách mắc 2 (nhãn $L_-$) cho $60{,}38\text{ mH} > 41{,}01\text{ mH}$ (chính là **nối tiếp thuận**: $L_1 + L_2 + 2|M|$), còn Cách mắc 1 (nhãn $L_+$) cho $21{,}65\text{ mH} < 41{,}01\text{ mH}$ (chính là **nối tiếp nghịch**: $L_1 + L_2 - 2|M|$).
3. **Chứng minh độ tin cậy tuyệt đối:** Trung bình cộng $\frac{L_+ + L_-}{2} = 41{,}02\text{ mH}$ trùng khớp với $L_1 + L_2 = 41{,}01\text{ mH}$ tới $0{,}01\text{ mH}$, chứng tỏ hai nhánh tăng cường và triệt tiêu từ thông đối xứng gần như tuyệt đối với $|M| = 9{,}68 \pm 0{,}16\text{ mH}$.

### Câu 5: Hệ số ghép từ $k = \frac{|M|}{\sqrt{L_1 L_2}} \approx 0{,}473$ có ý nghĩa vật lý gì?
1. Hệ số ghép từ $k \in [0;\, 1]$ cho biết mức độ liên kết từ thông giữa hai cuộn dây: $k = 1$ là ghép chặt tuyệt đối (không rò từ thông), $k = 0$ là không có hỗ cảm.
2. Giá trị $k \approx 0{,}473$ (gần $50\%$) hoàn toàn hợp lý với hộp cuộn hỗ cảm lõi không khí trong phòng thí nghiệm HUS (vì không có lõi sắt từ khép kín nên một phần đáng kể từ thông rò ra không khí xung quanh).

### Câu 6: Trong Bảng 3 (đo tụ $C$), vì sao chỉ đo 7 điểm từ $1000\ \Omega$ đến $7000\ \Omega$ mà dừng lại không lấy $8000\ \Omega, 9000\ \Omega$?
1. Khi $R_x$ tăng lên $8000\text{–}9000\ \Omega$ (lớn gấp hơn 2 lần dung kháng $Z_C \approx 4188\ \Omega$), điện áp trên $R_x$ tiệm cận điện áp nguồn còn điện áp $U_{y0}$ trên tụ giảm nhỏ, khiến hình elip bị dẹt mạnh theo chiều dọc.
2. Đọc chiều cao $U_{y0}$ quá nhỏ trên màn CRT làm sai số tỉ đối $\frac{\Delta U_{y0}}{U_{y0}}$ tăng vọt, dễ kéo lệch đường hồi quy; 7 điểm trong vùng $1000\text{–}7000\ \Omega$ đã cho $R^2 = 0{,}99681$ rất chính xác.

### Câu 7: Cổng `Z` (`EXT BLANKING INPUT`, chốt 31) ở mặt sau dao động ký `OS-5030` dùng để làm gì trong thực hành dao động ký?
1. **Chức năng:** Là ngõ vào điều chế độ sáng / ngắt tia sáng (trục `Z`) tác động trực tiếp lên lưới điều khiển $G$ của ống phóng điện tử CRT.
2. **Cách dùng:** Khi cấp xung vuông biên độ đủ lớn ($\ge 5\text{ V}_{\text{pp}}$ hoặc mức TTL) từ máy phát vào chốt 31 phía sau, tia điện tử bị ngắt định kỳ, chia đường cong hoặc hình elip trên màn `X–Y` thành các vết sáng đứt đoạn (ứng dụng trong phương pháp đếm vết đo tần số hoặc đánh dấu mốc thời gian/pha trên hình Lissajous).
3. **Khi đo trở kháng Bài 9:** Rút dây khỏi cổng `Z` mặt sau để hình elip/đoạn thẳng liền nét, dễ đọc chính xác biên độ đỉnh–đỉnh $2U_{x0}$ và $2U_{y0}$.
