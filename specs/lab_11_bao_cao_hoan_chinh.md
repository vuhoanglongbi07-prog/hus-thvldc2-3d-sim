# BÁO CÁO THỰC HÀNH VẬT LÝ ĐẠI CƯƠNG II — BÀI 11: ĐỊNH LUẬT ÔM

> **Đơn vị:** Trường Đại học Khoa học Tự nhiên — ĐHQGHN (HUS-VNU)  
> **Định dạng chuẩn:** Times New Roman, cỡ chữ 16 • Số liệu gốc khóa cứng theo `Bai_11_nhap_so_lieu.xlsx` (đã khôi phục 2 ô gõ dư dấu chấm `'1..085'` $\to 1{,}085\text{ A}$ và `'.1.978'` $\to 1{,}978\text{ A}$)

---

## 1. MỤC ĐÍCH THÍ NGHIỆM

1. Kiểm nghiệm định luật Ôm cho đoạn mạch kim loại: khảo sát mối quan hệ tuyến tính giữa hiệu điện thế $U$ và cường độ dòng điện $I$ chạy qua dây dẫn kim loại ở nhiệt độ phòng.
2. Khảo sát thực nghiệm sự phụ thuộc của điện trở dây dẫn $R$ vào ba yếu tố vật lý cơ bản: **tiết diện $A$**, **chiều dài $l$** và **bản chất vật liệu** (hợp kim Constantan so với Đồng thau).
3. Xác định điện trở suất $\rho$ của Constantan (qua từng dây và qua hệ số góc đồ thị $R$ theo $1/A$) và của Đồng thau, đánh giá sai số ngẫu nhiên, sai số hệ thống và biện luận nguyên nhân gây ra sai số.

---

## 2. CƠ SỞ LÝ THUYẾT & CÔNG THỨC XỬ LÝ SỐ LIỆU

### 2.1. Định luật Ôm và công thức điện trở dây dẫn đồng chất
Với dây dẫn kim loại đồng chất, tiết diện đều $A = \frac{\pi d^2}{4}$, chiều dài $l$ ở nhiệt độ ổn định:
$$U = R \cdot I, \qquad R = \rho \frac{l}{A} = \frac{4\rho l}{\pi d^2}$$
trong đó $\rho$ là điện trở suất của vật liệu (đơn vị $\Omega\cdot\text{m}$ hoặc $\mu\Omega\cdot\text{m}$; khi $A$ tính bằng $\text{mm}^2$ và $l$ tính bằng $\text{m}$ thì $\rho = \frac{R \cdot A}{l}$ có đơn vị trực tiếp là $\mu\Omega\cdot\text{m}$).

### 2.2. Phương pháp hồi quy tuyến tính qua gốc tọa độ và tính sai số
Từ bộ $n$ cặp số đo $(I_i, U_i)$, điện trở $R$ và các thành phần sai số được tính theo công thức chuẩn:
$$R = \frac{\sum_{i=1}^{n} I_i U_i}{\sum_{i=1}^{n} I_i^2}, \qquad \Delta R_{\text{nn}} = \sqrt{\frac{\sum_{i=1}^{n} (U_i - R I_i)^2}{(n - 1)\sum_{i=1}^{n} I_i^2}}$$
$$\Delta R_{\text{ht}} = \frac{\sum_{i=1}^{n} \left(|I_i|\,\Delta U_i + |U_i - 2 R I_i|\,\Delta I_i\right)}{\sum_{i=1}^{n} I_i^2}, \qquad \Delta R_{\text{tổng}} = \Delta R_{\text{nn}} + \Delta R_{\text{ht}}$$
với độ phân giải đồng hồ hiện số phòng thí nghiệm $\Delta U = 0{,}001\text{ V}$ (thang $\le 2\text{ V}$), $\Delta U = 0{,}01\text{ V}$ (thang $> 2\text{ V}$), $\Delta I = 0{,}001\text{ A}$, và sai số chiều dài $\Delta l = 0{,}002\text{ m}$. Sai số điện trở suất được truyền qua công thức:
$$\frac{\Delta \rho}{\rho} = \frac{\Delta R_{\text{tổng}}}{R} + \frac{\Delta l}{l} \implies \Delta\rho = \rho\left(\frac{\Delta R_{\text{tổng}}}{R} + \frac{\Delta l}{l}\right)$$

