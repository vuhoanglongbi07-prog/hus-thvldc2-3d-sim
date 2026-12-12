# Kiểm định số liệu & Ôn tập vấn đáp HUS — Bài 11: Định luật Ôm (`lab_11`)

> **Quy chuẩn dự án:** Times New Roman, cỡ chữ 16 • Công thức LaTeX chuẩn sách in • Khóa cứng số liệu gốc theo `Bai_11_nhap_so_lieu.xlsx` (đã khôi phục 2 lỗi gõ dấu chấm thừa) • Văn phong tự nhiên như sinh viên làm thực hành thật.

---

## 1. Kết quả kiểm định 6 bộ dây dẫn

- **Khôi phục 2 ô gõ lỗi dấu chấm trong Excel:** `'1..085'` $\to 1{,}085\text{ A}$ (Constantan $0{,}50\text{ mm}$, $n = 9$) và `'.1.978'` $\to 1{,}978\text{ A}$ (Đồng thau $0{,}50\text{ mm}$, $n = 8$).
- **Tổng hợp kết quả hồi quy & truyền sai số:**
  - Constantan $1{,}00\text{ mm}$ ($1\text{ m}$): $R = 0{,}6857 \pm 0{,}0027\ \Omega$, $\rho = 0{,}5386 \pm 0{,}0032\ \mu\Omega\cdot\text{m}$ ($R^2 = 0{,}99981$).
  - Constantan $0{,}70\text{ mm}$ ($1\text{ m}$): $R = 1{,}3967 \pm 0{,}0095\ \Omega$, $\rho = 0{,}5375 \pm 0{,}0047\ \mu\Omega\cdot\text{m}$ ($R^2 = 0{,}99949$).
  - Constantan $0{,}50\text{ mm}$ ($1\text{ m}$): $R = 2{,}5886 \pm 0{,}0120\ \Omega$, $\rho = 0{,}5083 \pm 0{,}0034\ \mu\Omega\cdot\text{m}$ ($R^2 = 0{,}99999$).
  - Constantan $0{,}35\text{ mm}$ ($1\text{ m}$): $R = 5{,}1286 \pm 0{,}0615\ \Omega$, $\rho = 0{,}4934 \pm 0{,}0069\ \mu\Omega\cdot\text{m}$ ($R^2 = 0{,}99878$).
  - Constantan $0{,}70\text{ mm}$ ($2\text{ m}$): $R = 2{,}8107 \pm 0{,}0191\ \Omega$, $\rho = 0{,}5408 \pm 0{,}0042\ \mu\Omega\cdot\text{m}$ ($R^2 = 0{,}99956$).
  - Đồng thau $0{,}50\text{ mm}$ ($1\text{ m}$): $R = 0{,}4184 \pm 0{,}0024\ \Omega$, $\rho = 0{,}0821 \pm 0{,}0006\ \mu\Omega\cdot\text{m}$ ($R^2 = 0{,}99965$).
- **Kiểm chứng 3 quy luật:**
  - Đồ thị $R(1/A)$: $\rho_{\text{đồ thị}} = 0{,}4987 \pm 0{,}0065\ \mu\Omega\cdot\text{m}$ (sai số $+1{,}78\%$ so với $0{,}49\ \mu\Omega\cdot\text{m}$).
  - Tỉ số chiều dài: $\frac{R(2\text{ m})}{R(1\text{ m})} = 2{,}0123$ (sai số $+0{,}62\%$ so với $2$).
  - Tỉ số vật liệu: $\frac{R_{\text{Constantan}}}{R_{\text{Đồng thau}}} = 6{,}1876$.

---

## 2. Bộ 6 câu hỏi luyện thi vấn đáp HUS (Chuẩn 5 tầng)

### Câu 1: Vì sao trong Bài 11 phải mắc Vôn kế song song sát hai đầu dây cần đo (mạch đo dòng ngoài — Ampe kế nằm ngoài nhánh Vôn kế) mà không mắc Vôn kế bao trùm cả Ampe kế?
1. **Kết luận trực tiếp:** Vì điện trở dây đo rất nhỏ ($R \approx 0{,}4\text{–}5{,}1\ \Omega$), nhỏ hơn rất nhiều so với nội trở Vôn kế số ($R_V \approx 10\text{ M}\Omega$) nhưng lại không quá lớn so với nội trở Ampe kế ($R_A \approx 0{,}1\text{–}0{,}5\ \Omega$).
2. **Phân tích sai số phương pháp:**
   - Mắc Vôn kế sát hai đầu dây (kiểu đo ngoài): dòng rẽ qua Vôn kế $\frac{I_V}{I} = \frac{R}{R_V} < 10^{-6}$ (gần như bằng 0), đồng thời Vôn kế **loại bỏ hoàn toàn** sụt áp trên Ampe kế và dây dẫn nguồn.
   - Nếu mắc Vôn kế trùm cả Ampe kế (kiểu đo trong): điện trở đo được là $R + R_A$, gây sai số hệ thống dương rất lớn (tới $20\text{–}50\%$ với dây Đồng thau $0{,}42\ \Omega$).

