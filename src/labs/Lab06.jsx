import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  Activity,
  AlertOctagon,
  BookOpenCheck,
  Cable,
  Camera,
  ChevronDown,
  ChevronUp,
  Cpu,
  FileText,
  Info,
  MessageSquareQuote,
  Power,
  RotateCcw,
  Sliders,
  Tag,
  Zap,
} from 'lucide-react';
import lab06SimFallback from '../../specs/lab_06_sim.json';
import LabBench from '../components/shared3d/LabBench.jsx';
import Os5030RearPanel3D from '../components/shared3d/Os5030RearPanel3D.jsx';
import TerminalNode from '../components/shared3d/TerminalNode.jsx';
import RotaryKnob3D from '../components/shared3d/RotaryKnob3D.jsx';
import DigitalMeterHUD from '../components/hud/DigitalMeterHUD.jsx';
import DataTable from '../components/hud/DataTable.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

// Danh mục chi tiết chức năng từng nút, núm xoay & cổng trên 3 thiết bị thực tế (tách rõ khi đo sóng & khi tạo vết chốt Z)
const DEVICE_CONTROLS_GUIDE = {
  // --- EZ FG-7002C Sweep Function Generator ---
  fg_ext_counter: { device: 'EZ FG-7002C', name: 'EXT COUNTER IN (BNC)', desc: 'Ngõ vào bộ đếm tần số ngoài (khi ấn COUNTER EXT).', zNote: 'Khi đếm vết giữ nút COUNTER ở INT để đọc trực tiếp tần số F phát ra.' },
  fg_vcf: { device: 'EZ FG-7002C', name: 'VCF IN (BNC)', desc: 'Ngõ vào điện áp điều khiển tần số từ bên ngoài.', zNote: 'Để trống khi tạo vết đếm tần số cố định.' },
  fg_ttl: { device: 'EZ FG-7002C', name: 'TTL/CMOS OUT (BNC)', desc: 'Ngõ ra xung vuông chuẩn logic TTL/CMOS.', zNote: 'Dùng cấp xung vuông sắc nét vào chốt 31 ngõ Z để ngắt vết rõ.' },
  fg_output: { device: 'EZ FG-7002C', name: 'OUTPUT 50 Ω (BNC)', desc: 'Ngõ ra sóng chính (sin/tam giác/vuông) nối vào CH2 (Y) đo Lissajous.', zNote: 'Cắm cáp đồng trục nối tới chốt 31 ngõ Z phía sau OS-5030.' },
  fg_power: { device: 'EZ FG-7002C', name: 'POWER', desc: 'Công tắc bật/tắt nguồn máy phát hàm EZ FG-7002C.', zNote: 'Bật trước và đợi màn LED xanh 6 số ổn định.' },
  fg_freq: { device: 'EZ FG-7002C', name: 'FREQUENCY', desc: 'Núm tinh chỉnh tần số dừng hình Lissajous.', zNote: 'Xoay chậm tăng F để chia đường tròn thành N = 1..5 vết đứng yên.' },
  fg_sweep: { device: 'EZ FG-7002C', name: 'SWEEP RATE & WIDTH (PULL)', desc: 'Chỉnh tốc độ và độ rộng quét tự động khi kéo núm ra.', zNote: 'Bắt buộc đẩy sát vào (tắt sweep) để tần số F không bị chạy.' },
  fg_sym: { device: 'EZ FG-7002C', name: 'SYM (PULL) • TTL/CMOS • DC OFFSET', desc: 'Kéo ra chỉnh duty cycle, mức TTL/CMOS hoặc cộng bù DC.', zNote: 'Đẩy sát vào giữ xung đối xứng 50% giúp vết sáng và khoảng tối đều nhau.' },
  fg_ampl: { device: 'EZ FG-7002C', name: 'AMPL & ATT (−20 dB)', desc: 'Chỉnh biên độ ra; nút ATT suy giảm 1/10 (−20 dB).', zNote: 'Nhả nút ATT, vặn AMPL lớn (5–10 Vpp) để đủ khóa lưới G ngắt vết.' },
  fg_range: { device: 'EZ FG-7002C', name: 'FREQUENCY RANGE (6 nút) & FUNCTION (3 nút)', desc: 'Chọn thang nhân tần số và dạng sóng Sin (cho Lissajous).', zNote: 'Chọn dải 100 Hz/1 kHz (74–370 Hz) và sóng Vuông để ngắt vết sắc nét.' },

  // --- SF Signal Generator + Amplifier ---
  sf_dial: { device: 'SF Signal Generator', name: 'Đĩa xoay 0–10 & thang Hz ×', desc: 'Đặt tần số nguồn xoay chiều cần đo (~75 Hz).', zNote: 'Giữ nguyên cố định suốt 5 bậc N = 1..5 của phương pháp đếm vết.' },
  sf_wave: { device: 'SF Signal Generator', name: 'Waveform & Amplitude', desc: 'Chọn sóng sin và biên độ nguồn đo (U₀ ≈ 0,758 V).', zNote: 'Bắt buộc để sóng Sin để mạch RC tạo đúng hình tròn trên X–Y.' },
  sf_output: { device: 'SF Signal Generator', name: 'Output (Đỏ / Đen)', desc: 'Xuất nguồn xoay chiều cần đo vào CH1.', zNote: 'Dây đỏ nối đầu ngoài R (10 kΩ), dây vàng nối đầu ngoài C (4 µF) trên bảng STE.' },
  sf_amp: { device: 'SF Amplifier', name: 'Amplifier (Amplitude • On/Off đỏ • In/Out)', desc: 'Khuếch đại công suất và công tắc nguồn đỏ chung cho cụm SF.', zNote: 'Bật công tắc đỏ On/Off để cấp nguồn mạch RC.' },

  // --- EZ OSCILLOSCOPE OS-5030 30MHz (Hình 6) ---
  osc_inten_focus: { device: 'OS-5030 30MHz', name: 'INTEN (1), FOCUS (2) & TRACE ROTATION (26)', desc: 'Chỉnh độ sáng, độ nét tia và căn ngang đường tia.', zNote: 'Giảm nhẹ INTEN đến ngưỡng vừa sáng để xung ngõ Z khóa lưới G ngắt vết rõ nhất.' },
  osc_pos: { device: 'OS-5030 30MHz', name: 'POSITION (4, 7, 10) & MODE (5)', desc: 'Dịch chuyển vệt sáng đứng/ngang; chọn CH1/CH2/DUAL/ADD.', zNote: 'Đưa tâm đường tròn về đúng gốc (0,0) giữa màn hình.' },
  osc_volts: { device: 'OS-5030 30MHz', name: 'VOLTS/DIV & VARIABLE (22, 25)', desc: 'Độ nhạy đứng đo U₀ (khóa kịch về CAL khi đo biên độ).', zNote: 'Chỉnh biên độ CH1 và CH2 sao cho bán kính ngang = bán kính dọc (tròn đều).' },
  osc_coupling: { device: 'OS-5030 30MHz', name: 'AC / GND / DC (21, 24)', desc: 'GND nối đất định mức 0 V; AC đo thành phần xoay chiều.', zNote: 'Đặt cả CH1 và CH2 ở AC khi tạo đường tròn X–Y.' },
  osc_ch12: { device: 'OS-5030 30MHz', name: 'CH1 (X) & CH2 (Y) (20, 23)', desc: 'Cổng BNC vào kênh 1 (X) và kênh 2 (Y); vỏ 2 cổng nối chung Mass.', zNote: 'Kẹp cả 2 kẹp đen (Mass) tại nút giữa R–C; đỏ CH1 đo u_R, đỏ CH2 đo u_C.' },
  osc_trig: { device: 'OS-5030 30MHz', name: 'TRIG LEVEL (8), SLOPE (9), SOURCE (19) & EXT TRIG (18)', desc: 'Khóa đồng bộ để sóng sin Y−t đứng yên.', zNote: 'Không dùng trigger quét ngang khi đã chuyển sang chế độ X–Y.' },
  osc_time: { device: 'OS-5030 30MHz', name: 'TIME/DIV (15) & VARIABLE / CAL-VAR (12, 13)', desc: 'Chọn ms/ô đo T (khóa CAL) hoặc xoay về nấc X–Y.', zNote: 'Xoay TIME/DIV sang hẳn nấc X–Y để vẽ đường tròn đếm vết.' },
  osc_probe_pwr: { device: 'OS-5030 30MHz', name: 'PROBE 1 kHz (17), POWER (16) & Ngõ Z (Chốt 31)', desc: 'PROBE xuất xung 1 kHz hiệu chỉnh αₓ; POWER bật máy.', zNote: 'Chốt 31 (ngõ Z phía sau) nhận xung F điều biến lưới G chia đường tròn thành N vết.' },
};

// Chốt cắm 4mm & cổng BNC bám sát 3 ảnh cận cảnh Bài 6
const LAB06_TERMINALS = [
  // EZ FG-7002C (tầng trên bên trái)
  { terminalId: 'fg_ext', deviceId: 'fg', label: 'FG: EXT COUNTER IN', polarity: 'IN', color: '#475569', position: [-2.18, 0.72, -0.02], normal: [0.42, 0.05, 0.91] },
  { terminalId: 'fg_ttl', deviceId: 'fg', label: 'FG: TTL/CMOS OUT', polarity: 'TTL', color: '#16a34a', position: [-2.18, 0.59, -0.02], normal: [0.42, 0.05, 0.91] },
  { terminalId: 'fg_out', deviceId: 'fg', label: 'FG: OUTPUT (50Ω)', polarity: 'OUT', color: '#eab308', position: [-2.02, 0.59, -0.09], normal: [0.42, 0.05, 0.91] },

  // SF Signal Generator + Amplifier (tầng dưới bên trái)
  { terminalId: 'sf_out_pos', deviceId: 'sf', label: 'SF Output (+) Đỏ', polarity: '+', color: '#dc2626', position: [-1.72, 0.14, -0.10], normal: [0.42, 0.05, 0.91] },
  { terminalId: 'sf_out_neg', deviceId: 'sf', label: 'SF Output (−) Đen', polarity: '-', color: '#1e293b', position: [-1.72, 0.07, -0.10], normal: [0.42, 0.05, 0.91] },

  // Bảng cắm ma trận trắng STE phía trước (Mạch đếm vết Hình 7: R = 10 kΩ nối tiếp C = 4 µF)
  { terminalId: 'ste_r_out', deviceId: 'ste', label: 'STE: Đầu ngoài R (CH1 +)', polarity: 'X', color: '#dc2626', position: [-0.84, 0.11, 0.56], normal: [0, 1, 0] },
  { terminalId: 'ste_rc_mid', deviceId: 'ste', label: 'STE: Nút giữa R–C (2 Mass đen)', polarity: '0', color: '#1e293b', position: [-0.46, 0.11, 0.56], normal: [0, 1, 0] },
  { terminalId: 'ste_c_out', deviceId: 'ste', label: 'STE: Đầu ngoài C (CH2 +)', polarity: 'Y', color: '#eab308', position: [-0.08, 0.11, 0.56], normal: [0, 1, 0] },

  // EZ OS-5030 30MHz (bên phải)
  { terminalId: 'osc_probe', deviceId: 'scope', label: 'OS-5030: PROBE (1 kHz)', polarity: 'CAL', color: '#16a34a', position: [1.46, 0.23, 0.04], normal: [-0.31, 0.15, 0.94] },
  { terminalId: 'osc_ch1', deviceId: 'scope', label: 'OS-5030: CH1 (X)', polarity: 'X', color: '#dc2626', position: [0.88, 0.23, 0.23], normal: [-0.31, 0.15, 0.94] },
  { terminalId: 'osc_ch2', deviceId: 'scope', label: 'OS-5030: CH2 (Y)', polarity: 'Y', color: '#eab308', position: [1.14, 0.23, 0.14], normal: [-0.31, 0.15, 0.94] },
  { terminalId: 'osc_z', deviceId: 'scope', label: 'OS-5030: Ngõ Z (Chốt 31)', polarity: 'Z', color: '#1e293b', position: [1.36, 0.21, -0.97], normal: [0.31, 0.14, -0.94] },
];

// Vùng tránh va chạm để dây dẫn cong rủ tự nhiên, tuyệt đối không xuyên thiết bị/bàn
const LAB06_AVOID_ZONES = [
  { min: [-2.70, 0, -0.98], max: [-1.42, 0.98, 0.18] }, // Cụm EZ FG-7002C + SF Signal Generator & Amplifier
  { min: [-1.22, 0, 0.16], max: [0.24, 0.10, 0.98] },   // Bảng lưới trắng STE
  { min: [0.16, 0, -1.06], max: [1.96, 0.84, 0.20] },   // Dao động ký OS-5030 30MHz
];

function buildStandardWiresForMode(expMode) {
  if (expMode === 'probe_adj') {
    return [
      { id: 'w_p1', from: 'osc_probe', to: 'osc_ch1', color: '#16a34a', role: 'Xung vuông chuẩn PROBE (1 kHz) → CH1' },
    ];
  }
  if (expMode === 'yt_sweep') {
    return [
      { id: 'w_yt1', from: 'sf_out_pos', to: 'osc_ch1', color: '#dc2626', role: 'SF Signal Generator (+) → CH1 (Y−t)' },
      { id: 'w_yt2', from: 'sf_out_neg', to: 'ste_rc_mid', color: '#1e293b', role: 'Mass tham chiếu chung' },
    ];
  }
  if (expMode === 'lissajous') {
    return [
      { id: 'w_l1', from: 'sf_out_pos', to: 'osc_ch1', color: '#dc2626', role: 'Nguồn cần đo SF (~75 Hz) → CH1 (Trục X)' },
      { id: 'w_l2', from: 'fg_out', to: 'osc_ch2', color: '#eab308', role: 'EZ FG-7002C OUTPUT → CH2 (Trục Y)' },
    ];
  }
  // Sơ đồ 4 — Phương pháp đếm vết chốt Z (bám sát image_c1c19a.jpg & Hình 7)
  return [
    { id: 'w_z1', from: 'sf_out_pos', to: 'ste_r_out', color: '#dc2626', role: 'SF Output (+) đỏ → Đầu ngoài R (10 kΩ)' },
    { id: 'w_z2', from: 'sf_out_neg', to: 'ste_c_out', color: '#eab308', role: 'SF Output (−) vàng → Đầu ngoài C (4 µF)' },
    { id: 'w_z3', from: 'ste_r_out', to: 'osc_ch1', color: '#dc2626', role: 'Kẹp đỏ CH1 (X) đo u_R trên R' },
    { id: 'w_z4', from: 'ste_c_out', to: 'osc_ch2', color: '#eab308', role: 'Kẹp đỏ CH2 (Y) đo u_C trên C' },
    { id: 'w_z5', from: 'ste_rc_mid', to: 'osc_ch1', color: '#1e293b', role: 'Kẹp Mass đen CH1 & CH2 chung tại nút giữa R–C' },
    { id: 'w_z6', from: 'fg_out', to: 'osc_z', color: '#1e293b', role: 'EZ FG-7002C OUTPUT → Chốt 31 ngõ Z (EXT BLANKING)' },
  ];
}

const CAMERA_PRESETS = [
  { id: 'overview', label: 'Toàn cảnh bàn TN', position: [-0.08, 2.15, 3.30], target: [-0.15, 0.36, -0.10] },
  { id: 'fg_sf', label: 'Cận cảnh EZ FG-7002C & SF', position: [-1.10, 0.92, 1.35], target: [-1.96, 0.44, -0.30] },
  { id: 'scope', label: 'Mặt máy OS-5030 30MHz', position: [0.46, 0.88, 1.48], target: [1.02, 0.36, -0.22] },
  { id: 'scope_rear', label: 'Mặt sau OS-5030 (Chốt 31 Z)', position: [2.25, 0.82, -2.05], target: [1.18, 0.30, -0.58] },
  { id: 'ste', label: 'Mạch đếm vết RC (Bảng STE)', position: [-0.46, 1.10, 1.55], target: [-0.46, 0.12, 0.56] },
];

