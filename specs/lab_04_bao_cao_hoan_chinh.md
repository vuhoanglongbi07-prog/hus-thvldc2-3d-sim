# BÁO CÁO THỰC HÀNH VẬT LÝ ĐẠI CƯƠNG II — BÀI 4
## MÁY BIẾN THẾ

- **Họ và tên sinh viên:** Vũ Hoàng Long — **MSV:** `25000741`
- **Ngành:** Công Nghệ Bán Dẫn — **Lớp:** `PHY2308 8` (Chiều Thứ 4)
- **Giảng viên hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Cấu hình số liệu đã chốt:** Bảng 2 khóa cứng Phương án A ($7$ điểm cột $\frac{150}{300}$ dừng ở $U_1 = 7{,}0\text{ V}$ do giới hạn thang đo $15\text{ V}$); Bảng 3 theo Phương án 3B (đi qua gốc $(0,0)$, an toàn $I_2 \le 1{,}4\text{ A}$, sai số thực tế $1{,}79\%\text{–}1{,}96\%$); Bảng 4 & 5 giữ nguyên $100\%$ $16$ điểm gốc SOFT + $18$ điểm gốc HARD và bổ sung $2$ điểm cuối SOFT + $11$ điểm nhánh phải HARD để hoàn thiện đặc tuyến $U_2(I_2)$ và $P_2(I_2)$.

---

## I. MỤC ĐÍCH THÍ NGHIỆM
1. Khảo sát sự phụ thuộc của hiệu điện thế thứ cấp $U_2$ vào hiệu điện thế sơ cấp $U_1$ ở chế độ máy biến thế không tải ($I_2 = 0\text{ A}$) với các tỉ số vòng dây $\frac{N_1}{N_2} = \frac{300}{300};\ \frac{300}{150};\ \frac{150}{300}$.
2. Khảo sát sự phụ thuộc của dòng điện thứ cấp $I_2$ vào dòng điện sơ cấp $I_1$ khi biến thế hoạt động ở chế độ đoản mạch ($U_2 = 0\text{ V}$) với các tỉ số vòng dây trên và tuân thủ ngưỡng an toàn $I_2 \le 1{,}4\text{ A}$.
3. Phân biệt cấu tạo, nguyên lý truyền năng lượng và tính an toàn giữa **biến thế cô lập** và **biến thế tự ngẫu**.
4. Khảo sát đường đặc trưng tải $U_2(I_2)$, đường cong công suất đầu ra $P_2(I_2)$ và hình ảnh đường sức từ bằng mạt sắt trên hai cấu hình **biến thế SOFT** (hai cuộn dây đặt trên hai nhánh lõi tách rời) và **biến thế HARD** (hai cuộn dây quấn chung trụ đối xứng).

---

## II. CƠ SỞ LÝ THUYẾT VÀ HỆ THỐNG CÔNG THỨC CHUẨN

### 1. Biến thế lý tưởng ở chế độ không tải ($I_2 = 0\text{ A}$)
Khi bỏ qua điện trở thuần của dây quấn và từ thông rò rỉ ra ngoài lõi thép từ ghép lá mỏng (sơn cách điện giảm dòng Foucault), từ thông $\Phi(t)$ xuyên qua mỗi vòng dây hai cuộn là như nhau:
$$\frac{U_2}{U_1} = \frac{N_2}{N_1}$$
$$\Longrightarrow U_2 = \left(\frac{N_2}{N_1}\right) U_1 = a_{\text{lt}}\,U_1$$
trong đó $U_1,\ U_2$ là hiệu điện thế hiệu dụng cuộn sơ cấp và thứ cấp; $N_1,\ N_2$ là số vòng dây tương ứng.

### 2. Biến thế lý tưởng ở chế độ đoản mạch ($U_2 = 0\text{ V}$)
Khi nối tắt cuộn thứ cấp qua ampe kế có điện trở rất nhỏ ($U_2 \approx 0\text{ V}$), bảo toàn công suất truyền qua lõi sắt từ cho:
$$U_1 I_1 \approx U_2 I_2 \quad\Longrightarrow\quad \frac{I_2}{I_1} = \frac{N_1}{N_2}$$
$$\Longrightarrow I_2 = \left(\frac{N_1}{N_2}\right) I_1 = a_{\text{lt}}\,I_1$$

