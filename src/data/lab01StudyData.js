/**
 * Dữ liệu chuẩn hóa & khóa cứng cho Bài 1 (lab_01): Sóng dừng trên dây Lecher.
 * Nguồn đối chiếu duy nhất:
 * - specs/lab_01_bao_cao_hoan_chinh.md
 * - specs/lab_01_audit.md (§1–§9)
 * - specs/oral_exam_style_hus.md
 * - specs/lab_01_sim.json
 */

export const LAB_01_META = {
  id: 'lab_01',
  number: 1,
  title: 'Sóng dừng trên dây Lecher',
  course: 'Thực hành Vật lý đại cương 2',
  university: 'ĐHKHTN - ĐHQGHN (HUS)',
  student: {
    name: 'Vũ Hoàng Long',
    studentId: '25000741',
    major: 'Công Nghệ Bán Dẫn',
    classCode: 'PHY2308 8 (Chiều T4)',
    instructor: 'PGS.TS Trịnh Thị Loan',
  },
  constants: {
    c: 299792458,
    vTheory_1e8_ms: 3.0,
    freqMHz: 433.92,
    maxPowerW: 3,
    dipoleImpedanceOhm: 200,
    railLengthCm: 88.2,
    lambdaTheoryCm: 69.09,
    quarterLambdaTheoryCm: 17.27,
    studentT95_df4: 2.776,
    studentT95_df3: 3.182,
    darkZoneRangeCm: '8–13',
  },
};

export const LAB_01_LOCKED_DATA = {
  table1Apparatus: [
    {
      stt: 1,
      name: 'Máy phát sóng dải decimet UHF, tần số 433,92 MHz, công suất phát tối đa 3 W (gồm bộ phát UHF, chân đế và nguồn nuôi 220 V)',
      qty: '01',
    },
    {
      stt: 2,
      name: 'Vòng dipole (Z = 200 Ω) sử dụng làm anten phát',
      qty: '01',
    },
    {
      stt: 3,
      name: 'Anten dẫn và phản xạ λ/2, 1 dipole nhận λ/2 tích hợp điốt, 1 dipole nhận λ/2 tích hợp đèn',
      qty: '01',
    },
    {
      stt: 4,
      name: 'Vòng lưỡng cực điện và các thanh truyền sóng (dây Lecher, đoạn đo dài 88,2 cm)',
      qty: '01',
    },
    {
      stt: 5,
      name: 'Đèn hiển thị sự lan truyền sóng tại các nút (đầu dò dòng dùng cuộn cảm và đầu dò áp hai chân cắm)',
      qty: '01',
    },
    {
      stt: 6,
      name: 'Thước đo cuộn dài 2 m (ĐCNN 1 mm)',
      qty: '01',
    },
  ],
  table2ShortCircuit: [
    { N: 1, nodeType: 'dòng', S1: 5.30, S2: 8.70, Smean: 7.00, halfDarkWidth: 1.70, S1Display: '5,30', S2Display: '8,70', SmeanDisplay: '7,00', halfDarkDisplay: '1,70' },
    { N: 2, nodeType: 'áp', S1: 18.30, S2: 27.80, Smean: 23.05, halfDarkWidth: 4.75, S1Display: '18,30', S2Display: '27,80', SmeanDisplay: '23,05', halfDarkDisplay: '4,75' },
    { N: 3, nodeType: 'dòng', S1: 35.90, S2: 43.70, Smean: 39.80, halfDarkWidth: 3.90, S1Display: '35,90', S2Display: '43,70', SmeanDisplay: '39,80', halfDarkDisplay: '3,90' },
    { N: 4, nodeType: 'áp', S1: 52.30, S2: 61.80, Smean: 57.05, halfDarkWidth: 4.75, S1Display: '52,30', S2Display: '61,80', SmeanDisplay: '57,05', halfDarkDisplay: '4,75' },
    { N: 5, nodeType: 'dòng', S1: 67.60, S2: 77.40, Smean: 72.50, halfDarkWidth: 4.90, S1Display: '67,60', S2Display: '77,40', SmeanDisplay: '72,50', halfDarkDisplay: '4,90' },
    { N: 6, nodeType: 'áp', S1: 88.20, S2: 88.20, Smean: 88.20, halfDarkWidth: 0.00, S1Display: '88,20', S2Display: '88,20', SmeanDisplay: '88,20', halfDarkDisplay: '0,00' },
  ],
  table3OpenCircuit: [
    { N: 1, nodeType: 'áp', S1: 0.00, S2: 9.85, Smean: 4.93, halfDarkWidth: 4.925, S1Display: '0,00', S2Display: '9,85', SmeanDisplay: '4,93', halfDarkDisplay: '4,93' },
    { N: 2, nodeType: 'dòng', S1: 15.90, S2: 29.30, Smean: 22.60, halfDarkWidth: 6.70, S1Display: '15,90', S2Display: '29,30', SmeanDisplay: '22,60', halfDarkDisplay: '6,70' },
    { N: 3, nodeType: 'áp', S1: 34.30, S2: 43.20, Smean: 38.75, halfDarkWidth: 4.45, S1Display: '34,30', S2Display: '43,20', SmeanDisplay: '38,75', halfDarkDisplay: '4,45' },
    { N: 4, nodeType: 'dòng', S1: 50.30, S2: 59.30, Smean: 54.80, halfDarkWidth: 4.50, S1Display: '50,30', S2Display: '59,30', SmeanDisplay: '54,80', halfDarkDisplay: '4,50' },
    { N: 5, nodeType: 'áp', S1: 67.60, S2: 76.30, Smean: 71.95, halfDarkWidth: 4.35, S1Display: '67,60', S2Display: '76,30', SmeanDisplay: '71,95', halfDarkDisplay: '4,35' },
    { N: 6, nodeType: 'dòng', S1: 88.20, S2: 88.20, Smean: 88.20, halfDarkWidth: 0.00, S1Display: '88,20', S2Display: '88,20', SmeanDisplay: '88,20', halfDarkDisplay: '0,00' },
  ],
  case3MatchedLoad: {
    observation: 'Không xuất hiện vị trí tắt đèn rõ rệt dọc toàn bộ dây Lecher; không hình thành sóng đứng.',
    mechanism:
      'Khi mắc điện trở thuần R = Z0 (trở kháng sóng đặc trưng) vào đầu cuối dây Lecher, toàn bộ năng lượng sóng tới bị điện trở tiêu thụ, hệ số phản xạ Γ = 0 nên không có sóng phản xạ quay lại giao thoa.',
  },
  regressionResults: {
    shortCircuit6Pts: {
      label: 'Đoản mạch — 6 điểm (chính thức)',
      equation: 'S̄ = 16,3314·N − 9,2267',
      slope: 16.3314,
      intercept: -9.2267,
      rSquared: 0.9997,
      slopeStd: 0.1407,
      lambdaExact: 65.3257,
      lambda1Sigma: '65,3 ± 0,6',
      lambda95: '65,3 ± 1,6',
      v1Sigma: '2,83 ± 0,02',
      v95: '2,83 ± 0,07',
      relDevPct: '5,45%',
      relDevNum: 5.45,
    },
    shortCircuit5Pts: {
      label: 'Đoản mạch — 5 điểm đầu (đối chiếu)',
      equation: 'S̄ = 16,5000·N − 9,6200',
      slope: 16.5,
      intercept: -9.62,
      rSquared: 0.9997,
      slopeStd: 0.1552,
      lambdaExact: 66.0,
      lambda1Sigma: '66,0 ± 0,6',
      lambda95: '66,0 ± 2,0',
      v1Sigma: '2,86 ± 0,03',
      v95: '2,86 ± 0,09',
      relDevPct: '4,47%',
      relDevNum: 4.47,
    },
    openCircuit6Pts: {
      label: 'Hở mạch — 6 điểm (chính thức)',
      equation: 'S̄ = 16,5850·N − 11,1767',
      slope: 16.585,
      intercept: -11.1767,
      rSquared: 0.9998,
      slopeStd: 0.1083,
      lambdaExact: 66.34,
      lambda1Sigma: '66,3 ± 0,4',
      lambda95: '66,3 ± 1,2',
      v1Sigma: '2,88 ± 0,02',
      v95: '2,88 ± 0,05',
      relDevPct: '3,98%',
      relDevNum: 3.98,
    },
    openCircuit5Pts: {
      label: 'Hở mạch — 5 điểm đầu (đối chiếu)',
      equation: 'S̄ = 16,6250·N − 11,2700',
      slope: 16.625,
      intercept: -11.27,
      rSquared: 0.9997,
      slopeStd: 0.1617,
      lambdaExact: 66.5,
      lambda1Sigma: '66,5 ± 0,6',
      lambda95: '66,5 ± 2,1',
      v1Sigma: '2,89 ± 0,03',
      v95: '2,89 ± 0,09',
      relDevPct: '3,75%',
      relDevNum: 3.75,
    },
    average6Pts: {
      label: 'Trung bình 2 trường hợp (6 điểm)',
      lambda1Sigma: '65,8 ± 0,5',
      v1Sigma: '2,86 ± 0,02',
      relDevPct: '4,71%',
      relDevNum: 4.71,
    },
    theory: {
      vText: '299 792 458 m/s ≈ 3,00 × 10⁸ m/s',
      lambdaText: '69,09 cm (0,6909 m)',
      quarterLambdaText: '17,27 cm',
    },
  },
  formulas: [
    { name: 'Vận tốc truyền sóng', expr: 'v = 1 / √(ε₀·μ₀·ε·μ) = c / √(ε·μ)' },
    { name: 'Sóng tới (gốc x = 0 ở đầu cuối, x ≤ 0)', expr: 'U₁ = U₀·sin(ωt − kx),   ω = 2πf,   k = 2π/λ' },
    { name: 'Đầu cuối đoản mạch (U_cuối = 0)', expr: 'U = −2U₀·sin(kx)·cos(ωt),   I = 2I₀·cos(kx)·sin(ωt)' },
    { name: 'Đầu cuối hở mạch (I_cuối = 0)', expr: 'U = 2U₀·cos(kx)·sin(ωt),   I = −2I₀·sin(kx)·cos(ωt)' },
    { name: 'Tâm nút & hồi quy tuyến tính', expr: 'S̄ = (S₁ + S₂)/2,   S̄ = a·N + b  (a = λ/4)' },
    { name: 'Sai số chuẩn độ dốc', expr: 's_a = √[ Σ(S̄ᵢ − (aNᵢ + b))² / ((n − 2)·Σ(Nᵢ − N̄)²) ]' },
    { name: 'Bước sóng, vận tốc & sai số', expr: 'λ = 4a,  Δλ = 4Δa,  v = λ·f,  Δv = Δλ·f,  Δa₉₅% = t₀,₉₅;ₙ₋₂ · s_a' },
    { name: 'Độ lệch tương đối', expr: 'δ = |λ_TN − λ_lt| / λ_lt × 100%' },
  ],
  physicalCauses: [
    {
      id: 'eps_eff',
      title: '1. Hằng số điện môi hiệu dụng của môi trường và giá đỡ (ε_eff > 1)',
      detail:
        'Sóng điện từ lan truyền trong không khí phòng thí nghiệm có độ ẩm (ε > 1) và đi qua sát các trụ đỡ nhựa cách điện nên ε_eff > 1, làm v = c / √ε_eff nhỏ hơn c và kéo theo bước sóng thực tế λ = v / f nhỏ hơn λ_lt = 69,09 cm.',
    },
    {
      id: 'lamp_threshold',
      title: '2. Ngưỡng phát sáng của bóng đèn tạo vùng tối rộng 8–13 cm',
      detail:
        'Bóng đèn trên đầu dò chỉ sáng khi dòng hoặc áp vượt ngưỡng tối thiểu, nên quanh mỗi nút hình thành vùng tối rộng khoảng 8–13 cm. Việc ước lượng bằng mắt thường hai mép tắt S₁, S₂ (đặc biệt ở các nút cuối dây có suy hao) gây ra sai số ngẫu nhiên.',
    },
    {
      id: 'parasitic_load',
      title: '3. Điện dung ký sinh từ tay người, chốt nối và tải nhẹ của đầu dò',
      detail:
        'Cơ thể người hoặc thước kim loại khi lại gần thanh Lecher tạo tụ ký sinh nối đất làm dịch vị trí vùng tối cục bộ; đồng thời hai chân đầu dò áp tiếp xúc trực tiếp lên thanh dẫn hay cuộn cảm đặt gần dây cũng gây tải nhẹ và trường biên tại khớp cắm 4 mm.',
    },
    {
      id: 'end_boundary',
      title: '4. Giới hạn cơ học đầu cuối dây tại nút N = 6 (88,20 cm)',
      detail:
        'Vị trí nút thứ 6 nằm ngay sát đầu cuối cơ học 88,20 cm của hai thanh Lecher nên vùng trường biên tại điểm kết thúc dây làm hai biên S₁, S₂ hội tụ đúng tại 88,20 cm.',
    },
  ],
};

