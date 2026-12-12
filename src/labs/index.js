import BenchPreviewLab from './BenchPreviewLab.jsx';

export const LAB_CATALOG = [
  { id: 'lab_01', number: 1, key: 'Lab01', title: 'Sóng dừng trên dây Lecher', status: 'Hoàn tất 3D & HUD' },
  { id: 'lab_02', number: 2, key: 'Lab02', title: 'Hiện tượng cảm ứng điện từ', status: 'Hoàn tất 3D & HUD' },
  { id: 'lab_03', number: 3, key: 'Lab03', title: 'Điện – từ trường & xác định e/m', status: 'Hoàn tất 3D & HUD' },
  { id: 'lab_04', number: 4, key: 'Lab04', title: 'Máy biến thế (Không tải, Đoản mạch, SOFT/HARD)', status: 'Hoàn tất 3D & HUD' },
  { id: 'lab_05', number: 5, key: 'Lab05', title: 'Dao động điện từ (RC, LC & Hartley)', status: 'Hoàn tất 3D & HUD' },
  { id: 'lab_06', number: 6, key: 'Lab06', title: 'Dao động ký điện tử & một số ứng dụng', status: 'Hoàn tất 3D & HUD' },
  { id: 'lab_08', number: 8, key: 'Lab08', title: 'Cộng hưởng điện trong mạch xoay chiều', status: 'Hoàn tất 3D & HUD' },
  { id: 'lab_09', number: 9, key: 'Lab09', title: 'Đo trở kháng R, C, L, M bằng dao động ký', status: 'Hoàn tất 3D & HUD' },
  { id: 'lab_11', number: 11, key: 'Lab11', title: 'Định luật Ôm (Khảo sát R theo A, l, vật liệu)', status: 'Hoàn tất 3D & HUD' },
];

// Tự động nhận các module ./Lab*.jsx (9 bài hợp lệ: 1, 2, 3, 4, 5, 6, 8, 9, 11) khi được thêm ở Khung 2
const labModules = import.meta.glob('./Lab*.jsx', { eager: true });

// Tự động nhận các file specs/lab_XX_sim.json đã hoàn tất ở Khung 1
const labSpecs = import.meta.glob('../../specs/lab_*_sim.json', { eager: true });

export function resolveLabModule(labKey) {
  const entry = Object.entries(labModules).find(([path]) => path.endsWith(`/${labKey}.jsx`));
  return entry ? entry[1].default : null;
}

export function resolveLabSpec(labId) {
  const entry = Object.entries(labSpecs).find(([path]) => path.endsWith(`/${labId}_sim.json`));
  if (!entry) return null;
  return entry[1].default || entry[1];
}

export const DEFAULT_STUDY_CONTENT = {
  eightSections: {
    purpose: 'Khung 0 đã sẵn sàng. Nội dung 8 hạng mục sẽ được điền đầy đủ cho từng bài tại Khung 0.5 và Khung 1.',
    theory: 'Đang chờ xử lý ở Khung 0.5 & Khung 1.',
    setupSteps: [
      'Kiểm tra nguồn và các chốt cắm trên bàn thí nghiệm.',
      'Nối dây từ khối phát sang tải đúng cực tính, tránh chồng chéo dây.',
    ],
    measurementSteps: [
      'Bật nguồn, hiệu chỉnh điểm 0 và thang đo phù hợp.',
      'Di chuyển con chạy hoặc thay đổi thông số điều khiển và ghi số liệu lên bảng.',
    ],
    practicalNotes: [
      'Tránh chạm tay hoặc đặt vật kim loại sát mạch cao tần làm lệch số chỉ.',
    ],
    tableRecordingGuide: 'Ghi trung thực số liệu đo gốc trước, phần tính trung bình và sai số thực hiện sau.',
    dataProcessingGuide: 'Giữ nguyên số liệu đo thô, làm tròn sai số theo đúng quy tắc chữ số có nghĩa.',
    reportAuditNotes: 'Sẽ cập nhật chi tiết sau khi rà soát báo cáo thật của từng bài.',
  },
  revisedReport: '',
  oralExamQA: [
    {
      layer: 1,
      layerName: 'Sơ đồ & Cấu tạo (Mẫu Khung 0)',
      question: 'Hãy nêu cấu tạo cơ bản của bàn thí nghiệm mô phỏng và vai trò của từng chốt cắm.',
      answer: 'Mỗi thiết bị đều có chốt cắm định danh theo cực tính/tín hiệu để đảm bảo mắc đúng chiều dòng và mạch kín trước khi cấp nguồn.',
      followUp: 'Nếu cắm ngược hai chốt tín hiệu hoặc thiếu một dây hồi tiếp thì đồng hồ chỉ gì?',
      trapNote: 'Không quên kiểm tra trạng thái hở mạch hoặc tiếp xúc lỏng trước khi đọc kết quả.',
    },
  ],
};

export { BenchPreviewLab };
