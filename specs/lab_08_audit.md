# Kiểm định số liệu & Ôn tập vấn đáp HUS — Bài 8: Cộng hưởng điện trong các mạch điện xoay chiều (`lab_08`)

> **Quy chuẩn dự án:** Times New Roman, cỡ chữ 16 • Công thức LaTeX chuẩn sách in • Khóa cứng số liệu gốc theo `Bang_So_Lieu_Bai_8- bản chuẩn.xlsx` • Văn phong tự nhiên như sinh viên làm thực hành thật.

---

## 1. Phạm vi kiểm định & Nguồn dữ liệu đối chiếu

- **Tệp số liệu gốc chuẩn (nguồn khóa):** `Bang_So_Lieu_Bai_8- bản chuẩn.xlsx` (gồm các bảng tần số cộng hưởng nối tiếp/song song Bảng 2, 3, 6 và đặc tuyến tổng trở theo tần số Bảng 4, 5, 7, 8).
- **Tài liệu đối chiếu:** `Bài 8_THVL2.pdf` (báo cáo cũ), giáo trình Thực hành Vật lý Đại cương II — ĐHKHTN (HUS-VNU), và ảnh chụp bàn thí nghiệm thực tế (`EZ FG-7002C`, `EZ OS-5030 30MHz`, bảng cắm ma trận trắng STE với 2 cuộn cảm lõi không khí $N = 500\text{ vòng}$ màu cam nâu và $N = 1000\text{ vòng}$ màu đỏ sẫm, các tụ điện $1{,}0\ \mu\text{F}$, $4{,}7\ \mu\text{F}$, điện trở mẫu $100\ \Omega$, $10\ \Omega$).

---

## 2. Kết quả đối chiếu & Khóa số liệu gốc

1. **Bảng 2, 3, 6 (Tần số cộng hưởng $f_R$):**
   - Khóa nguyên 100% 4 tổ hợp $(N, C)$:
     - $(500\text{ vòng};\, 1{,}0\ \mu\text{F})$: $f_{R,\text{lt}} = 2396{,}63\text{ Hz}$; nối tiếp $f_{R,\text{NT}} = 2355{,}80\text{ Hz}$ ($U_{\max} = 3{,}70\text{ V}$, sai số $-1{,}70\%$); song song $f_{R,\text{SS}} = 2318{,}00\text{ Hz}$ ($U_{\min} = 0{,}45\text{ V}$, sai số $-3{,}28\%$).
     - $(500\text{ vòng};\, 4{,}7\ \mu\text{F})$: $f_{R,\text{lt}} = 1105{,}48\text{ Hz}$; nối tiếp $f_{R,\text{NT}} = 1110{,}90\text{ Hz}$ ($U_{\max} = 4{,}30\text{ V}$, sai số $+0{,}49\%$); song song $f_{R,\text{SS}} = 1073{,}60\text{ Hz}$ ($U_{\min} = 2{,}80\text{ V}$, sai số $-2{,}88\%$).
     - $(1000\text{ vòng};\, 1{,}0\ \mu\text{F})$: $f_{R,\text{lt}} = 1198{,}31\text{ Hz}$; nối tiếp $f_{R,\text{NT}} = 1178{,}00\text{ Hz}$ ($U_{\max} = 3{,}80\text{ V}$, sai số $-1{,}70\%$); song song $f_{R,\text{SS}} = 1147{,}00\text{ Hz}$ ($U_{\min} = 0{,}50\text{ V}$, sai số $-4{,}28\%$).
     - $(1000\text{ vòng};\, 4{,}7\ \mu\text{F})$: $f_{R,\text{lt}} = 552{,}74\text{ Hz}$; nối tiếp $f_{R,\text{NT}} = 556{,}95\text{ Hz}$ ($U_{\max} = 3{,}90\text{ V}$, sai số $+0{,}76\%$); song song $f_{R,\text{SS}} = 508{,}00\text{ Hz}$ ($U_{\min} = 3{,}00\text{ V}$, sai số $-8{,}09\%$).
2. **Bảng 4 & 7 (Đặc tuyến tổng trở nối tiếp $Z_s(f)$, $N = 1000$, $C = 1{,}0\ \mu\text{F}$, $U_E = 6{,}0\text{ V}$):**
   - Khóa đủ 10 mốc tần số $f \in [50;\, 20000]\text{ Hz}$, cực tiểu tổng trở rõ nét tại $f = 1220\text{ Hz}$ với $Z_{s,100} = 33{,}3\ \Omega$ ($U_R = 4{,}50\text{ V}$) và $Z_{s,10} = 65{,}0\ \Omega$ ($U_R = 0{,}80\text{ V}$).