### Câu 2: Tại sao trước khi bật nguồn và trước khi tắt nguồn bắt buộc phải vặn chiết áp nguồn DC về $0\text{ V}$?
1. Các dây kim loại có điện trở rất nhỏ (dây Đồng thau chỉ $0{,}42\ \Omega$, Constantan $1{,}00\text{ mm}$ chỉ $0{,}69\ \Omega$).
2. Nếu bật nguồn khi chiết áp đang ở mức $4\text{–}5\text{ V}$, dòng tức thời $I = U / R$ có thể vọt lên $7\text{–}12\text{ A}$, gây **đứt ngay cầu chì $2\text{ A}$ của đồng hồ vạn năng (Ampe kế)** và làm dây điện trở nóng đỏ biến tính.

### Câu 3: Tại sao trên bảng tổng hợp, các dây to ($1{,}00\text{ mm}$, $0{,}70\text{ mm}$) cho $\rho \approx 0{,}538\ \mu\Omega\cdot\text{m}$ cao hơn giá trị chuẩn $0{,}49\ \mu\Omega\cdot\text{m}$, còn dây mảnh $0{,}35\text{ mm}$ ($0{,}4934$) và độ dốc đồ thị $R(1/A)$ ($0{,}4987$) lại rất sát $0{,}49\ \mu\Omega\cdot\text{m}$?
1. **Nguyên nhân vật lý:** Do **điện trở tiếp xúc $R_{\text{tx}}$** (khoảng $0{,}03\text{–}0{,}06\ \Omega$) tại hai đầu chốt cắm bắp chuối cộng nối tiếp vào điện trở dây: $R_{\text{đo}} = \rho\frac{l}{A} + R_{\text{tx}}$.
2. **Kiểm chứng định lượng:** Với dây to $1{,}00\text{ mm}$ ($R \approx 0{,}686\ \Omega$), $R_{\text{tx}} \approx 0{,}06\ \Omega$ chiếm gần $9\%$, đẩy $\rho = R A / l$ lên $0{,}5386\ \mu\Omega\cdot\text{m}$. Với dây mảnh $0{,}35\text{ mm}$ ($R \approx 5{,}13\ \Omega$), $R_{\text{tx}}$ chỉ chiếm $\sim 1\%$ nên $\rho = 0{,}4934\ \mu\Omega\cdot\text{m}$ sát lý thuyết.
3. **Ưu thế của đồ thị $R(1/A)$:** Hệ số góc của đồ thị $R$ theo $1/A$ tự động giảm ảnh hưởng của hằng số cộng $R_{\text{tx}}$, cho kết quả $\rho_{\text{đồ thị}} = 0{,}4987\ \mu\Omega\cdot\text{m}$ (chỉ lệch $+1{,}78\%$).

### Câu 4: Tại sao người ta dùng hợp kim Constantan ($55\%\text{ Cu} - 45\%\text{ Ni}$) làm dây điện trở mẫu trong phòng thí nghiệm thay vì dùng dây đồng nguyên chất?
1. **Điện trở suất lớn gấp ~29 lần đồng:** $\rho_{\text{Constantan}} \approx 0{,}49\ \mu\Omega\cdot\text{m}$ giúp dây dài $1\text{ m}$ có điện trở $0{,}7\text{–}5{,}1\ \Omega$ đủ lớn để đo dễ dàng, không bị chập nguồn.
2. **Hệ số nhiệt điện trở cực nhỏ** ($\alpha \approx 10^{-5}\text{ K}^{-1}$): khi dòng điện $1\text{–}1{,}8\text{ A}$ chạy qua làm dây ấm nhẹ, điện trở $R$ hầu như không đổi, giữ đường đặc tuyến $U(I)$ tuyến tính gần tuyệt đối ($R^2 \approx 0{,}9998$).

### Câu 5: Trong thí nghiệm khảo sát chiều dài ($l = 2\text{ m}$), vì sao tỉ số $R(2\text{ m}) / R(1\text{ m}) = 2{,}0123$ lớn hơn $2$ đúng $+0{,}62\%$?
1. Do phải dùng thêm **dây cầu nối ngắn $25\text{ cm}$** và có thêm hai mối tiếp xúc bắp chuối ở đầu phải để ghép nối tiếp hai dây $0{,}70\text{ mm}$, cộng thêm khoảng $0{,}017\ \Omega$ vào điện trở tổng $2{,}8107\ \Omega$.
2. Kết quả sai lệch chỉ $+0{,}62\%$ chứng tỏ định luật $R \propto l$ được kiểm nghiệm rất chính xác.

### Câu 6: Trong công thức $\rho = \frac{R \cdot A}{l}$, nếu $A$ tính bằng $\text{mm}^2$ và $l$ tính bằng $\text{m}$ thì tại sao $\rho$ lại có đơn vị trực tiếp là $\mu\Omega\cdot\text{m}$?
1. Đổi đơn vị sang hệ SI: $1\text{ mm}^2 = 10^{-6}\text{ m}^2$.
2. Do đó $\rho = \frac{R\ (\Omega) \cdot A\ (10^{-6}\text{ m}^2)}{l\ (\text{m})} = \left(\frac{R \cdot A}{l}\right)\times 10^{-6}\ \Omega\cdot\text{m} = \frac{R \cdot A}{l}\ \mu\Omega\cdot\text{m}$.