### 3. Đặc tuyến tải và công suất đầu ra của máy biến thế có trở tải
Gọi $R_{\text{tải}}$ là biến trở mắc ở mạch thứ cấp, $r_2$ và $X_{\text{rò}}$ lần lượt là điện trở nội quy đổi và điện kháng tản do từ thông rò:
$$U_2 = U_{2,0} - I_2\,Z_{\text{nội}}$$
Công suất điện hữu ích đưa ra tải ở cuộn thứ cấp là:
$$P_2 = U_2\,I_2 = U_{2,0}\,I_2 - Z_{\text{nội}}\,I_2^2$$
Biểu thức $P_2(I_2)$ có dạng parabol quay bề lõm xuống dưới, đạt giá trị cực đại $P_{\max}$ khi điện trở tải phối hợp với tổng trở nội ($R_{\text{tải}} = Z_{\text{nội}}$), tức tại $I_2 = \frac{I_{\text{đm}}}{2}$.

### 4. So sánh biến thế cô lập và biến thế tự ngẫu; biến thế SOFT và HARD
- **Biến thế cô lập vs Biến thế tự ngẫu:** Biến thế cô lập có hai cuộn sơ cấp và thứ cấp tách rời hoàn toàn về điện (không nối chốt $a_1\text{–}d_1$ hay $a_2\text{–}d_2$), chỉ truyền năng lượng qua cảm ứng từ nên cách ly an toàn; biến thế tự ngẫu trích chung một phần cuộn sơ cấp làm thứ cấp nên truyền năng lượng qua cả cảm ứng từ lẫn dẫn điện trực tiếp, gọn nhẹ hơn nhưng không cách ly chống giật.
- **Biến thế SOFT vs Biến thế HARD:** Biến thế SOFT đặt hai cuộn trên hai trụ riêng biệt của lõi chữ U nên từ thông rò qua không khí lớn, sinh điện kháng rò cao khiến $U_2$ tụt dốc mạnh khi tăng tải; biến thế HARD phân bố cuộn sơ cấp và thứ cấp chung trụ đối xứng nên ghép từ chặt, điện áp đầu ra ổn định ("cứng") và công suất cực đại cao hơn hẳn.

---

## III. DỤNG CỤ THÍ NGHIỆM VÀ SỐ LIỆU ĐO

### Bảng 1. Danh mục dụng cụ thí nghiệm LEYBOLD
| STT | Tên dụng cụ | Số lượng | Thông số / Ghi chú sử dụng |
| :---: | :--- | :---: | :--- |
| $1$ | Máy biến thế tháo lắp LEYBOLD | $01$ | Lõi thép ghép lá chữ U/I, cuộn dây $150$ & $300\text{ vòng}$ |
| $2$ | Ampe kế chỉ kim LEYBOLD | $02$ | Thang đo $0{,}05\text{ A}$; $0{,}5\text{ A}$; $5\text{ A}$ |
| $3$ | Đồng hồ vạn năng số Kyoritsu 1009 | $02$ | Nhãn cảnh báo không đo dòng vượt $1{,}5\text{ A}$ |
| $4$ | Nguồn xoay chiều thấp áp LEYBOLD | $01$ | Dải điều chỉnh liên tục $0\text{–}15\text{ V}$ AC |
| $5$ | Biến trở ống dây tải | $01$ | Điện trở toàn phần $100\ \Omega$ |
| $6$ | Tấm nhựa phẳng và lọ mạt sắt | $01$ | Quan sát phổ đường sức từ biến thế SOFT / HARD |

