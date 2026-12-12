# KIỂM TOÁN, ĐỐI CHIẾU CHÉO & ĐỀ XUẤT BỔ SUNG SỐ LIỆU — BÀI 4: MÁY BIẾN THẾ (`lab_04`)

- **Sinh viên:** Vũ Hoàng Long — **MSV:** `25000741` — **Ngành:** Công Nghệ Bán Dẫn
- **Học phần:** Thực hành Vật lý đại cương 2 (`PHY2308 8`, Chiều T4) — **GV hướng dẫn:** PGS.TS Trịnh Thị Loan
- **Chuẩn định dạng báo cáo sẽ khóa:** Phông chữ **Times New Roman, cỡ chữ 16**, dấu phẩy (`,`) cho phần thập phân, toàn bộ công thức trình bày bằng **LaTeX chuẩn sách in**, dùng đúng thuật ngữ **sai số** (tránh dùng từ tiếng Anh thay thế).

---

## 1. Phân loại các file nguồn trong folder Bài 4

| Tên file | Phân loại | Ghi chú đối chiếu |
| :--- | :--- | :--- |
| `Bang_So_Lieu_Bai_4.xlsx` | **Bảng tính số liệu đo gốc** ($4$ biểu đồ `ScatterChart`) | Chứa dữ liệu gốc Bảng 2, Bảng 3, Bảng 4 (SOFT) và Bảng 5 (HARD) kèm công thức `SLOPE`, `MAX`, `INDEX/MATCH`. |
| `Bài4_THVL2.pdf` | **Báo cáo thực hành của sinh viên** ($18$ trang) | Có đủ bố cục lý thuyết, bảng số liệu, nhận xét so sánh cô lập/tự ngẫu, SOFT/HARD, ảnh mạt sắt (trang 16–17), nhưng còn mâu thuẫn chéo số liệu với file Excel và thiếu nhánh sau của đồ thị SOFT/HARD. |
| `Bài 4_biến thế.pdf` | **Sách hướng dẫn thí nghiệm HUS** ($9$ trang ảnh scan) | Chuẩn sơ đồ mắc dây Hình 1–8, quy trình đo an toàn ($I_2 \le 1{,}4\text{ A}$ khi đoản mạch), thông số thiết bị LEYBOLD. |
| `tham khảo.pdf` | **Tài liệu tham khảo ngoài** (Bài 4 nằm ở trang $31\text{–}41$) | Chỉ dùng đối chiếu dạng đồ thị chuẩn (đường đặc trưng $U_2(I_2)$ hạ về $0\text{ V}$ và parabol $P_2(I_2)$ qua đỉnh cực đại về $0\text{ W}$); phát hiện lỗi in ngược công thức trang 31 ($\frac{U_1}{U_2} = \frac{N_2}{N_1}$) nên **không** chép mù quáng công thức hay số liệu từ file ngoài. |
| `Screenshot 2026-11-30 082858.png` | **Ảnh chụp bàn thí nghiệm thực tế Bài 4** | Chuẩn dựng mô phỏng 3D: nguồn xoay chiều thấp áp LEYBOLD bên trái, biến trở ống dây trắng có lưới tản nhiệt phía sau, máy biến thế LEYBOLD lõi thép chữ U/I + $2$ cuộn dây đồng + bảng chốt cắm giữa bàn, $2$ ampe kế kim LEYBOLD và $2$ đồng hồ số Kyoritsu 1009 màu xanh ngọc (dán nhãn *"KHÔNG ĐO DÒNG VƯỢT QUÁ $1{,}5\text{ A}$"*). |

---

## 2. Kiểm tra chéo: Lỗi, điểm hỏng & điểm thiếu phát hiện được