3. **Bảng 5 & 8 (Đặc tuyến tổng trở song song $Z_p(f)$, $N = 1000$, $C = 1{,}0\ \mu\text{F}$, $U_E = 6{,}0\text{ V}$):**
   - **Sửa lỗi đảo cột từ PDF cũ về đúng Excel chuẩn:** Tại 4 mốc $50\text{ Hz}$, $200\text{ Hz}$, $5000\text{ Hz}$, $20000\text{ Hz}$, bản PDF cũ từng ghi đảo giữa cột $R = 100\ \Omega$ và $R = 10\ \Omega$; bản hoàn chỉnh đã khôi phục đúng số liệu Excel chuẩn: $(185{,}7\ /\ 110{,}0)\ \Omega$, $(185{,}7\ /\ 110{,}0)\ \Omega$, $(150{,}0\ /\ 110{,}0)\ \Omega$, $(135{,}3\ /\ 90{,}0)\ \Omega$.
   - **Ghi chú trung thực điểm đo Bảng 5:** Tại mốc $500\text{ Hz} \to 1000\text{ Hz}$ (nhánh $R = 10\ \Omega$), điện áp đọc $U_R$ tăng nhẹ từ $0{,}32\text{ V}$ lên $0{,}35\text{ V}$ do độ phân giải vạch chia màn CRT khi tín hiệu nhỏ ($\le 0{,}5\text{ V}$); số liệu gốc được giữ nguyên không sửa bừa.

---

## 3. Kiểm tra công thức tính toán & Biện luận sai số vật lý

- **Tần số cộng hưởng lý thuyết (Thomson):**
  $$f_{R,\text{lt}} = \frac{1}{2\pi\sqrt{LC}}$$
  với $L_{500} = 4{,}41\text{ mH}$ và $L_{1000} = 17{,}64\text{ mH}$ (tỉ lệ $L \propto N^2$ nên $L_{1000} = 4 L_{500}$).
- **Tổng trở thực nghiệm theo giáo trình HUS:**
  $$Z = \frac{U_E - U_R}{U_R} \cdot R$$
- **Biện luận phép gần đúng vô hướng so với véctơ:**
  - Về bản chất xoay chiều, điện áp nguồn $\vec{U}_E = \vec{U}_{LC} + \vec{U}_R$ cộng theo quy tắc véctơ (hai thành phần gần vuông pha nhau ngoài vùng cộng hưởng), nên công thức chính xác cho nhánh $LC$ thuần phản kháng là:
    $$Z_{\text{véctơ}} = R\sqrt{\left(\frac{U_E}{U_R}\right)^2 - 1}$$
  - Phép tính vô hướng $\frac{U_E - U_R}{U_R} R$ luôn cho giá trị nhỏ hơn $Z_{\text{véctơ}}$ ở hai cánh tần số thấp và cao.
  - Ngoài ra, **nội trở ra $R_0 = 50\ \Omega$ của máy phát `EZ FG-7002C`** gây sụt áp trên nguồn khi dòng mạch lớn (đặc biệt khi mắc $R = 10\ \Omega$ hoặc gần cộng hưởng nối tiếp), còn **điện trở thuần $r_L$ của dây đồng quấn cuộn cảm** vừa làm $Z_s(f_R) > 0$, vừa giới hạn đỉnh $Z_p(f_R) \approx \frac{L}{C r_L}$ hữu hạn và kéo tần số cộng hưởng song song $f_{R,\text{SS}} = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{r_L^2}{L^2}}$ thấp hơn $f_{R,\text{lt}}$.

---

## 4. Quy chuẩn 3 sơ đồ mạch học thuộc đi thi (1 mạch = 1 hình)

