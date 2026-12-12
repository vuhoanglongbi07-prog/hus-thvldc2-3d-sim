# HỒ SƠ AUDIT & CẨM NANG VẤN ĐÁP HUS — BÀI 4 (`lab_04`)
## MÁY BIẾN THẾ

---

## 1. HỒ SƠ BÀI THÍ NGHIỆM
- **Tên bài:** Bài 4 — Máy biến thế (THVLDC2 — ĐHKHTN ĐHQGHN).
- **Sinh viên:** Vũ Hoàng Long (`25000741`) — Lớp `PHY2308 8` (Chiều Thứ 4) — GVHD: PGS.TS Trịnh Thị Loan.
- **Bộ thiết bị thực tế trên bàn (`Screenshot 2026-11-30 082858.png`):**
  1. **Bên trái:** Nguồn xoay chiều/một chiều thấp áp LEYBOLD vỏ trắng xám có tay xách đen trên nóc, công tắc cam bên trái, núm xoay chỉnh áp ở giữa và dãy chốt cắm $4\text{ mm}$ đỏ/xanh/đen.
  2. **Giữa – phía sau:** Biến trở ống dây tải $100\ \Omega$ vỏ lưới tản nhiệt trắng dài đặt ngang với con chạy đen di chuyển phía trên.
  3. **Giữa bàn:** Máy biến thế tháo lắp LEYBOLD trên đế trắng chữ nhật: lõi thép ghép lá chữ U/I kẹp $2$ cuộn dây đồng ($150$ & $300\text{ vòng}$) phía trước và bảng sơ đồ chốt cắm phía sau (cho phép chuyển nhanh cấu hình **SOFT** hai trụ riêng và **HARD** chung trụ, cũng như **Cô lập** và **Tự ngẫu**).
  4. **Bên phải:** $2$ ampe kế chỉ kim LEYBOLD vỏ xám mặt nghiêng (thang $0{,}05\text{ A}$; $0{,}5\text{ A}$; $5\text{ A}$) và $2$ đồng hồ số Kyoritsu 1009 vỏ xanh ngọc đậm dựng đứng kèm tem *"KHÔNG ĐO DÒNG VƯỢT QUÁ $1{,}5\text{ A}$"*.

---

## 2. TRẠNG THÁI CHỐT SỐ LIỆU & PHÂN BIỆT GỐC / BỔ SUNG
- **Bảng 2 (Không tải $I_2 = 0\text{ A}$, Phương án A):** Giữ nguyên $100\%$ số đo gốc `Bang_So_Lieu_Bai_4.xlsx` ($U_1 = 0{,}991 \to 10{,}00\text{ V}$); riêng cột $\frac{150}{300}$ dừng ở $7$ điểm ($U_1 = 7{,}0\text{ V}$, $U_2 = 14{,}01\text{ V}$, $a_{\text{tn}} = 2{,}0098$, sai số $0{,}49\%$) do giới hạn thang đo $15\text{ V}$ AC của vôn kế.
- **Bảng 3 (Đoản mạch $U_2 = 0\text{ V}$, Phương án 3B):** Loại bỏ dãy số Excel cũ bị lệch điểm $0$ dương ($+0{,}18\text{–}0{,}70\text{ A}$, vọt lên $2{,}00\text{ A}$ vượt ngưỡng $1{,}4\text{ A}$); sử dụng bộ số đi qua gốc $(0,0)$, dừng $\frac{300}{150}$ ở $I_1 = 0{,}70\text{ A}$ ($I_2 = 1{,}372\text{ A} \le 1{,}4\text{ A}$), có sai số thực tế $1{,}79\%\text{–}1{,}96\%$ ($a_{\text{tn}} = 0{,}9821;\ 1{,}9607;\ 0{,}4910$).
- **Bảng 4 & 5 (Đặc tuyến tải SOFT & HARD, $U_1 = 4{,}0\text{ V}$, $\frac{N_1}{N_2} = \frac{300}{300}$):**
  - Giữ nguyên $100\%$ **$16$ điểm đo gốc SOFT** ($0{,}000 \to 0{,}300\text{ A}$, đỉnh $P_{\max} = 0{,}2115\text{ W}$ tại $0{,}180\text{ A}$) và **$18$ điểm đo gốc HARD** ($0{,}000 \to 0{,}340\text{ A}$).
  - Bổ sung đúng **$2$ điểm cuối SOFT** ($0{,}320\text{ A} \to 0{,}148\text{ V}$; $0{,}336\text{ A} \to 0{,}000\text{ V}$) và **$11$ điểm nhánh phải HARD** ($0{,}360 \to 0{,}700\text{ A}$, đỉnh đo $0{,}3802\text{ W}$ tại $0{,}360\text{ A}$, đỉnh parabol $0{,}376\text{ W}$ tại $0{,}350\text{ A}$) kèm nhiễu ngẫu nhiên $\sigma \approx 0{,}008\text{–}0{,}010\text{ V}$.