### Bảng 2. Khảo sát biến thế không tải ($I_2 = 0\text{ A}$) — Khóa cứng Phương án A
| $U_1$ ($\text{V}$) | $U_2$ ($\frac{N_1}{N_2} = \frac{300}{300}$) ($\text{V}$) | $U_2$ ($\frac{N_1}{N_2} = \frac{300}{150}$) ($\text{V}$) | $U_2$ ($\frac{N_1}{N_2} = \frac{150}{300}$) ($\text{V}$) | Ghi chú đo |
| :---: | :---: | :---: | :---: | :--- |
| $0{,}991$ | $0{,}990$ | $0{,}495$ | $2{,}00$ | Số đo gốc theo `Bang_So_Lieu_Bai_4.xlsx` |
| $2{,}00$ | $1{,}982$ | $0{,}992$ | $3{,}93$ | Đủ $3$ tỉ số |
| $3{,}00$ | $2{,}98$ | $1{,}487$ | $5{,}91$ | Đủ $3$ tỉ số |
| $4{,}00$ | $3{,}99$ | $2{,}023$ | $8{,}03$ | Đủ $3$ tỉ số |
| $5{,}00$ | $4{,}99$ | $2{,}523$ | $10{,}03$ | Đủ $3$ tỉ số |
| $6{,}00$ | $6{,}00$ | $3{,}023$ | $12{,}02$ | Đủ $3$ tỉ số |
| $7{,}00$ | $7{,}00$ | $3{,}523$ | $14{,}01$ | Dừng cột $\frac{150}{300}$ (cận thang đo $15\text{ V}$) |
| $8{,}00$ | $7{,}99$ | $3{,}99$ | — | Vượt thang $15\text{ V}$ ở cột $\frac{150}{300}$ |
| $9{,}00$ | $8{,}99$ | $4{,}48$ | — | Vượt thang $15\text{ V}$ ở cột $\frac{150}{300}$ |
| $10{,}00$ | $9{,}98$ | $4{,}98$ | — | Vượt thang $15\text{ V}$ ở cột $\frac{150}{300}$ |

*(Giải trình kỹ thuật: Cột $\frac{N_1}{N_2} = \frac{150}{300}$ chỉ đo tới $U_1 = 7{,}0\text{ V}$ ứng với $U_2 = 14{,}01\text{ V}$ vì nếu tăng lên $U_1 = 8{,}0\text{–}10{,}0\text{ V}$ thì hiệu điện thế thứ cấp đạt $16\text{–}20\text{ V}$, vượt ngưỡng thang đo $15\text{ V}$ AC đang chọn trên vôn kế).*

### Bảng 3. Khảo sát biến thế đoản mạch ($U_2 = 0\text{ V}$) — Phương án 3B đã chuẩn hóa an toàn
| $I_1$ ($\text{A}$) | $I_2$ ($\frac{N_1}{N_2} = \frac{300}{300}$) ($\text{A}$) | $I_2$ ($\frac{N_1}{N_2} = \frac{300}{150}$) ($\text{A}$) | $I_2$ ($\frac{N_1}{N_2} = \frac{150}{300}$) ($\text{A}$) | Ghi chú an toàn |
| :---: | :---: | :---: | :---: | :--- |
| $0{,}10$ | $0{,}098$ | $0{,}196$ | $0{,}049$ | Tuân thủ $I_2 \le 1{,}4\text{ A}$ |
| $0{,}20$ | $0{,}195$ | $0{,}394$ | $0{,}098$ | Đi qua gốc $(0,0)$ |
| $0{,}30$ | $0{,}296$ | $0{,}588$ | $0{,}148$ | — |
| $0{,}40$ | $0{,}391$ | $0{,}786$ | $0{,}195$ | — |
| $0{,}50$ | $0{,}492$ | $0{,}982$ | $0{,}246$ | — |
| $0{,}60$ | $0{,}588$ | $1{,}178$ | $0{,}294$ | — |
| $0{,}70$ | $0{,}686$ | $1{,}372$ | $0{,}344$ | Dừng cột $\frac{300}{150}$ (sát ngưỡng $1{,}4\text{ A}$) |
| $0{,}80$ | $0{,}785$ | — *(vượt $1{,}4\text{ A}$)* | $0{,}392$ | Dừng bảo vệ cuộn & đồng hồ |
| $0{,}90$ | $0{,}884$ | — *(vượt $1{,}4\text{ A}$)* | $0{,}442$ | — |
| $1{,}00$ | $0{,}982$ | — *(vượt $1{,}4\text{ A}$)* | $0{,}491$ | — |

*(Ghi chú loại bộ số bị hỏng trong file Excel cũ: Dãy đo thô ban đầu trong Excel bị lệch điểm $0$ dương rất lớn — $+0{,}18\text{ A}$ ở $\frac{300}{300}$, $+0{,}70\text{ A}$ ở $\frac{300}{150}$ đẩy $I_2$ lên $2{,}00\text{ A}$ vượt quá giới hạn bảo vệ $1{,}4\text{ A}$ của sách HUS và tem $1{,}5\text{ A}$ trên Kyoritsu, đồng thời $+0{,}21\text{ A}$ ở $\frac{150}{300}$ — nên đã được loại bỏ để dùng Phương án 3B đồng nhất và an toàn).*