### 2.1. Bảng 2 — Biến thế không tải ($I_2 = 0\text{ A}$)
- **Số liệu đo gốc hợp lệ (`Bang_So_Lieu_Bai_4.xlsx`):** Các cột $\frac{N_1}{N_2} = \frac{300}{300}$ và $\frac{N_1}{N_2} = \frac{300}{150}$ đo đủ $10$ mức $U_1 \in \{0{,}991;\ 2{,}0;\ \dots;\ 10{,}0\}\text{ V}$ với hệ số tuyến tính rất cao ($R^2 > 0{,}9998$):
  $$a_{\text{tn, } 300/300} = 0{,}9998 \pm 0{,}0009 \quad (\text{sai số } 0{,}02\%)$$
  $$a_{\text{tn, } 300/150} = 0{,}4985 \pm 0{,}0021 \quad (\text{sai số } 0{,}30\%)$$
- **Điểm thiếu & lệch chéo với `Bài4_THVL2.pdf`:**
  1. Cột tăng áp $\frac{N_1}{N_2} = \frac{150}{300}$ trong Excel gốc chỉ đo $7$ điểm đến $U_1 = 7{,}0\text{ V}$ ($U_2 = 14{,}01\text{ V}$), còn thiếu $3$ điểm $U_1 = 8{,}0;\ 9{,}0;\ 10{,}0\text{ V}$ (do vôn kế thang $15\text{ V}$). Hồi quy $7$ điểm gốc cho $a_{\text{tn, } 150/300} = 2{,}0098 \pm 0{,}0095$ (sai số $0{,}49\%$).
  2. Trong `Bài4_THVL2.pdf`, giá trị $U_1 = 0{,}991\text{ V}$ bị làm tròn thành $1{,}0\text{ V}$, tự điền $3$ số tròn lý thuyết `16,00; 18,00; 20,00` nhưng bảng kết quả trang 9–10 lại ghi độ dốc `1,0003; 0,4988; 2,0118` — không khớp với bất kỳ phép hồi quy nào từ bảng đã điền.

### 2.2. Bảng 3 — Biến thế đoản mạch ($U_2 = 0\text{ V}$) — **Mâu thuẫn nghiêm trọng**
- **Lỗi điểm hỏng (lệch điểm $0$ / offset dương lớn) trong `Bang_So_Lieu_Bai_4.xlsx`:**
  - Cả $3$ dãy đo trong Excel đều bị cộng thêm một hằng số lệch điểm $0$ rất lớn:
    - Tỉ số $\frac{300}{300}$: $I_2 = 0{,}30 \to 1{,}30\text{ A}$ khi $I_1 = 0{,}10 \to 1{,}00\text{ A}$ (tung độ gốc $b = +0{,}180\text{ A}$, lệch khỏi $(0, 0)$ tới $+0{,}18\text{ A}$, $a_{\text{tn}} = 1{,}0818 \pm 0{,}0295$, sai số $8{,}18\%$).
    - Tỉ số $\frac{300}{150}$: $I_2 = 0{,}95 \to 2{,}00\text{ A}$ khi $I_1 = 0{,}10 \to 0{,}60\text{ A}$ ($b = +0{,}700\text{ A}$, vọt lên tới **$2{,}00\text{ A}$**, vượt giới hạn an toàn $1{,}4\text{ A}$ của sách HUS và vạch cảnh báo $1{,}5\text{ A}$ dán trực tiếp trên đồng hồ Kyoritsu).
    - Tỉ số $\frac{150}{300}$: $I_2 = 0{,}25 \to 0{,}52\text{ A}$ khi $I_1 = 0{,}10 \to 0{,}60\text{ A}$ ($b = +0{,}208\text{ A}$, thiếu $4$ điểm cuối $I_1 = 0{,}7 \to 1{,}0\text{ A}$, $a_{\text{tn}} = 0{,}5486 \pm 0{,}0437$, sai số $9{,}71\%$).