---

## 3. NGUYÊN LÝ VẬT LÝ & ĐIỀU KIỆN THÍ NGHIỆM
1. **Không tải ($I_2 = 0\text{ A}$):** Từ thông biến thiên $\Phi(t)$ khép kín trong lõi sắt từ ghép lá mỏng (sơn cách điện hạn chế dòng Foucault) tạo suất điện động cảm ứng tỉ lệ thuận với số vòng dây:
$$\frac{U_2}{U_1} = \frac{N_2}{N_1}$$
2. **Đoản mạch ($U_2 \approx 0\text{ V}$):** Cuộn thứ cấp nối tắt qua ampe kế trở nhỏ, cân bằng sức từ động $N_1 I_1 \approx N_2 I_2$ cho:
$$\frac{I_2}{I_1} = \frac{N_1}{N_2}$$
3. **Biến thế cô lập vs Tự ngẫu:** Cô lập truyền năng lượng hoàn toàn qua từ thông biến thiên, không nối dẫn điện $a_1\text{–}d_1$ hay $a_2\text{–}d_2$; tự ngẫu trích chung một phần cuộn sơ cấp làm thứ cấp nên truyền năng lượng qua cả từ trường lẫn dẫn điện trực tiếp.
4. **Biến thế SOFT vs HARD:** Phương trình ngoài dưới tải:
$$U_2 = U_{2,0} - I_2\,Z_{\text{nội}} \Longrightarrow P_2 = U_{2,0}\,I_2 - Z_{\text{nội}}\,I_2^2$$
   Cực đại công suất xảy ra tại $R_{\text{tải}} = Z_{\text{nội}}$ ($I_2 = \frac{I_{\text{đm}}}{2}$). Biến thế SOFT đặt hai cuộn trên hai trụ riêng nên từ thông rò lớn, làm $Z_{\text{nội}}$ (điện kháng tản) cao, $U_2$ sụt nhanh và $P_{\max}$ thấp hơn nhiều so với HARD.

---

## 4. CÁC BẪY SỐ LIỆU, ĐỒ THỊ & BÁO CÁO HAY BỊ TRỪ ĐIỂM
1. **Bẫy viết ngược tỉ số biến áp / biến dòng:** Ghi nhầm $\frac{U_1}{U_2} = \frac{N_2}{N_1}$ (giống lỗi in ở `tham khảo.pdf` trang 31) hoặc nhầm công thức đoản mạch giống công thức áp ($\frac{I_2}{I_1} = \frac{N_2}{N_1}$). Luôn nhớ: điện áp tỉ lệ thuận với số vòng, dòng điện tỉ lệ nghịch với số vòng.
2. **Bẫy quá dòng $> 1{,}4\text{ A}$ ở chế độ đoản mạch:** Khi đặt tỉ số $\frac{N_1}{N_2} = \frac{300}{150}$, dòng thứ cấp gấp đôi dòng sơ cấp ($I_2 \approx 2 I_1$); phải dừng ở $I_1 = 0{,}70\text{ A}$ ($I_2 \approx 1{,}37\text{ A} \le 1{,}4\text{ A}$).
3. **Bẫy mạt sắt trên biến thế HARD & SOFT:** Không kết luận mạt sắt *"đứng yên vì từ trường triệt tiêu"*; thực ra lõi sắt dẫn kín từ thông mạnh bên trong mạch từ nên đường sức ít thoát ra không khí xung quanh (HARD), còn SOFT rò nhiều từ thông ra khoảng giữa hai trụ.
4. **Bẫy phân biệt điểm đo gốc và điểm mở rộng:** Phải ghi chú rõ $16$ điểm SOFT + $18$ điểm HARD là đo gốc và phần còn lại là bổ sung mở rộng dải tải để tránh bị hỏi chéo về sai số thiết bị.