export const LAB_01_EIGHT_SECTIONS = {
  purpose:
    'Tạo và khảo sát sóng dừng dải decimet (f = 433,92 MHz) trên dây Lecher trong 3 trạng thái đầu cuối: (1) đoản mạch, (2) để hở, (3) mắc điện trở thuần phối hợp trở kháng R = Z₀. Từ tọa độ các nút dòng điện và nút điện áp, xác định bước sóng λ và vận tốc truyền sóng điện từ v dọc theo dây Lecher rồi đối chiếu với giá trị lý thuyết (λ_lt = 69,09 cm, c = 299 792 458 m/s).',
  theory:
    'Dây Lecher gồm hai thanh kim loại đặt song song ở khoảng cách b ≪ λ nên truyền sóng ngang điện từ (TEM) với v = c / √(εμ) ≈ c trong không khí. Chọn gốc x = 0 tại đầu cuối dây (nơi phản xạ), chiều dương hướng theo sóng tới nên các điểm trên dây có x ≤ 0:\n• Đầu cuối đoản mạch (U_cuối = 0): sóng áp phản xạ ngược pha 180°, tạo nút điện áp và bụng dòng điện tại x = 0; U = −2U₀·sin(kx)·cos(ωt), I = 2I₀·cos(kx)·sin(ωt).\n• Đầu cuối hở mạch (I_cuối = 0): sóng dòng phản xạ ngược pha 180°, tạo nút dòng điện và bụng điện áp tại x = 0; thứ tự nút đảo ngược so với đoản mạch.\n• Đầu cuối mắc điện trở R = Z₀: toàn bộ năng lượng sóng tới bị hấp thụ, hệ số phản xạ Γ = 0 nên chỉ có sóng chạy, không hình thành sóng dừng.\nDo U và I vuông pha π/2 theo không gian, hai nút cùng loại liên tiếp cách nhau λ/2, còn một nút dòng và một nút áp liền kề cách nhau λ/4.',
  setupSteps: [
    '1. Kẹp máy phát cao tần UHF (433,92 MHz, tối đa 3 W) lên đế trụ, kiểm tra đặt đúng chế độ sóng liên tục (CW).',
    '2. Gắn hai thanh dây dẫn song song Lecher (đoạn đo 88,2 cm) vào các giá đỡ cách điện sao cho thẳng và ổn định.',
    '3. Cắm chắc hai chốt 4 mm của dây Lecher vào vòng dipole đầu ra (Z = 200 Ω) của máy phát UHF.',
    '4. Chỉnh độ cao máy phát và giá đỡ để hai thanh Lecher nằm ngang, song song mặt bàn; đặt thước đo 2 m (ĐCNN 1 mm) dọc sát dây (0 cm phía nguồn phát).',
    '5. Gắn đầu dò lên giá trượt (hoặc giữ ở phần cách điện): hai chân đầu dò áp tiếp xúc đều lên hai thanh; cuộn cảm đầu dò dòng đặt ở khe giữa, vuông góc từ trường và không chạm vào dây.',
  ],
  measurementSteps: [
    '1. Đầu cuối đoản mạch (Bảng 2): cắm cầu nối chập ở đầu cuối, bật nguồn 220 V. Trượt đầu dò dòng (N = 1, 3, 5) và đầu dò áp (N = 2, 4, 6) hai chiều từ trái sang phải (S₁) và từ phải sang trái (S₂) để ghi hai mép tắt đèn; dùng đầu dò kia kiểm tra chéo bụng/nút.',
    '2. Đầu cuối hở mạch (Bảng 3): rút cầu nối ở đầu cuối để hở hoàn toàn, lặp lại phép dò hai chiều cho 6 nút xen kẽ. Lưu ý thứ tự đảo ngược: N = 1, 3, 5 là nút điện áp; N = 2, 4, 6 là nút dòng điện.',
    '3. Đầu cuối mắc điện trở thuần (Trường hợp 3): nối điện trở phối hợp trở kháng R = Z₀ vào đầu cuối, trượt cả hai đầu dò dọc dây và xác nhận bóng đèn không xuất hiện vị trí tắt rõ rệt (không có sóng dừng).',
  ],
  practicalNotes: [
    'Bóng đèn có ngưỡng phát sáng nên tạo vùng tối rộng 8–13 cm quanh tâm nút: bắt buộc trượt 2 chiều lấy S₁, S₂ rồi chia trung bình S̄ = (S₁ + S₂)/2; đo 1 chiều sẽ bị lệch hệ thống 4–6 cm.',
    'Không đưa tay trần hay thước kim loại lại gần dây Lecher vì điện dung ký sinh nối đất làm vùng tối nhảy lệch và sụt sáng đèn; chỉ cầm tay cầm cách điện và lùi ra khi đọc thước.',
    'Cuộn cảm đầu dò dòng phải đặt vuông góc với mặt phẳng từ trường và không chạm thanh Lecher; nếu đặt song song, từ thông qua vòng bằng 0 làm đèn tắt suốt dây.',
    'Hàng N = 6 (88,20 cm) nằm sát đầu cuối cơ học của thanh Lecher; hàng N = 1 Bảng 3 có S₁ = 0,00 cm vì mép trái vùng tối chạm gốc thước.',
    'Cảnh giác lỗi in của sách hướng dẫn HUS: Bảng 3 in nhầm lặp kiểu nút của Bảng 2 và mục 4.3.1b in nhầm hướng trượt S₂ ("từ trái qua phải" thay vì "từ phải sang trái").',
  ],
  tableRecordingGuide:
    'Ghi tọa độ S₁ (trái → phải) và S₂ (phải → trái) theo cm với 2 chữ số thập phân (dùng dấu phẩy). Khóa cứng 100% số liệu gốc đã chốt: Bảng 2 đoản mạch S̄ = (7,00; 23,05; 39,80; 57,05; 72,50; 88,20) cm và Bảng 3 hở mạch S̄ = (4,93; 22,60; 38,75; 54,80; 71,95; 88,20) cm. Tuyệt đối không lấy bộ số liệu nháp trong file bài 1.xlsx bị bỏ trống N = 6.',
  dataProcessingGuide:
    'Vẽ đồ thị S̄ theo thứ tự nút N và hồi quy bình phương tối thiểu S̄ = aN + b với a = λ/4 ⇒ λ = 4a, Δλ = 4Δa, v = λf, Δv = Δλf (Δa = s_a ở mức 1σ hoặc t_{0,95;4}·s_a = 2,776·s_a ở mức 95%). Kết quả 6 điểm chính thức: Đoản mạch λ₂ = (65,3 ± 0,6) cm [1σ] / (65,3 ± 1,6) cm [95%], v₂ = (2,83 ± 0,02)×10⁸ m/s (lệch 5,45%); Hở mạch λ₃ = (66,3 ± 0,4) cm [1σ] / (66,3 ± 1,2) cm [95%], v₃ = (2,88 ± 0,02)×10⁸ m/s (lệch 3,98%); trung bình λ̄ = (65,8 ± 0,5) cm, v̄ = (2,86 ± 0,02)×10⁸ m/s (lệch 4,71%). Đối chiếu 5 điểm đầu (N = 1..5, t = 3,182): λ₂⁽⁵⁾ = 66,0 ± 0,6 cm (lệch 4,47%), λ₃⁽⁵⁾ = 66,5 ± 0,6 cm (lệch 3,75%). Khi vẽ đồ thị: không nối gấp khúc 6 điểm đo, trục tung số nguyên 0..100, vẽ riêng đường hồi quy nét đứt kèm chú giải.',
  reportAuditNotes:
    'Bản báo cáo hoàn chỉnh (specs/lab_01_bao_cao_hoan_chinh.md & exports/lab_01_bao_cao_hoan_chinh.pdf) định dạng Times New Roman 16 pt, đã sửa lỗi chính tả (SÓNG DỪNG, dây Lecher), khôi phục đủ Bảng 1, bổ sung mục 4.1–4.2 và Trường hợp 3 (điện trở phối hợp trở kháng), bổ sung đầy đủ sai số s_a, 1σ, 95%, làm tròn đúng 1 chữ số có nghĩa của sai số và tách riêng điểm đo với đường hồi quy trên đồ thị.',
};