---

## 3. DỤNG CỤ THÍ NGHIỆM & 2 SƠ ĐỒ MẠCH ĐIỆN HỌC THUỘC (1 MẠCH = 1 HÌNH)

### 3.1. Danh mục thiết bị
1. **Giá đế 6 dây điện trở kéo căng song song ($l = 1{,}00\text{ m}$):** 5 dây Constantan ($55\%\text{ Cu}, 45\%\text{ Ni}$) có đường kính $d = 1{,}00\text{ mm}$; $0{,}70\text{ mm}$ (2 dây); $0{,}50\text{ mm}$; $0{,}35\text{ mm}$ và 1 dây Đồng thau (Messing) có $d = 0{,}50\text{ mm}$.
2. **Nguồn điện một chiều DC ($0\text{–}12\text{ V}$):** có núm chiết áp chỉnh mịn từ $0\text{ V}$ (luôn vặn về $0\text{ V}$ trước khi bật/tắt).
3. **02 Đồng hồ vạn năng hiện số (DMM):** 1 chiếc đặt thang `DCV` làm Vôn kế (nội trở $R_V \approx 10\text{ M}\Omega$) mắc song song hai đầu dây đo; 1 chiếc đặt thang `DCA` làm Ampe kế mắc nối tiếp trong mạch chính.
4. **Dây nối bắp chuối $100\text{ cm}$ và dây cầu nối ngắn $25\text{ cm}$** (dùng ghép nối tiếp 2 dây $0{,}70\text{ mm}$ thành $l = 2{,}00\text{ m}$).

### 3.2. Hai sơ đồ mạch điện chuẩn để học thuộc vẽ đi thi (1 mạch = 1 hình)
1. **Hình 1 — Mạch đo điện trở 1 dây dẫn ($l = 1{,}00\text{ m}$, khảo sát tiết diện $A$ và vật liệu):** Cực dương nguồn DC $\rightarrow$ chốt `mA/A` của Ampe kế $\rightarrow$ chốt `COM` Ampe kế $\rightarrow$ đầu trái dây điện trở cần đo $\rightarrow$ đầu phải dây về cực âm nguồn DC. Vôn kế (`DCV`) mắc song song trực tiếp ngay tại hai đầu chốt của dây đang đo (kiểu mắc đo dòng ngoài — vì điện trở dây $R \approx 0{,}4\text{–}5{,}1\ \Omega \ll R_V \approx 10\text{ M}\Omega$ nên dòng rẽ qua Vôn kế không đáng kể, đồng thời loại bỏ được sụt áp trên Ampe kế và dây dẫn nguồn).
2. **Hình 2 — Mạch ghép nối tiếp 2 dây Constantan $d = 0{,}70\text{ mm}$ ($l = 2{,}00\text{ m}$, khảo sát chiều dài $l$):** Dùng dây cầu nối ngắn $25\text{ cm}$ nối chập hai chốt đầu phải của hai dây Constantan $0{,}70\text{ mm}$ đặt cạnh nhau trên giá đế; nguồn DC và Ampe kế cấp vào hai chốt đầu trái của cặp dây, Vôn kế mắc song song hai chốt đầu trái đó để đo hiệu điện thế tổng $U$ trên chiều dài $l = 2{,}00\text{ m}$.

---

## 4. TRÌNH TỰ THÍ NGHIỆM