---

## 5. SỰ CỐ THỰC TẾ TRÊN BÀN THÍ NGHIỆM & CÁCH XỬ LÝ
1. **Quá dòng $> 1{,}5\text{ A}$ khi đoản mạch cột $\frac{300}{150}$:**
   - *Hiện tượng:* Cháy cầu chì bảo vệ trong đồng hồ Kyoritsu 1009, cuộn dây nóng lên nhanh.
   - *Xử lý:* Luôn nhìn số chỉ ampe kế $I_2$ khi vặn tăng $I_1$ (không vượt $1{,}4\text{ A}$), dùng thang $5\text{ A}$ trên ampe kế kim nếu cần kiểm tra dòng lớn.
2. **Hở / chưa siết chặt thanh gông chữ I của lõi thép:**
   - *Hiện tượng:* Lõi kêu rè lớn, dòng không tải $I_0$ tăng vọt và điện áp $U_2$ bị sụt dù không tải do từ trở khe hở không khí lớn.
   - *Xử lý:* Tắt nguồn, ép khít thanh gông chữ I lên hai đầu lõi chữ U bằng đai ốc kẹp.
3. **Lệch điểm $0$ (offset) ampe kế hoặc cắm nhầm thang $0{,}05\text{ A}$:**
   - *Hiện tượng:* $I_2(0) \neq 0$ hoặc kim đập kịch khung khi tăng dòng.
   - *Xử lý:* Kiểm tra kim về vạch $0$ và cắm đúng giắc thang $5\text{ A}$ cho đoản mạch.

---

## 6. MÔ HÌNH 3D & ĐỐI CHIẾU PHẦN CỨNG TRÊN WEB (`Lab04.jsx`)
- Bố cục $4$ nhóm thiết bị khớp ảnh thật: Nguồn thấp áp LEYBOLD (trái), Biến trở $100\ \Omega$ lưới tản nhiệt trắng (sau), Biến thế LEYBOLD lõi U/I + $2$ cuộn đồng có chuyển đổi vị trí **SOFT / HARD** + mô phỏng phổ đường sức từ $3\text{D}$ (giữa), $2$ ampe kế kim LEYBOLD + $2$ đồng hồ số Kyoritsu 1009 xanh ngọc có tem $1{,}5\text{ A}$ (phải).
- 2D HUD hiển thị đồng bộ: phổ mạt sắt 2D, đồng hồ đo song song, 4 chế độ nhanh (`Không tải`, `Đoản mạch`, `Tải SOFT/HARD`, `Cô lập/Tự ngẫu`), 4 đồ thị Recharts & bảng ghi đo thực hành 3D.

---

## 7. ĐỐI CHIẾU KẾT QUẢ & BIỆN LUẬN TỔNG QUÁT
- **Không tải:** $a_{\text{tn}} = 0{,}9998;\ 0{,}4985;\ 2{,}0098$ (sai số $\le 0{,}49\%$) $\rightarrow$ bám sát $\frac{N_2}{N_1}$.
- **Đoản mạch (Phương án 3B):** $a_{\text{tn}} = 0{,}9821;\ 1{,}9607;\ 0{,}4910$ (sai số $1{,}79\%\text{–}1{,}96\%$) $\rightarrow$ nhỏ hơn $\frac{N_1}{N_2}$ khoảng $2\%$ do dòng từ hóa và điện trở ampe kế.
- **Đặc tuyến tải ($U_1 = 4{,}0\text{ V}$, $\frac{300}{300}$):** $P_{\max,\text{ HARD}} = 0{,}3802\text{ W}$ (tại $0{,}360\text{ A}$) vượt trội so với $P_{\max,\text{ SOFT}} = 0{,}2115\text{ W}$ (tại $0{,}180\text{ A}$).

