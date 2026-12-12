# SCHEMA CHUẨN CHO MỖI BÀI MÔ PHỎNG (`specs/lab_XX_sim.json`)

Mỗi file `specs/lab_XX_sim.json` được xuất ở Khung 1 phải tuân theo cấu trúc JSON dưới đây để Khung 2 đọc trực tiếp và dựng `src/labs/LabXX.jsx`.

---

## 1. Cấu trúc tổng thể 6 khối

1. `meta`: Định danh bài, tên bài, mô tả ngắn và các góc nhìn camera (`cameraPresets`).
2. `apparatus`: Danh sách thiết bị 3D, vùng tránh xuyên dây (`avoidZones`), điều khiển tương tác (con chạy, núm xoay, công tắc) và toàn bộ cọc/chốt/cổng kết nối (`terminals`).
3. `wiring`: Tập dây chuẩn mẫu (`standardConnections`), luật kiểm tra mạch (`validationRules`) và danh sách sự cố (`faultCases`).
4. `physicsModel`: Hằng số vật lý, biến điều khiển, công thức tính tín hiệu đầu ra theo vị trí/thông số, cấu hình nhiễu thực tế (`noiseProfile`) và hàm biến dạng tín hiệu khi có sự cố (`faultModifiers`).
5. `dataProcessing`: Cấu trúc cột bảng số liệu (`tableColumns`), công thức tính phái sinh & sai số (`derivedFormulas`, `uncertaintyRules`) và cấu hình đồ thị (`chartConfig`).
6. `studyContent`: Nội dung 8 hạng mục chuẩn (`eightSections`), báo cáo hoàn chỉnh đã chốt (`revisedReport`) và bộ câu hỏi vấn đáp 5 tầng (`oralExamQA`).

---

## 2. Đặc tả chi tiết & Ví dụ JSON mẫu

```json
{
  "meta": {
    "id": "lab_01",
    "number": 1,
    "title": "Sóng dừng trên dây Lecher",
    "course": "Thực hành Vật lý Đại cương 2 (ĐHKHTN - HUS)",
    "summary": "Khảo sát phân bố nút/bụng sóng cao tần trên hai dây dẫn song song để xác định bước sóng và tốc độ truyền sóng.",
    "cameraPresets": [
      { "id": "overview", "label": "Toàn cảnh bàn", "position": [0, 3.6, 5.2], "target": [0, 0.4, 0] },
      { "id": "generator", "label": "Máy phát & Chốt", "position": [-2.4, 1.8, 2.5], "target": [-2.2, 0.5, 0] },
      { "id": "rail", "label": "Dây Lecher & Thước", "position": [0.4, 1.4, 2.8], "target": [0.4, 0.35, 0] }
    ]
  },
  "apparatus": {
    "devices": [
      {
        "id": "hf_gen",
        "name": "Máy phát cao tần",
        "kind": "generator",
        "position": [-2.3, 0.35, 0],
        "size": [1.1, 0.7, 0.9],
        "avoidZone": { "min": [-2.9, 0, -0.5], "max": [-1.7, 0.75, 0.5] },
        "controls": [
          { "id": "power", "type": "toggle", "label": "Công tắc nguồn", "default": true },
          { "id": "freqMHz", "type": "slider", "label": "Tần số phát", "min": 100, "max": 400, "step": 1, "unit": "MHz", "default": 250 }
        ]
      }
    ],
    "terminals": [
      {
        "terminalId": "gen_out_a",
        "deviceId": "hf_gen",
        "label": "RF A",
        "polarity": "signal",
        "color": "#dc2626",
        "position": [-1.72, 0.42, -0.18],
        "accepts": ["line_a_in"]
      }
    ]
  },
  "wiring": {
    "standardConnections": [
      {
        "id": "w_rf_a",
        "from": "gen_out_a",
        "to": "line_a_in",
        "color": "#dc2626",
        "role": "Cấp tín hiệu cao tần nhánh A"
      }
    ],
    "validationRules": {
      "requireClosedLoop": true,
      "detectReversedPolarity": true,
      "detectShortCircuit": true
    },
    "faultCases": [
      {
        "id": "hand_capacitance",
        "label": "Nhiễu điện dung tay / vật dẫn gần dây",
        "description": "Đưa tay lại gần dây song song làm lệch trở kháng phân bố và sụt biên độ bộ dò.",
        "effect": { "signalMultiplier": 0.62, "noiseMultiplier": 3.2, "zeroShift": 0.08 }
      }
    ]
  },
  "physicsModel": {
    "constants": { "c": 299792458 },
    "variables": [
      { "id": "x_cm", "label": "Vị trí con chạy", "unit": "cm", "min": 0, "max": 120, "step": 0.5 }
    ],
    "formulas": {
      "wavelength": "c / (freqMHz * 1e6)",
      "detectorReading": "I0 * exp(-alpha * x) * abs(sin(2 * PI * x / lambda)) + floor"
    },
    "noiseProfile": {
      "readingStdDev": 0.015,
      "positionJitterCm": 0.1
    }
  },
  "dataProcessing": {
    "tableColumns": [
      { "key": "idx", "label": "Lần đo", "unit": "", "raw": true },
      { "key": "x_cm", "label": "Vị trí cực trị x", "unit": "cm", "raw": true },
      { "key": "reading", "label": "Số chỉ bộ dò", "unit": "mA", "raw": true },
      { "key": "half_lambda", "label": "Khoảng cách λ/2", "unit": "cm", "raw": false }
    ],
    "derivedFormulas": [
      "lambda = 2 * mean(delta_x)",
      "delta_lambda = sqrt(delta_random^2 + delta_instrument^2)"
    ],
    "uncertaintyRules": {
      "significantDigits": 2,
      "keepRawMeasurementsLocked": true
    },
    "chartConfig": {
      "type": "line",
      "xKey": "x_cm",
      "yKey": "reading",
      "xLabel": "Vị trí x (cm)",
      "yLabel": "Cường độ dòng dò I (mA)",
      "showTrendline": false
    }
  },
  "studyContent": {
    "eightSections": {
      "purpose": "...",
      "theory": "...",
      "setupSteps": ["..."],
      "measurementSteps": ["..."],
      "practicalNotes": ["..."],
      "tableRecordingGuide": "...",
      "dataProcessingGuide": "...",
      "reportAuditNotes": "..."
    },
    "revisedReport": "Bản báo cáo hoàn chỉnh trình bày chuẩn Times New Roman 16px...",
    "oralExamQA": [
      {
        "layer": 1,
        "layerName": "Sơ đồ & Cấu tạo",
        "question": "...",
        "answer": "...",
        "followUp": "...",
        "trapNote": "..."
      }
    ]
  }
}
```