1. Đưa núm chiết áp nguồn DC về $0\text{ V}$, mắc mạch theo **Hình 1** cho từng dây Constantan $d = 1{,}00;\, 0{,}70;\, 0{,}50;\, 0{,}35\text{ mm}$ ($l = 1\text{ m}$). Tăng dần điện áp từng nấc đều, đọc đồng thời $U$ (V) trên Vôn kế và $I$ (A) trên Ampe kế.
2. Vặn nguồn về $0\text{ V}$, chuyển sang **Hình 2** (cắm dây cầu nối ngắn $25\text{ cm}$ ghép nối tiếp hai dây Constantan $0{,}70\text{ mm}$ thành $l = 2\text{ m}$), lặp lại 11 mốc đo từ $0{,}4\text{ V}$ đến $4{,}4\text{ V}$.
3. Vặn nguồn về $0\text{ V}$, chuyển về **Hình 1** trên dây Đồng thau $d = 0{,}50\text{ mm}$ ($l = 1\text{ m}$), đo 8 mốc từ $0{,}1\text{ V}$ đến $0{,}83\text{ V}$ rồi vặn nguồn về $0\text{ V}$ và tắt công tắc.

---

## 5. BẢNG SỐ LIỆU ĐO GỐC & KẾT QUẢ XỬ LÝ TÍNH TOÁN

### 5.1. Thí nghiệm 1 — Khảo sát ảnh hưởng của tiết diện $A$ (4 dây Constantan, $l = 1{,}00\text{ m}$)

| STT | $d = 1{,}00\text{ mm}$ ($U\text{ (V)}$ / $I\text{ (A)}$) | $d = 0{,}70\text{ mm}$ ($U\text{ (V)}$ / $I\text{ (A)}$) | $d = 0{,}50\text{ mm}$ ($U\text{ (V)}$ / $I\text{ (A)}$) | $d = 0{,}35\text{ mm}$ ($U\text{ (V)}$ / $I\text{ (A)}$) |
| :-: | :---: | :---: | :---: | :---: |
| 1 | $0{,}100\ /\ 0{,}136$ | $0{,}198\ /\ 0{,}140$ | $0{,}415\ /\ 0{,}159$ | $0{,}783\ /\ 0{,}149$ |
| 2 | $0{,}239\ /\ 0{,}341$ | $0{,}416\ /\ 0{,}294$ | $0{,}824\ /\ 0{,}318$ | $1{,}589\ /\ 0{,}301$ |
| 3 | $0{,}323\ /\ 0{,}461$ | $0{,}606\ /\ 0{,}432$ | $1{,}208\ /\ 0{,}466$ | $2{,}427\ /\ 0{,}463$ |
| 4 | $0{,}400\ /\ 0{,}575$ | $0{,}796\ /\ 0{,}567$ | $1{,}612\ /\ 0{,}621$ | $3{,}197\ /\ 0{,}624$ |
| 5 | $0{,}509\ /\ 0{,}740$ | $1{,}004\ /\ 0{,}714$ | $2{,}020\ /\ 0{,}780$ | $3{,}930\ /\ 0{,}776$ |
| 6 | $0{,}620\ /\ 0{,}895$ | $1{,}199\ /\ 0{,}851$ | $2{,}417\ /\ 0{,}933$ | — |
| 7 | $0{,}713\ /\ 1{,}046$ | $1{,}404\ /\ 0{,}991$ | $2{,}806\ /\ 1{,}085^*$ | — |
| 8 | $0{,}822\ /\ 1{,}207$ | $1{,}600\ /\ 1{,}131$ | $3{,}213\ /\ 1{,}240$ | — |
| 9 | $0{,}905\ /\ 1{,}323$ | $1{,}801\ /\ 1{,}288$ | $3{,}590\ /\ 1{,}389$ | — |
| 10 | $1{,}002\ /\ 1{,}458$ | $2{,}018\ /\ 1{,}449$ | — | — |
| 11 | $1{,}120\ /\ 1{,}639$ | $2{,}200\ /\ 1{,}600$ | — | — |
| 12 | $1{,}218\ /\ 1{,}775$ | — | — | — |

*\*Ghi chú: Điểm `#7` dây $0{,}50\text{ mm}$ trong file Excel gốc gõ dư dấu chấm thành `'1..085'`, đã khôi phục đúng số đo thực tế $1{,}085\text{ A}$.*

### 5.2. Thí nghiệm 2 & 3 — Khảo sát chiều dài ($l = 2{,}00\text{ m}$) & vật liệu (Đồng thau $0{,}50\text{ mm}$)