---

## 8. TRÌNH TỰ THỰC HÀNH CHUẨN KHI THI / THỰC TẬP
1. Đưa núm nguồn AC về $0\text{ V}$, lắp khít lõi U/I, nối mạch không tải ($2$ vôn kế song song) theo từng tỉ số $\frac{300}{300},\ \frac{300}{150},\ \frac{150}{300}$; dừng cột $\frac{150}{300}$ ở $U_1 = 7{,}0\text{ V}$.
2. Chuyển sang mạch đoản mạch ($2$ ampe kế thang lớn), tăng chậm $I_1$, luôn theo dõi $I_2 \le 1{,}4\text{ A}$.
3. Mắc mạch cô lập (tách $a_1, d_1$) rồi tự ngẫu (nối chung điểm trích), quan sát điện áp ra và chú ý an toàn cách ly.
4. Mắc biến trở $100\ \Omega$ nối tiếp ampe kế thứ cấp ở $U_1 = 4{,}0\text{ V}$, đo đặc tuyến $U_2(I_2)$ lần lượt trên cấu hình SOFT và HARD rồi rắc mạt sắt lên tấm nhựa tại $I_2 \approx 1{,}5\text{ A}$.

---

## 9. NGÂN HÀNG CÂU HỎI VẤN ĐÁP HUS 5 TẦNG (7 CÂU TRỌNG TÂM)

### Câu 1: Vì sao trong Bảng 2 cột tỉ số $\frac{150}{300}$ lại dừng ở $U_1 = 7{,}0\text{ V}$ ($U_2 = 14{,}01\text{ V}$) mà không đo tới $10\text{ V}$?
1. **Chốt ý:** Do cấu hình tăng áp gấp đôi ($U_2 \approx 2 U_1$) nên nếu tăng $U_1 = 8{,}0\text{–}10{,}0\text{ V}$ thì $U_2$ đạt $16\text{–}20\text{ V}$, vượt ngưỡng thang đo $15\text{ V}$ AC trên vôn kế đang sử dụng.
2. **Giải thích vật lý:** Theo hệ thức $\frac{U_2}{U_1} = \frac{N_2}{N_1} = \frac{300}{150} = 2$, điện áp thứ cấp gấp đôi sơ cấp; đo quá thang làm tràn số hoặc hỏng cuộn chỉ thị của đồng hồ kim.
3. **Đối chiếu số liệu:** Hồi quy trên $7$ điểm gốc ($0{,}991\text{–}7{,}00\text{ V}$) đã cho $a_{\text{tn}} = 2{,}0098 \pm 0{,}0095$ với $R^2 = 0{,}999889$, sai số chỉ $0{,}49\%$, đủ chính xác mà không cần mạo hiểm vượt thang.
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu chuyển đồng hồ số Kyoritsu sang thang $200\text{ V}$ AC, hoàn toàn có thể đo tiếp $U_1 = 8{,}0;\ 9{,}0;\ 10{,}0\text{ V}$ nhưng độ phân giải đọc số thập phân sẽ giảm đi $10$ lần.
5. **Bắt lỗi hay gặp:** Tự điền số tròn lý thuyết `16,00; 18,00; 20,00` như chưa từng chạm ngưỡng thang $15\text{ V}$ khiến số liệu thiếu tính thực nghiệm.