const LISSAJOUS_RATIOS = [
  { id: '1/1', label: '1/1 (75,32 Hz)', ny: 1, nx: 1, fGen: 75.32 },
  { id: '1/3', label: '1/3 (225,52 Hz)', ny: 1, nx: 3, fGen: 225.52 },
  { id: '2/3', label: '2/3 (112,24 Hz)', ny: 2, nx: 3, fGen: 112.24 },
  { id: '3/4', label: '3/4 (95,06 Hz)', ny: 3, nx: 4, fGen: 95.06 },
];

function pushPointOutsideZones(pt, avoidZones, clearance = 0.055, minY = 0.04) {
  const out = pt.clone();
  if (out.y < minY) out.y = minY;
  for (let pass = 0; pass < 2; pass += 1) {
    for (let i = 0; i < avoidZones.length; i += 1) {
      const z = avoidZones[i];
      if (!z || !z.min || !z.max) continue;
      const inX = out.x >= z.min[0] - clearance && out.x <= z.max[0] + clearance;
      const inY = out.y >= z.min[1] - clearance && out.y <= z.max[1] + clearance;
      const inZ = out.z >= z.min[2] - clearance && out.z <= z.max[2] + clearance;
      if (inX && inY && inZ) {
        const dFront = Math.abs(z.max[2] + clearance - out.z);
        const dTop = Math.abs(z.max[1] + clearance - out.y);
        const dBack = Math.abs(out.z - (z.min[2] - clearance));
        if (dTop <= dFront && dTop <= dBack) out.y = z.max[1] + clearance;
        else if (dFront <= dBack) out.z = z.max[2] + clearance;
        else out.z = z.min[2] - clearance;
      }
    }
    if (out.y < minY) out.y = minY;
  }
  return out;
}

// Dây dẫn 3D chi tiết cao (CatmullRomCurve3 + TubeGeometry 48×12) + cổ nhựa & vòng màu
function DetailedWire3D({ fromPos, toPos, fromNormal = [0, 1, 0], toNormal = [0, 1, 0], fromLabel, toLabel, color, role, avoidZones }) {
  const [hovered, setHovered] = useState(false);

  const { geometry, startPlug, endPlug, midPt } = useMemo(() => {
    const sPos = new THREE.Vector3(...fromPos);
    const ePos = new THREE.Vector3(...toPos);
    const sNorm = new THREE.Vector3(...fromNormal).normalize();
    const eNorm = new THREE.Vector3(...toNormal).normalize();

    const up = new THREE.Vector3(0, 1, 0);
    const sQuat = new THREE.Quaternion().setFromUnitVectors(up, sNorm);
    const eQuat = new THREE.Quaternion().setFromUnitVectors(up, eNorm);

    const pStart = sPos.clone().addScaledVector(sNorm, 0.078);
    const pEnd = ePos.clone().addScaledVector(eNorm, 0.078);
    const dist = pStart.distanceTo(pEnd);

    const p1 = pushPointOutsideZones(pStart.clone().addScaledVector(sNorm, 0.09), avoidZones);
    const p5 = pushPointOutsideZones(pEnd.clone().addScaledVector(eNorm, 0.09), avoidZones);

    const mid = new THREE.Vector3().lerpVectors(p1, p5, 0.5);
    const droop = Math.min(0.22, Math.max(0.05, dist * 0.14));
    mid.y = Math.max(0.048, Math.min(p1.y, p5.y) - droop + 0.05);
    const p3 = pushPointOutsideZones(mid, avoidZones);
    const p2 = pushPointOutsideZones(new THREE.Vector3().lerpVectors(p1, p3, 0.52), avoidZones);
    const p4 = pushPointOutsideZones(new THREE.Vector3().lerpVectors(p3, p5, 0.48), avoidZones);

    const curve = new THREE.CatmullRomCurve3([pStart, p1, p2, p3, p4, p5, pEnd], false, 'catmullrom', 0.45);
    const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.0125, 12, false);

    return {
      geometry: tubeGeo,
      startPlug: { pos: sPos.clone().addScaledVector(sNorm, 0.038), quat: sQuat },
      endPlug: { pos: ePos.clone().addScaledVector(eNorm, 0.038), quat: eQuat },
      midPt: curve.getPoint(0.5),
    };
  }, [fromPos, toPos, fromNormal, toNormal, avoidZones]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <group>
      <mesh
        geometry={geometry}
        castShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.38}
          metalness={0.08}
          emissive={hovered ? color : '#000000'}
          emissiveIntensity={hovered ? 0.35 : 0}
        />
      </mesh>
      {[startPlug, endPlug].map((plug, idx) => (
        <group key={idx} position={plug.pos} quaternion={plug.quat}>
          <mesh position={[0, -0.032, 0]}>
            <cylinderGeometry args={[0.010, 0.010, 0.022, 12]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.002, 0]} castShadow>
            <cylinderGeometry args={[0.019, 0.021, 0.052, 14]} />
            <meshStandardMaterial color={color} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.020, 0]}>
            <torusGeometry args={[0.020, 0.004, 8, 16]} />
            <meshStandardMaterial color={color} roughness={0.3} />
          </mesh>
        </group>
      ))}
      {hovered && (
        <Html position={[midPt.x, midPt.y + 0.08, midPt.z]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-950/95 px-2 py-1 text-[10px] font-semibold text-slate-100 shadow ring-1 ring-slate-700">
            {fromLabel} → {toLabel} • <span className="text-sky-300">{role}</span>
          </div>
        </Html>
      )}
    </group>
  );
}

// Helper cơ khí 3D: Núm xoay có khấc + vạch chỉ thị trắng (hỗ trợ hover & click tra cứu chức năng)
function MechanicalKnob3D({ pos, radius = 0.028, height = 0.042, color = '#cbd5e1', capColor = '#1e293b', innerRed = false, ctrlId, onInspect, onHover }) {
  return (
    <group
      position={pos}
      rotation={[Math.PI / 2, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (onInspect) onInspect(ctrlId);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        if (onHover) onHover(ctrlId);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        if (onHover) onHover(null);
      }}
    >
      {/* Đế vành khấc xoay */}
      <mesh castShadow>
        <cylinderGeometry args={[radius, radius * 1.08, height, 20]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.2} />
      </mesh>
      {/* Nắp trên núm */}
      <mesh position={[0, height * 0.52, 0]}>
        <cylinderGeometry args={[radius * 0.82, radius * 0.88, 0.008, 18]} />
        <meshStandardMaterial color={capColor} roughness={0.4} />
      </mesh>
      {/* Vạch chỉ thị trắng trên mặt núm */}
      <mesh position={[0, height * 0.56, -radius * 0.35]}>
        <boxGeometry args={[0.006, 0.006, radius * 0.62]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {/* Núm đồng tâm VARIABLE đỏ bên trong (dành cho VOLTS/DIV & TIME/DIV) */}
      {innerRed && (
        <mesh position={[0, height * 0.78, 0]} castShadow>
          <cylinderGeometry args={[radius * 0.44, radius * 0.48, height * 0.55, 16]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.32} metalness={0.18} />
        </mesh>
      )}
    </group>
  );
}

// Helper cơ khí 3D: Cổng BNC có ren kim loại + vòng khóa lưỡi lê
function BncJack3D({ pos, ctrlId, onInspect, onHover }) {
  return (
    <group
      position={pos}
      rotation={[Math.PI / 2, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (onInspect) onInspect(ctrlId);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        if (onHover) onHover(ctrlId);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        if (onHover) onHover(null);
      }}
    >
      {/* Vành ốc lục giác cố định */}
      <mesh>
        <cylinderGeometry args={[0.032, 0.032, 0.012, 6]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Ống kim loại có ren BNC */}
      <mesh position={[0, 0.018, 0]} castShadow>
        <cylinderGeometry args={[0.022, 0.024, 0.034, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.2} />
      </mesh>
      {/* Lõi cách điện trắng + lỗ cắm trung tâm */}
      <mesh position={[0, 0.036, 0]}>
        <cylinderGeometry args={[0.013, 0.013, 0.004, 12]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      <mesh position={[0, 0.039, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.004, 10]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
    </group>
  );
}

// Helper cơ khí 3D: Giắc chuối 4mm có vòng màu
function BananaJack3D({ pos, color = '#dc2626', ctrlId, onInspect, onHover }) {
  return (
    <group
      position={pos}
      rotation={[Math.PI / 2, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (onInspect) onInspect(ctrlId);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        if (onHover) onHover(ctrlId);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        if (onHover) onHover(null);
      }}
    >
      <mesh castShadow>
        <cylinderGeometry args={[0.020, 0.022, 0.024, 14]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.013, 0]}>
        <cylinderGeometry args={[0.009, 0.009, 0.004, 10]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
    </group>
  );
}

// 1. Cụm bên trái chi tiết cao (CanvasTexture 1280px + linh kiện 3D nổi): EZ FG-7002C (trên) + SF Signal Generator & Amplifier (dưới)
function EzFgAndSfStack3D({ powerOn, genFreq, onChangeFreq, onTogglePower, onInspectControl, showLabels }) {
  const [hoverCtrl, setHoverCtrl] = useState(null);
  const fgLedCanvasRef = useRef(null);
  const fgLedTexRef = useRef(null);

  if (!fgLedCanvasRef.current && typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    fgLedCanvasRef.current = c;
    fgLedTexRef.current = new THREE.CanvasTexture(c);
    fgLedTexRef.current.colorSpace = THREE.SRGBColorSpace;
  }

  // Cập nhật màn LED số xanh phát sáng trên mặt EZ FG-7002C (không dùng Html transform trôi chữ)
  useEffect(() => {
    const c = fgLedCanvasRef.current;
    const tex = fgLedTexRef.current;
    if (!c || !tex) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#070b12';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('EZ  FG-7002C', 18, 38);
    ctx.font = '13px sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.fillText('SWEEP FUNCTION GENERATOR', 18, 58);

    // 6 chữ số LED xanh lá phát sáng rõ nét
    ctx.fillStyle = powerOn ? '#84cc16' : '#1e293b';
    ctx.font = 'bold 62px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(powerOn ? genFreq.toFixed(2) : '------', 462, 92);
    ctx.textAlign = 'left';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillStyle = powerOn ? '#4ade80' : '#334155';
    ctx.fillText('Hz', 470, 90);
    tex.needsUpdate = true;
  }, [powerOn, genFreq]);

  // CanvasTexture 1280×480 cho mặt trước EZ FG-7002C
  const fgFaceTex = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 1280;
    c.height = 480;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#e5e3dc';
      ctx.fillRect(0, 0, 1280, 480);
      // Khung viền ngoài
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, 1264, 464);
      // Vạch chia vùng BNC trái vs màn hình/núm phải
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(395, 16);
      ctx.lineTo(395, 464);
      ctx.stroke();

      // Nhãn 4 cổng BNC bên trái & POWER
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('EXT COUNTER IN', 110, 46);
      ctx.fillText('VCF IN', 295, 46);
      ctx.fillText('TTL/CMOS OUT', 110, 212);
      ctx.fillText('OUTPUT 50Ω', 295, 212);
      ctx.fillText('POWER', 110, 395);

      // Mảng nền đen trên cùng bên phải (chứa LED & nhãn 7 núm)
      ctx.fillStyle = '#0b111c';
      ctx.fillRect(410, 20, 845, 218);

      // Nhãn 7 núm xoay dọc thanh đen
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 15px sans-serif';
      const knobLabels = ['FREQUENCY', 'RATE', 'WIDTH(PULL)', 'SYM(PULL)', 'TTL/CMOS', 'DC OFFSET', 'AMPL'];
      knobLabels.forEach((lbl, idx) => {
        const kx = 482 + idx * 116;
        ctx.fillText(lbl, kx, 224);
        // Vòng chia vạch quanh mỗi núm
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(kx, 294, 38, Math.PI * 0.75, Math.PI * 2.25);
        ctx.stroke();
      });

      // Nhãn dãy nút nhấn dưới cùng
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('COUNTER', 465, 378);
      ctx.fillText('FREQUENCY RANGE (Hz)', 740, 378);
      ctx.fillText('FUNCTION', 1055, 378);
      ctx.fillText('ATT', 1205, 378);
      ctx.font = '12px monospace';
      ctx.fillText('INT/EXT', 465, 456);
      ['1', '10', '100', '1K', '10K', '100K'].forEach((r, i) => ctx.fillText(r, 565 + i * 70, 456));
      ['~', '∧', '⊓'].forEach((w, i) => ctx.fillText(w, 995 + i * 62, 456));
      ctx.fillText('-20dB', 1205, 456);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  // CanvasTexture 1280×500 cho mặt nhôm SF Signal Generator + Amplifier
  const sfFaceTex = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 1280;
    c.height = 500;
    const ctx = c.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 1280, 500);
      grad.addColorStop(0, '#d8dee6');
      grad.addColorStop(0.5, '#cbd5e1');
      grad.addColorStop(1, '#bfc8d4');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 500);

      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, 1260, 480);
      // Chia 3 khu vực: Modulation | Signal generator | Amplifier
      ctx.beginPath();
      ctx.moveTo(215, 18);
      ctx.lineTo(215, 482);
      ctx.moveTo(885, 18);
      ctx.lineTo(885, 482);
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('Modulation', 32, 50);
      ctx.fillText('Signal generator', 245, 50);
      ctx.fillText('Amplifier', 915, 50);

      // Đĩa chia số lớn 0–10 với vạch chia nhỏ tinh tế + logo SF
      const cx = 445;
      const cy = 295;
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(cx, cy, 165, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 3;
      ctx.stroke();
      for (let i = 0; i <= 50; i += 1) {
        const ang = -Math.PI * 1.25 + (i / 50) * Math.PI * 1.5;
        const isMajor = i % 5 === 0;
        const rIn = isMajor ? 136 : 150;
        ctx.lineWidth = isMajor ? 3 : 1.5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
        ctx.lineTo(cx + Math.cos(ang) * 165, cy + Math.sin(ang) * 165);
        ctx.stroke();
        if (isMajor) {
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 22px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(String(i / 5), cx + Math.cos(ang) * 114, cy + Math.sin(ang) * 114 + 8);
        }
      }
      ctx.font = 'bold 24px serif';
      ctx.fillText('SF', cx - 75, cy + 95);

      // Thang Hz x (0.1, 1, 10, 100, 1K, 10K)
      ctx.textAlign = 'center';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Hz ×', 675, 92);
      ['0.1', '1', '10', '100', '1K', '10K'].forEach((lbl, idx) => {
        const ang = -Math.PI * 0.95 + (idx / 5) * Math.PI * 1.1;
        ctx.font = 'bold 16px monospace';
        ctx.fillText(lbl, 675 + Math.cos(ang) * 66, 178 + Math.sin(ang) * 66);
      });

      // Waveform + biểu tượng 3 dạng sóng (vuông, tam giác, sin) quanh viền
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Waveform', 675, 290);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.5;
      // Sóng vuông (trái)
      ctx.strokeRect(610, 315, 18, 16);
      // Sóng tam giác (giữa)
      ctx.beginPath();
      ctx.moveTo(662, 331);
      ctx.lineTo(675, 313);
      ctx.lineTo(688, 331);
      ctx.stroke();
      // Sóng sin (phải)
      ctx.beginPath();
      ctx.moveTo(718, 323);
      ctx.quadraticCurveTo(726, 305, 734, 323);
      ctx.quadraticCurveTo(742, 341, 750, 323);
      ctx.stroke();

      // Amplitude & Output & Amplifier labels
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Amplitude', 810, 128);
      ctx.fillText('Output', 810, 322);
      ctx.fillText('Input', 108, 318);
      ctx.fillText('FM mod', 108, 120);
      ctx.fillText('Amplitude', 980, 128);
      ctx.fillText('Input', 980, 330);
      ctx.fillText('On/Off', 1165, 108);
      ctx.fillText('Output', 1165, 330);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      if (fgFaceTex) fgFaceTex.dispose();
      if (sfFaceTex) sfFaceTex.dispose();
    };
  }, [fgFaceTex, sfFaceTex]);

  return (
    <group position={[-2.02, 0, -0.38]} rotation={[0, 0.42, 0]}>
      {/* === TẦNG DƯỚI: SF SIGNAL GENERATOR + AMPLIFIER === */}
      <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.04, 0.42, 0.76]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.45} metalness={0.32} />
      </mesh>
      {sfFaceTex && (
        <mesh position={[0, 0.21, 0.384]}>
          <planeGeometry args={[0.98, 0.38]} />
          <meshStandardMaterial map={sfFaceTex} roughness={0.42} metalness={0.22} />
        </mesh>
      )}
      {/* Núm xoay đĩa lớn 0–10 */}
      <group
        position={[-0.145, 0.175, 0.40]}
        rotation={[Math.PI / 2, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onInspectControl('sf_dial');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoverCtrl('sf_dial');
        }}
        onPointerOut={() => setHoverCtrl(null)}
      >
        <RotaryKnob3D
          value={genFreq}
          min={70}
          max={380}
          step={1}
          onChange={onChangeFreq}
          color="#1e293b"
          accentColor="#f8fafc"
          radius={0.068}
          height={0.056}
        />
      </group>
      {/* Các núm xoay cơ khí trên SF: Hz ×, Waveform, Amplitude, Amplifier Amplitude */}
      <MechanicalKnob3D pos={[0.03, 0.265, 0.402]} radius={0.032} color="#334155" capColor="#cbd5e1" ctrlId="sf_dial" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <MechanicalKnob3D pos={[0.03, 0.105, 0.402]} radius={0.030} color="#334155" capColor="#cbd5e1" ctrlId="sf_wave" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <MechanicalKnob3D pos={[0.14, 0.255, 0.402]} radius={0.030} color="#334155" capColor="#cbd5e1" ctrlId="sf_wave" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <MechanicalKnob3D pos={[0.27, 0.255, 0.402]} radius={0.032} color="#334155" capColor="#cbd5e1" ctrlId="sf_amp" onInspect={onInspectControl} onHover={setHoverCtrl} />

      {/* Giắc chuối đỏ/đen: Modulation Input, Signal Gen Output, Amp Input, Amp Output */}
      <BananaJack3D pos={[-0.41, 0.13, 0.392]} color="#dc2626" ctrlId="sf_output" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <BananaJack3D pos={[-0.41, 0.065, 0.392]} color="#1e293b" ctrlId="sf_output" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <BananaJack3D pos={[0.14, 0.13, 0.392]} color="#dc2626" ctrlId="sf_output" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <BananaJack3D pos={[0.14, 0.065, 0.392]} color="#1e293b" ctrlId="sf_output" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <BananaJack3D pos={[0.27, 0.13, 0.392]} color="#dc2626" ctrlId="sf_amp" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <BananaJack3D pos={[0.27, 0.065, 0.392]} color="#1e293b" ctrlId="sf_amp" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <BananaJack3D pos={[0.41, 0.13, 0.392]} color="#dc2626" ctrlId="sf_amp" onInspect={onInspectControl} onHover={setHoverCtrl} />
      <BananaJack3D pos={[0.41, 0.065, 0.392]} color="#1e293b" ctrlId="sf_amp" onInspect={onInspectControl} onHover={setHoverCtrl} />

      {/* Công tắc đỏ On/Off của khối Amplifier */}
      <mesh
        position={[0.41, 0.275, 0.40]}
        onClick={(e) => {
          e.stopPropagation();
          onTogglePower();
          onInspectControl('sf_amp');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoverCtrl('sf_amp');
        }}
        onPointerOut={() => setHoverCtrl(null)}
        castShadow
      >
        <boxGeometry args={[0.056, 0.105, 0.032]} />
        <meshStandardMaterial
          color={powerOn ? '#ef4444' : '#7f1d1d'}
          emissive={powerOn ? '#dc2626' : '#000000'}
          emissiveIntensity={powerOn ? 0.78 : 0}
        />
      </mesh>

      {/* === TẦNG TRÊN: EZ FG-7002C SWEEP FUNCTION GENERATOR === */}
      <group position={[0.0, 0.42, -0.02]}>
        <mesh position={[0, 0.19, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.38, 0.66]} />
          <meshStandardMaterial color="#d6d3c9" roughness={0.5} metalness={0.14} />
        </mesh>
        {fgFaceTex && (
          <mesh position={[0, 0.19, 0.335]}>
            <planeGeometry args={[0.86, 0.32]} />
            <meshStandardMaterial map={fgFaceTex} roughness={0.48} />
          </mesh>
        )}
        {/* Màn hình LED xanh 6 chữ số sắc nét nằm gọn đúng khung đen EZ FG-7002C */}
        {fgLedTexRef.current && (
          <mesh position={[0.145, 0.258, 0.339]}>
            <planeGeometry args={[0.53, 0.115]} />
            <meshBasicMaterial map={fgLedTexRef.current} />
          </mesh>
        )}

        {/* 4 cổng BNC kim loại có ren 2×2 bên trái */}
        <BncJack3D pos={[-0.355, 0.272, 0.342]} ctrlId="fg_ext_counter" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <BncJack3D pos={[-0.23, 0.272, 0.342]} ctrlId="fg_vcf" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <BncJack3D pos={[-0.355, 0.162, 0.342]} ctrlId="fg_ttl" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <BncJack3D pos={[-0.23, 0.162, 0.342]} ctrlId="fg_output" onInspect={onInspectControl} onHover={setHoverCtrl} />

        {/* Nút nguồn POWER xám góc dưới trái */}
        <mesh
          position={[-0.29, 0.08, 0.348]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            onTogglePower();
            onInspectControl('fg_power');
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoverCtrl('fg_power');
          }}
          onPointerOut={() => setHoverCtrl(null)}
        >
          <boxGeometry args={[0.072, 0.04, 0.026]} />
          <meshStandardMaterial color="#64748b" roughness={0.45} />
        </mesh>

        {/* Hàng 7 núm xoay có vạch chỉ thị */}
        {[
          { x: -0.105, id: 'fg_freq' },
          { x: -0.027, id: 'fg_sweep' },
          { x: 0.051, id: 'fg_sweep' },
          { x: 0.129, id: 'fg_sym' },
          { x: 0.207, id: 'fg_sym' },
          { x: 0.285, id: 'fg_sym' },
          { x: 0.363, id: 'fg_ampl' },
        ].map((kn, i) => (
          <MechanicalKnob3D
            key={i}
            pos={[kn.x, 0.152, 0.348]}
            radius={0.022}
            height={0.034}
            color="#e2e8f0"
            capColor="#334155"
            ctrlId={kn.id}
            onInspect={onInspectControl}
            onHover={setHoverCtrl}
          />
        ))}

        {/* Dãy 11 nút nhấn vuông chọn COUNTER, FREQUENCY RANGE, FUNCTION & ATT */}
        {Array.from({ length: 11 }, (_, i) => {
          const cid = i === 0 ? 'fg_ext_counter' : i === 10 ? 'fg_ampl' : 'fg_range';
          return (
            <mesh
              key={i}
              position={[-0.115 + i * 0.05, 0.072, 0.346]}
              castShadow
              onClick={(e) => {
                e.stopPropagation();
                onInspectControl(cid);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoverCtrl(cid);
              }}
              onPointerOut={() => setHoverCtrl(null)}
            >
              <boxGeometry args={[0.032, 0.03, 0.022]} />
              <meshStandardMaterial color={i >= 7 ? '#94a3b8' : '#f8fafc'} roughness={0.45} />
            </mesh>
          );
        })}
      </group>

      {/* Tooltip nổi tức thời khi rê chuột vào bất kỳ nút/cổng nào trên cụm máy phát */}
      {hoverCtrl && DEVICE_CONTROLS_GUIDE[hoverCtrl] && (
        <Html position={[0, 1.04, 0.2]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none max-w-[240px] rounded-lg bg-slate-950/95 px-2.5 py-1.5 text-[10px] text-slate-100 shadow-lg ring-1 ring-sky-500/60">
            <div className="font-bold text-sky-300">{DEVICE_CONTROLS_GUIDE[hoverCtrl].name}</div>
            <div className="text-slate-300">{DEVICE_CONTROLS_GUIDE[hoverCtrl].desc}</div>
          </div>
        </Html>
      )}

      {showLabels && !hoverCtrl && (
        <Html position={[0, 0.94, 0]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold text-lime-300 shadow">
            EZ FG-7002C ({genFreq.toFixed(2)} Hz) + SF Signal Gen &amp; Amp
          </div>
        </Html>
      )}
    </group>
  );
}