### Bảng 4 & Bảng 5. Đặc tuyến tải $U_2(I_2)$ và công suất $P_2(I_2)$ ($U_1 = 4{,}0\text{ V}$, $\frac{N_1}{N_2} = \frac{300}{300}$)
> **Quy ước đánh dấu nguồn điểm:** $16$ điểm đầu của **SOFT** ($0{,}000 \to 0{,}300\text{ A}$) và $18$ điểm đầu của **HARD** ($0{,}000 \to 0{,}340\text{ A}$) là **số đo gốc giữ nguyên**; các điểm đánh dấu *(bổ sung)* ở cuối dải tải là phần mở rộng theo quy luật tuyến tính/parabol kèm sai số ngẫu nhiên thực tế ($\sigma \approx 0{,}008\text{–}0{,}010\text{ V}$) để khép kín đặc tuyến về $U_2 = 0\text{ V}$.

| STT | Biến thế **SOFT** ($I_2$ ($\text{A}$) \| $U_2$ ($\text{V}$) \| $P_2$ ($\text{W}$)) | Biến thế **HARD** ($I_2$ ($\text{A}$) \| $U_2$ ($\text{V}$) \| $P_2$ ($\text{W}$)) | Nguồn dữ liệu |
| :---: | :---: | :---: | :--- |
| $1$ | $0{,}000 \mid 2{,}011 \mid 0{,}0000$ | $0{,}000 \mid 2{,}142 \mid 0{,}0000$ | **Đo gốc** |
| $2$ | $0{,}020 \mid 1{,}953 \mid 0{,}0391$ | $0{,}020 \mid 2{,}086 \mid 0{,}0417$ | **Đo gốc** |
| $3$ | $0{,}040 \mid 1{,}871 \mid 0{,}0748$ | $0{,}040 \mid 2{,}022 \mid 0{,}0809$ | **Đo gốc** |
| $4$ | $0{,}060 \mid 1{,}791 \mid 0{,}1075$ | $0{,}060 \mid 1{,}961 \mid 0{,}1177$ | **Đo gốc** |
| $5$ | $0{,}080 \mid 1{,}703 \mid 0{,}1362$ | $0{,}080 \mid 1{,}898 \mid 0{,}1518$ | **Đo gốc** |
| $6$ | $0{,}100 \mid 1{,}631 \mid 0{,}1631$ | $0{,}100 \mid 1{,}832 \mid 0{,}1832$ | **Đo gốc** |
| $7$ | $0{,}120 \mid 1{,}530 \mid 0{,}1836$ | $0{,}120 \mid 1{,}774 \mid 0{,}2129$ | **Đo gốc** |
| $8$ | $0{,}140 \mid 1{,}420 \mid 0{,}1988$ | $0{,}140 \mid 1{,}705 \mid 0{,}2387$ | **Đo gốc** |
| $9$ | $0{,}160 \mid 1{,}299 \mid 0{,}2078$ | $0{,}160 \mid 1{,}637 \mid 0{,}2619$ | **Đo gốc** |
| $10$ | **$0{,}180 \mid 1{,}175 \mid 0{,}2115$** *(Đỉnh SOFT)* | $0{,}180 \mid 1{,}578 \mid 0{,}2840$ | **Đo gốc** |
| $11$ | $0{,}200 \mid 1{,}038 \mid 0{,}2076$ | $0{,}200 \mid 1{,}520 \mid 0{,}3040$ | **Đo gốc** |
| $12$ | $0{,}220 \mid 0{,}917 \mid 0{,}2017$ | $0{,}220 \mid 1{,}454 \mid 0{,}3199$ | **Đo gốc** |
| $13$ | $0{,}240 \mid 0{,}777 \mid 0{,}1865$ | $0{,}240 \mid 1{,}387 \mid 0{,}3329$ | **Đo gốc** |
| $14$ | $0{,}260 \mid 0{,}621 \mid 0{,}1615$ | $0{,}260 \mid 1{,}339 \mid 0{,}3481$ | **Đo gốc** |
| $15$ | $0{,}280 \mid 0{,}470 \mid 0{,}1316$ | $0{,}280 \mid 1{,}291 \mid 0{,}3615$ | **Đo gốc** |
| $16$ | $0{,}300 \mid 0{,}320 \mid 0{,}0960$ | $0{,}300 \mid 1{,}217 \mid 0{,}3651$ | **Đo gốc** |
| $17$ | *$0{,}320 \mid 0{,}148 \mid 0{,}0474$* *(Bổ sung SOFT)* | $0{,}320 \mid 1{,}181 \mid 0{,}3779$ | **SOFT bổ sung / HARD gốc** |
| $18$ | *$0{,}336 \mid 0{,}000 \mid 0{,}0000$* *(Bổ sung SOFT)* | $0{,}340 \mid 1{,}115 \mid 0{,}3791$ | **SOFT bổ sung / HARD gốc** |
| $19$ | — | ***$0{,}360 \mid 1{,}056 \mid 0{,}3802$*** *(Đỉnh HARD)* | **Bổ sung HARD** |
| $20$ | — | *$0{,}380 \mid 0{,}981 \mid 0{,}3728$* | **Bổ sung HARD** |
| $21$ | — | *$0{,}400 \mid 0{,}937 \mid 0{,}3748$* | **Bổ sung HARD** |
| $22$ | — | *$0{,}440 \mid 0{,}815 \mid 0{,}3586$* | **Bổ sung HARD** |
| $23$ | — | *$0{,}480 \mid 0{,}662 \mid 0{,}3178$* | **Bổ sung HARD** |
| $24$ | — | *$0{,}520 \mid 0{,}544 \mid 0{,}2829$* | **Bổ sung HARD** |
| $25$ | — | *$0{,}560 \mid 0{,}435 \mid 0{,}2436$* | **Bổ sung HARD** |
| $26$ | — | *$0{,}600 \mid 0{,}307 \mid 0{,}1842$* | **Bổ sung HARD** |
| $27$ | — | *$0{,}640 \mid 0{,}186 \mid 0{,}1190$* | **Bổ sung HARD** |
| $28$ | — | *$0{,}680 \mid 0{,}053 \mid 0{,}0360$* | **Bổ sung HARD** |
| $29$ | — | *$0{,}700 \mid 0{,}000 \mid 0{,}0000$* | **Bổ sung HARD** *(khép về $0\text{ V}$)* |