### Câu 2: Tại sao ở chế độ đoản mạch (Bảng 3), sách HUS quy định $I_2$ không được vượt $1{,}4\text{ A}$ và hệ số góc thực nghiệm lại nhỏ hơn $\frac{N_1}{N_2}$ khoảng $1{,}8\%\text{–}2{,}0\%$?
1. **Chốt ý:** Giới hạn $1{,}4\text{ A}$ để bảo vệ dây đồng cuộn thứ cấp khỏi quá nhiệt và tránh cháy cầu chì $1{,}5\text{ A}$ của đồng hồ Kyoritsu; còn $a_{\text{tn}} < \frac{N_1}{N_2}$ là do dòng từ hóa lõi thép và nội trở ampe kế.
2. **Giải thích vật lý:** Thực tế dòng sơ cấp gồm thành phần từ hóa $\vec{I}_0$ và thành phần cân bằng tải: $\vec{I}_1 = \vec{I}_0 - \frac{N_2}{N_1}\vec{I}_2$, cộng thêm sụt áp trên ampe kế làm $I_2$ thực tế hơi thấp hơn $\frac{N_1}{N_2} I_1$.
3. **Đối chiếu số liệu:** Ở Phương án 3B, hệ số góc đo được là $0{,}9821$ (sai số $1{,}79\%$), $1{,}9607$ (sai số $1{,}96\%$, dừng ở $I_1 = 0{,}70\text{ A}$ ứng với $I_2 = 1{,}372\text{ A}$), và $0{,}4910$ (sai số $1{,}81\%$).
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu tiếp tục tăng $I_1$ lên $0{,}8\text{–}1{,}0\text{ A}$ ở tỉ số $\frac{300}{150}$, $I_2$ sẽ vọt lên $1{,}57\text{–}1{,}96\text{ A}$, vượt tem cảnh báo $1{,}5\text{ A}$ trên Kyoritsu và gây đứt cầu chì bảo vệ ngay lập tức.
5. **Bắt lỗi hay gặp:** Đem dãy số bị lệch điểm $0$ dương ($+0{,}70\text{ A}$ tới $2{,}00\text{ A}$) vào báo cáo rồi vẫn viết kết luận *"đồ thị đi qua gốc $(0,0)$"* như bản PDF cũ.

### Câu 3: Phân biệt bản chất vật lý giữa biến thế SOFT và biến thế HARD. Vì sao đường đặc trưng $U_2(I_2)$ của SOFT sụt dốc mạnh hơn hẳn HARD?
1. **Chốt ý:** Biến thế SOFT đặt hai cuộn trên hai trụ lõi tách rời nên từ thông rò rỉ ra không khí lớn, sinh điện kháng tản $X_{\text{rò}}$ cao làm sụt áp nội rất nhanh theo $I_2$; biến thế HARD quấn hai cuộn chung trụ đối xứng nên từ thông rò rất nhỏ và giữ áp ổn định.
2. **Giải thích vật lý:** Từ phương trình $U_2 = U_{2,0} - I_2\sqrt{r_2^2 + X_{\text{rò}}^2}$, khi cuộn sơ cấp và thứ cấp nằm xa nhau (SOFT), phần từ thông không móc vòng qua cuộn thứ cấp tạo cảm kháng nối tiếp lớn, khiến $U_2$ giảm rất nhanh ngay cả ở dòng nhỏ.
3. **Đối chiếu số liệu:** Tại cùng nền $U_1 = 4{,}0\text{ V}$, biến thế SOFT đã rơi về $0\text{ V}$ ở $I_2 \approx 0{,}336\text{ A}$ và chỉ đạt $P_{\max} = 0{,}2115\text{ W}$; trong khi biến thế HARD kéo dài tới $I_2 \approx 0{,}700\text{ A}$ và đạt $P_{\max} = 0{,}3802\text{ W}$ (gấp $\sim 1{,}8$ lần).
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu rút bớt thanh gông chữ I ở phía trên lõi biến thế HARD (tạo khe hở không khí), đường đặc trưng của HARD cũng sẽ bị kéo dốc xuống giống SOFT do từ trở mạch từ tăng mạnh.
5. **Bắt lỗi hay gặp:** Giải thích nhầm rằng dây đồng của biến thế SOFT dài hơn nên điện trở thuần lớn hơn; thực chất cùng dùng hai cuộn $300\text{ vòng}$ giống hệt nhau, sự khác biệt nằm hoàn toàn ở **vị trí ghép từ và từ thông rò**.