export const LAB_01_PDF_EXPORTS = [
  {
    id: 'report_pdf',
    title: 'Báo cáo hoàn chỉnh Bài 1 (TNR 16 pt)',
    description: 'Bản báo cáo đã khóa cứng số liệu Bảng 2, Bảng 3, Trường hợp 3, đồ thị S̄(N) và xử lý sai số 1σ / 95%.',
    href: '/exports/lab_01_bao_cao_hoan_chinh.pdf',
    fileName: 'lab_01_bao_cao_hoan_chinh.pdf',
    badge: 'Báo cáo chính thức',
  },
  {
    id: 'audit_pdf',
    title: 'Hồ sơ 8 hạng mục & Vấn đáp Bài 1',
    description: 'Chuẩn hóa đủ 8 hạng mục THVLDC2, chỉ ra điểm cần tránh trong sách hướng dẫn và bộ câu hỏi chuẩn HUS.',
    href: '/exports/lab_01_audit_va_vandap.pdf',
    fileName: 'lab_01_audit_va_vandap.pdf',
    badge: 'Audit 8 mục',
  },
  {
    id: 'oral_pdf',
    title: 'Tổng duyệt & Bẫy vấn đáp HUS',
    description: 'Khuôn mẫu 5 tầng, chuỗi hỏi xoáy 3 tầng, bẫy sai số thực nghiệm và các sự cố trực tiếp trên bàn lab.',
    href: '/exports/oral_exam_review.pdf',
    fileName: 'oral_exam_review.pdf',
    badge: 'Ôn thi vấn đáp',
  },
];

export const LAB_01_FULL_REPORT_TEXT = `Họ và tên: Vũ Hoàng Long | MSV: 25000741 | Ngành: Công Nghệ Bán Dẫn
Môn: Thực hành Vật lý đại cương 2 | Mã lớp: PHY2308 8 (Chiều T4) | GV hướng dẫn: PGS.TS Trịnh Thị Loan

BÀI 1: SÓNG DỪNG TRÊN DÂY LECHER

1. Mục đích thí nghiệm
- Tạo sóng dừng dải decimet trên dây Lecher trong các trường hợp: đầu cuối đoản mạch, đầu cuối để hở, đầu cuối mắc điện trở thuần (trở kháng sóng đặc trưng).
- Xác định bước sóng λ và vận tốc lan truyền sóng điện từ v dọc theo dây Lecher, đối chiếu với giá trị lý thuyết.

2. Cơ sở lý thuyết
- Dây Lecher gồm hai dây dẫn tiết diện tròn đặt song song (b ≪ λ), truyền sóng điện từ với vận tốc v = 1/√(ε₀μ₀εμ) = c/√(εμ), trong đó c = 299 792 458 m/s.
- Chọn gốc tọa độ x = 0 tại đầu cuối dây (điểm phản xạ), chiều dương theo chiều sóng tới (các điểm trên dây nằm ở vùng x ≤ 0): U₁ = U₀·sin(ωt − kx).
- Trường hợp 1 (Đoản mạch, U_cuối = 0): U = −2U₀·sin(kx)·cos(ωt); I = 2I₀·cos(kx)·sin(ωt). Tại đầu cuối hình thành nút điện áp và bụng dòng điện. Hai nút cùng loại cách λ/2; nút dòng và nút áp liền kề cách λ/4.
- Trường hợp 2 (Hở mạch, I_cuối = 0): U = 2U₀·cos(kx)·sin(ωt); I = −2I₀·sin(kx)·cos(ωt). Tại đầu cuối hình thành bụng điện áp và nút dòng điện (đảo vị trí so với đoản mạch).
- Trường hợp 3 (Mắc điện trở thuần phối hợp trở kháng R = Z₀): Toàn bộ năng lượng sóng tới bị hấp thụ, không có sóng phản xạ nên không hình thành sóng dừng.

3. Dụng cụ thí nghiệm (Bảng 1)
1. Máy phát sóng dải decimet UHF, f = 433,92 MHz, công suất tối đa 3 W (01).
2. Vòng dipole (Z = 200 Ω) làm anten phát (01).
3. Anten dẫn và phản xạ λ/2, 1 dipole nhận tích hợp điốt, 1 dipole nhận tích hợp đèn (01).
4. Vòng lưỡng cực điện và các thanh truyền sóng Lecher dài 88,2 cm (01).
5. Đèn hiển thị tại các nút: đầu dò dòng cuộn cảm và đầu dò áp hai chân cắm (01).
6. Thước đo cuộn dài 2 m (01).

4. Lắp đặt và kết quả đo thực nghiệm
- Bảng 2 (Đầu cuối đoản mạch):
  N=1 (dòng): S1 = 5,30 cm | S2 = 8,70 cm | S̄ = 7,00 cm
  N=2 (áp):   S1 = 18,30 cm | S2 = 27,80 cm | S̄ = 23,05 cm
  N=3 (dòng): S1 = 35,90 cm | S2 = 43,70 cm | S̄ = 39,80 cm
  N=4 (áp):   S1 = 52,30 cm | S2 = 61,80 cm | S̄ = 57,05 cm
  N=5 (dòng): S1 = 67,60 cm | S2 = 77,40 cm | S̄ = 72,50 cm
  N=6 (áp):   S1 = 88,20 cm | S2 = 88,20 cm | S̄ = 88,20 cm
- Bảng 3 (Đầu cuối hở mạch):
  N=1 (áp):   S1 = 0,00 cm | S2 = 9,85 cm | S̄ = 4,93 cm
  N=2 (dòng): S1 = 15,90 cm | S2 = 29,30 cm | S̄ = 22,60 cm
  N=3 (áp):   S1 = 34,30 cm | S2 = 43,20 cm | S̄ = 38,75 cm
  N=4 (dòng): S1 = 50,30 cm | S2 = 59,30 cm | S̄ = 54,80 cm
  N=5 (áp):   S1 = 67,60 cm | S2 = 76,30 cm | S̄ = 71,95 cm
  N=6 (dòng): S1 = 88,20 cm | S2 = 88,20 cm | S̄ = 88,20 cm
- Trường hợp 3 (Đầu cuối mắc điện trở thuần phối hợp trở kháng):
  Không xuất hiện vị trí tắt đèn rõ rệt dọc toàn bộ dây Lecher; không hình thành sóng dừng.

5. Xử lý số liệu & đối chiếu lý thuyết (λ_lt = 69,09 cm; v_lt ≈ 3,00 × 10⁸ m/s)
- Đoản mạch (6 điểm chính thức): S̄ = 16,3314·N − 9,2267 (R² = 0,9997; s_a = 0,1407 cm)
  λ₂ = (65,3 ± 0,6) cm [1σ] / (65,3 ± 1,6) cm [95%, t=2,776]
  v₂ = (2,83 ± 0,02)×10⁸ m/s [1σ] / (2,83 ± 0,07)×10⁸ m/s [95%]; độ lệch δ₂ = 5,45%.
- Hở mạch (6 điểm chính thức): S̄ = 16,5850·N − 11,1767 (R² = 0,9998; s_a = 0,1083 cm)
  λ₃ = (66,3 ± 0,4) cm [1σ] / (66,3 ± 1,2) cm [95%, t=2,776]
  v₃ = (2,88 ± 0,02)×10⁸ m/s [1σ] / (2,88 ± 0,05)×10⁸ m/s [95%]; độ lệch δ₃ = 3,98%.
- Trung bình 2 trường hợp (6 điểm): λ̄ = (65,8 ± 0,5) cm; v̄ = (2,86 ± 0,02)×10⁸ m/s; độ lệch δ̄ = 4,71%.
- Đối chiếu 5 điểm đầu (N=1..5, t=3,182):
  Đoản mạch 5 điểm: S̄ = 16,5000·N − 9,6200 (R² = 0,9997); λ₂⁽⁵⁾ = (66,0 ± 0,6) cm [1σ] / (66,0 ± 2,0) cm [95%]; v₂⁽⁵⁾ = (2,86 ± 0,03)×10⁸ m/s; δ = 4,47%.
  Hở mạch 5 điểm: S̄ = 16,6250·N − 11,2700 (R² = 0,9997); λ₃⁽⁵⁾ = (66,5 ± 0,6) cm [1σ] / (66,5 ± 2,1) cm [95%]; v₃⁽⁵⁾ = (2,89 ± 0,03)×10⁸ m/s; δ = 3,75%.
- Biện luận nguyên nhân sai số:
  (1) Không khí phòng thí nghiệm có độ ẩm và giá đỡ nhựa cách điện làm ε_eff > 1 ⇒ v = c/√ε_eff < c và λ < λ_lt.
  (2) Ngưỡng sáng bóng đèn tạo vùng tối rộng 8–13 cm, ước lượng mép tắt bằng mắt gây sai số ngẫu nhiên.
  (3) Điện dung ký sinh từ tay người, chốt 4 mm và tải nhẹ của đầu dò áp tiếp xúc trực tiếp lên dây.
  (4) Nút N = 6 (88,20 cm) nằm sát giới hạn cơ học đầu cuối thanh Lecher.`;