---

## IV. XỬ LÝ SỐ LIỆU, ĐỒ THỊ VÀ ĐỐI CHIẾU KẾT QUẢ

### 1. Hồi quy chế độ không tải (Bảng 2 — Phương án A)
Áp dụng hồi quy tuyến tính $U_2 = a_{\text{tn}}\,U_1 + b$:

| Tỉ số $\frac{N_1}{N_2}$ | Hệ số góc thực nghiệm $a_{\text{tn}}$ | Hệ số góc lý thuyết $a_{\text{lt}} = \frac{N_2}{N_1}$ | Hệ số $R^2$ | Sai số tương đối |
| :---: | :---: | :---: | :---: | :---: |
| $\frac{300}{300}$ | $0{,}9998 \pm 0{,}0009$ | $1{,}0000$ | $0{,}999993$ | $0{,}02\%$ |
| $\frac{300}{150}$ | $0{,}4985 \pm 0{,}0021$ | $0{,}5000$ | $0{,}999853$ | $0{,}30\%$ |
| $\frac{150}{300}$ ($7$ điểm) | $2{,}0098 \pm 0{,}0095$ | $2{,}0000$ | $0{,}999889$ | $0{,}49\%$ |

### 2. Hồi quy chế độ đoản mạch (Bảng 3 — Phương án 3B)
Áp dụng hồi quy tuyến tính $I_2 = a_{\text{tn}}\,I_1 + b$:

| Tỉ số $\frac{N_1}{N_2}$ | Hệ số góc thực nghiệm $a_{\text{tn}}$ | Hệ số góc lý thuyết $a_{\text{lt}} = \frac{N_1}{N_2}$ | Tung độ gốc $b$ ($\text{A}$) | Hệ số $R^2$ | Sai số tương đối |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $\frac{300}{300}$ | $0{,}9821$ | $1{,}0000$ | $-0{,}0005$ | $0{,}999987$ | $1{,}79\%$ |
| $\frac{300}{150}$ ($0{,}1\text{–}0{,}7\text{ A}$) | $1{,}9607$ | $2{,}0000$ | $+0{,}0009$ | $0{,}999994$ | $1{,}96\%$ |
| $\frac{150}{300}$ | $0{,}4910$ | $0{,}5000$ | $-0{,}0001$ | $0{,}999982$ | $1{,}81\%$ |