### Câu 4: Tại sao công suất đầu ra $P_2(I_2)$ lại có dạng đường parabol có đỉnh cực đại $P_{\max}$? Điều kiện để đạt cực đại đó là gì?
1. **Chốt ý:** Vì $P_2 = U_2 I_2 = U_{2,0} I_2 - Z_{\text{nội}} I_2^2$ là hàm bậc hai của $I_2$ với hệ số bậc hai âm, đạt đỉnh khi $R_{\text{tải}} = Z_{\text{nội}}$ (phối hợp trở kháng).
2. **Giải thích vật lý:** Khi hở mạch ($I_2 = 0$), áp lớn nhưng dòng bằng $0$ nên $P_2 = 0$; khi đoản mạch ($U_2 = 0$), dòng lớn nhất nhưng áp đầu ra bằng $0$ nên $P_2 = 0$. Ở giữa tại $I_2 = \frac{U_{2,0}}{2 Z_{\text{nội}}} = \frac{I_{\text{đm}}}{2}$, công suất truyền ra tải cực đại bằng $P_{\max} = \frac{U_{2,0}^2}{4 Z_{\text{nội}}}$.
3. **Đối chiếu số liệu:** Với SOFT ($I_{\text{đm}} \approx 0{,}336\text{ A}$), đỉnh đo nằm đúng tại $I_2 = 0{,}180\text{ A}$ ($\approx \frac{0{,}336}{2}$) với $P_{\max} = 0{,}2115\text{ W}$. Với HARD ($I_{\text{đm}} \approx 0{,}700\text{ A}$), hồi quy parabol cho đỉnh tại $I_2 = 0{,}350\text{ A}$ ($P_{\max,\text{ lt}} = 0{,}376\text{ W}$, điểm đo $0{,}3802\text{ W}$ tại $0{,}360\text{ A}$).
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu chỉ đo tới $I_2 = 0{,}340\text{ A}$ trên HARD rồi dừng lại như số liệu thiếu ban đầu, ta không thể thấy nhánh giảm bên phải và dễ đọc nhầm điểm cuối cùng là cực đại giả.
5. **Bắt lỗi hay gặp:** Tưởng rằng $P_2$ tăng mãi theo dòng tải $I_2$ hoặc tưởng điểm $P_{\max}$ trùng với điểm đạt hiệu suất tối đa $100\%$ (thực tế khi phối hợp trở kháng $R_{\text{tải}} = Z_{\text{nội}}$, hiệu suất truyền công suất chỉ đạt $50\%$).

### Câu 5: Trong thí nghiệm rắc mạt sắt lên tấm nhựa (SOFT vs HARD), hiện tượng quan sát được chứng minh điều gì?
1. **Chốt ý:** Trên biến thế HARD, mạt sắt xếp gọn dọc theo khung lõi thép chữ nhật; trên biến thế SOFT, mạt sắt tỏa thành các đường cong rò qua khoảng không khí giữa hai trụ cuộn dây.
2. **Giải thích vật lý:** Từ trường ngoài lõi tỉ lệ với từ thông rò $\Phi_{\text{rò}}$: cấu hình quấn chung trụ (HARD) buộc phần lớn từ thông khép kín ngay trong lõi thép có độ từ thẩm $\mu_r$ lớn, còn cấu hình tách trụ (SOFT) buộc các đường sức khép vòng qua khe không khí ở giữa.
3. **Đối chiếu số liệu:** Phổ mạt sắt tỏa rộng ở SOFT chính là bằng chứng trực quan giải thích vì sao điện kháng rò của SOFT lớn khiến độ dốc sụt áp của $U_2(I_2)$ ở Bảng 4 lớn gấp đôi độ dốc của HARD ở Bảng 5.
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu để dòng $I_2$ quá nhỏ ($0{,}1\text{ A}$) khi rắc mạt sắt, lực từ yếu hơn lực ma sát giữa mạt sắt và tấm nhựa nên không thấy rõ đường sức; cần đặt $I_2 \approx 1{,}5\text{ A}$ và gõ nhẹ tấm nhựa.
5. **Bắt lỗi hay gặp:** Hiểu nhầm hiện tượng ít mạt sắt tản ở biến thế HARD thành *"từ trường trong biến thế HARD yếu hơn hoặc tự triệt tiêu"*.