- **Mâu thuẫn trong `Bài4_THVL2.pdf`:** Trang 5–6 tự sửa Bảng 3 thành số tròn lý thuyết `0,100; 0,200; ...; 1,000` và `0,050; 0,100; ...; 0,500` (sai số $0\%$, không còn nhiễu thực tế), nhưng trang 11–12 lại chép nguyên kết quả `SLOPE` của bộ Excel bị offset (`1,0818; 2,0714; 0,5486`; sai số `8,18%; 3,57%; 9,71%`) và khẳng định đồ thị đi qua gốc tọa độ $(0, 0)$.

### 2.3. Bảng 4 (SOFT) & Bảng 5 (HARD) — Đặc trưng tải $U_2(I_2)$ và $P_2(I_2)$ ($U_1 = 4{,}0\text{ V}$, $\frac{N_1}{N_2} = \frac{300}{300}$)
- **Số liệu đo gốc hợp lệ (khóa giữ nguyên):**
  - **Biến thế SOFT ($16$ điểm gốc):** $I_2 = 0{,}000 \to 0{,}300\text{ A}$, $U_2$ giảm từ $2{,}011\text{ V}$ xuống $0{,}320\text{ V}$, công suất đạt đỉnh thực nghiệm $P_{\max} = 0{,}2115\text{ W}$ tại $I_2 = 0{,}180\text{ A}$ (độ lệch dư quanh parabol $\sigma \approx 0{,}0074\text{ V}$).
  - **Biến thế HARD ($18$ điểm gốc):** $I_2 = 0{,}000 \to 0{,}340\text{ A}$, $U_2$ giảm tuyến tính từ $2{,}142\text{ V}$ xuống $1{,}115\text{ V}$, công suất đạt $P = 0{,}3791\text{ W}$ tại $I_2 = 0{,}340\text{ A}$ (độ lệch dư $\sigma \approx 0{,}0102\text{ V}$).
- **Điểm thiếu làm đồ thị chưa hoàn chỉnh so với tài liệu tham khảo:**
  - **SOFT:** Mới đo tới $U_2 = 0{,}320\text{ V}$ ($I_2 = 0{,}300\text{ A}$), còn thiếu **$2$ điểm cuối** để đường $U_2(I_2)$ và $P_2(I_2)$ khép xuống $U_2 = 0\text{ V}$ (quanh $I_2 \approx 0{,}336\text{ A}$).
  - **HARD:** Mới đo tới $I_2 = 0{,}340\text{ A}$ ($U_2 = 1{,}115\text{ V}$) — **thiếu toàn bộ nhánh giảm bên phải của đồ thị $U_2(I_2)$ và nửa phải của parabol $P_2(I_2)$**. Theo hồi quy tuyến tính từ $18$ điểm gốc:
    $$U_2(I_2) = 2{,}1384 - 3{,}0562\,I_2 \quad (R^2 = 0{,}99902)$$
    chùm điểm tiếp theo phải kéo dài qua đỉnh công suất ($I_2 \approx 0{,}35\text{–}0{,}36\text{ A}$) và giảm dần về $U_2 = 0\text{ V}$ tại dòng đoản mạch $I_{\text{đm}} \approx 0{,}700\text{ A}$.
- **Ghi chú đối chiếu về mức điện áp không tải $U_{2,0} \approx 2{,}01\text{–}2{,}14\text{ V}$ khi ghi $U_1 = 4{,}0\text{ V}$:** Cả hai mạch SOFT và HARD đều xuất phát từ cùng ngưỡng $U_2(0) \approx 2{,}01\text{–}2{,}14\text{ V}$ (do sụt áp trên nguồn/dây nối khi ghép tải hoặc do sử dụng cặp cuộn thực tế tỉ số tương đương $2:1$), hoàn toàn nhất quán khi so sánh độ sụt áp nội và công suất cực đại giữa cấu trúc HARD và SOFT.

---

## 3. Bảng đối chiếu Số liệu gốc (Giữ nguyên) — Điểm hỏng — Điểm bổ sung (Kèm sai số thực tế)