| STT | Constantan $0{,}70\text{ mm}$, $l = 2{,}00\text{ m}$ ($U\text{ (V)}$ / $I\text{ (A)}$) | Đồng thau $0{,}50\text{ mm}$, $l = 1{,}00\text{ m}$ ($U\text{ (V)}$ / $I\text{ (A)}$) |
| :-: | :---: | :---: |
| 1 | $0{,}423\ /\ 0{,}123$ | $0{,}100\ /\ 0{,}240$ |
| 2 | $0{,}799\ /\ 0{,}282$ | $0{,}215\ /\ 0{,}525$ |
| 3 | $1{,}220\ /\ 0{,}431$ | $0{,}310\ /\ 0{,}738$ |
| 4 | $1{,}604\ /\ 0{,}580$ | $0{,}406\ /\ 0{,}970$ |
| 5 | $2{,}025\ /\ 0{,}717$ | $0{,}506\ /\ 1{,}185$ |
| 6 | $2{,}420\ /\ 0{,}865$ | $0{,}604\ /\ 1{,}445$ |
| 7 | $2{,}809\ /\ 0{,}994$ | $0{,}697\ /\ 1{,}676$ |
| 8 | $3{,}220\ /\ 1{,}139$ | $0{,}826\ /\ 1{,}978^*$ |
| 9 | $3{,}600\ /\ 1{,}281$ | — *(dừng ở 8 điểm)* |
| 10 | $4{,}060\ /\ 1{,}447$ | — |
| 11 | $4{,}390\ /\ 1{,}567$ | — |

*\*Ghi chú: Điểm `#8` dây Đồng thau trong Excel gốc gõ dư dấu chấm đầu thành `'.1.978'`, đã khôi phục đúng số đo $1{,}978\text{ A}$.*

### 5.3. Bảng tổng hợp điện trở, sai số và điện trở suất của 6 dây

| Dây dẫn | $A\ (\text{mm}^2)$ | $1/A\ (\text{mm}^{-2})$ | $R\ (\Omega)$ | $\Delta R_{\text{nn}}\ (\Omega)$ | $\Delta R_{\text{ht}}\ (\Omega)$ | $\Delta R_{\text{tổng}}\ (\Omega)$ | $R^2$ | $\rho \pm \Delta\rho\ (\mu\Omega\cdot\text{m})$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Constantan $1{,}00\text{ mm}$ ($1\text{ m}$) | $0{,}7854$ | $1{,}273$ | $0{,}6857$ | $0{,}0013$ | $0{,}0014$ | $0{,}0027$ | $0{,}99981$ | $0{,}5386 \pm 0{,}0032$ |
| Constantan $0{,}70\text{ mm}$ ($1\text{ m}$) | $0{,}3848$ | $2{,}598$ | $1{,}3967$ | $0{,}0047$ | $0{,}0048$ | $0{,}0095$ | $0{,}99949$ | $0{,}5375 \pm 0{,}0047$ |
| Constantan $0{,}50\text{ mm}$ ($1\text{ m}$) | $0{,}1963$ | $5{,}093$ | $2{,}5886$ | $0{,}0013$ | $0{,}0108$ | $0{,}0120$ | $0{,}99999$ | $0{,}5083 \pm 0{,}0034$ |
| Constantan $0{,}35\text{ mm}$ ($1\text{ m}$) | $0{,}0962$ | $10{,}394$ | $5{,}1286$ | $0{,}0381$ | $0{,}0234$ | $0{,}0615$ | $0{,}99878$ | $0{,}4934 \pm 0{,}0069$ |
| Constantan $0{,}70\text{ mm}$ ($2\text{ m}$) | $0{,}3848$ | $2{,}598$ | $2{,}8107$ | $0{,}0087$ | $0{,}0104$ | $0{,}0191$ | $0{,}99956$ | $0{,}5408 \pm 0{,}0042$ |
| Đồng thau $0{,}50\text{ mm}$ ($1\text{ m}$) | $0{,}1963$ | $5{,}093$ | $0{,}4184$ | $0{,}0013$ | $0{,}0010$ | $0{,}0024$ | $0{,}99965$ | $0{,}0821 \pm 0{,}0006$ |