| Hình | Tên mạch điện | Linh kiện chính | Nguyên lý nối dây cần nhớ khi vẽ đi thi |
| :--- | :--- | :--- | :--- |
| **Hình 1** | Mạch cộng hưởng nối tiếp $R\text{–}L\text{–}C$ | Máy phát `EZ FG-7002C` ($U_E$), $L$ ($500$/$1000$ vòng), $C$ ($1$/$4{,}7\ \mu\text{F}$), $R$ ($100$/$10\ \Omega$), `CH1` dao động ký | Nối nối tiếp $E \to L \to C \to R \to \text{GND}$. Điện trở $R$ bắt buộc đặt ở phía nối đất (`GND`) để dây mát đầu đo `CH1` trùng mát nguồn, tránh chập mạch qua vỏ máy. |
| **Hình 2** | Mạch cộng hưởng song song $(L \parallel C)$ nối tiếp $R$ | Máy phát `EZ FG-7002C`, cặp $L \parallel C$, điện trở đo dòng $R$, `CH1` dao động ký | Mắc $L$ song song $C$ tạo cụm dao động, nối tiếp cụm này với $R$ xuống mát `GND`. Đo $U_R$ trên $R$ phản ánh dòng tổng $I = U_R / R$ (đạt cực tiểu khi cộng hưởng song song). |
| **Hình 3** | Mạch khảo sát lệch pha $\varphi$ chế độ `X–Y` | Máy phát `EZ FG-7002C`, mạch $RLC$, dao động ký `OS-5030` ở `TIME/DIV = X–Y` | `CH1 (X)` nối toàn mạch đo $u_E(t)$, `CH2 (Y)` nối hai đầu $R$ đo $u_R(t)$ cùng pha với $i(t)$, chung một điểm mát `GND` tại đầu dưới của $R$. Tại $f = f_R$, elip khép thành đoạn thẳng nghiêng ($\varphi = 0$). |

---

## 5. Bộ 7 câu hỏi luyện thi vấn đáp HUS (Chuẩn 5 tầng)

### Câu 1: Vì sao trong cả hai mạch nối tiếp và song song đều phải đặt điện trở mẫu $R$ ở phía sát dây nối đất (`GND`) rồi mới kẹp đầu đo dao động ký vào hai đầu $R$?
1. **Kết luận trực tiếp:** Để tránh nối tắt (chập mạch) linh kiện $L$ hoặc $C$ qua đường mát chung của hệ thống điện phòng thí nghiệm.
2. **Cơ sở vật lý / kỹ thuật:** Vỏ BNC ngoài của cổng `OUTPUT` máy phát `EZ FG-7002C` và vỏ BNC ngoài của `CH1`, `CH2` dao động ký `OS-5030` đều nối chung xuống đất bảo vệ (`GND`).
3. **Hệ quả nếu mắc ngược:** Nếu đặt $R$ ở nhánh trên (không nối đất) rồi kẹp dây đen của `CH1` vào đầu dưới $R$, toàn bộ nhánh $L, C$ nằm phía dưới sẽ bị ngắn mạch trực tiếp về `GND`, làm sai hoàn toàn mạch thí nghiệm và tăng dòng gây sụt áp nguồn.
4. **Dẫn chứng thực hành Bài 8:** Trong cả Hình 1, Hình 2 và Hình 3, dây đen nguồn và dây đen của `CH1`, `CH2` đều chụm tại cùng một chốt `GND` phía dưới điện trở $R$.
5. **Mẹo ghi nhớ đi thi:** "Muốn đo dòng bằng dao động ký, luôn đặt $R$ chạm đất (`GND`) làm điện trở lấy mẫu".

### Câu 2: Tại sao tần số cộng hưởng song song $f_{R,\text{SS}}$ đo được luôn thấp hơn tần số cộng hưởng nối tiếp $f_{R,\text{NT}}$ và lý thuyết $f_{R,\text{lt}}$ (nhất là tổ hợp $1000\text{ vòng} - 4{,}7\ \mu\text{F}$ lệch $-8{,}09\%$)?
1. **Kết luận trực tiếp:** Do điện trở thuần $r_L$ của cuộn dây đồng không bằng không và có tỉ lệ $r_L / (\omega L)$ lớn ở tần số thấp.
2. **Biểu thức lý thuyết chính xác:**
   $$f_{R,\text{SS}} = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{r_L^2}{L^2}} = f_{R,\text{lt}}\sqrt{1 - \frac{r_L^2 C}{L}}$$
3. **Phân tích số liệu Bài 8:** Với $N = 1000\text{ vòng}$ ($r_L$ lớn vì dây dài) kết hợp tụ lớn $C = 4{,}7\ \mu\text{F}$, thương số $\frac{r_L^2 C}{L}$ lớn nhất trong 4 tổ hợp, kéo $f_{R,\text{SS}}$ xuống $508{,}00\text{ Hz}$ so với $f_{R,\text{lt}} = 552{,}74\text{ Hz}$ (sai số $-8{,}09\%$).
4. **Đối chiếu với mạch nối tiếp:** Trong mạch nối tiếp, điều kiện $Z_L = Z_C$ không phụ thuộc vào $r_L$, nên $f_{R,\text{NT}} = 556{,}95\text{ Hz}$ rất sát lý thuyết ($+0{,}76\%$).
5. **Ý nghĩa vật lý:** Mạch song song thực tế luôn có hệ số phẩm chất $Q$ hữu hạn; $Q$ càng nhỏ thì cộng hưởng song song càng dịch mạnh về tần số thấp.