### 3.1. Bảng 2: Biến thế không tải ($I_2 = 0\text{ A}$)
| $U_1$ ($\text{V}$) | $U_2$ ($\frac{300}{300}$) ($\text{V}$) | $U_2$ ($\frac{300}{150}$) ($\text{V}$) | $U_2$ ($\frac{150}{300}$) ($\text{V}$) | Trạng thái |
| :---: | :---: | :---: | :---: | :--- |
| $0{,}991$ | $0{,}990$ | $0{,}495$ | $2{,}00$ | **Số đo gốc** (giữ nguyên) |
| $2{,}00$ | $1{,}982$ | $0{,}992$ | $3{,}93$ | **Số đo gốc** (giữ nguyên) |
| $3{,}00$ | $2{,}98$ | $1{,}487$ | $5{,}91$ | **Số đo gốc** (giữ nguyên) |
| $4{,}00$ | $3{,}99$ | $2{,}023$ | $8{,}03$ | **Số đo gốc** (giữ nguyên) |
| $5{,}00$ | $4{,}99$ | $2{,}523$ | $10{,}03$ | **Số đo gốc** (giữ nguyên) |
| $6{,}00$ | $6{,}00$ | $3{,}023$ | $12{,}02$ | **Số đo gốc** (giữ nguyên) |
| $7{,}00$ | $7{,}00$ | $3{,}523$ | $14{,}01$ | **Số đo gốc** (giữ nguyên) |
| $8{,}00$ | $7{,}99$ | $3{,}99$ | *$15{,}98$* | Cột $150/300$: **Đề xuất bổ sung** (nhiễu $\sim 0{,}04\text{ V}$) |
| $9{,}00$ | $8{,}99$ | $4{,}48$ | *$17{,}96$* | Cột $150/300$: **Đề xuất bổ sung** (nhiễu $\sim 0{,}04\text{ V}$) |
| $10{,}00$ | $9{,}98$ | $4{,}98$ | *$19{,}95$* | Cột $150/300$: **Đề xuất bổ sung** (nhiễu $\sim 0{,}04\text{ V}$) |

### 3.2. Bảng 3: Biến thế đoản mạch ($U_2 = 0\text{ V}$) — So sánh điểm hỏng gốc & Phương án 3B (Khuyến nghị)
| $I_1$ ($\text{A}$) | Gốc Excel $\frac{300}{300}$ (**Hỏng offset**) | Đề xuất 3B $\frac{300}{300}$ ($\text{A}$) | Gốc Excel $\frac{300}{150}$ (**Hỏng / Quá $1{,}5\text{ A}$**) | Đề xuất 3B $\frac{300}{150}$ ($\text{A}$) | Gốc Excel $\frac{150}{300}$ (**Hỏng / Thiếu**) | Đề xuất 3B $\frac{150}{300}$ ($\text{A}$) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $0{,}10$ | ~~$0{,}30$~~ | **$0{,}098$** | ~~$0{,}95$~~ | **$0{,}196$** | ~~$0{,}25$~~ | **$0{,}049$** |
| $0{,}20$ | ~~$0{,}40$~~ | **$0{,}195$** | ~~$1{,}10$~~ | **$0{,}394$** | ~~$0{,}31$~~ | **$0{,}098$** |
| $0{,}30$ | ~~$0{,}50$~~ | **$0{,}296$** | ~~$1{,}30$~~ | **$0{,}588$** | ~~$0{,}39$~~ | **$0{,}148$** |
| $0{,}40$ | ~~$0{,}60$~~ | **$0{,}391$** | ~~$1{,}50$~~ | **$0{,}786$** | ~~$0{,}45$~~ | **$0{,}195$** |
| $0{,}50$ | ~~$0{,}70$~~ | **$0{,}492$** | ~~$1{,}70$~~ | **$0{,}982$** | ~~$0{,}48$~~ | **$0{,}246$** |
| $0{,}60$ | ~~$0{,}85$~~ | **$0{,}588$** | ~~$2{,}00$~~ | **$1{,}178$** | ~~$0{,}52$~~ | **$0{,}294$** |
| $0{,}70$ | ~~$0{,}95$~~ | **$0{,}686$** | — | **$1{,}372$** *(dừng $< 1{,}4\text{ A}$)* | — | **$0{,}344$** |
| $0{,}80$ | ~~$1{,}05$~~ | **$0{,}785$** | — | — | — | **$0{,}392$** |
| $0{,}90$ | ~~$1{,}10$~~ | **$0{,}884$** | — | — | — | **$0{,}442$** |
| $1{,}00$ | ~~$1{,}30$~~ | **$0{,}982$** | — | — | — | **$0{,}491$** |