### 5.4. Kết quả kiểm chứng 3 quy luật vật lý
1. **Điện trở suất Constantan từ đồ thị $R(1/A)$ ($l = 1{,}00\text{ m}$):**
   $$\rho_{\text{đồ thị}} = \frac{\sum (1/A_i)\,R_i}{\sum (1/A_i)^2} = 0{,}4987 \pm 0{,}0065\ \mu\Omega\cdot\text{m} \qquad (R^2 = 0{,}99841)$$
   So với giá trị lý thuyết $\rho_{\text{lt}} = 0{,}49\ \mu\Omega\cdot\text{m}$:
   $$\varepsilon_\rho = \frac{0{,}4987 - 0{,}49}{0{,}49}\times 100\% = +1{,}78\%$$
2. **Kiểm chứng tỉ lệ thuận với chiều dài $l$:**
   $$\frac{R(2\text{ m})}{R(1\text{ m})} = \frac{2{,}8107}{1{,}3967} = 2{,}0123 \quad \left(\text{sai số so với } 2:\ \frac{2{,}0123 - 2}{2}\times 100\% = +0{,}62\%\right)$$
3. **So sánh bản chất vật liệu (cùng $d = 0{,}50\text{ mm},\ l = 1{,}00\text{ m}$):**
   $$\frac{R_{\text{Constantan}}}{R_{\text{Đồng thau}}} = \frac{2{,}5886}{0{,}4184} = 6{,}1876$$
   Điện trở suất Đồng thau đo được $\rho_{\text{Đồng thau}} = 0{,}0821 \pm 0{,}0006\ \mu\Omega\cdot\text{m}$ (sát khoảng chuẩn $0{,}070\text{–}0{,}080\ \mu\Omega\cdot\text{m}$).

---

## 6. BIỆN LUẬN NGUYÊN NHÂN GÂY RA SAI SỐ & KẾT LUẬN

1. **Điện trở tiếp xúc tại chốt cắm & dây cầu nối:** Các dây có đường kính lớn ($1{,}00\text{ mm}$, $0{,}70\text{ mm}$) và dây Đồng thau có điện trở nhỏ ($0{,}4\text{–}1{,}4\ \Omega$), nên điện trở tiếp xúc vài chục $\text{m}\Omega$ tại đầu bắp chuối làm giá trị $\rho$ đo riêng trên từng dây lớn hơi nhỉnh lên ($0{,}538\ \mu\Omega\cdot\text{m}$ và $0{,}0821\ \mu\Omega\cdot\text{m}$). Ngược lại, khi hồi quy theo $1/A$ (trọng số lớn rơi vào dây mảnh $0{,}35\text{ mm}$ và $0{,}50\text{ mm}$), ảnh hưởng tiếp xúc giảm mạnh nên $\rho_{\text{đồ thị}} = 0{,}4987\ \mu\Omega\cdot\text{m}$ rất sát $0{,}49\ \mu\Omega\cdot\text{m}$ ($+1{,}78\%$).
2. **Sai số tiết diện thực của dây dẫn & nhiệt độ:** Dung sai đường kính dây chế tạo ($\pm 0{,}01\text{ mm}$) ảnh hưởng bình phương đến $A = \frac{\pi d^2}{4}$; ngoài ra khi chạy dòng gần $1{,}8\text{–}2{,}0\text{ A}$, dây Đồng thau nóng lên nhẹ làm điện trở tăng đôi chút (còn Constantan có hệ số nhiệt điện trở cực nhỏ nên rất ổn định).
3. **Kết luận:** Thí nghiệm đã kiểm chứng chính xác định luật Ôm ($R^2 \ge 0{,}9988$ trên cả 6 dây), xác nhận $R \propto l$ (tỉ số $2{,}0123$, sai số $+0{,}62\%$), $R \propto 1/A$ với $\rho_{\text{Constantan}} = 0{,}4987 \pm 0{,}0065\ \mu\Omega\cdot\text{m}$ (lệch $+1{,}78\%$), và $\rho_{\text{Đồng thau}} = 0{,}0821 \pm 0{,}0006\ \mu\Omega\cdot\text{m}$.