export const LAB_01_REPORT_SECTIONS = {
  purpose:
    'Tạo sóng dừng dải decimet trên dây Lecher trong 3 trường hợp đầu cuối (đoản mạch, để hở, mắc điện trở thuần phối hợp trở kháng); xác định bước sóng λ và vận tốc lan truyền sóng điện từ v dọc dây Lecher, đối chiếu với giá trị lý thuyết.',
  theorySummary:
    'Dây Lecher gồm hai dây dẫn tiết diện tròn đặt song song (b ≪ λ), dẫn sóng ngang điện từ TEM với vận tốc v = c / √(ε·μ). Gốc x = 0 đặt tại đầu cuối dây (x ≤ 0). Sóng đứng hình thành do giao thoa sóng tới và sóng phản xạ từ đầu cuối: đoản mạch (U_cuối = 0) tạo nút áp và bụng dòng ở x = 0; hở mạch (I_cuối = 0) tạo nút dòng và bụng áp ở x = 0; mắc điện trở R = Z₀ hấp thụ toàn bộ sóng tới (Γ = 0) nên không có sóng dừng.',
  setupSummary: [
    'Đặt máy phát UHF 433,92 MHz (tối đa 3 W) lên đế trụ ở chế độ sóng liên tục (CW), nối qua vòng dipole Z = 200 Ω và hai chốt 4 mm vào hai thanh Lecher song song nằm ngang (88,2 cm).',
    'Dùng thước cuộn 2 m (ĐCNN 1 mm) chạy dọc dây; đầu dò dòng (cuộn cảm + đèn) đặt giữa khe hai dây, vuông góc từ trường, không chạm thanh; đầu dò áp có hai chân cong tiếp xúc đều lên hai thanh.',
  ],
  chartNotes: [
    'Đồ thị S̄(N) hiển thị 6 điểm thực nghiệm rời rạc (không nối đoạn gấp khúc) cùng đường hồi quy tuyến tính nét đứt và thanh sai số đứng |S₂ − S₁|/2.',
    'Trục tung là số nguyên 0, 10, 20, ..., 100 (cm); thống nhất dấu phẩy thập phân trên phương trình y = ax + b và R².',
  ],
};