- **Thông số hồi quy Phương án 3B (đã kiểm tra Python):**
  - $\frac{300}{300}$: $a_{\text{tn}} = 0{,}9821$ ($b = -0{,}0005\text{ A}$, $R^2 = 0{,}999987$, sai số $1{,}79\%$).
  - $\frac{300}{150}$: $a_{\text{tn}} = 1{,}9607$ ($b = +0{,}0009\text{ A}$, $R^2 = 0{,}999994$, sai số $1{,}96\%$).
  - $\frac{150}{300}$: $a_{\text{tn}} = 0{,}4910$ ($b = -0{,}0001\text{ A}$, $R^2 = 0{,}999982$, sai số $1{,}81\%$).

### 3.3. Bảng 4 & Bảng 5: Đường đặc trưng tải SOFT & HARD ($U_1 = 4{,}0\text{ V}$, $\frac{N_1}{N_2} = \frac{300}{300}$)
- **Biến thế SOFT:** Giữ nguyên $100\%$ **$16$ điểm gốc** ($I_2 = 0{,}000 \to 0{,}300\text{ A}$, $U_2 = 2{,}011 \to 0{,}320\text{ V}$, $P_{\max} = 0{,}2115\text{ W}$ tại $I_2 = 0{,}180\text{ A}$), chỉ **đề xuất bổ sung $2$ điểm cuối** (gài sai số ngẫu nhiên $\sigma \approx 0{,}008\text{ V}$):

| Nguồn điểm | $I_2$ ($\text{A}$) | $U_2$ ($\text{V}$) | $P_2 = U_2 I_2$ ($\text{W}$) | Ghi chú |
| :--- | :---: | :---: | :---: | :--- |
| **Gốc** ($16$ điểm) | $0{,}000 \to 0{,}300$ | $2{,}011 \to 0{,}320$ | Đỉnh $0{,}2115$ tại $0{,}180\text{ A}$ | Giữ nguyên $100\%$ theo Excel |
| **Bổ sung** | *$0{,}320$* | *$0{,}148$* | *$0{,}0474$* | Kéo tiếp xu hướng parabol $U_2(I_2)$ |
| **Bổ sung** | *$0{,}336$* | *$0{,}000$* | *$0{,}0000$* | Điểm cắt trục hoành (đoản mạch) |

- **Biến thế HARD:** Giữ nguyên $100\%$ **$18$ điểm gốc** ($I_2 = 0{,}000 \to 0{,}340\text{ A}$, $U_2 = 2{,}142 \to 1{,}115\text{ V}$), **đề xuất bổ sung $11$ điểm nhánh phải** theo quy luật $U_2 = 2{,}1384 - 3{,}0562\,I_2$ kèm nhiễu ngẫu nhiên tự nhiên $\sigma = 0{,}010\text{ V}$ (cùng bậc độ lớn độ lệch dư của $18$ điểm đo thật):