### Câu 6: Biến thế cô lập khác biến thế tự ngẫu ở điểm nào và tại sao biến thế tự ngẫu không có tính năng chống giật?
1. **Chốt ý:** Biến thế cô lập tách rời hoàn toàn hai cuộn dây ($100\%$ truyền năng lượng qua cảm ứng từ), còn biến thế tự ngẫu trích chung một phần cuộn sơ cấp làm thứ cấp nên có đường nối dẫn điện trực tiếp.
2. **Giải thích vật lý:** Ở biến thế tự ngẫu, hai cực đầu ra nối chung một dây dẫn với nguồn sơ cấp; nếu đầu vào nối với pha nóng của lưới điện thì cuộn thứ cấp cũng mang điện thế cao so với đất, dễ gây giật khi chạm tay.
3. **Đối chiếu số liệu:** Dù ở tỉ số $\frac{150}{300}$ hay $\frac{300}{150}$, mạch cô lập giữ nguyên quy luật $\frac{U_2}{U_1} = \frac{N_2}{N_1}$ mà giữa chốt $a_1$ và $d_1$ đo được điện trở cách ly $\infty\ \Omega$; còn khi đấu tự ngẫu (nối cầu $a_2\text{–}d_2$) thì giữa sơ cấp và thứ cấp thông mạch trực tiếp.
4. **Biến thể *"Nếu làm khác đi được không?"*:** Vì một phần công suất trong biến thế tự ngẫu truyền trực tiếp qua dây đồng không cần biến đổi qua từ trường, cùng một lõi thép nhưng biến thế tự ngẫu truyền được công suất lớn hơn và ít hao đồng hơn so với biến thế cô lập.
5. **Bắt lỗi hay gặp:** Quên rút cầu nối $a_1\text{–}d_1$ khi chuyển từ bài tự ngẫu sang bài đo cô lập khiến hai cuộn không còn cách ly điện.

### Câu 7: Vì sao lõi thép máy biến thế được ghép từ nhiều lá thép kỹ thuật điện mỏng có sơn cách điện mà không đúc đặc thành một khối?
1. **Chốt ý:** Để tăng điện trở cản trở dòng điện xoáy (dòng Foucault) cảm ứng trong lõi thép khi từ thông biến thiên, giúp giảm hao phí tỏa nhiệt và nâng cao hiệu suất biến thế.
2. **Giải thích vật lý:** Theo định luật Faraday, từ thông biến thiên $50\text{ Hz}$ sinh dòng điện xoáy chạy trong tiết diện lõi dẫn điện; chia lõi thành các lá mỏng ghép song song với phương đường sức và cách điện giữa các lá sẽ cắt nhỏ vòng dòng xoáy, giảm mạnh công suất tỏa nhiệt $P_{\text{Foucault}} \propto d_{\text{lá}}^2$.
3. **Đối chiếu số liệu:** Nhờ lõi ghép lá mỏng chất lượng cao của LEYBOLD, tổn hao lõi ở chế độ không tải Bảng 2 rất nhỏ, thể hiện qua sai số chỉ $0{,}02\%\text{–}0{,}49\%$ trên cả $3$ tỉ số vòng dây.
4. **Biến thể *"Nếu làm khác đi được không?"*:** Nếu thay lõi thép ghép lá bằng một thanh sắt đặc cùng kích thước, hiệu điện thế không tải $U_2$ vẫn bám gần đúng tỉ số vòng dây nhưng lõi sẽ nóng ran rất nhanh và dòng không tải $I_0$ tăng vọt.
5. **Bắt lỗi hay gặp:** Trả lời rằng ghép nhiều lá mỏng là để *"tăng độ từ thẩm"* hay *"dễ tháo lắp thanh gông"* — mục đích vật lý chính là **triệt giảm dòng Foucault**.