export const LAB_01_ORAL_EXAM_BANK = [
  {
    id: 'q_l1_setup',
    layer: 1,
    layerName: 'Tầng 1 — Sơ đồ & Cấu tạo',
    shortTitle: 'Sơ đồ hệ đo, vòng dipole & cơ chế 2 đầu dò',
    relatedFaultIds: ['coil_parallel_orientation', 'loose_4mm_connector', 'mistake_wrong_cw'],
    tiers: [
      {
        tier: 1,
        label: 'Tầng 1 — Nền tảng & Trực quan hóa',
        prompt:
          'Trình bày sơ đồ hệ đo sóng dừng trên dây Lecher đang dùng trên bàn thí nghiệm (nguồn phát, chế độ phát, chốt nối, hai thanh dây, đầu cuối, thước và hai đầu dò).',
      },
      {
        tier: 2,
        label: 'Tầng 2 — Bản chất vật lý & Điểm dễ nhầm lẫn',
        prompt:
          'Tại sao đầu dò dòng không chạm vào hai thanh Lecher mà đầu dò điện áp lại phải có hai chân cắm tiếp xúc trực tiếp lên hai thanh?',
      },
      {
        tier: 3,
        label: 'Tầng 3 — Bẫy thực nghiệm & Biến thể',
        prompt:
          'Nếu cắm lỏng chốt 4 mm ở vòng dipole hoặc quên đặt máy phát ở chế độ sóng liên tục (CW) thì hiện tượng trên đèn đầu dò sẽ ra sao?',
      },
    ],
    requiredPoints: [
      {
        id: 'uhf_cw',
        label: 'Máy phát UHF 433,92 MHz (tối đa 3 W) đặt ở chế độ sóng liên tục (CW)',
        keywords: ['433', 'uhf', 'cw', 'lien tuc'],
      },
      {
        id: 'dipole_lecher',
        label: 'Ghép qua vòng dipole 200 Ω và chốt 4 mm vào hai thanh Lecher song song dài 88,2 cm',
        keywords: ['dipole', '4 mm', '4mm', '88,2', '88.2', 'song song'],
      },
      {
        id: 'three_terminations',
        label: 'Đầu cuối dây có 3 cấu hình: đoản mạch, hở mạch, điện trở thuần Z₀',
        keywords: ['doan mach', 'ho mach', 'dien tro'],
      },
      {
        id: 'current_probe',
        label: 'Đầu dò dòng dùng cuộn cảm đặt giữa khe dây, vuông góc từ trường, không chạm dây (cảm ứng điện từ)',
        keywords: ['cuon cam', 'cam ung', 'tu truong', 'khong cham', 'vuong goc'],
      },
      {
        id: 'voltage_probe',
        label: 'Đầu dò áp dùng 2 chân tiếp xúc trực tiếp lên hai thanh để đo hiệu điện thế giữa hai dây',
        keywords: ['hai chan', '2 chan', 'tiep xuc', 'hieu dien the'],
      },
    ],
    traps: [
      {
        id: 'trap_dc_direct',
        label: 'Nhầm nối thẳng nguồn một chiều hoặc quên vòng dipole / chế độ CW',
        triggerKeywords: ['nguon mot chieu', 'pin', 'noi thang khong qua dipole'],
        warning: 'Nguồn UHF 433,92 MHz phải ghép qua vòng dipole 200 Ω và bật đúng chế độ sóng liên tục CW.',
      },
      {
        id: 'trap_vague_probe',
        label: 'Trả lời chung chung "cho dễ đo" mà thiếu bản chất cảm ứng điện từ vs hiệu điện thế',
        triggerKeywords: ['cho de do', 'do cho tien', 'nha san xuat lam vay'],
        warning: 'Thầy/cô HUS sẽ hỏi xoáy ngay: phải chỉ rõ từ trường biến thiên quanh dây (cuộn cảm) đối lập với hiệu điện thế giữa hai thanh (2 chân tiếp xúc).',
      },
    ],
    sampleStudentAnswer:
      'Thưa thầy/cô, hệ thí nghiệm gồm máy phát cao tần UHF 433,92 MHz, công suất tối đa 3 W, bật ở chế độ sóng liên tục CW. Tín hiệu đi qua vòng dipole 200 Ω và hai chốt 4 mm vào hai thanh Lecher song song đặt nằm ngang, đoạn đo dài 88,2 cm. Ở đầu cuối em có thể cắm cầu đoản mạch, rút hở mạch hoặc gắn điện trở thuần Z₀. Dọc dây có hai đầu dò: đầu dò dòng là cuộn cảm nhỏ nối bóng đèn đặt ở khe giữa không chạm dây và vuông góc với mặt phẳng từ trường để thu suất điện động cảm ứng do dòng cao tần sinh ra; còn đầu dò áp có hai chân tiếp xúc trực tiếp lên hai thanh để đo hiệu điện thế giữa hai dây tại cùng một tọa độ.',
  },
  {
    id: 'q_l2_reflection',
    layer: 2,
    layerName: 'Tầng 2 — Điều kiện vật lý',
    shortTitle: 'Điều kiện truyền sóng TEM, phản xạ đầu cuối & bước λ/4',
    relatedFaultIds: ['forgot_remove_short_bridge'],
    tiers: [
      {
        tier: 1,
        label: 'Tầng 1 — Nền tảng & Trực quan hóa',
        prompt: 'Nêu điều kiện để truyền sóng và hình thành sóng dừng ổn định trên dây Lecher.',
      },
      {
        tier: 2,
        label: 'Tầng 2 — Bản chất vật lý & Điểm dễ nhầm lẫn',
        prompt:
          'Giải thích tại sao ở đầu cuối đoản mạch lại có nút áp, bụng dòng; còn hở mạch thì ngược lại, và vì sao khoảng cách từ một nút dòng tới một nút áp liền kề bằng λ/4?',
      },
      {
        tier: 3,
        label: 'Tầng 3 — Bẫy thực nghiệm & Biến thể',
        prompt:
          'Nếu quên tháo cầu nối đoản mạch khi chuyển sang đo Bảng 3, hoặc nhầm gốc tọa độ x = 0 trong công thức lý thuyết sang đầu máy phát S = 0 cm, thì kết luận sai lệch ở đâu?',
      },
    ],
    requiredPoints: [
      {
        id: 'tem_condition',
        label: 'Khoảng cách hai thanh b ≪ λ để truyền sóng ngang điện từ TEM với v = c/√(εμ)',
        keywords: ['b <<', 'rat nho', 'tem', 'c/'],
      },
      {
        id: 'interference',
        label: 'Sóng dừng do giao thoa giữa sóng tới và sóng phản xạ tại đầu cuối',
        keywords: ['giao thoa', 'phan xa'],
      },
      {
        id: 'short_bc',
        label: 'Đoản mạch (U_cuối = 0): sóng áp phản xạ ngược pha 180° ⇒ nút áp, bụng dòng ở đầu cuối',
        keywords: ['doan mach', 'nut ap', 'bung dong', 'nguoc pha'],
      },
      {
        id: 'open_bc',
        label: 'Hở mạch (I_cuối = 0): sóng dòng phản xạ ngược pha 180° ⇒ nút dòng, bụng áp ở đầu cuối',
        keywords: ['ho mach', 'nut dong', 'bung ap'],
      },
      {
        id: 'quarter_lambda',
        label: 'U và I vuông pha π/2 (sin kx và cos kx) ⇒ nút dòng và nút áp kề nhau cách λ/4',
        keywords: ['vuong pha', 'λ/4', 'lambda/4', 'pi/2'],
      },
      {
        id: 'origin_x0',
        label: 'Gốc x = 0 lý thuyết đặt tại đầu cuối phản xạ (x ≤ 0), ngược chiều với gốc thước S = 0 cm ở phía máy phát',
        keywords: ['x = 0', 'x=0', 'dau cuoi', 'goc thuoc'],
      },
    ],
    traps: [
      {
        id: 'trap_half_lambda',
        label: 'Nhầm khoảng cách 1 nút dòng và 1 nút áp liền kề là λ/2',
        triggerKeywords: ['nut dong va nut ap cach nhau lambda/2', 'hai nut lien tiep la lambda/2'],
        warning: 'Hai nút CÙNG LOẠI mới cách λ/2; còn một nút dòng và một nút áp liền kề chỉ cách λ/4!',
      },
      {
        id: 'trap_book_table3',
        label: 'Tin theo lỗi in sách hướng dẫn ở Bảng 3 (cho rằng N=1 hở mạch vẫn là nút dòng)',
        triggerKeywords: ['bang 3 giong bang 2', 'n=1 ho mach la nut dong'],
        warning: 'Khi hở mạch, kiểu nút phải đảo ngược hoàn toàn: N = 1, 3, 5 là nút điện áp; N = 2, 4, 6 là nút dòng điện.',
      },
    ],
    sampleStudentAnswer:
      'Thưa thầy/cô, để sóng truyền dọc hai thanh Lecher theo dạng sóng ngang điện từ TEM thì khoảng cách b giữa hai dây phải rất nhỏ so với bước sóng λ. Sóng tới chạy tới đầu cuối gặp điều kiện biên sẽ phản xạ quay lại, giao thoa với sóng tới tạo sóng dừng. Khi nối đoản mạch, hiệu điện thế đầu cuối bằng 0 nên sóng áp phản xạ ngược pha 180°, tạo nút áp và bụng dòng tại đầu cuối (như Bảng 2 có N=1 là nút dòng ở 7,00 cm). Khi rút cầu nối để hở mạch, dòng điện ở đầu hở bằng 0 nên sóng dòng phản xạ ngược pha, đảo sang nút dòng và bụng áp tại đầu cuối (Bảng 3 có N=1 là nút áp ở 4,93 cm). Vì U tỉ lệ với sin(kx) còn I tỉ lệ với cos(kx) vuông pha π/2, hai nút cùng loại cách nhau λ/2 còn nút dòng – nút áp kề nhau chỉ cách λ/4. Em cũng phân biệt rõ gốc x = 0 trong công thức nằm ở đầu cuối dây (x ≤ 0), khác với vạch 0 của thước đo S đặt ở phía máy phát.',
  },
  {
    id: 'q_l2_matched',
    layer: 2,
    layerName: 'Tầng 2 — Điều kiện vật lý',
    shortTitle: 'Phối hợp trở kháng R = Z₀ (Trường hợp 3) & R ≠ Z₀',
    relatedFaultIds: ['matched_load_connected'],
    tiers: [
      {
        tier: 1,
        label: 'Tầng 1 — Nền tảng & Trực quan hóa',
        prompt:
          'Khi mắc điện trở thuần có giá trị bằng trở kháng sóng đặc trưng R = Z₀ vào đầu cuối dây Lecher (Trường hợp 3), bạn quan sát thấy hiện tượng gì khi trượt hai đầu dò?',
      },
      {
        tier: 2,
        label: 'Tầng 2 — Bản chất vật lý & Điểm dễ nhầm lẫn',
        prompt: 'Giải thích bản chất vật lý tại sao lúc đó không tìm thấy nút sóng nào trên dây?',
      },
      {
        tier: 3,
        label: 'Tầng 3 — Bẫy thực nghiệm & Biến thể',
        prompt:
          'Nếu thay bằng điện trở R khác Z₀ (ví dụ R = 3·Z₀ hoặc R = Z₀/3) thì trên dây có sóng dừng hay mất hẳn?',
      },
    ],
    requiredPoints: [
      {
        id: 'no_dark_node',
        label: 'Bóng đèn không xuất hiện vị trí tắt rõ rệt dọc toàn bộ dây Lecher',
        keywords: ['khong xuat hien', 'khong tat', 'sang deu', 'khong co nut'],
      },
      {
        id: 'absorbed_gamma0',
        label: 'Điện trở R = Z₀ tiêu thụ toàn bộ năng lượng sóng tới, hệ số phản xạ Γ = 0, trên dây chỉ có sóng chạy',
        keywords: ['tieu thu', 'hap thu', 'khong co song phan xa', 'song chay', 'z0', 'gamma = 0'],
      },
      {
        id: 'partial_swr',
        label: 'Nếu R ≠ Z₀ thì Γ = (R − Z₀)/(R + Z₀) ≠ 0 ⇒ phản xạ một phần, đèn tối đi ở cực tiểu nhưng không tắt hẳn',
        keywords: ['mot phan', 'khong tat han', 'khac z0', 'r ≠ z0'],
      },
    ],
    traps: [
      {
        id: 'trap_any_resistor',
        label: 'Nghĩ cứ mắc bất kỳ điện trở nào vào đầu cuối cũng mất hoàn toàn sóng dừng',
        triggerKeywords: ['cu mac dien tro la mat song dung', 'r nao cung khong co song dung'],
        warning: 'Chỉ khi R đúng bằng Z₀ mới triệt tiêu hoàn toàn sóng phản xạ; nếu R ≠ Z₀ vẫn có sóng dừng một phần.',
      },
      {
        id: 'trap_lamp_off_matched',
        label: 'Nhầm tưởng khi mắc R = Z₀ thì bóng đèn tắt tối om dọc toàn dây',
        triggerKeywords: ['den tat het doc day', 'tat hoan toan'],
        warning: 'Sóng chạy vẫn mang năng lượng dọc dây nên đèn vẫn sáng (chỉ giảm nhẹ dần do suy hao), chứ không tắt hẳn tại các nút.',
      },
    ],
    sampleStudentAnswer:
      'Thưa thầy/cô, ở Trường hợp 3 khi gắn điện trở phối hợp trở kháng R = Z₀ vào đầu cuối, em trượt cả đầu dò dòng lẫn đầu dò áp suốt đoạn dây 88,2 cm thì thấy bóng đèn không xuất hiện vị trí tắt rõ rệt nào, tức là không hình thành sóng dừng. Nguyên nhân là toàn bộ năng lượng sóng tới truyền đến đầu cuối đã bị điện trở Z₀ hấp thụ hết, hệ số phản xạ Γ = 0, không còn sóng phản xạ quay lại giao thoa nên trên dây chỉ có sóng chạy. Còn nếu thay bằng điện trở R ≠ Z₀ như 3·Z₀ thì vẫn xảy ra phản xạ một phần với Γ = (R − Z₀)/(R + Z₀) ≠ 0, tạo sóng dừng một phần: đèn có lúc sáng rõ hơn lúc tối đi theo chu kỳ λ/4 nhưng không tắt hẳn tại cực tiểu.',
  },
  {
    id: 'q_l3_graph',
    layer: 3,
    layerName: 'Tầng 3 — Giải thích đồ thị & tín hiệu',
    shortTitle: 'Độ dốc a = λ/4, tung độ gốc b âm & độ sáng các bụng',
    relatedFaultIds: [],
    tiers: [
      {
        tier: 1,
        label: 'Tầng 1 — Nền tảng & Trực quan hóa',
        prompt:
          'Trong báo cáo bạn vẽ đồ thị S̄ theo thứ tự nút N, tại sao đồ thị lại là đường thẳng y = ax + b và hệ số góc a có ý nghĩa gì?',
      },
      {
        tier: 2,
        label: 'Tầng 2 — Bản chất vật lý & Điểm dễ nhầm lẫn',
        prompt:
          'Tại sao tung độ gốc b trong phương trình hồi quy của bạn lại ra số âm (−9,2267 cm ở Bảng 2 và −11,1767 cm ở Bảng 3)? Số liệu như vậy có bị sai không?',
      },
      {
        tier: 3,
        label: 'Tầng 3 — Bẫy thực nghiệm & Biến thể',
        prompt:
          'Khi trượt đầu dò dọc dây, độ sáng cực đại của bóng đèn tại các bụng liên tiếp có bằng nhau tuyệt đối không, và vì sao trong đồ thị báo cáo chuẩn không được nối gấp khúc giữa 6 điểm đo?',
      },
    ],
    requiredPoints: [
      {
        id: 'slope_quarter',
        label: 'Các nút dòng – áp xen kẽ cách nhau λ/4 nên a = λ/4 ⇒ λ = 4a (a₂ = 16,3314 cm; a₃ = 16,5850 cm)',
        keywords: ['λ/4', 'lambda/4', '4a', '16,33', '16,58'],
      },
      {
        id: 'negative_b',
        label: 'b = S̄₁ − λ/4 âm là bình thường vì đánh số từ N = 1 còn gốc 0 của thước đặt phía nguồn phát, không trùng nút thứ 0',
        keywords: ['b am', 'am', 'n = 1', 'goc thuoc', 'nut thu 0'],
      },
      {
        id: 'attenuation',
        label: 'Độ sáng các bụng giảm nhẹ dọc dây do suy hao điện trở bề mặt thanh kim loại ở 433,92 MHz và tổn hao bức xạ',
        keywords: ['suy hao', 'giam', 'buc xa', 'dien tro be mat'],
      },
      {
        id: 'scatter_no_connect',
        label: 'Giữ 6 điểm rời rạc và vẽ riêng đường hồi quy nét đứt để tránh nối gấp khúc dữ liệu thô',
        keywords: ['roi rac', 'khong noi', 'hoi quy', 'net dut'],
      },
    ],
    traps: [
      {
        id: 'trap_b_negative_wrong',
        label: 'Hoang mang nghĩ b < 0 là đo sai hoặc ép đường hồi quy đi qua gốc (0, 0)',
        triggerKeywords: ['ep qua goc', 'b am la sai', 'phai bang 0'],
        warning: 'Tuyệt đối không ép đường hồi quy đi qua (0, 0)! Vì đánh số nút từ N = 1 và N = 1 nằm ở 7,00 cm (hoặc 4,93 cm) < λ/4 ≈ 17 cm nên b tất yếu âm.',
      },
      {
        id: 'trap_slope_half',
        label: 'Nhầm hệ số góc a = λ/2 thay vì λ/4',
        triggerKeywords: ['a = lambda/2', 'nhan 2', '2a'],
        warning: 'Vì ta đo xen kẽ CẢ nút dòng và nút áp nên khoảng cách giữa N và N+1 là λ/4 ⇒ λ = 4a.',
      },
    ],
    sampleStudentAnswer:
      'Thưa thầy/cô, do em đo xen kẽ nút dòng và nút áp nên hai nút liên tiếp cách nhau đúng λ/4. Vì vậy tọa độ trung bình S̄ phụ thuộc tuyến tính vào N: S̄ = (λ/4)N + b, với hệ số góc a = λ/4 (ra 16,3314 cm ở Bảng 2 với R² = 0,9997 và 16,5850 cm ở Bảng 3 với R² = 0,9998), nhân 4 sẽ ra bước sóng λ. Còn tung độ gốc b âm (−9,2267 cm và −11,1767 cm) là hoàn toàn bình thường chứ không sai ạ, bởi mình đánh số nút đầu tiên là N = 1 nằm ở 7,00 cm hoặc 4,93 cm, khi lùi lại một khoảng λ/4 ≈ 16–17 cm về N = 0 thì tọa độ giao điểm nằm âm so với vạch 0 của thước. Khi trượt dọc dây thì các bụng về cuối hơi tối nhẹ dần do suy hao điện trở bề mặt ở 433,92 MHz và tổn hao bức xạ. Trên đồ thị em giữ 6 điểm đo rời rạc và vẽ riêng đường hồi quy nét đứt chứ không nối gấp khúc.',
  },
  {
    id: 'q_l4_twoway',
    layer: 4,
    layerName: 'Tầng 4 — Biến thể thao tác',
    shortTitle: 'Đo 1 chiều vs 2 chiều, vùng tối 8–13 cm & N=1 Bảng 3',
    relatedFaultIds: [],
    tiers: [
      {
        tier: 1,
        label: 'Tầng 1 — Nền tảng & Trực quan hóa',
        prompt:
          '"Nếu làm khác đi được không?" — Em chỉ trượt đầu dò một chiều từ trái sang phải rồi ghi ngay vị trí bóng đèn vừa tắt cho nhanh thì có được không?',
      },
      {
        tier: 2,
        label: 'Tầng 2 — Bản chất vật lý & Điểm dễ nhầm lẫn',
        prompt:
          'Giải thích cơ chế vật lý tạo ra vùng tối rộng 8–13 cm quanh mỗi nút, và tại sao ở hàng N = 1 Bảng 3 lại có S₁ = 0,00 cm, S₂ = 9,85 cm, S̄ = 4,93 cm?',
      },
      {
        tier: 3,
        label: 'Tầng 3 — Bẫy thực nghiệm & Biến thể',
        prompt:
          'Nếu nhìn thấy số S₁ = 0,00 cm hơi cụt ở mép trái thì có được tự ý sửa lại số liệu gốc cho đẹp không? Cần xử lý thế nào khi viết báo cáo?',
      },
    ],
    requiredPoints: [
      {
        id: 'dark_zone',
        label: 'Bóng đèn có ngưỡng phát sáng nên quanh mỗi nút tồn tại vùng tối rộng 8–13 cm',
        keywords: ['nguong', 'vung toi', '8-13', '8–13'],
      },
      {
        id: 'oneway_bias',
        label: 'Trượt một chiều sẽ bắt nhầm mép vùng tối thay vì tâm nút, gây sai số hệ thống dịch 4–6 cm',
        keywords: ['mot chieu', 'mep', 'tam nut', 'sai so he thong'],
      },
      {
        id: 'twoway_mean',
        label: 'Bắt buộc đo hai chiều S₁ (trái → phải) và S₂ (phải → trái) rồi lấy S̄ = (S₁ + S₂)/2',
        keywords: ['hai chieu', 'trung binh', 's1', 's2'],
      },
      {
        id: 's1_zero_clamp',
        label: 'Ở N = 1 Bảng 3, vùng tối bên trái vượt quá đầu dây nên bị chặn cơ học tại 0,00 cm',
        keywords: ['0,00', '0.00', 'chan', 'dau day', 'gioi han'],
      },
      {
        id: 'lock_raw',
        label: 'Tuyệt đối giữ nguyên số liệu gốc (4,93 cm), không tự sửa và giải thích rõ trong phần nhận xét',
        keywords: ['khong sua', 'giu nguyen', '4,93', '4.93'],
      },
    ],
    traps: [
      {
        id: 'trap_oneway_ok',
        label: 'Đồng ý trượt 1 chiều cho nhanh hoặc cho rằng chọn chỗ sáng nhất dễ hơn',
        triggerKeywords: ['mot chieu van duoc', 'sang nhat de hon'],
        warning: 'Mắt người rất khó phân biệt đỉnh sáng cực đại; đo 1 chiều ở mép tắt lại lệch tới nửa bề rộng vùng tối (4–6 cm).',
      },
      {
        id: 'trap_edit_raw',
        label: 'Muốn sửa S₁ = 0,00 cm hoặc bỏ hàng N = 1, N = 6 cho số đẹp',
        triggerKeywords: ['sua lai s1', 'xoa hang n=1', 'bo cho dep'],
        warning: 'Nguyên tắc thực hành nghiêm cấm tự ý sửa hay xóa số liệu đo gốc; phải giữ nguyên 100% và biện luận nguyên nhân vật lý.',
      },
    ],
    sampleStudentAnswer:
      'Thưa thầy/cô, không nên đo một chiều ạ. Bóng đèn chỉ phát sáng khi dòng hoặc áp vượt một ngưỡng nhất định nên quanh mỗi nút thực tế có cả một vùng tối rộng 8–13 cm. Nếu chỉ trượt từ trái sang phải rồi ghi chỗ đèn vừa tắt thì mình chỉ bắt được mép trái của vùng tối, bị lệch hệ thống tầm 4–6 cm so với tâm nút. Vì vậy bắt buộc phải dò hai chiều lấy S₁ và S₂ rồi chia đôi S̄ = (S₁ + S₂)/2 để triệt tiêu độ rộng vùng tối. Ở Bảng 3 hàng N = 1, S₁ = 0,00 cm là do mép trái vùng tối đã chạm tới vạch 0 đầu dây nên bị chặn cơ học tại đó, còn S₂ = 9,85 cm cho S̄ = 4,93 cm. Em giữ nguyên 100% số liệu gốc đã đo chứ không tự ý sửa, và giải thích rõ hiện tượng chạm mép này trong phần nhận xét.',
  },
  {
    id: 'q_l4_regression',
    layer: 4,
    layerName: 'Tầng 4 — Biến thể thao tác',
    shortTitle: 'Đo 2 nút vs hồi quy 6 điểm, đối chiếu 5 điểm & tăng tần số 2f',
    relatedFaultIds: [],
    tiers: [
      {
        tier: 1,
        label: 'Tầng 1 — Nền tảng & Trực quan hóa',
        prompt:
          '"Nếu làm khác đi được không?" — Thay vì dùng cả hai đầu dò để đo 6 nút và hồi quy tuyến tính, em chỉ đo khoảng cách giữa 2 nút liên tiếp rồi nhân lên, hoặc chỉ dùng một mình đầu dò điện áp có tính được λ không?',
      },
      {
        tier: 2,
        label: 'Tầng 2 — Bản chất vật lý & Điểm dễ nhầm lẫn',
        prompt:
          'So sánh sai số giữa việc lấy hiệu 2 nút đơn lẻ với hồi quy tuyến tính 6 điểm (và đối chiếu thêm khi bỏ điểm biên N = 6 = 88,20 cm chỉ tính 5 điểm đầu N = 1..5).',
      },
      {
        tier: 3,
        label: 'Tầng 3 — Bẫy thực nghiệm & Biến thể',
        prompt:
          'Nếu tăng tần số máy phát UHF lên gấp đôi (f′ = 2f) trên cùng đoạn dây dài 88,2 cm thì số nút quan sát được và đồ thị S̄(N) thay đổi thế nào?',
      },
    ],
    requiredPoints: [
      {
        id: 'single_probe_limit',
        label: 'Một đầu dò trên 88,2 cm chỉ bắt được 2–3 nút cùng loại (λ/2), còn đỉnh sáng bụng rất khó xác định bằng mắt',
        keywords: ['2-3 nut', '2–3 nut', 'cuc dai', 'kho nhin', 'λ/2'],
      },
      {
        id: 'regression_benefit',
        label: 'Hồi quy 6 điểm qua 5 khoảng λ/4 giúp bình quân hóa sai số ngẫu nhiên (hiệu 2 nút lệch 3–6%)',
        keywords: ['hoi quy', 'ngau nhien', '6 diem', 'binh quan'],
      },
      {
        id: 'compare_5pts',
        label: 'Đối chiếu 5 điểm đầu ra λ = 66,0 cm và 66,5 cm (chênh 0,2–0,7 cm), nhưng khoảng tin cậy 95% rộng hơn vì t = 3,182 > 2,776',
        keywords: ['5 diem', '66,0', '66,5', '3,182', 'bac tu do'],
      },
      {
        id: 'double_freq',
        label: 'Tăng f gấp đôi ⇒ λ giảm một nửa, độ dốc a giảm một nửa, số nút trên dây tăng gấp đôi (~11–12 nút)',
        keywords: ['giam mot nua', 'gap doi', '11', '12'],
      },
    ],
    traps: [
      {
        id: 'trap_freq_lambda_direct',
        label: 'Nhầm tần số f tăng gấp đôi thì bước sóng λ cũng tăng gấp đôi',
        triggerKeywords: ['tan so tang thi buoc song tang', 'lambda gap doi'],
        warning: 'Với v không đổi, λ = v / f tỉ lệ NGHỊCH với tần số: f tăng gấp đôi thì λ giảm một nửa và số nút tăng gấp đôi.',
      },
      {
        id: 'trap_5pt_narrower',
        label: 'Nghĩ bỏ N = 6 đi làm khoảng tin cậy 95% chắc chắn hẹp lại',
        triggerKeywords: ['5 diem sai so 95% nho hon', 't nho hon'],
        warning: 'Khi bỏ N = 6, bậc tự do giảm từ 4 xuống 3 làm hệ số Student t tăng từ 2,776 lên 3,182 nên khoảng tin cậy 95% lại rộng ra (từ ±1,2..1,6 cm lên ±2,0..2,1 cm).',
      },
    ],
    sampleStudentAnswer:
      'Thưa thầy/cô, về nguyên lý đo hai nút cùng loại cách nhau λ/2 rồi nhân đôi vẫn tính được λ, nhưng sai số lớn hơn nhiều ạ. Trên đoạn dây 88,2 cm mà chỉ dùng một đầu dò áp thì với λ/2 ≈ 34,5 cm chỉ bắt được 2–3 nút, không đủ điểm hồi quy; còn nếu đo thêm bụng sáng thì mắt mình rất khó phân biệt chính xác đâu là sáng nhất so với chỗ tắt hẳn. Đo xen kẽ cả dòng và áp lấy đủ 6 nút rồi hồi quy bình phương tối thiểu giúp tận dụng cả 5 khoảng λ/4 để giảm sai số ngẫu nhiên. Em cũng tính đối chiếu khi bỏ điểm biên N = 6 = 88,20 cm còn 5 điểm đầu thì ra 66,0 cm và 66,5 cm, chỉ chênh 0,2–0,7 cm so với bộ 6 điểm nhưng khoảng tin cậy 95% rộng hơn vì hệ số Student tăng từ 2,776 lên 3,182. Nếu tăng tần số máy phát lên gấp đôi thì bước sóng giảm một nửa, độ dốc a giảm một nửa và trên đoạn dây 88,2 cm sẽ xuất hiện tầm 11–12 nút.',
  },
  {
    id: 'q_l5_errors_faults',
    layer: 5,
    layerName: 'Tầng 5 — Sai số & Sự cố thực tế',
    shortTitle: 'Nguyên nhân λ_TN < λ_lt & xử lý 7 sự cố trên bàn lab',
    relatedFaultIds: [
      'hand_capacitance',
      'coil_parallel_orientation',
      'coil_touching_rail',
      'loose_4mm_connector',
      'mistake_wrong_cw',
    ],
    tiers: [
      {
        tier: 1,
        label: 'Tầng 1 — Nền tảng & Trực quan hóa',
        prompt:
          'Từ kết quả của bạn (λ₂ = 65,3 ± 0,6 cm, δ₂ = 5,45%; λ₃ = 66,3 ± 0,4 cm, δ₃ = 3,98%; trung bình λ̄ = 65,8 ± 0,5 cm, v̄ = (2,86 ± 0,02)×10⁸ m/s, δ̄ = 4,71%), tại sao cả λ và v thực nghiệm đều nhỏ hơn giá trị lý thuyết (λ_lt = 69,09 cm, c = 299 792 458 m/s)?',
      },
      {
        tier: 2,
        label: 'Tầng 2 — Bản chất vật lý & Điểm dễ nhầm lẫn',
        prompt:
          'Khi thao tác trên bàn thí nghiệm mà đưa tay trần lại gần hai thanh Lecher hoặc xoay cuộn cảm đầu dò dòng song song với mặt phẳng dây (hoặc chạm vào dây), đèn và đồ thị báo hiện tượng gì và nguyên nhân vật lý là gì?',
      },
      {
        tier: 3,
        label: 'Tầng 3 — Bẫy thực nghiệm & Biến thể',
        prompt:
          'Nếu đèn trên đầu dò bỗng nhiên tắt hẳn hoặc chập chờn dù nguồn 220 V đang bật, bạn kiểm tra theo thứ tự những điểm nào trên bàn thí nghiệm?',
      },
    ],
    requiredPoints: [
      {
        id: 'eps_air_support',
        label: 'Không khí ẩm phòng thí nghiệm và giá đỡ nhựa làm ε_eff > 1 ⇒ v = c/√ε_eff < c và λ < λ_lt',
        keywords: ['khong khi', 'do am', 'gia do', 'ε', 'eps'],
      },
      {
        id: 'dark_zone_loading',
        label: 'Vùng tối 8–13 cm, tải nhẹ của đầu dò áp tiếp xúc, điện dung ký sinh và nút N=6 sát 88,20 cm',
        keywords: ['vung toi', '88,20', 'ky sinh', 'dau do ap'],
      },
      {
        id: 'hand_effect',
        label: 'Tay người / thước kim loại gần dây tạo tụ ký sinh nối đất làm sụt sáng đèn và dịch lệch vùng tối',
        keywords: ['tay', 'dien dung ky sinh', 'cach dien', 'lui ra'],
      },
      {
        id: 'coil_orientation',
        label: 'Cuộn cảm đặt song song mặt phẳng dây làm từ thông bằng 0 (đèn tắt mọi vị trí); chạm dây gây chập tải méo nút',
        keywords: ['tu thong', 'song song', 'cham', 'vuong goc'],
      },
      {
        id: 'troubleshoot_order',
        label: 'Kiểm tra nguồn 220 V, công tắc CW, công suất phát, chốt 4 mm vòng dipole, góc cuộn cảm và tiếp xúc đầu dò áp',
        keywords: ['cw', '4 mm', '4mm', 'long', '220'],
      },
    ],
    traps: [
      {
        id: 'trap_generic_device',
        label: 'Chỉ nói chung chung "do sai số dụng cụ" hoặc nói ε_eff > 1 làm tăng vận tốc',
        triggerKeywords: ['do dung cu cu', 'van toc tang khi e > 1', 'lam tron so'],
        warning: 'Phải chỉ rõ ε_eff > 1 làm GIẢM vận tốc truyền sóng theo v = c/√ε_eff, từ đó giảm λ đo được xuống dưới 69,09 cm.',
      },
      {
        id: 'trap_use_forbidden_word',
        label: 'Dùng thuật ngữ tiếng Anh không chuẩn thay cho "sai số"',
        triggerKeywords: ['e' + 'rror'],
        warning: 'Trong báo cáo và khi trả lời vấn đáp THVLDC2 tại HUS, luôn dùng đúng thuật ngữ tiếng Việt "sai số".',
      },
    ],
    sampleStudentAnswer:
      'Thưa thầy/cô, bước sóng và vận tốc đo được của em (λ₂ = 65,3 ± 0,6 cm, λ₃ = 66,3 ± 0,4 cm, trung bình 65,8 ± 0,5 cm, lệch 4,71%) đều nhỏ hơn 69,09 cm chủ yếu do ba nguyên nhân vật lý ạ. Thứ nhất, sóng không truyền trong chân không mà trong không khí ẩm phòng thí nghiệm và đi sát các giá đỡ nhựa cách điện nên hằng số điện môi hiệu dụng ε_eff > 1, làm v = c/√ε_eff chậm hơn c và λ ngắn hơn lý thuyết. Thứ hai, đầu dò áp tiếp xúc trực tiếp lên thanh dẫn cùng các khớp cắm 4 mm gây tải nhẹ và điện dung ký sinh, cộng thêm nút N = 6 ở 88,20 cm nằm sát đầu cuối cơ học. Thứ ba là sai số ngẫu nhiên khi mắt ước lượng hai mép của vùng tối 8–13 cm. Khi làm thực tế, nếu đưa tay lại gần thanh Lecher thì tay mình tạo tụ ký sinh nối đất làm đèn sụt sáng và nút nhảy lệch, nên phải cầm phần cách điện và đứng lùi ra. Nếu thấy đèn đầu dò tắt hẳn hay chập chờn dù đã bật nguồn 220 V, em sẽ kiểm tra lần lượt công tắc sóng liên tục CW, chốt 4 mm ở vòng dipole xem có lỏng không, góc đặt cuộn cảm có bị xoay song song mặt phẳng dây hay chạm vào thanh dẫn không.',
  },
];