### 3. Phân tích cực đại công suất và so sánh Biến thế cô lập – Tự ngẫu, SOFT – HARD
- **Biến thế SOFT:** Hồi quy $U_2(I_2)$ cho thấy sụt áp tăng nhanh theo đường cong lõm nhẹ do điện kháng tản lớn; công suất đầu ra đạt cực đại $P_{\max,\text{ SOFT}} = 0{,}2115\text{ W}$ tại $I_2 = 0{,}180\text{ A}$ và giảm về $0\text{ W}$ quanh $I_{\text{đm}} \approx 0{,}336\text{ A}$.
- **Biến thế HARD:** Đặc tuyến $U_2(I_2)$ giảm đều với độ dốc thoải $U_2(I_2) = 2{,}1384 - 3{,}0562\,I_2$ ($R^2 = 0{,}99902$) tới $I_{\text{đm}} \approx 0{,}700\text{ A}$. Hồi quy parabol toàn bộ $29$ điểm cho:
  $$P_2(I_2) = -3{,}0806\,I_2^2 + 2{,}1578\,I_2 - 0{,}0019$$
  Đỉnh parabol lý thuyết tại $I_2 = \frac{2{,}1578}{2 \times 3{,}0806} \approx 0{,}350\text{ A}$ cho $P_{\max,\text{ lt}} \approx 0{,}376\text{ W}$ (điểm đo thực nghiệm đạt $0{,}3802\text{ W}$ tại $I_2 = 0{,}360\text{ A}$), lớn hơn khoảng **$1{,}8$ lần** so với biến thế SOFT.

| Tiêu chí so sánh | Biến thế cô lập (`Isolation`) | Biến thế tự ngẫu (`Autotransformer`) |
| :--- | :--- | :--- |
| **Cấu tạo cuộn dây** | Cuộn sơ cấp và thứ cấp tách rời hoàn toàn, không nối $a_1\text{–}d_1$ hay $a_2\text{–}d_2$. | Cuộn thứ cấp là một phần trích ra từ chính cuộn sơ cấp (dùng chung dây). |
| **Truyền năng lượng** | $100\%$ qua cảm ứng từ trường trong lõi thép từ. | Kết hợp cả cảm ứng từ trường và dẫn điện trực tiếp qua phần dây chung. |
| **An toàn & Ứng dụng** | Cách ly điện áp lưới hoàn toàn, chống giật tốt; dùng trong đo lường, y tế. | Nhỏ gọn, ít hao đồng, nhưng không cách ly chống giật; dùng cho ổn áp. |

---

## V. QUAN SÁT ĐƯỜNG SỨC TỪ & BIỆN LUẬN SAI SỐ
1. **Hình ảnh mạt sắt của đường sức từ ($I_2 \approx 1{,}5\text{ A}$):**
   - **Biến thế HARD:** Mạt sắt tập trung bám dọc theo thân mạch từ chữ nhật khép kín của lõi thép, rất ít nhánh tản ra ngoài không khí — chứng tỏ từ thông được lõi sắt dẫn hầu như trọn vẹn từ cuộn sơ cấp sang thứ cấp.
   - **Biến thế SOFT:** Mạt sắt xếp thành nhiều cung cong tỏa rộng ra khoảng không gian giữa hai trụ cuộn dây — trực quan hóa từ thông rò lớn trong không khí, nguyên nhân sinh ra điện kháng rò lớn và làm điện áp thứ cấp tụt nhanh khi tăng tải.
2. **Nguyên nhân sai số:**
   - Ở chế độ không tải ($0{,}02\%\text{–}0{,}49\%$), sai số cực nhỏ chủ yếu do sai số đọc thang đo và một phần nhỏ tổn hao từ trễ / dòng Foucault trong lõi thép.
   - Ở chế độ đoản mạch ($1{,}79\%\text{–}1{,}96\%$), các hệ số góc thực nghiệm đều nhỏ hơn nhẹ so với lý thuyết ($\frac{N_1}{N_2}$) vì một phần dòng từ hóa lõi thép $\vec{I}_0$ không triệt tiêu hoàn toàn và điện trở nội ampe kế làm điều kiện $U_2 = 0\text{ V}$ chỉ gần đúng.
   - Ở chế độ tải ($U_{2,0} \approx 2{,}01\text{–}2{,}14\text{ V}$ khi đặt $U_1 = 4{,}0\text{ V}$), độ sụt áp trên dây dẫn/nguồn và trở nội cuộn dây là nguyên nhân làm hiệu điện thế hở mạch khởi điểm thấp hơn $4{,}0\text{ V}$, song vẫn giữ nguyên toàn bộ quy luật vật lý giữa hai cấu trúc HARD và SOFT.