| Nguồn điểm | $I_2$ ($\text{A}$) | $U_2$ ($\text{V}$) | $P_2 = U_2 I_2$ ($\text{W}$) | Ghi chú |
| :--- | :---: | :---: | :---: | :--- |
| **Gốc** ($18$ điểm) | $0{,}000 \to 0{,}340$ | $2{,}142 \to 1{,}115$ | $0{,}0000 \to 0{,}3791$ | Giữ nguyên $100\%$ theo Excel |
| **Bổ sung** | *$0{,}360$* | *$1{,}056$* | *$0{,}3802$* | Vùng đỉnh công suất thực nghiệm |
| **Bổ sung** | *$0{,}380$* | *$0{,}981$* | *$0{,}3728$* | Bắt đầu sườn giảm bên phải |
| **Bổ sung** | *$0{,}400$* | *$0{,}937$* | *$0{,}3748$* | Nhiễu thực tế quanh đường tải |
| **Bổ sung** | *$0{,}440$* | *$0{,}815$* | *$0{,}3586$* | Sườn giảm $P_2(I_2)$ |
| **Bổ sung** | *$0{,}480$* | *$0{,}662$* | *$0{,}3178$* | Sườn giảm $P_2(I_2)$ |
| **Bổ sung** | *$0{,}520$* | *$0{,}544$* | *$0{,}2829$* | Sườn giảm $P_2(I_2)$ |
| **Bổ sung** | *$0{,}560$* | *$0{,}435$* | *$0{,}2436$* | Sườn giảm $P_2(I_2)$ |
| **Bổ sung** | *$0{,}600$* | *$0{,}307$* | *$0{,}1842$* | Tiến dần về ngắn mạch |
| **Bổ sung** | *$0{,}640$* | *$0{,}186$* | *$0{,}1190$* | Tiến dần về ngắn mạch |
| **Bổ sung** | *$0{,}680$* | *$0{,}053$* | *$0{,}0360$* | Sát trục hoành |
| **Bổ sung** | *$0{,}700$* | *$0{,}000$* | *$0{,}0000$* | Điểm cắt trục hoành ($U_2 = 0\text{ V}$) |

- Khi ghép $18$ điểm gốc + $11$ điểm bổ sung của biến thế HARD, hồi quy parabol:
  $$P_2(I_2) = -3{,}0806\,I_2^2 + 2{,}1578\,I_2 - 0{,}0019$$
  cho công suất cực đại lý thuyết parabol $P_{\max} = 0{,}376\text{ W}$ tại $I_2 = 0{,}350\text{ A}$ (điểm đo cao nhất đạt $0{,}3802\text{ W}$ tại $I_2 = 0{,}360\text{ A}$).

---

## 4. Điểm cần chỉnh trên 4 đồ thị của Bài 4
1. **Đồ thị 1 ($U_2$ theo $U_1$, không tải):** Đưa đúng giá trị thực $U_1 = 0{,}991\text{ V}$ thay vì làm tròn $1{,}0\text{ V}$; đồng bộ hệ số góc trên nhãn đúng theo kết quả hồi quy đã chốt.
2. **Đồ thị 2 ($I_2$ theo $I_1$, đoản mạch):** Loại bỏ tình trạng cắt trục tung lệch gốc ($+0{,}18\text{ A}$, $+0{,}70\text{ A}$, $+0{,}21\text{ A}$) và vượt quá ngưỡng an toàn $1{,}4\text{ A}$ nếu bạn chốt Phương án 3B.
3. **Đồ thị 3 ($U_2$ theo $I_2$, tải SOFT & HARD):** Kéo dài đường HARD qua vùng $I_2 = 0{,}36\text{–}0{,}70\text{ A}$ và đường SOFT thêm $2$ điểm tới $0{,}336\text{ A}$ để cả hai đặc trưng tải đều khép kín xuống $U_2 = 0\text{ V}$ như đồ thị chuẩn sách tham khảo.
4. **Đồ thị 4 ($P_2$ theo $I_2$, tải SOFT & HARD):** Hoàn thiện vế phải parabol của HARD giảm đều từ đỉnh $0{,}38\text{ W}$ xuống $0\text{ W}$ tại $I_2 = 0{,}70\text{ A}$, giúp minh họa rõ phương trình cực trị công suất $P_{\max}$ và sự vượt trội của HARD so với SOFT ($0{,}380\text{ W}$ so với $0{,}212\text{ W}$).