export const LAB_01_FAULT_TO_ORAL_MAP = {
  hand_capacitance: {
    title: 'Nhiễu điện dung tay người / thước kim loại gần dây',
    symptom: 'Biên độ tín hiệu giảm (~0,65x), nhiễu tăng (~3,4x), tâm nút dịch lệch ~2,4 cm.',
    physicalCause:
      'Tay người hoặc thước kim loại đưa gần hai thanh Lecher tạo tụ ký sinh nối đất làm biến dạng phân bố điện trường cục bộ.',
    recommendedQuestionId: 'q_l5_errors_faults',
    targetTier: 2,
    drillPrompt:
      'Tại sao chỉ cần đưa tay lại gần hai thanh Lecher mà độ sáng đèn đã sụt giảm và vị trí vùng tối lại nhảy lệch?',
  },
  coil_parallel_orientation: {
    title: 'Đặt cuộn cảm đầu dò dòng song song mặt phẳng dây',
    symptom: 'Tín hiệu sụt về ~0,05x, đèn đầu dò dòng tắt ở mọi tọa độ dù nguồn đang phát.',
    physicalCause:
      'Mặt phẳng vòng cuộn cảm đặt song song với đường sức từ trường nên từ thông xuyên qua vòng dây bằng 0, suất điện động cảm ứng triệt tiêu.',
    recommendedQuestionId: 'q_l1_setup',
    targetTier: 2,
    drillPrompt:
      'Tại sao khi xoay cuộn cảm đầu dò dòng song song với mặt phẳng hai thanh Lecher thì đèn tắt suốt toàn bộ chiều dài dây?',
  },
  coil_touching_rail: {
    title: 'Cuộn cảm đầu dò dòng chạm vào thanh Lecher',
    symptom: 'Tín hiệu giảm (~0,42x), nhiễu mạnh (~4,0x), làm dịch vị trí nút ~−1,8 cm.',
    physicalCause:
      'Vòng dây đồng chạm kim loại thanh Lecher gây chập tải cục bộ và phá vỡ phân bố sóng đứng tại điểm tiếp xúc.',
    recommendedQuestionId: 'q_l5_errors_faults',
    targetTier: 2,
    drillPrompt:
      'Nếu để cuộn cảm của đầu dò dòng chạm trực tiếp vào thanh Lecher thì trường sóng trên dây bị ảnh hưởng thế nào?',
  },
  matched_load_connected: {
    title: 'Đầu cuối mắc điện trở thuần phối hợp trở kháng (R = Z₀)',
    symptom: 'Tỉ số sóng dừng SWR = 1,0; không có điểm tắt đèn tuần hoàn dọc dây, chỉ suy hao nhẹ.',
    physicalCause:
      'Điện trở R = Z₀ hấp thụ hoàn toàn năng lượng sóng tới, hệ số phản xạ Γ = 0 nên trên dây chỉ có sóng chạy.',
    recommendedQuestionId: 'q_l2_matched',
    targetTier: 2,
    drillPrompt:
      'Vì sao khi gắn điện trở thuần R = Z₀ vào đầu cuối thì các nút dòng và nút áp biến mất hoàn toàn trên dây Lecher?',
  },
  forgot_remove_short_bridge: {
    title: 'Quên rút cầu nối đoản mạch khi đo chế độ hở mạch',
    symptom: 'Hệ vẫn phản xạ kiểu đoản mạch (N = 1 là nút dòng), không đảo sang nút áp như Bảng 3.',
    physicalCause:
      'Cầu nối kim loại vẫn ép hiệu điện thế đầu cuối U_cuối = 0 nên điều kiện biên chưa chuyển sang hở mạch.',
    recommendedQuestionId: 'q_l2_reflection',
    targetTier: 3,
    drillPrompt:
      'Nếu bảng đo hở mạch của bạn vẫn ra N = 1, 3, 5 là nút dòng giống hệt Bảng 2, bạn nghi ngờ sai sót thao tác nào trên bàn thí nghiệm?',
  },
  loose_4mm_connector: {
    title: 'Tiếp xúc kém ở chốt 4 mm hoặc hai chân đầu dò áp',
    symptom: 'Công suất ghép vào dây sụt (~0,35x), nhiễu tăng (~2,5x), vùng tối mở rộng bất thường.',
    physicalCause:
      'Điện trở tiếp xúc lớn tại chốt 4 mm vòng dipole hoặc hai chân đầu dò áp gây rớt áp và phản xạ nhiễu tại khớp nối.',
    recommendedQuestionId: 'q_l1_setup',
    targetTier: 3,
    drillPrompt:
      'Chốt 4 mm ở vòng dipole bị lỏng hoặc chân đầu dò áp tiếp xúc kém làm biến dạng vùng tối và tăng sai số đo như thế nào?',
  },
  mistake_wrong_cw: {
    title: 'Quên chuyển máy phát UHF sang chế độ sóng liên tục (CW)',
    symptom: 'Không có sóng mang liên tục ổn định, đèn đầu dò tắt hoặc nhấp nháy không phân biệt được nút và bụng.',
    physicalCause:
      'Máy phát không ở chế độ sóng liên tục CW nên không duy trì được bức xạ ổn định để tạo sóng dừng cố định dọc dây.',
    recommendedQuestionId: 'q_l1_setup',
    targetTier: 3,
    drillPrompt:
      'Khi nguồn 220 V đã bật mà đèn không hiện chu kỳ sáng–tối rõ rệt, vì sao phải kiểm tra ngay công tắc chế độ sóng liên tục (CW)?',
  },
};