// 2. Bảng cắm ma trận trắng STE: R = 10 kΩ nối tiếp C = 4 µF + 2 kẹp Mass đen chung nút giữa
function SteRcBoard3D({ showLabels }) {
  const gridTex = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 512, 256);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      for (let x = 28; x < 512; x += 44) {
        ctx.beginPath();
        ctx.moveTo(x, 12);
        ctx.lineTo(x, 244);
        ctx.stroke();
      }
      for (let y = 24; y < 256; y += 44) {
        ctx.beginPath();
        ctx.moveTo(12, y);
        ctx.lineTo(500, y);
        ctx.stroke();
      }
      ctx.fillStyle = '#475569';
      for (let x = 28; x < 512; x += 44) {
        for (let y = 24; y < 256; y += 44) {
          ctx.beginPath();
          ctx.arc(x, y, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => () => gridTex && gridTex.dispose(), [gridTex]);

  return (
    <group position={[-0.46, 0, 0.56]} rotation={[0, -0.06, 0]}>
      <mesh position={[0, 0.036, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.30, 0.072, 0.68]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.55} />
      </mesh>
      {gridTex && (
        <mesh position={[0, 0.074, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[1.24, 0.62]} />
          <meshStandardMaterial map={gridTex} roughness={0.6} />
        </mesh>
      )}
      {/* Đế cắm điện trở R = 10 kΩ (bên trái) */}
      <group position={[-0.19, 0.105, 0.0]}>
        <mesh castShadow>
          <boxGeometry args={[0.28, 0.052, 0.13]} />
          <meshStandardMaterial color="#334155" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.034, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.16, 14]} />
          <meshStandardMaterial color="#b45309" roughness={0.4} />
        </mesh>
      </group>
      {/* Đế cắm tụ phim nâu C = 4 µF (bên phải, giống image_c1c19a.jpg) */}
      <group position={[0.19, 0.105, 0.0]}>
        <mesh castShadow>
          <boxGeometry args={[0.28, 0.052, 0.13]} />
          <meshStandardMaterial color="#334155" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.044, 0]} castShadow>
          <boxGeometry args={[0.14, 0.072, 0.055]} />
          <meshStandardMaterial color="#7f1d1d" roughness={0.38} />
        </mesh>
      </group>
      {/* 2 kẹp cá sấu đen Mass kẹp chung tại nút giữa R–C */}
      <mesh position={[-0.02, 0.125, -0.04]} rotation={[0.2, 0.25, 0]} castShadow>
        <boxGeometry args={[0.035, 0.04, 0.09]} />
        <meshStandardMaterial color="#111827" roughness={0.45} />
      </mesh>
      <mesh position={[0.03, 0.125, -0.04]} rotation={[0.2, -0.25, 0]} castShadow>
        <boxGeometry args={[0.035, 0.04, 0.09]} />
        <meshStandardMaterial color="#111827" roughness={0.45} />
      </mesh>
      {showLabels && (
        <Html position={[0, 0.22, 0.34]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold text-amber-300 shadow">
            Bảng STE: R = 10 kΩ nối tiếp C = 4 µF (2 Mass đen chung nút giữa)
          </div>
        </Html>
      )}
    </group>
  );
}