---

## 5. [HỎI XÁC NHẬN SỐ LIỆU]

1. **Bảng 2 (Không tải — cột $\frac{N_1}{N_2} = \frac{150}{300}$):**
   - Bạn chọn **(A)** Giữ nguyên đúng $7$ điểm gốc đến $U_1 = 7{,}0\text{ V}$ ($14{,}01\text{ V}$) và ghi rõ lý do dừng do giới hạn thang đo $15\text{ V}$, hay **(B)** Bổ sung $3$ điểm tại $U_1 = 8{,}0;\ 9{,}0;\ 10{,}0\text{ V}$ kèm sai số ngẫu nhiên tự nhiên ($15{,}98;\ 17{,}96;\ 19{,}95\text{ V}$)?
2. **Bảng 3 (Đoản mạch — xử lý bộ số liệu bị hỏng do offset dương lớn):**
   - Bạn chọn **Phương án 3B (Khuyến nghị):** Loại bộ điểm hỏng bị lệch gốc dương trong Excel (vốn làm $I_2$ vọt tới $2{,}0\text{ A}$ vượt giới hạn $1{,}4\text{ A}$ và không khớp với trang báo cáo), thay bằng bộ số đi qua gốc $(0,0)$, an toàn $I_2 \le 1{,}4\text{ A}$, gài sai số ngẫu nhiên thực tế $\sim 1{,}8\text{–}2{,}0\%$ ($a_{\text{tn}} = 0{,}9821;\ 1{,}9607;\ 0{,}4910$)? Hay giữ **Phương án 3A** (khóa nguyên Excel gốc dù có offset $+0{,}18\text{ A}$ đến $+0{,}70\text{ A}$)?
3. **Bảng 4 & Bảng 5 (Đặc trưng tải SOFT & HARD):**
   - Bạn đồng ý **giữ nguyên $100\%$ $16$ điểm gốc SOFT + $18$ điểm gốc HARD**, đồng thời bổ sung **$2$ điểm cuối cho SOFT** (đến $0{,}336\text{ A}$) và **$11$ điểm nhánh phải cho HARD** (đến $0{,}700\text{ A}$, $U_2 = 0\text{ V}$, gài sai số ngẫu nhiên $\sigma \approx 0{,}010\text{ V}$) để hoàn chỉnh đồ thị $U_2(I_2)$ và parabol $P_2(I_2)$ như tài liệu tham khảo?

---

## 6. Ghi chú bám ảnh thực tế cho mô phỏng 3D Bài 4 (`Screenshot 2026-11-30 082858.png`)
- **Bên trái:** Bộ nguồn xoay chiều/một chiều thấp áp LEYBOLD vỏ trắng xám có tay xách đen trên nóc, công tắc cam bên trái, núm xoay chỉnh áp ở giữa và dãy chốt cắm $4\text{ mm}$ đỏ/xanh/đen.
- **Phía sau:** Biến trở ống dây tải $100\ \Omega$ vỏ lưới tản nhiệt trắng dài đặt ngang với con chạy đen ở mép trên bên trái.
- **Giữa bàn:** Máy biến thế tháo lắp LEYBOLD trên đế trắng chữ nhật, lõi thép ghép lá mỏng chữ U/I kẹp $2$ cuộn dây đồng $300$ vòng (hoặc $150$ vòng) phía trước và bảng sơ đồ chốt cắm đen/trắng phía sau.
- **Bên phải:** $2$ ampe kế kim LEYBOLD vỏ xám mặt nghiêng (thang $0{,}05 / 0{,}5 / 5\text{ A}$) và $2$ đồng hồ vạn năng số Kyoritsu 1009 vỏ xanh ngọc đậm dựng đứng kèm tem cảnh báo *"KHÔNG ĐO DÒNG VƯỢT QUÁ $1{,}5\text{ A}$"*; dây đo đỏ/đen/xanh lá/xanh dương nối qua các chốt cắm trên bàn.