### Câu 3: Tại tần số cộng hưởng nối tiếp ($f \approx 1220\text{ Hz}$), theo lý thuyết $Z_s = 0$, nhưng tại sao thực nghiệm lại đo được $Z_{s,100} = 33{,}3\ \Omega$ và $Z_{s,10} = 65{,}0\ \Omega$?
1. **Kết luận trực tiếp:** Có hai nguyên nhân cộng hưởng vào nhau: điện trở thuần dây quấn $r_L$ của cuộn $1000\text{ vòng}$ và nội trở ra $R_0 = 50\ \Omega$ của máy phát hàm `EZ FG-7002C`.
2. **Phân tích mạch thực tế:** Khi $Z_L = Z_C$, mạch vẫn còn tổng trở thuần $r_L + R_0$ nối tiếp với $R$. Nếu đặt suất điện động hở mạch là $E_0 = 6{,}0\text{ V}$ mà không chỉnh lại $U_E$ dưới tải, điện áp trên $R$ là:
   $$U_R = \frac{R}{R + r_L + R_0} E_0 \implies Z_{\text{đo}} = \frac{E_0 - U_R}{U_R} R = r_L + R_0$$
3. **Kiểm chứng bằng số liệu Bài 8:** Khi $R = 10\ \Omega$ (nhỏ hơn $R_0 = 50\ \Omega$), sụt áp trên $R_0$ chiếm tỉ trọng rất lớn nên $Z_{s,10} = 65{,}0\ \Omega \approx r_L + R_0$; khi $R = 100\ \Omega$, người đo dễ giữ điện áp ra sát $6\text{ V}$ hơn nên $Z_{s,100} = 33{,}3\ \Omega$ gần với riêng $r_L$ hơn.
4. **Cách giảm sai số khi làm lại:** Đo trực tiếp $U_E$ bằng kênh thứ hai ngay trên hai cọc đầu vào mạch ứng với từng tần số thay vì giữ cố định một con số danh định $6{,}0\text{ V}$.
5. **Điểm cộng vấn đáp:** Nêu đúng con số nội trở $R_0 = 50\ \Omega$ in cạnh cổng `OUTPUT` của `EZ FG-7002C`.

### Câu 4: Giải thích ý nghĩa vật lý của việc đường cong $Z_s(f)$ có dạng chữ V (cực tiểu tại $f_R$), còn $Z_p(f)$ có dạng đỉnh nhọn (cực đại tại $f_R$)?
1. **Mạch nối tiếp $R\text{–}L\text{–}C$:** Tổng trở $Z_s = \sqrt{r_L^2 + \left(\omega L - \frac{1}{\omega C}\right)^2}$. Ở tần số rất thấp, tụ $C$ cản mạnh ($Z_C \to \infty$); ở tần số rất cao, cuộn $L$ cản mạnh ($Z_L \to \infty$); tại $f_R$ thì $Z_L = Z_C$ triệt tiêu nhau nên $Z_s$ nhỏ nhất ($33{,}3\ \Omega$), dòng điện $I$ đạt cực đại ($U_R$ lớn nhất).
2. **Mạch song song $(L \parallel C)$:** Ở tần số thấp, dòng đi qua cuộn $L$ dễ dàng ($Z_L$ nhỏ); ở tần số cao, dòng đi qua tụ $C$ dễ dàng ($Z_C$ nhỏ); tại $f_R$, dòng qua nhánh $L$ và nhánh $C$ cùng biên độ nhưng ngược pha $180^\circ$ nên triệt tiêu nhau ở mạch ngoài, năng lượng trao đổi nội bộ giữa $L$ và $C$ làm tổng trở ngoài $Z_p$ đạt cực đại ($1100{,}0\ \Omega$), dòng tổng $I$ giảm xuống cực tiểu ($U_R = 0{,}50\text{ V}$).
3. **Ứng dụng thực tế:** Mạch cộng hưởng nối tiếp dùng làm bộ lọc thông dải (cho tín hiệu tần số $f_R$ đi qua mạnh nhất); mạch cộng hưởng song song dùng làm bộ lọc chắn dải hoặc khung chọn sóng trong máy thu vô tuyến.

