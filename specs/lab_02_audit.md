# BÀI 2: HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ (`lab_02`) — BẢN CHUẨN HÓA ĐẦY ĐỦ 8 HẠNG MỤC & ÔN THI VẤN ĐÁP HUS

- **Học phần:** Thực hành Vật lý đại cương 2 (`PHY2308 8`, Chiều T4) — ĐHKHTN (HUS)
- **Sinh viên thực hiện:** Vũ Hoàng Long — **MSV:** `25000741` — **Ngành:** Công Nghệ Bán Dẫn
- **Giảng viên hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Bản báo cáo hoàn chỉnh đã chốt:** [lab_02_bao_cao_hoan_chinh.md](file:///C:/Users/Long/.gemini/antigravity/scratch/hus-thvldc2-3d-sim/specs/lab_02_bao_cao_hoan_chinh.md) (và [lab_02_bao_cao_hoan_chinh.html](file:///C:/Users/Long/.gemini/antigravity/scratch/hus-thvldc2-3d-sim/specs/lab_02_bao_cao_hoan_chinh.html))
- **Quy cách định dạng bản báo cáo hoàn chỉnh:** Times New Roman, cỡ chữ 16 pt, dấu phẩy thập phân (`,`).

---

## 1. Mục đích thí nghiệm
- Khảo sát hiện tượng cảm ứng điện từ trong cuộn cảm đặt trong từ trường biến thiên đều theo thời gian.
- Kiểm chứng định lượng mối quan hệ tỉ lệ thuận giữa biên độ suất điện động cảm ứng $U$ và ba thông số: tiết diện cuộn cảm $A$, số vòng dây $N_1$ và tốc độ biến thiên dòng điện $\dfrac{dI}{dt}$ qua cuộn Solenoid.
- Xác định hệ số góc thực nghiệm từ 3 đồ thị tuyến tính, tính sai số và đối chiếu với giá trị lý thuyết.

---

## 2. Cơ sở lý thuyết & công thức
- **Định luật Faraday:** $U = -\dfrac{d\Phi}{dt} = -N_1 A \dfrac{dB}{dt}$ với $\Phi = N_1 B A$.
- **Từ trường Solenoid lõi không khí:** $B = \mu_0 \dfrac{N_2}{L} I$, trong đó $\mu_0 = 4\pi \times 10^{-7}\text{ H/m}$, $N_2 = 120\text{ vòng}$, $L = 0{,}41\text{ m}$, $d = 0{,}12\text{ m}$.
- **Phương trình tổng quát:**
  $$U = -\mu_0 \frac{N_2}{L} \cdot A \cdot N_1 \cdot \frac{dI}{dt}$$
- **Với dòng tam giác biên độ $I_{\max}$, chu kỳ $T$:** Dòng điện tăng từ $-I_{\max}$ lên $+I_{\max}$ trong $T/2$ nên:
  $$\left|\frac{dI}{dt}\right| = \frac{2I_{\max}}{T/2} = \frac{4I_{\max}}{T}$$

---

## 3. Các bước lắp đặt thí nghiệm
1. Đặt cuộn Solenoid $N_2 = 120\text{ vòng}$ lên giá đỡ mica; nối 2 dây từ ngõ ra dòng `U, I` của `Power-CASSY` nối tiếp với hai đầu cuộn Solenoid.
2. Cắm hộp khuếch đại điện áp `µV box` (`524040`) vào cổng `INPUT B` trên `Sensor-CASSY 2`.
3. Chọn cuộn cảm ứng $N_1$ cần khảo sát, đặt đồng trục tại chính giữa lòng Solenoid (mặt phẳng vòng dây vuông góc trục ống dây) và nối hai đầu cuộn $N_1$ vào `µV box` (mắc song song như Vôn kế).
4. Mở `CASSY Lab 2`, nạp bài `Induce.labx` (`P3.4.3.1-2`), kiểm tra thiết lập `Input B1 (µV box)` và `Power-CASSY Current I2`.
5. Chuẩn hóa điểm `0` cho hộp `µV box` trước khi bấm `F9` ghi dữ liệu.

---

## 4. Các bước đo
1. **Khảo sát $U(A)$ (Bảng 2):** Cố định $N_1 = 300\text{ vòng}$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$. Thay lần lượt 3 cuộn có $A = 0{,}0025;\ 0{,}0015;\ 0{,}0010\text{ m}^2$, mỗi cuộn đo lặp 3 lần bằng `Draw Mean` trên hai nửa chu kỳ âm/dương.
2. **Khảo sát $U(N_1)$ (Bảng 3):** Cố định $A = 0{,}0025\text{ m}^2$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$. Đổi cặp chốt cắm trên cuộn để lấy $N_1 = 300;\ 200;\ 100\text{ vòng}$, mỗi mức đo lặp 3 lần.
3. **Khảo sát $U(dI/dt)$ (Bảng 4):** Cố định $A = 0{,}0025\text{ m}^2$, $N_1 = 300\text{ vòng}$. Thay đổi $I_{\max}$ từ $0{,}1\text{ A}$ đến $1{,}0\text{ A}$ (bước $0{,}1\text{ A}$), dùng `Fit Function -> Best-fit Straight Line` đo $dI/dt$ trên đồ thị $I(t)$ và `Draw Mean` đo $U$.

---

## 5. Các lưu ý chỉ gặp khi làm thí nghiệm thực tế
- Phải **chuẩn hóa điểm 0 cho hộp `µV box`** và đo bằng `Draw Mean` lấy trung bình độ cao hai nửa chu kỳ dương/âm; nếu chỉ đọc một phía trên đồ thị rất dễ bị dính độ lệch nền (offset).
- Tín hiệu cảm ứng chỉ vài trăm microvolt nên cực kỳ nhạy với **tiếp xúc lỏng ở chốt 4 mm** và nhiễu từ trường ngoài.
- Đặt cuộn $N_1$ ngay **chính giữa** lòng Solenoid; nếu kéo ra gần hai đầu ống dây, từ trường tản mạn làm $U$ sụt nhanh (dù ngay tại tâm Solenoid dài hữu hạn $L = 0{,}41\text{ m}, d = 0{,}12\text{ m}$ từ trường cũng đã giảm $4{,}03\%$ theo hệ số $L/\sqrt{L^2+d^2} = 0{,}9597$).
- Giữ trục cuộn $N_1$ song song trục Solenoid (mặt vòng dây vuông góc $\vec{B}$); nếu xoay lệch góc $\theta$, tín hiệu giảm theo $\cos\theta$.

---

## 6. Cách điền số liệu lên bảng (Khóa cứng 100% số đo gốc)
- **Bảng 2 ($N_1 = 300\text{ vòng}$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$):**
  - $A = 0{,}0025\text{ m}^2$: $0{,}2525;\ 0{,}2500;\ 0{,}2455\text{ mV}$ $\Rightarrow U_{\text{tb}} = 0{,}2493\text{ mV}$.
  - $A = 0{,}0015\text{ m}^2$: $0{,}1480;\ 0{,}1470;\ 0{,}1450\text{ mV}$ $\Rightarrow U_{\text{tb}} = 0{,}1467\text{ mV}$.
  - $A = 0{,}0010\text{ m}^2$: $0{,}1000;\ 0{,}0985;\ 0{,}0995\text{ mV}$ $\Rightarrow U_{\text{tb}} = 0{,}0993\text{ mV}$.
- **Bảng 3 ($A = 0{,}0025\text{ m}^2$, $I_{\max} = 0{,}5000\text{ A}$, $T = 2{,}0000\text{ s}$):**
  - $N_1 = 300\text{ vòng}$: $0{,}2505;\ 0{,}2485;\ 0{,}2450\text{ mV}$ $\Rightarrow U_{\text{tb}} = 0{,}2480\text{ mV}$.
  - $N_1 = 200\text{ vòng}$: $0{,}1665;\ 0{,}1650;\ 0{,}1630\text{ mV}$ $\Rightarrow U_{\text{tb}} = 0{,}1648\text{ mV}$.
  - $N_1 = 100\text{ vòng}$: $0{,}0840;\ 0{,}0840\text{ (Excel: }0{,}08395\text{)};\ 0{,}0833\text{ mV}$ $\Rightarrow U_{\text{tb}} = 0{,}0838\text{ mV}$.
- **Bảng 4 ($A = 0{,}0025\text{ m}^2$, $N_1 = 300\text{ vòng}$):**
  - $(I_{\max};\ dI/dt;\ U)$: $(0{,}1;\ 0{,}1960;\ 0{,}0490)$, $(0{,}2;\ 0{,}3950;\ 0{,}0988)$, $(0{,}3;\ 0{,}5860;\ 0{,}1505)$, $(0{,}4;\ 0{,}7710;\ 0{,}1995)$, $(0{,}5;\ 0{,}9990;\ 0{,}2480)$, $(0{,}6;\ 1{,}1840;\ 0{,}3040)$, $(0{,}7;\ 1{,}3720;\ 0{,}3500)$, $(0{,}8;\ 1{,}5910;\ 0{,}4070)$, $(0{,}9;\ 1{,}8390;\ 0{,}4480)$, $(1{,}0;\ 1{,}9910;\ 0{,}5051)$.

---

## 7. Cách xử lý số liệu ở nhà & tư duy vật lý
- **Chuẩn $dI/dt$ lý thuyết cho Bảng 2 & 3:** $\dfrac{dI}{dt} = \dfrac{4I_{\max}}{T} = \dfrac{4 \times 0{,}5000}{2{,}0000} = 1{,}0000\text{ A/s}$ (đối chiếu thêm giá trị đo thực tế $0{,}9990\text{ A/s}$ ở Bảng 4).
- **Hồi quy tuyến tính & sai số:**
  - $U(A)$: $a_{\text{tn1}} = (100{,}4 \pm 2{,}0)\text{ mV/m}^2$ ($R^2 = 0{,}9996$), lý thuyết $110{,}34\text{ mV/m}^2$ (lệch $9{,}02\%$; với $0{,}9990\text{ A/s}$ là $110{,}23$ / lệch $8{,}93\%$).
  - $U(N_1)$: $a_{\text{tn2}} = (0{,}000821 \pm 0{,}000006)\text{ mV/vòng}$ ($R^2 = 0{,}99995$), lý thuyết $0{,}0009195\text{ mV/vòng}$ (lệch $10{,}69\%$; với $0{,}9990\text{ A/s}$ là $0{,}0009186$ / lệch $10{,}60\%$).
  - $U(dI/dt)$: $a_{\text{tn3}} = (0{,}250 \pm 0{,}004)\text{ mV/(A/s)}$ [$1\sigma$] hoặc $(0{,}250 \pm 0{,}009)\text{ mV/(A/s)}$ [$95\%$, $t_{0{,}95;8}=2{,}306$], $R^2 = 0{,}9982$, lý thuyết $0{,}2758\text{ mV/(A/s)}$ (lệch $9{,}25\%$; nếu hiệu chỉnh solenoid hữu hạn $0{,}9597$ chỉ còn lệch $5{,}45\%$).

---

## 8. Sàng lọc, sửa đổi & chốt báo cáo
- Đã sửa triệt để lỗi nhập $N_1 = 3; 2; 1$ (gây hiểu nhầm đơn vị và sai số `0,00%` ở Bảng 5), đổi đúng về `300; 200; 100 vòng`.
- Đã sửa lỗi chính tả (*cảm ứng điện từ*, *cỡ microVolt*, *3 đồ thị*), xóa dấu chấm thừa, xử lý mã LaTeX thô `$10\%$` và bổ sung đầy đủ sơ đồ lắp đặt, chứng minh $4I_{\max}/T$, sai số hồi quy và 3 đồ thị vector chuẩn.

---

## 9. Bộ câu hỏi & hướng dẫn ôn thi vấn đáp HUS (5 tầng)

1. **Tầng 1 — Sơ đồ & Cấu tạo:** *Vẽ sơ đồ mạch thí nghiệm Bài 2 và cho biết Power-CASSY (nguồn dòng) và hộp µV box (đo áp) được mắc kiểu gì với các cuộn dây?*
   - **Trả lời chuẩn:** `Power-CASSY` nối tiếp với cuộn Solenoid $N_2$ để cấp và đo dòng tam giác $I_2(t)$ (vai trò Ampe kế mắc nối tiếp trong nhánh nguồn). Hai đầu cuộn cảm ứng $N_1$ đặt trong lòng Solenoid nối vào hộp `µV box` (cổng `INPUT B` của `Sensor-CASSY 2`) để đo suất điện động mạch hở (vai trò Vôn kế có tổng trở rất lớn mắc song song).
   - **Hỏi phụ:** Tại sao không lấy thẳng tín hiệu cuộn $N_1$ cắm vào `Sensor-CASSY 2` mà phải qua hộp `µV box`?
   - **Bẫy:** Điện áp cảm ứng chỉ cỡ $0{,}05\text{–}0{,}5\text{ mV}$, nhỏ hơn độ phân giải thang V thông thường của cổng đo trực tiếp nên phải khuếch đại qua `µV box`.

2. **Tầng 2 — Điều kiện vật lý:** *Nêu điều kiện để xuất hiện suất điện động cảm ứng trong cuộn $N_1$ và ý nghĩa dấu trừ trong công thức Faraday $U = -N_1 A\,dB/dt$.*
   - **Trả lời chuẩn:** Từ thông $\Phi = N_1 B A \cos\theta$ gửi qua cuộn dây phải biến thiên theo thời gian (ở đây $A$ và $\theta = 0^\circ$ không đổi, còn $B(t)$ biến thiên do dòng $I(t)$ đổi theo thời gian). Dấu trừ biểu thị định luật Lenz: suất điện động cảm ứng luôn có chiều chống lại nguyên nhân sinh ra nó (chống lại sự biến thiên từ thông).
   - **Hỏi phụ:** Nếu cho dòng điện không đổi $I = 1\text{ A}$ chạy qua Solenoid thì cuộn $N_1$ đo được bao nhiêu?
   - **Bẫy:** Khi $I$ không đổi thì $dI/dt = 0 \Rightarrow U = 0$, không xuất hiện dòng cảm ứng dù từ trường $B$ lớn.

3. **Tầng 3 — Giải thích đồ thị & tín hiệu:** *Tại sao trên CASSY Lab 2, khi dòng $I(t)$ có dạng tam giác thì điện áp cảm ứng $U(t)$ lại có dạng xung vuông? Và tại sao ở ảnh đo thực tế các cạnh xung vuông bị hơi méo và trễ nhẹ so với đỉnh tam giác?*
   - **Trả lời chuẩn:** Dòng tam giác có dạng bậc nhất $I(t) = kt + b$ trên mỗi nửa chu kỳ nên đạo hàm $dI/dt$ là hằng số dương khi $I$ tăng và hằng số âm khi $I$ giảm, dẫn tới $U \propto -dI/dt$ nhảy bậc thành xung vuông đối xứng. Thực tế xung vuông hơi vát cạnh và trễ nhẹ tại điểm đảo chiều vì cuộn dây có độ tự cảm (không cho dòng/từ thông đổi nhảy cóc tức thời) và bộ khuếch đại `µV box` có hằng số thời gian lọc nhiễu RC.
   - **Hỏi phụ:** Từ $I_{\max} = 0{,}5\text{ A}$ và $T = 2\text{ s}$, tính nhanh $dI/dt$ như thế nào?
   - **Bẫy:** Phải lấy $\Delta I = 2I_{\max}$ chia cho nửa chu kỳ $T/2$, tức $dI/dt = 4I_{\max}/T = 1{,}00\text{ A/s}$ (rất nhiều bạn chia nhầm cho $T$ ra $0{,}5\text{ A/s}$).

4. **Tầng 4 — Biến thể thao tác (*"Nếu làm khác đi được không?"*):** *Nếu giữ nguyên tiết diện, số vòng và $I_{\max} = 0{,}5\text{ A}$, nhưng giảm chu kỳ sóng tam giác $T$ xuống một nửa (từ $2\text{ s}$ còn $1\text{ s}$) hoặc xoay cuộn $N_1$ nghiêng góc $60^\circ$ thì đồ thị $U(t)$ thay đổi thế nào?*
   - **Trả lời chuẩn:** Nếu giảm $T$ một nửa, tốc độ biến thiên $dI/dt = 4I_{\max}/T$ tăng gấp đôi nên chu kỳ xung vuông giảm một nửa và biên độ $U$ tăng gấp đôi. Nếu xoay cuộn $N_1$ nghiêng góc $\theta = 60^\circ$ so với trục Solenoid, từ thông giảm theo $\cos 60^\circ = 0{,}5$ nên biên độ $U$ giảm đi một nửa.
   - **Hỏi phụ:** Nếu đẩy cuộn $N_1$ ra sát miệng ống Solenoid thay vì để ở giữa thì $U$ tăng hay giảm?
   - **Bẫy:** Cảm ứng từ ở miệng ống Solenoid hữu hạn giảm còn khoảng một nửa so với tâm ống (do đường sức từ tản ra ngoài), nên $U$ giảm mạnh.

5. **Tầng 5 — Bẫy số liệu, làm tròn & sự cố thực tế:** *Vì sao cả 3 hệ số góc thực nghiệm trong Bảng 5 đều nhỏ hơn lý thuyết khoảng $9\text{–}11\%$? Và trong Bảng 3, nếu nhập $N_1 = 3; 2; 1$ thì dính bẫy gì?*
   - **Trả lời chuẩn:** Hệ số góc thực nghiệm nhỏ hơn lý thuyết vì: (1) Solenoid hữu hạn ($L = 0{,}41\text{ m}, d = 0{,}12\text{ m}$) làm từ trường ngay tại tâm giảm sẵn $4{,}03\%$ theo hệ số $L/\sqrt{L^2+d^2} = 0{,}9597$ và giảm thêm ở hai mép cuộn $N_1$; (2) cuộn $N_1$ có thể đặt hơi lệch tâm/nghiêng góc nhẹ; (3) sụt áp tiếp xúc và sai số chọn đoạn thẳng trên CASSY Lab 2. Nếu nhập $N_1 = 3; 2; 1$ mà không nhân $100$ khi đối chiếu, hệ số góc `0,0821` mang đơn vị `mV/(100 vòng)` sẽ bị lệch 100 lần so với `0,0009195 mV/vòng`.
   - **Hỏi phụ:** Nếu không chuẩn hóa điểm 0 hộp `µV box` mà chỉ đo biên độ phía dương trên đồ thị thì sao?
   - **Bẫy:** Đường $U(t)$ bị dịch nền DC khiến giá trị đo bị sai lệch đúng bằng mức offset (đó là lý do sách hướng dẫn dặn dùng `Draw Mean` đo cả nửa dương lẫn nửa âm).