// 3. Dao động ký EZ OSCILLOSCOPE OS-5030 30MHz (CanvasTexture 1536×580 + cơ khí 3D nổi bám sát Hình 6, đồng bộ tức thì với bảng nút phải)
function Os5030Oscilloscope3D({ expMode, powerOn, calMode, lissRatio, zDots, fault, panelCtrl, zConnected = false, onToggleZWire, onInspectControl, onTogglePower, showLabels }) {
  const [hoverCtrl, setHoverCtrl] = useState(null);
  const canvasRef = useRef(null);
  const texRef = useRef(null);
  const phaseRef = useRef(0);
  const skipRef = useRef(0);

  if (!canvasRef.current && typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = 400;
    c.height = 320;
    canvasRef.current = c;
    texRef.current = new THREE.CanvasTexture(c);
    texRef.current.colorSpace = THREE.SRGBColorSpace;
  }

  // CanvasTexture 1536×580 vẽ sắc nét toàn bộ mặt máy OS-5030 30MHz (không để rơi chữ)
  const panelTex = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 1536;
    c.height = 580;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#e7e5df';
      ctx.fillRect(0, 0, 1536, 580);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, 1520, 564);

      // Nhãn OSCILLOSCOPE OS-5030 30MHz in trực tiếp gọn đẹp dưới khung màn CRT
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 26px serif';
      ctx.fillText('OSCILLOSCOPE', 48, 526);
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('OS-5030 30MHz', 330, 526);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(30, 488);
      ctx.lineTo(1506, 488);
      ctx.stroke();

      // Khung phân chia vùng kênh dọc & vùng Trigger/Timebase
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.strokeRect(640, 22, 468, 452);
      ctx.strokeRect(1122, 22, 384, 452);

      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.font = 'bold 16px sans-serif';
      // Vùng CRT phải: INTEN, FOCUS, TRACE ROTATION
      ctx.fillText('INTEN', 698, 52);
      ctx.fillText('FOCUS', 698, 165);
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('TRACE', 698, 396);
      ctx.fillText('ROTATION', 698, 412);

      // Vùng CH1/CH2
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('POSITION', 895, 42);
      ctx.fillText('MODE', 895, 108);
      ctx.font = '12px monospace';
      ctx.fillText('CH1/CH2/DUAL/ADD', 895, 186);

      // Hai vòng chia thang đo VOLTS/DIV (CH1 & CH2)
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('VOLTS/DIV  (VARIABLE)', 895, 222);
      [798, 992].forEach((vx) => {
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(vx, 305, 68, Math.PI * 0.62, Math.PI * 2.38);
        ctx.stroke();
        const vTicks = ['20', '10', '5', '2', '1', '.5', '.2', '.1', '50m', '20m', '10m', '5m'];
        vTicks.forEach((lbl, idx) => {
          const ang = Math.PI * 0.65 + (idx / (vTicks.length - 1)) * Math.PI * 1.7;
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12px monospace';
          ctx.fillText(lbl, vx + Math.cos(ang) * 82, 305 + Math.sin(ang) * 82 + 4);
        });
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('AC   GND   DC', vx, 414);
      });

      // Hàng đáy: GND, CH1 [X], 400Vpk MAX, CH2 [Y], EXT TRIG IN, PROBE, POWER
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('⏚ GND', 698, 558);
      ctx.fillText('CH1 [X]', 798, 558);
      ctx.font = 'bold 12px monospace';
      ctx.fillText('400Vpk MAX', 895, 534);
      ctx.fillText('1MΩ', 895, 552);
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('CH2 [Y]', 992, 558);
      ctx.fillText('EXT TRIG IN', 1175, 558);
      ctx.fillText('PROBE 1kHz', 1315, 558);
      ctx.fillText('POWER', 1445, 558);

      // Vùng Trigger & TIME/DIV (phải)
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('TRIG LEVEL', 1192, 52);
      ctx.fillText('↔ POSITION', 1318, 52);
      ctx.fillText('VARIABLE', 1438, 52);
      ctx.fillText('SLOPE +/-', 1192, 160);
      ctx.fillText('X1/X10', 1318, 160);
      ctx.fillText('CAL/VAR', 1438, 160);
      ctx.fillText('AUTO • NORM • TV', 1205, 250);
      ctx.fillText('TRIGGER SOURCE', 1205, 360);
      ctx.font = '11px monospace';
      ctx.fillText('VERT CH1 CH2 LINE EXT', 1205, 424);

      // Vòng chia thang đo TIME/DIV + nấc X–Y
      const tx = 1388;
      const ty = 326;
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('TIME/DIV', tx, 228);
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(tx, ty, 72, Math.PI * 0.58, Math.PI * 2.42);
      ctx.stroke();
      const tTicks = ['X-Y', '.2s', '50m', '10m', '2m', '.5m', '.1m', '20µ', '5µ', '1µ', '.2µ'];
      tTicks.forEach((lbl, idx) => {
        const ang = Math.PI * 0.62 + (idx / (tTicks.length - 1)) * Math.PI * 1.76;
        ctx.fillStyle = lbl === 'X-Y' ? '#dc2626' : '#0f172a';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(lbl, tx + Math.cos(ang) * 86, ty + Math.sin(ang) * 86 + 4);
      });
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => () => panelTex && panelTex.dispose(), [panelTex]);

  useFrame((_, delta) => {
    phaseRef.current += Math.min(delta, 0.05) * 1.4;
    skipRef.current += 1;
    if (skipRef.current % 2 !== 0) return;
    const canvas = canvasRef.current;
    const tex = texRef.current;
    if (!canvas || !tex) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = powerOn ? '#0c4a56' : '#0b1820';
    ctx.fillRect(0, 0, 400, 320);

    // Lưới chia 10×8 ô + vạch chia nhỏ (5 vạch/ô) trên 2 trục tọa độ trung tâm
    ctx.strokeStyle = powerOn ? '#155e6e' : '#162832';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i += 1) {
      const x = (i / 10) * 400;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 320);
      ctx.stroke();
    }
    for (let j = 0; j <= 8; j += 1) {
      const y = (j / 8) * 320;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(400, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#228396';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(200, 0);
    ctx.lineTo(200, 320);
    ctx.moveTo(0, 160);
    ctx.lineTo(400, 160);
    ctx.stroke();
    // Vạch chia nhỏ trên trục trung tâm (giống lưới CRT thật)
    for (let s = 0; s <= 50; s += 1) {
      const sx = (s / 50) * 400;
      ctx.beginPath();
      ctx.moveTo(sx, 156);
      ctx.lineTo(sx, 164);
      ctx.stroke();
    }
    for (let s = 0; s <= 40; s += 1) {
      const sy = (s / 40) * 320;
      ctx.beginPath();
      ctx.moveTo(196, sy);
      ctx.lineTo(204, sy);
      ctx.stroke();
    }

    if (powerOn && panelCtrl?.sfPower !== false) {
      const inten = panelCtrl?.inten ?? 0.85;
      const focus = panelCtrl?.focus ?? 0.85;
      const dx = (panelCtrl?.posX ?? 0) * 1.6;
      const dy = -(panelCtrl?.posY ?? 0) * 1.4;
      const vScale = 0.5 / (panelCtrl?.voltsDiv ?? 0.5);
      const isGnd = panelCtrl?.coupling === 'GND';
      const zWeak = !zConnected || fault === 'z_low_amp' || panelCtrl?.fgAtt20 || (panelCtrl?.fgAmpl ?? 8) < 3.5;

      ctx.strokeStyle = `rgba(134, 239, 172, ${Math.min(1, Math.max(0.25, inten)).toFixed(2)})`;
      ctx.shadowColor = '#4ade80';
      ctx.shadowBlur = 4 + inten * 8 + (1 - focus) * 10;
      ctx.lineWidth = 2.0 + (1 - focus) * 3.5;

      if (isGnd) {
        ctx.beginPath();
        ctx.moveTo(0, 160 + dy);
        ctx.lineTo(400, 160 + dy);
        ctx.stroke();
      } else if (expMode === 'probe_adj') {
        const periodPx = 5.4 * 40;
        const amp = Math.min(130, 70 * vScale);
        ctx.beginPath();
        for (let x = 0; x <= 400; x += 2) {
          const half = Math.floor((x - dx + 400) / (periodPx / 2)) % 2;
          const y = 160 + dy + (half === 0 ? -amp : amp);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (expMode === 'yt_sweep') {
        const cycles = calMode === 'VAR' || fault === 'var_unlocked' ? 2.65 : 2.32;
        const amp = Math.min(135, 96 * vScale);
        ctx.beginPath();
        for (let x = 0; x <= 400; x += 2) {
          const theta = ((x - dx) / 400) * cycles * Math.PI * 2 + phaseRef.current * 0.15;
          const y = 160 + dy - Math.sin(theta) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (expMode === 'lissajous') {
        const ratio = LISSAJOUS_RATIOS.find((r) => r.id === lissRatio) || LISSAJOUS_RATIOS[0];
        const drift = ratio.id === '3/4' || panelCtrl?.fgSweep ? phaseRef.current * 0.55 : Math.PI / 2;
        const rx = Math.min(165, 126 * vScale);
        const ry = Math.min(135, 108 * vScale);
        ctx.beginPath();
        for (let k = 0; k <= 360; k += 1) {
          const t = (k / 360) * Math.PI * 2;
          const x = 200 + dx + Math.sin(ratio.nx * t + drift) * rx;
          const y = 160 + dy - Math.sin(ratio.ny * t) * ry;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else {
        const R = Math.min(132, 104 * vScale);
        if (fault === 'rc_mass_short') {
          ctx.beginPath();
          ctx.moveTo(200 + dx - R * 0.9, 160 + dy + R * 0.75);
          ctx.lineTo(200 + dx + R * 0.9, 160 + dy - R * 0.75);
          ctx.stroke();
        } else if (zWeak) {
          ctx.beginPath();
          ctx.arc(200 + dx, 160 + dy, R, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          const step = (Math.PI * 2) / zDots;
          const arcLen = step * (0.42 + inten * 0.16);
          for (let i = 0; i < zDots; i += 1) {
            const startA = i * step + 0.15;
            ctx.beginPath();
            ctx.arc(200 + dx, 160 + dy, R, startA, startA + arcLen);
            ctx.stroke();
          }
        }
      }
      ctx.shadowBlur = 0;
    }

    tex.needsUpdate = true;
  });

  return (
    <group position={[1.05, 0, -0.35]} rotation={[0, -0.32, 0]}>
      {/* Tay quai đỡ nâng đầu máy nghiêng lên */}
      <mesh position={[0, 0.03, 0.34]} castShadow>
        <boxGeometry args={[1.24, 0.04, 0.08]} />
        <meshStandardMaterial color="#d6d3c9" roughness={0.45} />
      </mesh>
      <group position={[0, 0.34, 0]} rotation={[-0.14, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.44, 0.56, 1.32]} />
          <meshStandardMaterial color="#d6d3c9" roughness={0.48} metalness={0.12} />
        </mesh>
        {/* Mặt bảng điều khiển in độ phân giải cao 1536×580 */}
        {panelTex && (
          <mesh position={[0, 0, 0.665]}>
            <planeGeometry args={[1.38, 0.52]} />
            <meshStandardMaterial map={panelTex} roughness={0.48} />
          </mesh>
        )}
        {/* Mặt sau máy dao động ký: cổng BNC Ngõ Z (EXT BLANKING INPUT — Chốt 31) */}
        <Os5030RearPanel3D
          width={1.44}
          height={0.56}
          depth={1.32}
          zConnected={zConnected}
          onSelectZ={() => {
            if (typeof onToggleZWire === 'function') onToggleZWire();
            else if (onInspectControl) onInspectControl('osc_probe_pwr');
          }}
        />

        {/* Khung viền lõm màn hình CRT bên trái */}
        <mesh position={[-0.39, 0.045, 0.674]}>
          <boxGeometry args={[0.53, 0.40, 0.024]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>
        {texRef.current && (
          <mesh position={[-0.39, 0.045, 0.688]}>
            <planeGeometry args={[0.47, 0.34]} />
            <meshBasicMaterial map={texRef.current} />
          </mesh>
        )}

        {/* Hàng núm xoay trên cùng: INTEN, FOCUS, POSITION CH1/CH2, TRIG LEVEL, <-> POSITION, VARIABLE */}
        <MechanicalKnob3D pos={[-0.06, 0.165, 0.684]} radius={0.022} color="#cbd5e1" capColor="#334155" ctrlId="osc_inten_focus" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <MechanicalKnob3D pos={[-0.06, 0.065, 0.684]} radius={0.022} color="#cbd5e1" capColor="#334155" ctrlId="osc_inten_focus" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <MechanicalKnob3D pos={[0.04, 0.165, 0.684]} radius={0.022} color="#cbd5e1" capColor="#334155" ctrlId="osc_pos" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <MechanicalKnob3D pos={[0.19, 0.165, 0.684]} radius={0.022} color="#cbd5e1" capColor="#334155" ctrlId="osc_pos" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <MechanicalKnob3D pos={[0.38, 0.165, 0.684]} radius={0.022} color="#cbd5e1" capColor="#334155" ctrlId="osc_trig" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <MechanicalKnob3D pos={[0.495, 0.165, 0.684]} radius={0.022} color="#cbd5e1" capColor="#334155" ctrlId="osc_pos" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <MechanicalKnob3D pos={[0.60, 0.165, 0.684]} radius={0.020} color="#dc2626" capColor="#991b1b" ctrlId="osc_time" onInspect={onInspectControl} onHover={setHoverCtrl} />

        {/* Hai cụm núm xoay lớn VOLTS/DIV đồng tâm VARIABLE đỏ (CH1 & CH2) + TIME/DIV lớn */}
        <MechanicalKnob3D pos={[0.03, -0.015, 0.692]} radius={0.048} height={0.046} color="#475569" capColor="#1e293b" innerRed ctrlId="osc_volts" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <MechanicalKnob3D pos={[0.205, -0.015, 0.692]} radius={0.048} height={0.046} color="#475569" capColor="#1e293b" innerRed ctrlId="osc_volts" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <MechanicalKnob3D pos={[0.555, -0.032, 0.692]} radius={0.052} height={0.048} color="#334155" capColor="#1e293b" innerRed ctrlId="osc_time" onInspect={onInspectControl} onHover={setHoverCtrl} />

        {/* Các công tắc gạt nổi: MODE, AC/GND/DC CH1 & CH2, TRIGGER MODE, TRIGGER SOURCE */}
        {[
          { pos: [0.115, 0.125, 0.68], size: [0.034, 0.068, 0.022], id: 'osc_pos' },
          { pos: [0.03, -0.105, 0.68], size: [0.056, 0.022, 0.022], id: 'osc_coupling' },
          { pos: [0.205, -0.105, 0.68], size: [0.056, 0.022, 0.022], id: 'osc_coupling' },
          { pos: [0.39, 0.025, 0.68], size: [0.052, 0.024, 0.022], id: 'osc_trig' },
          { pos: [0.39, -0.08, 0.68], size: [0.052, 0.024, 0.022], id: 'osc_trig' },
        ].map((sw, i) => (
          <mesh
            key={i}
            position={sw.pos}
            castShadow
            onClick={(e) => {
              e.stopPropagation();
              onInspectControl(sw.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoverCtrl(sw.id);
            }}
            onPointerOut={() => setHoverCtrl(null)}
          >
            <boxGeometry args={sw.size} />
            <meshStandardMaterial color="#1e293b" roughness={0.45} />
          </mesh>
        ))}

        {/* Cọc nối đất GND + 3 cổng BNC kim loại (CH1 [X], CH2 [Y], EXT TRIG IN) + Chốt PROBE + Nút POWER */}
        <BananaJack3D pos={[-0.06, -0.19, 0.678]} color="#1e293b" ctrlId="osc_ch12" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <BncJack3D pos={[0.03, -0.19, 0.678]} ctrlId="osc_ch12" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <BncJack3D pos={[0.205, -0.19, 0.678]} ctrlId="osc_ch12" onInspect={onInspectControl} onHover={setHoverCtrl} />
        <BncJack3D pos={[0.37, -0.19, 0.678]} ctrlId="osc_trig" onInspect={onInspectControl} onHover={setHoverCtrl} />
        {/* Chốt móc hiệu chuẩn PROBE 1 kHz */}
        <mesh
          position={[0.495, -0.19, 0.682]}
          onClick={(e) => {
            e.stopPropagation();
            onInspectControl('osc_probe_pwr');
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoverCtrl('osc_probe_pwr');
          }}
          onPointerOut={() => setHoverCtrl(null)}
        >
          <torusGeometry args={[0.016, 0.004, 8, 14]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Nút nguồn POWER góc dưới phải */}
        <mesh
          position={[0.605, -0.19, 0.684]}
          castShadow
          onClick={(e) => {
            e.stopPropagation();
            onTogglePower();
            onInspectControl('osc_probe_pwr');
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoverCtrl('osc_probe_pwr');
          }}
          onPointerOut={() => setHoverCtrl(null)}
        >
          <boxGeometry args={[0.078, 0.048, 0.028]} />
          <meshStandardMaterial color={powerOn ? '#16a34a' : '#475569'} />
        </mesh>
      </group>

      {/* Tooltip nổi tức thời khi rê chuột vào bất kỳ nút/cổng nào trên OS-5030 */}
      {hoverCtrl && DEVICE_CONTROLS_GUIDE[hoverCtrl] && (
        <Html position={[0.15, 0.90, 0.25]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none max-w-[250px] rounded-lg bg-slate-950/95 px-2.5 py-1.5 text-[10px] text-slate-100 shadow-lg ring-1 ring-emerald-500/60">
            <div className="font-bold text-emerald-300">{DEVICE_CONTROLS_GUIDE[hoverCtrl].name}</div>
            <div className="text-slate-300">{DEVICE_CONTROLS_GUIDE[hoverCtrl].desc}</div>
          </div>
        </Html>
      )}

      {showLabels && !hoverCtrl && (
        <Html position={[0, 0.80, 0.10]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-teal-950/90 px-2 py-0.5 text-[10px] font-bold text-emerald-300 shadow">
            EZ OS-5030 30MHz (Rê / Click nút để xem chức năng)
          </div>
        </Html>
      )}
    </group>
  );
}

// Màn hình CRT 2D trên HUD đồng bộ tức thì với 3D và bảng nút phải
function Scope2DHud({ expMode, powerOn, calMode, lissRatio, zDots, fault, panelCtrl, zConnected = false }) {
  const width = 440;
  const height = 166;

  const traceElements = useMemo(() => {
    if (!powerOn || panelCtrl?.sfPower === false) return null;
    const dx = (panelCtrl?.posX ?? 0) * 1.3;
    const dy = -(panelCtrl?.posY ?? 0) * 0.9;
    const vScale = 0.5 / (panelCtrl?.voltsDiv ?? 0.5);
    const inten = Math.min(1, Math.max(0.3, panelCtrl?.inten ?? 0.85));
    const sw = (1.8 + (1 - (panelCtrl?.focus ?? 0.85)) * 2.4).toFixed(1);
    const cx = width / 2 + dx;
    const cy = height / 2 + dy;
    const zWeak = !zConnected || fault === 'z_low_amp' || panelCtrl?.fgAtt20 || (panelCtrl?.fgAmpl ?? 8) < 3.5;

    if (panelCtrl?.coupling === 'GND') {
      return <line x1={0} y1={cy} x2={width} y2={cy} stroke="#4ade80" strokeOpacity={inten} strokeWidth={sw} />;
    }

    if (expMode === 'probe_adj') {
      const periodPx = 5.4 * (width / 10);
      const amp = Math.min(68, 42 * vScale);
      const pts = [];
      for (let x = 0; x <= width; x += 2) {
        const half = Math.floor((x - dx + width) / (periodPx / 2)) % 2;
        const y = cy + (half === 0 ? -amp : amp);
        pts.push(`${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
      }
      return <path d={pts.join(' ')} fill="none" stroke="#4ade80" strokeOpacity={inten} strokeWidth={sw} />;
    }

    if (expMode === 'yt_sweep') {
      const cycles = calMode === 'VAR' || fault === 'var_unlocked' ? 2.65 : 2.32;
      const amp = Math.min(72, 52 * vScale);
      const pts = [];
      for (let x = 0; x <= width; x += 2) {
        const th = ((x - dx) / width) * cycles * Math.PI * 2;
        const y = cy - Math.sin(th) * amp;
        pts.push(`${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
      }
      return <path d={pts.join(' ')} fill="none" stroke="#4ade80" strokeOpacity={inten} strokeWidth={sw} />;
    }

    if (expMode === 'lissajous') {
      const ratio = LISSAJOUS_RATIOS.find((r) => r.id === lissRatio) || LISSAJOUS_RATIOS[0];
      const rx = Math.min(150, 116 * vScale);
      const ry = Math.min(72, 60 * vScale);
      const pts = [];
      for (let k = 0; k <= 360; k += 1) {
        const t = (k / 360) * Math.PI * 2;
        const x = cx + Math.sin(ratio.nx * t + Math.PI / 2) * rx;
        const y = cy - Math.sin(ratio.ny * t) * ry;
        pts.push(`${k === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return <path d={pts.join(' ')} fill="none" stroke="#4ade80" strokeOpacity={inten} strokeWidth={sw} />;
    }

    const R = Math.min(70, 58 * vScale);
    if (fault === 'rc_mass_short') {
      return <line x1={cx - R * 1.1} y1={cy + R * 0.9} x2={cx + R * 1.1} y2={cy - R * 0.9} stroke="#4ade80" strokeOpacity={inten} strokeWidth={sw} />;
    }
    if (zWeak) {
      return <circle cx={cx} cy={cy} r={R} fill="none" stroke="#4ade80" strokeOpacity={inten} strokeWidth={sw} />;
    }
    const step = (Math.PI * 2) / zDots;
    const arcLen = step * (0.42 + inten * 0.16);
    return Array.from({ length: zDots }, (_, i) => {
      const a1 = i * step + 0.15;
      const a2 = a1 + arcLen;
      const x1 = cx + R * Math.cos(a1);
      const y1 = cy + R * Math.sin(a1);
      const x2 = cx + R * Math.cos(a2);
      const y2 = cy + R * Math.sin(a2);
      const largeArc = arcLen > Math.PI ? 1 : 0;
      return (
        <path
          key={i}
          d={`M${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R} 0 ${largeArc},1 ${x2.toFixed(1)},${y2.toFixed(1)}`}
          fill="none"
          stroke="#4ade80"
          strokeOpacity={inten}
          strokeWidth={Number(sw) + 0.8}
          strokeLinecap="round"
        />
      );
    });
  }, [expMode, powerOn, calMode, lissRatio, zDots, fault, panelCtrl]);

  return (
    <div className="rounded-xl border border-teal-700/70 bg-slate-950/90 p-2">
      <div className="mb-1 flex items-center justify-between text-[11px]">
        <span className="font-bold text-emerald-300">Màn hình CRT 2D — OS-5030</span>
        <span className="font-mono text-[10px] text-teal-300">
          {expMode === 'probe_adj'
            ? 'PROBE 1 kHz (αₓ = 0,9259)'
            : expMode === 'yt_sweep'
              ? `Y−t (${calMode})`
              : expMode === 'lissajous'
                ? `X–Y Lissajous (${lissRatio})`
                : `X–Y + Ngõ Z (N = ${zDots} vết)`}
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-[146px] w-full rounded bg-[#083842]">
        {Array.from({ length: 11 }, (_, i) => (
          <line
            key={`v-${i}`}
            x1={(i / 10) * width}
            y1={0}
            x2={(i / 10) * width}
            y2={height}
            stroke={i === 5 ? '#1f7a8c' : '#125361'}
            strokeWidth={i === 5 ? '1.3' : '0.8'}
          />
        ))}
        {Array.from({ length: 9 }, (_, j) => (
          <line
            key={`h-${j}`}
            x1={0}
            y1={(j / 8) * height}
            x2={width}
            y2={(j / 8) * height}
            stroke={j === 4 ? '#1f7a8c' : '#125361'}
            strokeWidth={j === 4 ? '1.3' : '0.8'}
          />
        ))}
        {traceElements}
      </svg>
    </div>
  );
}

const QUICK_CIRCUIT_PRESETS = {
  yt_sweep: {
    label: 'Y–T (Đo U₀, T, f)',
    principle: 'SF Output (+) → CH1 (AC, CAL, TIME/DIV 2 ms) để trải sóng sin theo thời gian, đọc biên độ U₀ = 0,758 V và chu kỳ T_CAL = 0,0132 s (f = 75,95 Hz).',
  },
  lissajous: {
    label: 'Lissajous (X–Y)',
    principle: 'SF (~75 Hz) → CH1 [X] và EZ FG-7002C (Sin, SWEEP OFF) → CH2 [Y] ở nấc TIME/DIV = X–Y; chỉnh FREQUENCY dừng hình tỷ số 1/1, 1/3, 2/3, 3/4.',
  },
  z_blanking: {
    label: 'Đếm vết chốt Z',
    principle: 'SF cấp R (10 kΩ) nối tiếp C (4 µF) trên bảng STE; kẹp chung 2 Mass đen tại nút giữa R–C, đỏ CH1 đo u_R, đỏ CH2 đo u_C tạo đường tròn X–Y; EZ FG-7002C (8 Vpp, ATT OFF) cấp xung F vào chốt 31 ngõ Z ngắt N vết sáng.',
  },
};

// Bảng điều khiển toàn bộ nút/núm/cổng đặt ngay ở cột phải màn hình (có thanh chọn nhanh 3 cấu hình + 3 tab thiết bị)
function DeviceControlsRightPanel({
  powerOn,
  onTogglePower,
  expMode,
  onSelectMode,
  onApplyPreset,
  calMode,
  onChangeCalMode,
  genFreq,
  onChangeFreq,
  lissRatio,
  onSelectLissRatio,
  zDots,
  onSelectZDots,
  panelCtrl,
  onUpdatePanelCtrl,
  activeControlId,
  onSelectControl,
  zConnected = false,
  onToggleZWire,
}) {
  const [devTab, setDevTab] = useState('os5030'); // 'os5030' | 'fg7002' | 'sf'

  const setCtrl = (patch, ctrlId) => {
    onUpdatePanelCtrl((prev) => ({ ...prev, ...patch }));
    if (ctrlId) onSelectControl(ctrlId);
  };

  const activePresetInfo = QUICK_CIRCUIT_PRESETS[expMode] || null;

  return (
    <div className="space-y-2 text-[11px]">
      {/* Thanh chọn nhanh 3 cấu hình mạch ngay phía trên 3 tab thiết bị */}
      <div className="rounded-lg border border-sky-500/40 bg-slate-950/90 p-2">
        <div className="mb-1 text-[10px] font-bold uppercase tracking-wide text-sky-300">
          Chọn nhanh cấu hình mạch
        </div>
        <div className="grid grid-cols-3 gap-1">
          {[
            { id: 'yt_sweep', label: 'Y–T (Đo U₀, T, f)' },
            { id: 'lissajous', label: 'Lissajous (X–Y)' },
            { id: 'z_blanking', label: 'Đếm vết chốt Z' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onApplyPreset(p.id)}
              className={`cursor-pointer rounded-md px-1.5 py-1.5 text-[9.5px] font-bold transition ${
                expMode === p.id
                  ? 'bg-sky-500 text-slate-950 shadow'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        {activePresetInfo && (
          <p className="mt-1.5 rounded bg-slate-900/90 px-2 py-1 text-[10px] leading-snug text-slate-300">
            <strong className="text-sky-300">Nguyên lý nối mạch:</strong> {activePresetInfo.principle}
          </p>
        )}
      </div>

      {/* Chọn 3 tab thiết bị rõ ràng */}
      <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-950 p-1">
        {[
          { id: 'os5030', label: 'OS-5030' },
          { id: 'fg7002', label: 'EZ FG-7002C' },
          { id: 'sf', label: 'Signal Gen + Amp' },
        ].map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setDevTab(d.id)}
            className={`cursor-pointer whitespace-nowrap rounded-md py-1.5 text-[10px] font-bold transition ${
              devTab === d.id ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* TAB 1: DAO ĐỘNG KÝ OS-5030 (đầy đủ 18 cụm nút/núm/cổng) */}
      {devTab === 'os5030' && (
        <div className="space-y-2 rounded-lg border border-teal-700/50 bg-slate-950/90 p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-emerald-300">OS-5030 30MHz</span>
            <button
              type="button"
              onClick={() => {
                onTogglePower();
                onSelectControl('osc_probe_pwr');
              }}
              className={`cursor-pointer rounded px-2 py-0.5 text-[10px] font-bold ${
                powerOn ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
              }`}
            >
              POWER: {powerOn ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* INTEN, FOCUS & TRACE ROTATION */}
          <div className="grid grid-cols-3 gap-1.5">
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>INTEN</span>
                <span className="font-mono text-emerald-300">{Math.round(panelCtrl.inten * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={1.0}
                step={0.05}
                value={panelCtrl.inten}
                onChange={(e) => setCtrl({ inten: parseFloat(e.target.value) }, 'osc_inten_focus')}
                className="w-full accent-emerald-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>FOCUS</span>
                <span className="font-mono text-emerald-300">{Math.round(panelCtrl.focus * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.4}
                max={1.0}
                step={0.05}
                value={panelCtrl.focus}
                onChange={(e) => setCtrl({ focus: parseFloat(e.target.value) }, 'osc_inten_focus')}
                className="w-full accent-emerald-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>TRACE ROT</span>
                <span className="font-mono text-sky-300">{panelCtrl.traceRot}°</span>
              </div>
              <input
                type="range"
                min={-5}
                max={5}
                step={1}
                value={panelCtrl.traceRot}
                onChange={(e) => setCtrl({ traceRot: parseInt(e.target.value, 10) }, 'osc_inten_focus')}
                className="w-full accent-sky-400"
              />
            </div>
          </div>

          {/* POSITION X, POSITION Y, TRIG LEVEL */}
          <div className="grid grid-cols-3 gap-1.5">
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>POS X</span>
                <span className="font-mono">{panelCtrl.posX}</span>
              </div>
              <input
                type="range"
                min={-30}
                max={30}
                step={2}
                value={panelCtrl.posX}
                onChange={(e) => setCtrl({ posX: parseInt(e.target.value, 10) }, 'osc_pos')}
                className="w-full accent-sky-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>POS Y</span>
                <span className="font-mono">{panelCtrl.posY}</span>
              </div>
              <input
                type="range"
                min={-30}
                max={30}
                step={2}
                value={panelCtrl.posY}
                onChange={(e) => setCtrl({ posY: parseInt(e.target.value, 10) }, 'osc_pos')}
                className="w-full accent-sky-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>TRIG LVL</span>
                <span className="font-mono">{panelCtrl.trigLevel}</span>
              </div>
              <input
                type="range"
                min={-50}
                max={50}
                step={5}
                value={panelCtrl.trigLevel}
                onChange={(e) => setCtrl({ trigLevel: parseInt(e.target.value, 10) }, 'osc_trig')}
                className="w-full accent-indigo-400"
              />
            </div>
          </div>

          {/* MODE & AC/GND/DC */}
          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <div className="mb-0.5 text-[9.5px] text-slate-400">MODE</div>
              <div className="grid grid-cols-4 gap-0.5">
                {['CH1', 'CH2', 'DUAL', 'ADD'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setCtrl({ mode: m }, 'osc_pos')}
                    className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                      panelCtrl.mode === m ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-0.5 text-[9.5px] text-slate-400">AC / GND / DC</div>
              <div className="grid grid-cols-3 gap-0.5">
                {['AC', 'GND', 'DC'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCtrl({ coupling: c }, 'osc_coupling')}
                    className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                      panelCtrl.coupling === c ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* VOLTS/DIV & VARIABLE */}
          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <div className="mb-0.5 text-[9.5px] text-slate-400">VOLTS/DIV</div>
              <div className="grid grid-cols-4 gap-0.5">
                {[0.2, 0.5, 1, 2].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setCtrl({ voltsDiv: v }, 'osc_volts')}
                    className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                      panelCtrl.voltsDiv === v ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {v}V
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-400">
                <span>VARIABLE</span>
                <span className="font-mono text-rose-300">{calMode}</span>
              </div>
              <div className="grid grid-cols-2 gap-0.5">
                {['CAL', 'VAR'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      onChangeCalMode(m);
                      onSelectControl('osc_time');
                    }}
                    className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                      calMode === m ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* TIME/DIV (0.1ms, 0.2ms, 2ms, 5ms, X-Y) */}
          <div>
            <div className="mb-0.5 text-[9.5px] text-slate-400">TIME/DIV</div>
            <div className="grid grid-cols-5 gap-0.5">
              {[
                { id: '0.1m', label: '0,1ms', mode: 'probe_adj' },
                { id: '0.2m', label: '0,2ms', mode: 'probe_adj' },
                { id: '2m', label: '2ms', mode: 'yt_sweep' },
                { id: '5m', label: '5ms', mode: 'yt_sweep' },
                { id: 'X-Y', label: 'X–Y', mode: 'z_blanking' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setCtrl({ timeDiv: t.id }, 'osc_time');
                    onSelectMode(t.mode);
                  }}
                  className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                    panelCtrl.timeDiv === t.id ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* TRIGGER SOURCE & SLOPE */}
          <div>
            <div className="mb-0.5 text-[9.5px] text-slate-400">TRIGGER SOURCE &amp; SLOPE</div>
            <div className="flex gap-0.5">
              {['VERT', 'CH1', 'CH2', 'LINE', 'EXT'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setCtrl({ trigSource: s }, 'osc_trig')}
                  className={`cursor-pointer flex-1 rounded py-1 text-[9px] font-bold ${
                    panelCtrl.trigSource === s ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCtrl({ slope: panelCtrl.slope === '+' ? '−' : '+' }, 'osc_trig')}
                className="cursor-pointer rounded bg-slate-800 px-2 py-1 text-[9px] font-bold text-amber-300"
              >
                SLOPE {panelCtrl.slope}
              </button>
            </div>
          </div>

          {/* Các cổng BNC & chốt: CH1 [X], CH2 [Y], EXT TRIG IN, PROBE, Ngõ Z */}
          <div className="grid grid-cols-5 gap-1">
            {[
              { id: 'osc_ch12', label: 'CH1 [X]', action: () => onSelectControl('osc_ch12') },
              { id: 'osc_ch12', label: 'CH2 [Y]', action: () => onSelectControl('osc_ch12') },
              { id: 'osc_trig', label: 'EXT TRIG', action: () => onSelectControl('osc_trig') },
              { id: 'osc_probe_pwr', label: 'PROBE', action: () => { onSelectMode('probe_adj'); onSelectControl('osc_probe_pwr'); } },
              { id: 'osc_probe_pwr', label: zConnected ? 'Rút Z (31)' : 'Cắm Z (31)', action: () => { if (onToggleZWire) onToggleZWire(); onSelectControl('osc_probe_pwr'); } },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={p.action}
                className={`cursor-pointer rounded border py-1 text-[9px] font-bold hover:bg-slate-800 ${
                  p.label.includes('Z (31)')
                    ? zConnected
                      ? 'border-sky-400 bg-sky-500/25 text-sky-200'
                      : 'border-amber-500/60 bg-amber-500/15 text-amber-200'
                    : 'border-slate-700 bg-slate-900 text-emerald-300'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="text-[10px] leading-snug text-slate-400">
            Cổng <strong>Z mặt sau (Chốt 31 — EXT BLANKING)</strong>:{' '}
            <span className={zConnected ? 'font-bold text-sky-300' : 'font-bold text-amber-300'}>
              {zConnected ? 'ĐANG CẮM dây xung ngắt tia từ EZ FG-7002C' : 'ĐÃ RÚT dây (không điều chế ngắt tia sáng)'}
            </span>
          </p>
        </div>
      )}

      {/* TAB 2: MÁY PHÁT HÀM EZ FG-7002C (đầy đủ tất cả nút/núm/cổng) */}
      {devTab === 'fg7002' && (
        <div className="space-y-2 rounded-lg border border-lime-700/50 bg-slate-950/90 p-2.5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-lime-300">EZ FG-7002C</span>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-xs font-bold text-lime-400">{genFreq.toFixed(2)} Hz</span>
              <button
                type="button"
                onClick={() => {
                  onTogglePower();
                  onSelectControl('fg_power');
                }}
                className={`cursor-pointer rounded px-2 py-0.5 text-[9.5px] font-bold ${
                  powerOn ? 'bg-lime-600 text-slate-950' : 'bg-slate-700 text-slate-300'
                }`}
              >
                POWER
              </button>
            </div>
          </div>

          {/* 4 cổng BNC bên trái */}
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'fg_ext_counter', label: 'EXT COUNTER' },
              { id: 'fg_vcf', label: 'VCF IN' },
              { id: 'fg_ttl', label: 'TTL/CMOS' },
              { id: 'fg_output', label: 'OUTPUT' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectControl(b.id)}
                className={`cursor-pointer rounded border py-1 text-[8.5px] font-bold ${
                  activeControlId === b.id
                    ? 'border-lime-400 bg-lime-950/70 text-lime-200'
                    : 'border-slate-700 bg-slate-900 text-slate-300'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          {/* FREQUENCY & quick presets */}
          <div>
            <div className="flex justify-between text-[9.5px] text-slate-300">
              <span>FREQUENCY</span>
              <span>70 – 380 Hz</span>
            </div>
            <input
              type="range"
              min={70}
              max={380}
              step={0.5}
              value={Math.min(380, Math.max(70, genFreq))}
              onChange={(e) => {
                onChangeFreq(parseFloat(e.target.value));
                onSelectControl('fg_freq');
              }}
              className="w-full accent-lime-400"
            />
          </div>

          {/* RATE, WIDTH, SYM, DC OFFSET */}
          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>RATE / WIDTH</span>
                <span className="font-mono">{panelCtrl.fgRate}</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={1}
                value={panelCtrl.fgRate}
                onChange={(e) => setCtrl({ fgRate: parseInt(e.target.value, 10) }, 'fg_sweep')}
                className="w-full accent-sky-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>SYM / DC OFFSET</span>
                <span className="font-mono">{panelCtrl.fgOffset}V</span>
              </div>
              <input
                type="range"
                min={-5}
                max={5}
                step={0.5}
                value={panelCtrl.fgOffset}
                onChange={(e) => setCtrl({ fgOffset: parseFloat(e.target.value) }, 'fg_sym')}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          {/* AMPL & ATT (-20 dB) & SWEEP & TTL/CMOS */}
          <div className="flex items-center gap-1.5">
            <div className="flex-1">
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>AMPL</span>
                <span className="font-mono text-amber-300">{panelCtrl.fgAmpl.toFixed(1)} Vpp</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={0.5}
                value={panelCtrl.fgAmpl}
                onChange={(e) => setCtrl({ fgAmpl: parseFloat(e.target.value) }, 'fg_ampl')}
                className="w-full accent-amber-400"
              />
            </div>
            <button
              type="button"
              onClick={() => setCtrl({ fgAtt20: !panelCtrl.fgAtt20 }, 'fg_ampl')}
              className={`cursor-pointer rounded px-2 py-1 text-[9px] font-bold ${
                panelCtrl.fgAtt20 ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              ATT: {panelCtrl.fgAtt20 ? '-20dB' : '0dB'}
            </button>
            <button
              type="button"
              onClick={() => setCtrl({ fgSweep: !panelCtrl.fgSweep }, 'fg_sweep')}
              className={`cursor-pointer rounded px-2 py-1 text-[9px] font-bold ${
                panelCtrl.fgSweep ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              SWEEP: {panelCtrl.fgSweep ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Dãy nút nhấn FREQUENCY RANGE (Hz) */}
          <div>
            <div className="mb-0.5 text-[9.5px] text-slate-400">FREQUENCY RANGE (Hz)</div>
            <div className="grid grid-cols-6 gap-0.5">
              {['1', '10', '100', '1K', '10K', '100K'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setCtrl({ fgRange: r }, 'fg_range')}
                  className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                    panelCtrl.fgRange === r ? 'bg-lime-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* FUNCTION, COUNTER, TTL/CMOS & Chọn nhanh Lissajous / Z */}
          <div className="grid grid-cols-3 gap-1">
            <div className="grid grid-cols-3 gap-0.5">
              {['Sin', 'Δ', '⊓'].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setCtrl({ fgWave: w }, 'fg_range')}
                  className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                    panelCtrl.fgWave === w ? 'bg-lime-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCtrl({ fgCounter: panelCtrl.fgCounter === 'INT' ? 'EXT' : 'INT' }, 'fg_ext_counter')}
              className="cursor-pointer rounded bg-slate-800 py-1 text-[9px] font-bold text-sky-300"
            >
              CNT: {panelCtrl.fgCounter}
            </button>
            <button
              type="button"
              onClick={() => setCtrl({ fgTtlMode: panelCtrl.fgTtlMode === 'TTL' ? 'CMOS' : 'TTL' }, 'fg_sym')}
              className="cursor-pointer rounded bg-slate-800 py-1 text-[9px] font-bold text-emerald-300"
            >
              {panelCtrl.fgTtlMode}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div className="grid grid-cols-4 gap-0.5">
              {LISSAJOUS_RATIOS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    onSelectMode('lissajous');
                    onSelectLissRatio(r.id);
                    onSelectControl('fg_freq');
                  }}
                  className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                    expMode === 'lissajous' && lissRatio === r.id ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {r.id}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-5 gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    onSelectMode('z_blanking');
                    onSelectZDots(n);
                    onSelectControl('fg_freq');
                  }}
                  className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                    expMode === 'z_blanking' && zDots === n ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  N={n}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SIGNAL GENERATOR + AMPLIFIER (đầy đủ Modulation, 0-10, Hz x, Waveform, Amplitude, Output, Amplifier) */}
      {devTab === 'sf' && (
        <div className="space-y-2 rounded-lg border border-sky-700/50 bg-slate-950/90 p-2.5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-sky-300">Signal Generator + Amplifier</span>
            <button
              type="button"
              onClick={() => setCtrl({ sfPower: !panelCtrl.sfPower }, 'sf_amp')}
              className={`cursor-pointer rounded px-2 py-0.5 text-[10px] font-bold ${
                panelCtrl.sfPower ? 'bg-rose-600 text-white' : 'bg-slate-700 text-slate-300'
              }`}
            >
              On/Off đỏ: {panelCtrl.sfPower ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Khu vực Modulation */}
          <div className="flex items-center justify-between rounded bg-slate-900/90 px-2 py-1">
            <span className="text-[10px] font-semibold text-slate-300">Modulation (AM/FM)</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setCtrl({ sfModOn: !panelCtrl.sfModOn }, 'sf_wave')}
                className={`cursor-pointer rounded px-2 py-0.5 text-[9px] font-bold ${
                  panelCtrl.sfModOn ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {panelCtrl.sfModOn ? 'FM mod: BẬT' : 'FM mod: TẮT'}
              </button>
              <button
                type="button"
                onClick={() => onSelectControl('sf_output')}
                className="cursor-pointer rounded bg-slate-800 px-1.5 py-0.5 text-[9px] text-rose-300"
              >
                Input Đỏ/Đen
              </button>
            </div>
          </div>

          {/* Signal Generator: Đĩa xoay 0–10 & Amplitude */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>Núm xoay 0–10</span>
                <span className="font-mono text-sky-300">{panelCtrl.sfDial.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={0.1}
                value={panelCtrl.sfDial}
                onChange={(e) => setCtrl({ sfDial: parseFloat(e.target.value) }, 'sf_dial')}
                className="w-full accent-sky-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-[9.5px] text-slate-300">
                <span>Amplitude (Gen)</span>
                <span className="font-mono text-amber-300">{panelCtrl.sfAmp.toFixed(2)} V</span>
              </div>
              <input
                type="range"
                min={0.2}
                max={1.5}
                step={0.02}
                value={panelCtrl.sfAmp}
                onChange={(e) => setCtrl({ sfAmp: parseFloat(e.target.value) }, 'sf_wave')}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          {/* Dải Hz x (0.1..10K) & Waveform */}
          <div>
            <div className="mb-0.5 text-[9.5px] text-slate-400">Dải nhân tần (Hz ×)</div>
            <div className="grid grid-cols-6 gap-0.5">
              {['0.1', '1', '10', '100', '1K', '10K'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setCtrl({ sfMult: m }, 'sf_dial')}
                  className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                    panelCtrl.sfMult === m ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  ×{m}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <div className="mb-0.5 text-[9.5px] text-slate-400">Waveform</div>
              <div className="grid grid-cols-3 gap-0.5">
                {['Sin', 'Δ', '⊓'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setCtrl({ sfWave: w }, 'sf_wave')}
                    className={`cursor-pointer rounded py-1 text-[9px] font-bold ${
                      panelCtrl.sfWave === w ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-0.5 text-[9.5px] text-slate-400">Output (Signal Gen)</div>
              <div className="grid grid-cols-2 gap-1">
                <button
                  type="button"
                  onClick={() => onSelectControl('sf_output')}
                  className="cursor-pointer rounded bg-rose-900/70 py-1 text-[9px] font-bold text-rose-200"
                >
                  (+) Đỏ
                </button>
                <button
                  type="button"
                  onClick={() => onSelectControl('sf_output')}
                  className="cursor-pointer rounded bg-slate-800 py-1 text-[9px] font-bold text-slate-200"
                >
                  (−) Đen
                </button>
              </div>
            </div>
          </div>

          {/* Khu vực Amplifier */}
          <div className="rounded border border-slate-800 bg-slate-900/80 p-2">
            <div className="mb-1 flex items-center justify-between text-[10px]">
              <span className="font-bold text-rose-300">Amplifier — Amplitude</span>
              <span className="font-mono text-rose-200">{panelCtrl.sfAmpGain.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={0.5}
              value={panelCtrl.sfAmpGain}
              onChange={(e) => setCtrl({ sfAmpGain: parseFloat(e.target.value) }, 'sf_amp')}
              className="mb-1.5 w-full accent-rose-400"
            />
            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => onSelectControl('sf_amp')}
                className="cursor-pointer rounded bg-slate-800 py-1 text-[9px] font-bold text-slate-200"
              >
                Amp Input (Đỏ/Đen)
              </button>
              <button
                type="button"
                onClick={() => onSelectControl('sf_amp')}
                className="cursor-pointer rounded bg-slate-800 py-1 text-[9px] font-bold text-rose-200"
              >
                Amp Output (Đỏ/Đen)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Thẻ giải thích chức năng tức thời (phục vụ luyện thi vấn đáp) */}
      {DEVICE_CONTROLS_GUIDE[activeControlId] && (
        <div className="rounded-lg border border-amber-500/40 bg-slate-950/95 p-2 text-[10.5px] leading-relaxed">
          <div className="font-bold text-amber-300">
            [{DEVICE_CONTROLS_GUIDE[activeControlId].device}] {DEVICE_CONTROLS_GUIDE[activeControlId].name}
          </div>
          <p className="mt-0.5 text-slate-200">
            <strong className="text-sky-300">Khi đo sóng:</strong> {DEVICE_CONTROLS_GUIDE[activeControlId].desc}
          </p>
          <p className="mt-0.5 text-slate-200">
            <strong className="text-emerald-300">Khi tạo vết / chốt Z:</strong> {DEVICE_CONTROLS_GUIDE[activeControlId].zNote}
          </p>
        </div>
      )}
    </div>
  );
}

// 4 sơ đồ mạch 2D tách biệt (1 mạch = 1 hình) để học thuộc đi thi ngay trên HUD
function ExamCircuits2DPanel({ activeControlId, onSelectControl }) {
  return (
    <div className="space-y-2.5 text-[11px]">
      <div className="rounded-lg border border-amber-500/40 bg-slate-950/90 p-2">
        <div className="mb-1 flex items-center gap-1 font-bold text-amber-300">
          <Cpu className="h-3.5 w-3.5" /> Tra cứu nút &amp; cổng thiết bị (Click trên 3D hoặc chọn)
        </div>
        <select
          value={activeControlId}
          onChange={(e) => onSelectControl(e.target.value)}
          className="mb-1.5 w-full cursor-pointer rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100"
        >
          {Object.entries(DEVICE_CONTROLS_GUIDE).map(([key, item]) => (
            <option key={key} value={key}>
              [{item.device}] {item.name}
            </option>
          ))}
        </select>
        {DEVICE_CONTROLS_GUIDE[activeControlId] && (
          <div className="space-y-1 rounded bg-slate-900/90 p-2 text-[11px] leading-relaxed text-slate-200">
            <p>
              <strong className="text-sky-300">Khi đo sóng:</strong> {DEVICE_CONTROLS_GUIDE[activeControlId].desc}
            </p>
            <p>
              <strong className="text-emerald-300">Khi tạo vết / chốt Z:</strong> {DEVICE_CONTROLS_GUIDE[activeControlId].zNote}
            </p>
          </div>
        )}
      </div>

      {/* Sơ đồ 1 */}
      <div className="rounded-lg border border-slate-700 bg-white p-2 text-slate-900">
        <div className="mb-1 text-[10px] font-bold uppercase text-slate-700">Hình 1 — Hiệu chỉnh PROBE (1 kHz)</div>
        <svg viewBox="0 0 380 74" className="w-full">
          <rect x="8" y="10" width="128" height="52" rx="5" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.6" />
          <text x="72" y="32" textAnchor="middle" fontSize="10" fontWeight="bold">Chốt PROBE (17)</text>
          <text x="72" y="48" textAnchor="middle" fontSize="9" fill="#16a34a">Xung vuông 1 kHz</text>
          <line x1="136" y1="36" x2="232" y2="36" stroke="#16a34a" strokeWidth="2.2" />
          <text x="184" y="29" textAnchor="middle" fontSize="9" fill="#16a34a">Que BNC</text>
          <rect x="232" y="10" width="140" height="52" rx="5" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.6" />
          <text x="302" y="32" textAnchor="middle" fontSize="10" fontWeight="bold">OS-5030 — CH1 (Y−t)</text>
          <text x="302" y="48" textAnchor="middle" fontSize="9" fill="#0284c7">αₓ = 10/10,8 = 0,9259</text>
        </svg>
      </div>

      {/* Sơ đồ 2 */}
      <div className="rounded-lg border border-slate-700 bg-white p-2 text-slate-900">
        <div className="mb-1 text-[10px] font-bold uppercase text-slate-700">Hình 2 — Đo U₀, T, f chế độ Y−t</div>
        <svg viewBox="0 0 380 78" className="w-full">
          <rect x="8" y="10" width="128" height="56" rx="5" fill="#f8fafc" stroke="#0284c7" strokeWidth="1.6" />
          <text x="72" y="32" textAnchor="middle" fontSize="10" fontWeight="bold">SF Signal Generator</text>
          <text x="72" y="49" textAnchor="middle" fontSize="9" fill="#0284c7">Nguồn sin (~75 Hz)</text>
          <line x1="136" y1="26" x2="232" y2="26" stroke="#dc2626" strokeWidth="2" />
          <line x1="136" y1="50" x2="232" y2="50" stroke="#1e293b" strokeWidth="2" />
          <text x="184" y="21" textAnchor="middle" fontSize="8.5" fill="#dc2626">Tín hiệu u(t)</text>
          <text x="184" y="62" textAnchor="middle" fontSize="8.5">Mass chung</text>
          <rect x="232" y="10" width="140" height="56" rx="5" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.6" />
          <text x="302" y="32" textAnchor="middle" fontSize="10" fontWeight="bold">OS-5030 — CH1 (AC)</text>
          <text x="302" y="49" textAnchor="middle" fontSize="9">CAL: 75,95 Hz | VAR: 86,46</text>
        </svg>
      </div>

      {/* Sơ đồ 3 */}
      <div className="rounded-lg border border-slate-700 bg-white p-2 text-slate-900">
        <div className="mb-1 text-[10px] font-bold uppercase text-slate-700">Hình 3 — Phương pháp Lissajous (X–Y)</div>
        <svg viewBox="0 0 380 94" className="w-full">
          <rect x="8" y="8" width="124" height="34" rx="4" fill="#f8fafc" stroke="#dc2626" strokeWidth="1.5" />
          <text x="70" y="29" textAnchor="middle" fontSize="9.5" fontWeight="bold">SF (~75 Hz)</text>
          <rect x="8" y="52" width="124" height="34" rx="4" fill="#f8fafc" stroke="#d97706" strokeWidth="1.5" />
          <text x="70" y="73" textAnchor="middle" fontSize="9.5" fontWeight="bold">EZ FG-7002C</text>
          <line x1="132" y1="25" x2="226" y2="25" stroke="#dc2626" strokeWidth="2" />
          <line x1="132" y1="69" x2="226" y2="69" stroke="#d97706" strokeWidth="2" />
          <text x="179" y="20" textAnchor="middle" fontSize="8.5" fill="#dc2626">CH1 (X)</text>
          <text x="179" y="82" textAnchor="middle" fontSize="8.5" fill="#b45309">CH2 (Y)</text>
          <rect x="226" y="8" width="146" height="78" rx="5" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.6" />
          <text x="299" y="28" textAnchor="middle" fontSize="10" fontWeight="bold">OS-5030 (Nấc X–Y)</text>
          <text x="299" y="48" textAnchor="middle" fontSize="9">f_đo = f_FG · (n_y / n_x)</text>
          <text x="299" y="68" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0284c7">f̄ = 74,15 Hz</text>
        </svg>
      </div>

      {/* Sơ đồ 4 — Mạch đếm vết chốt Z + Giải thích từng linh kiện */}
      <div className="rounded-lg border border-emerald-500/60 bg-white p-2 text-slate-900">
        <div className="mb-1 text-[10px] font-bold uppercase text-emerald-800">
          Hình 4 (Hình 7) — Mạch đếm vết chốt Z (Lệch pha RC + Ngõ Z)
        </div>
        <svg viewBox="0 0 380 128" className="w-full">
          <rect x="6" y="10" width="84" height="44" rx="4" fill="#f8fafc" stroke="#dc2626" strokeWidth="1.5" />
          <text x="48" y="29" textAnchor="middle" fontSize="9" fontWeight="bold">SF Output</text>
          <text x="48" y="43" textAnchor="middle" fontSize="8.5" fill="#dc2626">f_đo ≈ 75 Hz</text>

          {/* Mạch nối tiếp R - C */}
          <line x1="90" y1="32" x2="112" y2="32" stroke="#dc2626" strokeWidth="2" />
          <rect x="112" y="24" width="38" height="16" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
          <text x="131" y="52" textAnchor="middle" fontSize="8.5" fontWeight="bold">R=10kΩ</text>
          <line x1="150" y1="32" x2="180" y2="32" stroke="#1e293b" strokeWidth="2" />
          <circle cx="165" cy="32" r="3.5" fill="#111827" />
          <line x1="180" y1="20" x2="180" y2="44" stroke="#0284c7" strokeWidth="2.4" />
          <line x1="188" y1="20" x2="188" y2="44" stroke="#0284c7" strokeWidth="2.4" />
          <text x="184" y="56" textAnchor="middle" fontSize="8.5" fontWeight="bold">C=4µF</text>
          <line x1="188" y1="32" x2="236" y2="32" stroke="#d97706" strokeWidth="2" />

          {/* Dây tới CH1, Mass chung, CH2 */}
          <line x1="102" y1="32" x2="102" y2="12" stroke="#dc2626" strokeWidth="1.6" />
          <line x1="102" y1="12" x2="236" y2="12" stroke="#dc2626" strokeWidth="1.6" />
          <text x="218" y="10" textAnchor="middle" fontSize="8" fill="#dc2626">CH1(X)</text>
          <text x="218" y="29" textAnchor="middle" fontSize="8" fill="#b45309">CH2(Y)</text>
          <line x1="165" y1="35" x2="165" y2="66" stroke="#111827" strokeWidth="1.6" />
          <line x1="165" y1="66" x2="236" y2="66" stroke="#111827" strokeWidth="1.6" />
          <text x="202" y="63" textAnchor="middle" fontSize="7.5" fontWeight="bold">2 Mass đen</text>

          {/* EZ FG-7002C -> Ngõ Z chốt 31 */}
          <rect x="6" y="78" width="124" height="40" rx="4" fill="#f8fafc" stroke="#16a34a" strokeWidth="1.5" />
          <text x="68" y="96" textAnchor="middle" fontSize="9" fontWeight="bold">EZ FG-7002C (F)</text>
          <text x="68" y="110" textAnchor="middle" fontSize="8" fill="#15803d">Xung ngắt tia</text>
          <line x1="130" y1="98" x2="236" y2="98" stroke="#16a34a" strokeWidth="2" />
          <text x="183" y="93" textAnchor="middle" fontSize="8" fill="#15803d">Ngõ Z (Chốt 31)</text>

          {/* OS-5030 */}
          <rect x="236" y="8" width="138" height="110" rx="5" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.6" />
          <text x="305" y="26" textAnchor="middle" fontSize="9.5" fontWeight="bold">OS-5030 (X–Y + Z)</text>
          <circle cx="305" cy="68" r="24" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="305" cy="68" r="16" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeDasharray="10 8" />
          <text x="305" y="109" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0284c7">F = N·f_đo ⇒ 74,49 Hz</text>
        </svg>
        <p className="mt-1 text-[10px] leading-snug text-slate-700">
          <strong>Tại sao mắc vậy?</strong> R (10 kΩ) nối tiếp C (4 µF) để <em>u</em><sub>R</sub> và <em>u</em><sub>C</sub> vuông pha 90° tạo đường tròn trên X–Y. <strong>Bắt buộc kẹp cả 2 kẹp đen (Mass CH1 &amp; CH2) vào nút giữa R–C</strong> để không gây ngắn mạch linh kiện; xung từ EZ FG-7002C đưa vào chốt 31 (ngõ Z) điều biến lưới G ngắt đường tròn thành N vệt sáng đứng yên.
        </p>
      </div>
    </div>
  );
}

export default function Lab06({ onOpenStudy, onLabContextChange }) {
  const simData = lab06SimFallback;

  const [expMode, setExpMode] = useState('z_blanking'); // 'probe_adj' | 'yt_sweep' | 'lissajous' | 'z_blanking'
  const [powerOn, setPowerOn] = useState(true);
  const [calMode, setCalMode] = useState('CAL'); // 'CAL' | 'VAR'
  const [lissRatio, setLissRatio] = useState('1/1');
  const [zDots, setZDots] = useState(1);
  const [genFreq, setGenFreq] = useState(74.84);
  const [fault, setFault] = useState('normal');
  const [activeControlId, setActiveControlId] = useState('osc_probe_pwr');

  const [wires, setWires] = useState(() => buildStandardWiresForMode('z_blanking'));
  const isZConnected = wires.some((w) => w.from === 'osc_z' || w.to === 'osc_z');

  const handleToggleZWire = () => {
    setWires((prev) => {
      const hasZ = prev.some((w) => w.from === 'osc_z' || w.to === 'osc_z');
      if (hasZ) {
        return prev.filter((w) => w.from !== 'osc_z' && w.to !== 'osc_z');
      }
      return [
        ...prev,
        {
          id: 'w_z6',
          from: 'fg_out',
          to: 'osc_z',
          color: '#0ea5e9',
          role: 'EZ FG-7002C OUTPUT → Chốt 31 ngõ Z mặt sau (EXT BLANKING)',
        },
      ];
    });
    setActiveControlId('osc_probe_pwr');
  };
  const [selectedTerminal, setSelectedTerminal] = useState(null);
  const [showWires, setShowWires] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [activeCamera, setActiveCamera] = useState(CAMERA_PRESETS[0]);

  const [leftOpen, setLeftOpen] = useState(true);
  const [hudTab, setHudTab] = useState('controls'); // 'controls' | 'diagrams' | 'table2' | 'table3' | 'table4ab' | 'practice'
  const [recordedRows, setRecordedRows] = useState([]);
  const [panelCtrl, setPanelCtrl] = useState({
    inten: 0.85,
    focus: 0.9,
    traceRot: 0,
    posX: 0,
    posY: 0,
    mode: 'CH1',
    voltsDiv: 0.5,
    timeDiv: 'X-Y',
    coupling: 'AC',
    trigSource: 'CH1',
    trigLevel: 0,
    slope: '+',
    fgAmpl: 8.0,
    fgAtt20: false,
    fgRange: '100',
    fgWave: '⊓',
    fgCounter: 'INT',
    fgTtlMode: 'TTL',
    fgRate: 5,
    fgOffset: 0,
    fgSweep: false,
    sfModOn: false,
    sfDial: 7.5,
    sfMult: '10',
    sfWave: 'Sin',
    sfAmp: 0.76,
    sfAmpGain: 1.0,
    sfPower: true,
  });

  const handleInspectControl = (ctrlId) => {
    setActiveControlId(ctrlId);
    setHudTab('controls');
  };

  const handleApplyQuickPreset = (presetId) => {
    setPowerOn(true);
    setFault('normal');
    setExpMode(presetId);
    setWires(buildStandardWiresForMode(presetId));
    setSelectedTerminal(null);
    if (presetId === 'yt_sweep') {
      setCalMode('CAL');
      setGenFreq(75.95);
      setActiveControlId('osc_time');
      setPanelCtrl((prev) => ({
        ...prev,
        inten: 0.85,
        focus: 0.92,
        posX: 0,
        posY: 0,
        mode: 'CH1',
        coupling: 'AC',
        voltsDiv: 0.5,
        timeDiv: '2m',
        trigSource: 'CH1',
        slope: '+',
        sfWave: 'Sin',
        sfAmp: 0.76,
        sfPower: true,
      }));
    } else if (presetId === 'lissajous') {
      setCalMode('CAL');
      setLissRatio('1/1');
      setGenFreq(75.32);
      setActiveControlId('fg_freq');
      setPanelCtrl((prev) => ({
        ...prev,
        inten: 0.85,
        focus: 0.92,
        posX: 0,
        posY: 0,
        mode: 'DUAL',
        coupling: 'AC',
        voltsDiv: 0.5,
        timeDiv: 'X-Y',
        fgWave: 'Sin',
        fgRange: '100',
        fgCounter: 'INT',
        fgSweep: false,
        fgAtt20: false,
        fgAmpl: 6.0,
        sfWave: 'Sin',
        sfPower: true,
      }));
    } else {
      setCalMode('CAL');
      setZDots(1);
      setGenFreq(74.84);
      setActiveControlId('osc_probe_pwr');
      setPanelCtrl((prev) => ({
        ...prev,
        inten: 0.75,
        focus: 0.92,
        posX: 0,
        posY: 0,
        mode: 'DUAL',
        coupling: 'AC',
        voltsDiv: 0.5,
        timeDiv: 'X-Y',
        fgWave: '⊓',
        fgRange: '100',
        fgCounter: 'INT',
        fgSweep: false,
        fgAtt20: false,
        fgAmpl: 8.5,
        sfWave: 'Sin',
        sfAmp: 0.76,
        sfPower: true,
      }));
    }
  };

  const handleSelectMode = (mode) => {
    setExpMode(mode);
    setWires(buildStandardWiresForMode(mode));
    setSelectedTerminal(null);
    if (mode === 'probe_adj') {
      setGenFreq(1000.0);
      setHudTab('table2');
    } else if (mode === 'yt_sweep') {
      setGenFreq(calMode === 'VAR' ? 86.46 : 75.95);
      setHudTab('table3');
    } else if (mode === 'lissajous') {
      const r = LISSAJOUS_RATIOS.find((item) => item.id === lissRatio) || LISSAJOUS_RATIOS[0];
      setGenFreq(r.fGen);
      setHudTab('table4ab');
    } else {
      const row = simData.datasets.table4b_zblank.rows[zDots - 1] || simData.datasets.table4b_zblank.rows[0];
      setGenFreq(row.F_mean);
      setHudTab('table4ab');
    }
  };

  const handleSelectLissRatio = (id) => {
    setLissRatio(id);
    const r = LISSAJOUS_RATIOS.find((item) => item.id === id);
    if (r) setGenFreq(r.fGen);
  };

  const handleSelectZDots = (n) => {
    setZDots(n);
    const row = simData.datasets.table4b_zblank.rows[n - 1];
    if (row) setGenFreq(row.F_mean);
  };

  const handleTerminalClick = (terminalId) => {
    if (!selectedTerminal) {
      setSelectedTerminal(terminalId);
      return;
    }
    if (selectedTerminal === terminalId) {
      setSelectedTerminal(null);
      return;
    }
    const idx = wires.findIndex(
      (w) =>
        (w.from === selectedTerminal && w.to === terminalId) ||
        (w.from === terminalId && w.to === selectedTerminal)
    );
    if (idx >= 0) {
      setWires((prev) => prev.filter((_, i) => i !== idx));
    } else {
      const term = LAB06_TERMINALS.find((t) => t.terminalId === selectedTerminal);
      setWires((prev) => [
        ...prev,
        { id: `w_u_${Date.now()}`, from: selectedTerminal, to: terminalId, color: term?.color || '#38bdf8', role: 'Dây nối tay' },
      ]);
    }
    setSelectedTerminal(null);
  };

  const measuredFreq = useMemo(() => {
    if (!powerOn) return 0;
    if (expMode === 'probe_adj') return 1000.0;
    if (expMode === 'yt_sweep') return calMode === 'VAR' || fault === 'var_unlocked' ? 86.46 : 75.95;
    if (expMode === 'lissajous') {
      const r = LISSAJOUS_RATIOS.find((item) => item.id === lissRatio) || LISSAJOUS_RATIOS[0];
      return (genFreq * r.ny) / r.nx;
    }
    return genFreq / Math.max(1, zDots);
  }, [powerOn, expMode, calMode, fault, lissRatio, genFreq, zDots]);

  const handleRecordSample = () => {
    const modeLabel =
      expMode === 'probe_adj' ? 'PROBE' : expMode === 'yt_sweep' ? `Y−t (${calMode})` : expMode === 'lissajous' ? `Liss ${lissRatio}` : `Z (N=${zDots})`;
    setRecordedRows((prev) => [
      { stt: prev.length + 1, mode: modeLabel, fGen: genFreq.toFixed(2), fMeas: measuredFreq.toFixed(2) },
      ...prev,
    ]);
    setHudTab('practice');
  };

  useEffect(() => {
    if (onLabContextChange) {
      onLabContextChange({ labId: 'lab_06', expMode, calMode, lissRatio, zDots, genFreq, measuredFreq, fault });
    }
  }, [expMode, calMode, lissRatio, zDots, genFreq, measuredFreq, fault, onLabContextChange]);

  const terminalMap = useMemo(() => {
    const m = {};
    LAB06_TERMINALS.forEach((t) => {
      m[t.terminalId] = t;
    });
    return m;
  }, []);

  const zChartPoints = useMemo(
    () => simData.datasets.table4b_zblank.rows.map((r) => ({ x: r.N, y: r.F_mean })),
    [simData]
  );

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-slate-950 text-slate-100">
      {/* Thanh công cụ trên cùng */}
      <div className="z-30 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/95 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'probe_adj', label: 'SĐ1: PROBE (αₓ)' },
            { id: 'yt_sweep', label: 'SĐ2: Quét Y−t' },
            { id: 'lissajous', label: 'SĐ3: Lissajous X–Y' },
            { id: 'z_blanking', label: 'SĐ4: Đếm vết chốt Z' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleSelectMode(m.id)}
              className={`cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                expMode === m.id ? 'bg-sky-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1 rounded-lg bg-slate-800/90 px-2 py-1">
            <Camera className="h-3.5 w-3.5 text-sky-400" />
            <select
              aria-label="Chọn góc máy ảnh 3D"
              value={activeCamera.id}
              onChange={(e) => {
                const f = CAMERA_PRESETS.find((c) => c.id === e.target.value);
                if (f) setActiveCamera(f);
              }}
              className="cursor-pointer bg-transparent text-xs font-medium text-slate-200 focus:outline-none"
            >
              {CAMERA_PRESETS.map((c) => (
                <option key={c.id} value={c.id} className="bg-slate-900 text-slate-100">
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setShowWires((v) => !v)}
            className={`cursor-pointer flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
              showWires ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <Cable className="h-3.5 w-3.5" /> Dây nối
          </button>

          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            className={`cursor-pointer flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
              showLabels ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <Tag className="h-3.5 w-3.5" /> Nhãn 3D
          </button>

          <button
            type="button"
            onClick={() => onOpenStudy && onOpenStudy('eight')}
            className="cursor-pointer flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-500"
          >
            <BookOpenCheck className="h-3.5 w-3.5" /> Hướng dẫn &amp; PDF
          </button>
          <button
            type="button"
            onClick={() => onOpenStudy && onOpenStudy('report')}
            className="cursor-pointer flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
          >
            <FileText className="h-3.5 w-3.5" /> Báo cáo
          </button>
          <button
            type="button"
            onClick={() => onOpenStudy && onOpenStudy('oral')}
            className="cursor-pointer flex items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-amber-500"
          >
            <MessageSquareQuote className="h-3.5 w-3.5" /> Vấn đáp HUS
          </button>
        </div>
      </div>

      {/* Khu vực chính */}
      <div className="relative flex flex-1 flex-col overflow-hidden lg:flex-row">
        <div className="relative flex-1 min-h-[360px]">
          <Canvas shadows camera={{ position: activeCamera.position, fov: 42 }}>
            <color attach="background" args={['#0b1120']} />
            <ambientLight intensity={0.64} />
            <directionalLight position={[4, 7, 5]} intensity={1.15} castShadow />
            <pointLight position={[-3, 3, 2]} intensity={0.45} color="#38bdf8" />

            <LabBench
              cameraPosition={activeCamera.position}
              cameraTarget={activeCamera.target}
              benchWidth={7.4}
              benchDepth={3.6}
            >
              <EzFgAndSfStack3D
                powerOn={powerOn}
                genFreq={genFreq}
                onChangeFreq={setGenFreq}
                onTogglePower={() => setPowerOn((v) => !v)}
                onInspectControl={handleInspectControl}
                showLabels={showLabels}
              />
              <SteRcBoard3D showLabels={showLabels} />
              <Os5030Oscilloscope3D
                expMode={expMode}
                powerOn={powerOn}
                calMode={calMode}
                lissRatio={lissRatio}
                zDots={zDots}
                fault={fault}
                panelCtrl={panelCtrl}
                zConnected={isZConnected}
                onToggleZWire={handleToggleZWire}
                onInspectControl={handleInspectControl}
                onTogglePower={() => setPowerOn((v) => !v)}
                showLabels={showLabels}
              />

              {LAB06_TERMINALS.map((term) => {
                const isConnected = wires.some((w) => w.from === term.terminalId || w.to === term.terminalId);
                return (
                  <TerminalNode
                    key={term.terminalId}
                    terminalId={term.terminalId}
                    label={term.label}
                    color={term.color}
                    polarity={term.polarity}
                    position={term.position}
                    isSelected={selectedTerminal === term.terminalId}
                    isConnected={isConnected}
                    showLabel={showLabels}
                    onSelect={handleTerminalClick}
                  />
                );
              })}

              {showWires &&
                wires.map((w) => {
                  const start = terminalMap[w.from];
                  const end = terminalMap[w.to];
                  if (!start || !end) return null;
                  return (
                    <DetailedWire3D
                      key={w.id}
                      fromPos={start.position}
                      toPos={end.position}
                      fromNormal={start.normal || [0, 1, 0]}
                      toNormal={end.normal || [0, 1, 0]}
                      fromLabel={start.label}
                      toLabel={end.label}
                      color={w.color}
                      role={w.role}
                      avoidZones={LAB06_AVOID_ZONES}
                    />
                  );
                })}
            </LabBench>
          </Canvas>

          {/* Bảng điều khiển nổi góc trái */}
          <div className="absolute left-3 top-3 z-20 w-[265px] rounded-xl border border-slate-700/80 bg-slate-900/92 shadow-xl backdrop-blur">
            <button
              type="button"
              onClick={() => setLeftOpen((v) => !v)}
              className="cursor-pointer flex w-full items-center justify-between px-3 py-2 text-xs font-bold text-sky-300"
            >
              <span className="flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5" /> Điều khiển OS-5030 &amp; FG
              </span>
              {leftOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {leftOpen && (
              <div className="space-y-2.5 border-t border-slate-800 px-3 py-2.5 text-xs">
                <button
                  type="button"
                  onClick={() => setPowerOn((v) => !v)}
                  className={`cursor-pointer flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 font-bold ${
                    powerOn ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  <Power className="h-3.5 w-3.5" /> {powerOn ? 'Nguồn thiết bị: BẬT' : 'Nguồn thiết bị: TẮT'}
                </button>

                {expMode === 'yt_sweep' && (
                  <div className="grid grid-cols-2 gap-1.5">
                    {['CAL', 'VAR'].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setCalMode(m);
                          setGenFreq(m === 'VAR' ? 86.46 : 75.95);
                        }}
                        className={`cursor-pointer rounded-lg py-1.5 font-bold ${
                          calMode === m ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        Chế độ {m}
                      </button>
                    ))}
                  </div>
                )}

                {expMode === 'lissajous' && (
                  <div>
                    <div className="mb-1 text-[11px] font-semibold text-slate-300">Tỷ số Lissajous (nᵧ/nₓ):</div>
                    <div className="grid grid-cols-2 gap-1">
                      {LISSAJOUS_RATIOS.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => handleSelectLissRatio(r.id)}
                          className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-bold ${
                            lissRatio === r.id ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {r.id}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {expMode === 'z_blanking' && (
                  <div>
                    <div className="mb-1 flex justify-between text-[11px]">
                      <span className="text-slate-300">Số vết đứng yên (N):</span>
                      <span className="font-mono font-bold text-emerald-300">N = {zDots}</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => handleSelectZDots(n)}
                          className={`cursor-pointer rounded-md py-1 font-bold ${
                            zDots === n ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                    <AlertOctagon className="h-3.5 w-3.5" /> Tình huống / Sự cố:
                  </label>
                  <select
                    value={fault}
                    onChange={(e) => setFault(e.target.value)}
                    className="w-full cursor-pointer rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-[11px] text-slate-200"
                  >
                    {simData.faultModes.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={handleRecordSample}
                    className="cursor-pointer flex flex-1 items-center justify-center gap-1 rounded-lg bg-amber-500 py-1.5 font-bold text-slate-950 hover:bg-amber-400"
                  >
                    <Zap className="h-3.5 w-3.5" /> Ghi điểm đo
                  </button>
                  <button
                    type="button"
                    onClick={() => setWires(buildStandardWiresForMode(expMode))}
                    className="cursor-pointer rounded-lg bg-slate-800 px-2 py-1.5 text-slate-300 hover:bg-slate-700"
                    title="Khôi phục sơ đồ dây chuẩn"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="pointer-events-none absolute bottom-2 left-3 right-3 z-10 flex items-center justify-between rounded-lg bg-slate-950/85 px-3 py-1.5 text-[11px] text-slate-200 ring-1 ring-slate-800">
            <span className="flex items-center gap-1.5 truncate">
              <Info className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              {DEVICE_CONTROLS_GUIDE[activeControlId]
                ? `[${DEVICE_CONTROLS_GUIDE[activeControlId].device}] ${DEVICE_CONTROLS_GUIDE[activeControlId].name}`
                : 'Click nút/núm trên 3D để xem chức năng vấn đáp'}
            </span>
            <span className="ml-2 shrink-0 font-mono text-[10px] text-slate-400">
              {selectedTerminal ? `Đang nối từ: ${selectedTerminal}` : 'Click 2 chốt để nối/gỡ dây'}
            </span>
          </div>
        </div>

        {/* Cột phải: HUD 2D CRT + Đồng hồ số + 5 Tab (Sơ đồ & Nút máy, Bảng 2, Bảng 3, Bảng 4A-4B, Đo 3D) */}
        <aside className="flex w-full flex-col gap-2.5 overflow-y-auto border-t border-slate-800 bg-slate-900/95 p-3 lg:w-[455px] lg:border-l lg:border-t-0">
          <div className="grid grid-cols-2 gap-2">
            <DigitalMeterHUD
              label="EZ FG-7002C (LED xanh)"
              value={powerOn ? genFreq.toFixed(2) : '0.00'}
              unit="Hz"
              accent="emerald"
            />
            <DigitalMeterHUD
              label={
                <span>
                  Tần số đo <em>f</em><sub>đo</sub>
                </span>
              }
              value={measuredFreq.toFixed(2)}
              unit="Hz"
              accent="sky"
            />
          </div>

          <Scope2DHud
            expMode={expMode}
            powerOn={powerOn}
            calMode={calMode}
            lissRatio={lissRatio}
            zDots={zDots}
            fault={fault}
            panelCtrl={panelCtrl}
            zConnected={isZConnected}
          />

          <div className="flex flex-wrap items-center gap-1">
            {[
              { id: 'controls', label: 'Bảng nút máy' },
              { id: 'diagrams', label: 'Sơ đồ 2D' },
              { id: 'table2', label: 'Bảng 2 (αₓ)' },
              { id: 'table3', label: 'Bảng 3 (Y−t)' },
              { id: 'table4ab', label: 'Bảng 4A–4B' },
              { id: 'practice', label: `Đo 3D (${recordedRows.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setHudTab(t.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-2 py-1 text-[11px] font-bold transition ${
                  hudTab === t.id ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {hudTab === 'controls' && (
            <DeviceControlsRightPanel
              powerOn={powerOn}
              onTogglePower={() => setPowerOn((v) => !v)}
              expMode={expMode}
              onSelectMode={handleSelectMode}
              onApplyPreset={handleApplyQuickPreset}
              calMode={calMode}
              onChangeCalMode={(m) => {
                setCalMode(m);
                if (expMode === 'yt_sweep') setGenFreq(m === 'VAR' ? 86.46 : 75.95);
              }}
              genFreq={genFreq}
              onChangeFreq={setGenFreq}
              lissRatio={lissRatio}
              onSelectLissRatio={handleSelectLissRatio}
              zDots={zDots}
              onSelectZDots={handleSelectZDots}
              panelCtrl={panelCtrl}
              onUpdatePanelCtrl={setPanelCtrl}
              activeControlId={activeControlId}
              onSelectControl={setActiveControlId}
              zConnected={isZConnected}
              onToggleZWire={handleToggleZWire}
            />
          )}

          {hudTab === 'diagrams' && (
            <ExamCircuits2DPanel activeControlId={activeControlId} onSelectControl={setActiveControlId} />
          )}

          {hudTab === 'table2' && (
            <div className="space-y-2 text-[11px]">
              <div className="rounded-lg bg-slate-950/80 p-2 text-slate-300">
                Xung chuẩn <code>PROBE</code> 1 kHz (<em>T</em> = 1 ms) ⇒{' '}
                <strong><em>α</em><sub>x</sub> = 0,9259 ≈ 0,926</strong> (thang 50 µs/vạch vượt khổ 10 vạch CRT).
              </div>
              <DataTable
                columns={[
                  { key: 'K', label: 'K (TIME/DIV)' },
                  { key: 'n_lt', label: 'n_lt' },
                  { key: 'n_x', label: 'n_x đo' },
                  { key: 'alpha', label: 'αₓ' },
                ]}
                rows={simData.datasets.table2_cal.rows}
              />
            </div>
          )}

          {hudTab === 'table3' && (
            <div className="space-y-2 text-[11px]">
              <div className="rounded-lg bg-slate-950/80 p-2 text-slate-300">
                <strong><em>U</em><sub>0</sub> = 0,758 ± 0,003 V</strong> •{' '}
                <strong><em>f</em><sub>CAL, trực tiếp</sub> = 75,95 Hz</strong> (đối chiếu nhân <em>α</em><sub>x</sub>: 82,03 Hz) •{' '}
                <em>f</em><sub>VAR</sub> = 86,46 Hz
              </div>
              <DataTable
                columns={[
                  { key: 'trial', label: 'Lần' },
                  { key: 'U0_V', label: 'U₀ (V)' },
                  { key: 'T_var_s', label: 'T_VAR (s)' },
                  { key: 'f_var_Hz', label: 'f_VAR (Hz)' },
                  { key: 'T_cal_s', label: 'T_CAL (s)' },
                  { key: 'f_cal_Hz', label: 'f_CAL (Hz)' },
                ]}
                rows={simData.datasets.table3_yt.rows}
              />
            </div>
          )}

          {hudTab === 'table4ab' && (
            <div className="space-y-2.5 text-[11px]">
              <div className="rounded-lg border border-sky-500/35 bg-slate-950/90 p-2">
                <div className="mb-1 font-bold text-sky-300">
                  Bảng 4A — Phương pháp Lissajous (<em>f</em><sub>tb</sub> = 74,15 ± 1,92 Hz)
                </div>
                <DataTable
                  columns={[
                    { key: 'ratio', label: 'nᵧ/nₓ' },
                    { key: 'f_gen_Hz', label: 'f máy phát (Hz)' },
                    { key: 'f_meas_Hz', label: 'f đo (Hz)' },
                  ]}
                  rows={simData.datasets.table4a_lissajous.rows}
                />
              </div>

              <div className="rounded-lg border border-emerald-500/35 bg-slate-950/90 p-2">
                <div className="mb-1 font-bold text-emerald-300">
                  Bảng 4B — Phương pháp đếm vết chốt Z (<em>f</em><sub>Z</sub> = 74,49 ± 0,41 Hz)
                </div>
                <DataTable
                  columns={[
                    { key: 'N', label: 'N' },
                    { key: 'F1', label: 'F₁' },
                    { key: 'F2', label: 'F₂' },
                    { key: 'F3', label: 'F₃' },
                    { key: 'F_mean', label: 'F_tb (Hz)' },
                    { key: 'f_meas', label: 'f đo (Hz)' },
                  ]}
                  rows={simData.datasets.table4b_zblank.rows}
                />
              </div>

              <ExperimentChart
                title="Hồi quy tuyến tính F(N) = 73,883·N + 1,500 (R² = 0,99989)"
                xLabel="Số vết N"
                yLabel="F (Hz)"
                data={zChartPoints}
                lineColor="#4ade80"
              />
            </div>
          )}

          {hudTab === 'practice' && (
            <div className="space-y-2">
              {recordedRows.length === 0 ? (
                <p className="rounded-lg bg-slate-950/80 p-3 text-center text-xs text-slate-400">
                  Chưa có điểm đo tự ghi. Nhấn <strong>Ghi điểm đo</strong> trên bảng điều khiển 3D để lưu.
                </p>
              ) : (
                <DataTable
                  columns={[
                    { key: 'stt', label: '#' },
                    { key: 'mode', label: 'Chế độ' },
                    { key: 'fGen', label: 'f phát (Hz)' },
                    { key: 'fMeas', label: 'f đo (Hz)' },
                  ]}
                  rows={recordedRows}
                />
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