### Câu 5: So sánh phép đo dùng $R = 100\ \Omega$ và $R = 10\ \Omega$ trong Bảng 7 & Bảng 8 — điện trở nào cho đường đặc tuyến sắc nét và ít sai số hơn?
1. **Độ sắc nét (hệ số phẩm chất $Q$):** Với mạch nối tiếp, $Q = \frac{1}{R + r_L}\sqrt{\frac{L}{C}}$. Khi $R = 10\ \Omega$ nhỏ hơn $R = 100\ \Omega$, đỉnh dòng điện nhọn hơn về mặt lý thuyết.
2. **Sai số đọc trên dao động ký:** Với $R = 10\ \Omega$, điện áp $U_R = I \cdot R$ chỉ đạt $0{,}05\text{ V} \to 0{,}80\text{ V}$ (rất nhỏ ở hai cánh và vùng cộng hưởng song song), nên sai số đọc vạch chia màn CRT tăng mạnh (ví dụ ở Bảng 5 tại $500\text{–}1000\text{ Hz}$ có dao động $0{,}32 \to 0{,}35\text{ V}$).
3. **Kết luận thực hành:** Trong dải thiết bị phòng thí nghiệm HUS (nguồn có nội trở $50\ \Omega$), $R = 100\ \Omega$ cho biên độ $U_R$ lớn rõ ràng ($0{,}30 \to 4{,}50\text{ V}$), ít bị nhiễu và ít méo do nội trở nguồn hơn hẳn so với $R = 10\ \Omega$.

### Câu 6: Trong công thức giáo trình $Z = \frac{U_E - U_R}{U_R} \cdot R$, sai số phương pháp phát sinh từ đâu và lớn nhất ở vùng tần số nào?
1. **Nguồn gốc sai số phương pháp:** Giáo trình lấy hiệu đại số $U_E - U_R$ thay cho hiệu véctơ $\sqrt{U_E^2 - U_R^2}$ (vì $\vec{U}_{LC}$ lệch pha gần $90^\circ$ so với $\vec{U}_R$ khi $f \ne f_R$).
2. **Hệ quả định lượng:** Vì $U_E - U_R < \sqrt{U_E^2 - U_R^2}$ với mọi $0 < U_R < U_E$, công thức vô hướng luôn **đánh giá thấp hơn** giá trị tổng trở thực. Ví dụ tại $f = 50\text{ Hz}$ (Bảng 7, $R = 100\ \Omega$, $U_R = 0{,}30\text{ V}$): vô hướng cho $1900{,}0\ \Omega$, véctơ cho $1997{,}5\ \Omega$ (lệch thêm gần $5\%$).
3. **Vùng sai số phương pháp nhỏ nhất:** Ngay tại đỉnh cộng hưởng nối tiếp $f = f_R$, mạch mang tính thuần trở nên $\vec{U}_{LC}$ cùng pha với $\vec{U}_R$ ($\varphi = 0$), khi đó công thức vô hướng trùng khớp hoàn toàn với biểu thức véctơ.

### Câu 7: Trên dao động ký `OS-5030`, làm thế nào nhận biết chính xác thời điểm cộng hưởng nối tiếp bằng hai cách khác nhau?
1. **Cách 1 — Chế độ `Y–t` (theo biên độ):** Đưa $u_R(t)$ vào `CH1`, chọn `TIME/DIV` phù hợp để thấy rõ 2–4 chu kỳ sóng sin, vặn núm `FREQUENCY` trên `EZ FG-7002C` sao cho chiều cao đỉnh–đỉnh của sóng sin đạt **cực đại** (nhớ tắt `VARIABLE` về vị trí `CAL` để đọc đúng biên độ).
2. **Cách 2 — Chế độ `X–Y` (theo độ lệch pha — chính xác hơn):** Đưa $u_E(t)$ vào `CH1 (X)` và $u_R(t)$ vào `CH2 (Y)`, vặn `TIME/DIV` sang nấc cuối `X–Y`. Trên màn hiện hình elip Lissajous; xoay chậm tần số $f$ cho đến khi hình elip **khép hoàn toàn thành một đoạn thẳng nghiêng** ($\sin\varphi = 0 \Rightarrow \varphi = 0$). Cách này nhạy hơn cách 1 vì quanh đỉnh cực đại đường cong biên độ khá tù, còn độ mở của elip đổi rất nhanh khi lệch pha vài độ.

---

## 6. Kết luận kiểm định

- **Trạng thái số liệu:** Đã khóa sạch 100% theo `Bang_So_Lieu_Bai_8- bản chuẩn.xlsx`, khắc phục triệt để lỗi đảo cột Bảng 8 từ PDF cũ, không tự ý sửa số liệu gốc.
- **Chuẩn xuất bản:** Đạt đủ tiêu chí Times New Roman cỡ 16, LaTeX chuẩn sách in, 0 từ tiếng Anh cấm, 3 sơ đồ mạch tách riêng 1 mạch = 1 hình và 2 đồ thị $Z_s(f)$, $Z_p(f)$ đầy đủ.