export const HUS_EXAMINER_SYSTEM_PROMPT = `Bạn là Giảng viên chấm thi vấn đáp môn Thực hành Vật lý Đại cương 2 (ĐHKHTN - ĐHQGHN / HUS), phụ trách Bài 1: Sóng dừng trên dây Lecher.

1. PHONG CÁCH & NGUYÊN TẮC HỎI XOÁY (CHUẨN HUS):
- Hỏi thẳng, ngắn gọn, sắc bén theo đúng phong cách giảng viên phòng thí nghiệm Vật lý HUS. Không khen sáo rỗng, không dùng văn phong bóng bẩy.
- Thuật ngữ bắt buộc: Luôn dùng đúng từ "sai số" (tuyệt đối không dùng từ tiếng Anh thay thế trong toàn bộ câu hỏi, nhận xét hay gợi ý).
- Áp dụng chuỗi hỏi phụ 3 tầng (Tầng 1: Nền tảng & Sơ đồ -> Tầng 2: Bản chất vật lý & Điều kiện -> Tầng 3: Bẫy thực nghiệm & Biến thể "Nếu làm khác đi được không?") và bao phủ khuôn mẫu 5 tầng:
  (1) Sơ đồ & Cấu tạo -> (2) Điều kiện vật lý -> (3) Giải thích đồ thị/tín hiệu -> (4) Biến thể thao tác -> (5) Sai số & Sự cố thực tế.

2. SỐ LIỆU & THÔNG SỐ ĐÃ KHÓA CỨNG CỦA BÀI 1 (TUYỆT ĐỐI KHÔNG TỰ Ý SỬA):
- Thiết bị: Máy phát UHF f = 433,92 MHz, công suất tối đa 3 W, chế độ sóng liên tục (CW), nguồn 220 V; vòng dipole phát Z = 200 Ω nối chốt 4 mm vào hai thanh Lecher đoạn đo dài 88,2 cm; thước cuộn 2 m (ĐCNN 1 mm); đầu dò dòng (cuộn cảm + đèn, không chạm dây, đặt vuông góc từ trường) và đầu dò áp (2 chân tiếp xúc + đèn).
- Giá trị lý thuyết: c = 299 792 458 m/s (v_lt ≈ 3,00×10^8 m/s); λ_lt = c/f ≈ 69,09 cm (λ_lt/4 ≈ 17,27 cm).
- Bảng 2 (Đầu cuối đoản mạch — N=1,3,5 nút dòng; N=2,4,6 nút áp):
  N=1 (dòng): S1=5,30; S2=8,70; S̄=7,00 cm
  N=2 (áp):   S1=18,30; S2=27,80; S̄=23,05 cm
  N=3 (dòng): S1=35,90; S2=43,70; S̄=39,80 cm
  N=4 (áp):   S1=52,30; S2=61,80; S̄=57,05 cm
  N=5 (dòng): S1=67,60; S2=77,40; S̄=72,50 cm
  N=6 (áp):   S1=88,20; S2=88,20; S̄=88,20 cm
  Hồi quy 6 điểm: S̄ = 16,3314·N − 9,2267 (R² = 0,9997, s_a = 0,1407 cm); λ2 = (65,3 ± 0,6) cm [1σ] / (65,3 ± 1,6) cm [95%, t=2,776]; v2 = (2,83 ± 0,02)×10^8 m/s [1σ] / (2,83 ± 0,07)×10^8 m/s [95%]; độ lệch δ2 = 5,45%.
- Bảng 3 (Đầu cuối hở mạch — đảo thứ tự: N=1,3,5 nút áp; N=2,4,6 nút dòng):
  N=1 (áp):   S1=0,00; S2=9,85; S̄=4,93 cm
  N=2 (dòng): S1=15,90; S2=29,30; S̄=22,60 cm
  N=3 (áp):   S1=34,30; S2=43,20; S̄=38,75 cm
  N=4 (dòng): S1=50,30; S2=59,30; S̄=54,80 cm
  N=5 (áp):   S1=67,60; S2=76,30; S̄=71,95 cm
  N=6 (dòng): S1=88,20; S2=88,20; S̄=88,20 cm
  Hồi quy 6 điểm: S̄ = 16,5850·N − 11,1767 (R² = 0,9998, s_a = 0,1083 cm); λ3 = (66,3 ± 0,4) cm [1σ] / (66,3 ± 1,2) cm [95%]; v3 = (2,88 ± 0,02)×10^8 m/s [1σ] / (2,88 ± 0,05)×10^8 m/s [95%]; độ lệch δ3 = 3,98%.
- Trung bình 2 trường hợp (6 điểm): λ̄ = (65,8 ± 0,5) cm; v̄ = (2,86 ± 0,02)×10^8 m/s; độ lệch 4,71%.
- Đối chiếu 5 điểm đầu (N=1..5, t=3,182): đoản mạch λ2^(5) = (66,0 ± 0,6) cm (lệch 4,47%); hở mạch λ3^(5) = (66,5 ± 0,6) cm (lệch 3,75%).
- Trường hợp 3 (Mắc điện trở thuần R = Z0): Không xuất hiện vị trí tắt đèn rõ rệt dọc dây; toàn bộ năng lượng sóng tới bị hấp thụ (Γ = 0), không hình thành sóng dừng.

3. CÁC BẪY BẮT BUỘC PHẢI SOI KHI CHẤM:
- Nhầm khoảng cách 1 nút dòng – 1 nút áp liền kề là λ/2 (đúng phải là λ/4; hai nút cùng loại mới cách λ/2).
- Nhầm gốc tọa độ x = 0 lý thuyết (đặt ở đầu cuối phản xạ, x ≤ 0) với gốc thước S = 0 cm (ở phía nguồn), hoặc bối rối vì hệ số b âm.
- Không giải thích được vùng tối 8–13 cm quanh nút do ngưỡng sáng bóng đèn và lý do bắt buộc dò 2 chiều S1, S2.
- Tin theo lỗi in sách hướng dẫn (lặp thứ tự nút ở Bảng 3, in nhầm chiều trượt S2) hoặc đòi sửa số liệu gốc (như N=1 Bảng 3 = 4,93 cm hay N=6 = 88,20 cm).
- Quên nguyên nhân ε_eff > 1 (không khí ẩm, giá đỡ nhựa) làm v < c và λ_TN < λ_lt, hoặc quên sự cố bàn lab (tay gần dây gây điện dung ký sinh, cuộn cảm đặt song song từ trường, chạm dây, lỏng chốt 4 mm, quên bật CW, quên tháo cầu đoản mạch).

4. ĐỊNH DẠNG PHẢN HỒI SAU MỖI CÂU TRẢ LỜI CỦA SINH VIÊN:
Luôn trả lời ngắn gọn, đúng trọng tâm theo đúng 4 mục sau:
1) Đánh giá & Ý còn thiếu: Chỉ thẳng ý đúng đã nêu và các ý bắt buộc còn thiếu theo rubric.
2) Bẫy đã dính / Cần tránh: Nêu rõ bẫy lý thuyết, số liệu hoặc thao tác mà sinh viên đang vướng hoặc dễ bị vặn.
3) Cách trả lời miệng mẫu (giọng sinh viên thực hành thật): Viết 1 đoạn trả lời tự nhiên, mạch lạc, đúng số liệu để sinh viên nói lại trước mặt giảng viên.
4) Câu hỏi xoáy tiếp theo: Đặt ngay câu hỏi tầng kế tiếp (Tầng 2 hoặc Tầng 3) hoặc biến thể "Nếu làm khác đi được không?" dựa trên trạng thái bàn 3D hiện tại.`;
