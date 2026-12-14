import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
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
  FileText,
  MessageSquareQuote,
  Power,
  RotateCcw,
  Sliders,
  Tag,
} from 'lucide-react';
import lab03SimFallback from '../../specs/lab_03_sim.json';
import LabBench from '../components/shared3d/LabBench.jsx';
import TerminalNode from '../components/shared3d/TerminalNode.jsx';
import Wire3D from '../components/shared3d/Wire3D.jsx';
import RotaryKnob3D from '../components/shared3d/RotaryKnob3D.jsx';
import AnalogMeterHUD from '../components/hud/AnalogMeterHUD.jsx';
import DigitalMeterHUD from '../components/hud/DigitalMeterHUD.jsx';
import DataTable from '../components/hud/DataTable.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

const E_OVER_M_REF = 1.7588e11;
const C_B_HELMHOLTZ = 4.2945e-3; // T/A (N = 320, R = 0.067 m)
const PLATE_GAP_M = 0.055; // d = 5,5 cm

// 18 chốt cắm bám sát ảnh bàn thí nghiệm thực tế Bài 3:
// - Trái (trên y=0.56): Nguồn cao thế LEYBOLD 521 70 (U_A gia tốc + 6,3 V đốt tim)
// - Trái (dưới y=0.00): Nguồn cao thế LEYBOLD 521 70 (U_p bản tụ lệch điện trường)
// - Giữa: Ống Thomson + hộp cổ ống xám bên phải + cặp cuộn Helmholtz (555 604 • 320 • 2A)
// - Phải: Nguồn DC hạ áp LEYBOLD 2 màn LED xanh dương (V trên, A dưới)
const LAB03_TERMINALS = [
  // Nguồn cao thế TRÊN (U_A — LEYBOLD 521 70, y = 0.56)
  { terminalId: 'ua_heat1', deviceId: 'hv_ua', label: 'U_A: 6,3V~ (vàng)', polarity: '~', color: '#eab308', position: [-3.08, 0.87, 0.03] },
  { terminalId: 'ua_neg', deviceId: 'hv_ua', label: 'U_A: ⏚ / Catốt (−)', polarity: '-', color: '#1e293b', position: [-3.08, 0.77, 0.03] },
  { terminalId: 'ua_mid', deviceId: 'hv_ua', label: 'U_A: Chốt giữa 0/±5kV', polarity: '0', color: '#dc2626', position: [-2.70, 0.76, 0.04] },
  { terminalId: 'ua_gnd', deviceId: 'hv_ua', label: 'U_A: Mát 0 (xanh)', polarity: '0', color: '#2563eb', position: [-2.70, 0.65, 0.03] },
  { terminalId: 'ua_pos', deviceId: 'hv_ua', label: 'U_A: Cao thế (+)', polarity: '+', color: '#dc2626', position: [-2.44, 0.65, 0.03] },

  // Nguồn cao thế DƯỚI (U_p — LEYBOLD 521 70, y = 0.00)
  { terminalId: 'up_mid', deviceId: 'hv_up', label: 'U_p: Chốt giữa 0/±5kV', polarity: '0', color: '#dc2626', position: [-2.70, 0.20, 0.04] },
  { terminalId: 'up_neg', deviceId: 'hv_up', label: 'U_p: Mát 0 / (−)', polarity: '-', color: '#2563eb', position: [-2.70, 0.09, 0.03] },
  { terminalId: 'up_pos', deviceId: 'hv_up', label: 'U_p: Cao thế (+)', polarity: '+', color: '#dc2626', position: [-2.44, 0.09, 0.03] },

  // Cụm ống Thomson + hộp cổ ống xám bên phải
  { terminalId: 'tube_anode', deviceId: 'thomson', label: 'Anốt (+) đỉnh cổ ống', polarity: '+', color: '#dc2626', position: [0.92, 0.96, -0.20] },
  { terminalId: 'tube_heat1', deviceId: 'thomson', label: 'Đốt tim 1 (sau cổ ống)', polarity: '~', color: '#1e293b', position: [1.34, 0.76, -0.26] },
  { terminalId: 'tube_cathode', deviceId: 'thomson', label: 'Đốt tim 2 / Catốt (−)', polarity: '-', color: '#1e293b', position: [1.34, 0.68, -0.14] },
  { terminalId: 'plate_top', deviceId: 'thomson', label: 'Bản tụ trên (+)', polarity: '+', color: '#dc2626', position: [-0.08, 1.32, -0.20] },
  { terminalId: 'plate_bot', deviceId: 'thomson', label: 'Bản tụ dưới (−)', polarity: '-', color: '#2563eb', position: [-0.08, 0.25, -0.20] },

  // Cặp cuộn Helmholtz (khối đầu nối đen 555 604 • 320 • 2A)
  { terminalId: 'coil_in', deviceId: 'helmholtz', label: 'Cuộn H trước (+)', polarity: '+', color: '#2563eb', position: [-0.14, 0.20, 0.29] },
  { terminalId: 'coil_mid_a', deviceId: 'helmholtz', label: 'Cuộn H trước (ra)', polarity: '0', color: '#2563eb', position: [-0.02, 0.20, 0.29] },
  { terminalId: 'coil_mid_b', deviceId: 'helmholtz', label: 'Cuộn H sau (vào)', polarity: '0', color: '#2563eb', position: [-0.02, 0.20, -0.55] },
  { terminalId: 'coil_out', deviceId: 'helmholtz', label: 'Cuộn H sau (−)', polarity: '-', color: '#2563eb', position: [-0.14, 0.20, -0.55] },

  // Nguồn DC hạ áp LEYBOLD bên phải (2 màn LED xanh dương, 3 chốt dưới phải)
  { terminalId: 'dc_pos', deviceId: 'dc_supply', label: 'DC (+ đỏ)', polarity: '+', color: '#dc2626', position: [2.84, 0.11, 0.08] },
  { terminalId: 'dc_neg', deviceId: 'dc_supply', label: 'DC (− xanh)', polarity: '-', color: '#2563eb', position: [3.16, 0.11, 0.08] },
];

const LAB03_AVOID_ZONES = [
  { min: [-3.28, 0, -0.82], max: [-2.12, 1.18, 0.01] }, // Tháp 2 nguồn cao áp trái
  { min: [-1.15, 0, -0.78], max: [1.30, 1.28, 0.24] },  // Cụm ống Thomson + cặp Helmholtz
  { min: [2.15, 0, -0.78], max: [3.42, 0.72, 0.06] },   // Nguồn DC hạ áp phải
];

// Đủ 10 sợi dây nối thực tế bám sát ảnh bàn lab Bài 3 (màu đỏ, xanh dương, đen)
const STANDARD_WIRES = [
  {
    id: 'w_ua_pos',
    from: 'ua_pos',
    to: 'tube_anode',
    color: '#dc2626',
    role: 'anode_hv',
    desc: 'Cọc cao thế (+) nguồn trên U_A → Chốt đỏ trên đỉnh hộp cổ ống xám (cấp áp gia tốc Anốt 4–5 kV).',
  },
  {
    id: 'w_hv_mid_link',
    from: 'ua_mid',
    to: 'up_mid',
    color: '#dc2626',
    role: 'hv_mid_link',
    desc: 'Chốt trắng trung tâm (0/±5 kV) nguồn trên U_A → Chốt trắng trung tâm nguồn dưới U_p (liên kết điểm chuẩn cao thế).',
  },
  {
    id: 'w_hv_gnd_link',
    from: 'ua_gnd',
    to: 'up_neg',
    color: '#2563eb',
    role: 'hv_gnd_link',
    desc: 'Cọc mát xanh (0/GND) nguồn trên U_A → Cọc mát xanh (0/GND) nguồn dưới U_p (nối đẳng thế mát chung 2 nguồn).',
  },
  {
    id: 'w_up_pos',
    from: 'up_pos',
    to: 'plate_top',
    color: '#dc2626',
    role: 'plate_hv',
    desc: 'Cọc cao thế (+) nguồn dưới U_p → Chốt đỏ đỉnh bầu thủy tinh (cấp áp lệch bản tụ trên).',
  },
  {
    id: 'w_up_neg',
    from: 'up_neg',
    to: 'plate_bot',
    color: '#2563eb',
    role: 'plate_gnd',
    desc: 'Cọc mát xanh (−/0) nguồn dưới U_p → Chốt đáy bầu thủy tinh (đưa bản tụ dưới về 0 V tạo điện trường E = U_p/d).',
  },
  {
    id: 'w_heater_1',
    from: 'ua_heat1',
    to: 'tube_heat1',
    color: '#1e293b',
    role: 'heater_1',
    desc: 'Cọc vàng 6,3 V~ nguồn trên → Cọc đen 1 phía sau hộp cổ ống xám (cấp dòng đốt nóng dây tóc catốt).',
  },
  {
    id: 'w_ua_neg',
    from: 'ua_neg',
    to: 'tube_cathode',
    color: '#1e293b',
    role: 'cathode_return',
    desc: 'Cọc ⏚/Catốt (−) nguồn trên → Cọc đen 2 phía sau hộp cổ ống xám (hồi tiếp đốt tim 6,3 V và đưa catốt về cực âm U_A).',
  },
  {
    id: 'w_dc_pos',
    from: 'dc_pos',
    to: 'coil_in',
    color: '#dc2626',
    role: 'helmholtz_pos',
    desc: 'Cọc đỏ (+) nguồn DC LED xanh bên phải → Cọc xanh vào cuộn Helmholtz trước (cấp dòng I tạo từ trường B).',
  },
  {
    id: 'w_coil_series',
    from: 'coil_mid_a',
    to: 'coil_mid_b',
    color: '#2563eb',
    role: 'coil_series',
    desc: 'Dây xanh cầu nối tiếp từ cuộn Helmholtz trước sang cuộn Helmholtz sau (cùng chiều quấn để cộng từ trường đều).',
  },
  {
    id: 'w_dc_neg',
    from: 'dc_neg',
    to: 'coil_out',
    color: '#2563eb',
    role: 'helmholtz_neg',
    desc: 'Cọc xanh (−) nguồn DC bên phải → Cọc ra cuộn Helmholtz sau (khép kín mạch dòng một chiều 0–0,80 A).',
  },
];

const LAB03_CONTROLS_GUIDE = [
  {
    machine: 'Nguồn cao thế TRÊN — LEYBOLD 521 70 (U_A)',
    items: 'Công tắc cam POWER • Màn LED đỏ (kV) • Núm xám chỉnh mịn U_A (0–5 kV) • Cọc vàng 6,3 V~ & ⏚ (đốt tim) • Công tắc đảo cực giữa • Chốt trắng trung tâm (0/±5 kV) • 3 chốt dưới (− / 0 xanh / + đỏ).',
  },
  {
    machine: 'Nguồn cao thế DƯỚI — LEYBOLD 521 70 (U_p)',
    items: 'Cấu tạo giống máy trên; dùng cấp điện áp U_p (2–5 kV) lên hai bản tụ phẳng song song trong ống Thomson để tạo điện trường đều E = U_p / d.',
  },
  {
    machine: 'Nguồn DC hạ áp — LEYBOLD (Bên phải)',
    items: 'Nóc có khe tản nhiệt + tay xách kim loại • 2 màn LED XANH DƯƠNG chồng dọc (trên: V, dưới: A) • Đèn báo CV (xanh lá) / CC (cam) • 3 núm xám-trắng xếp dọc (U thô, U tinh, I giới hạn) • 3 chốt dưới phải: + đỏ, ⏚ vàng, − xanh dương.',
  },
  {
    machine: 'Cụm ống Thomson & Cặp Helmholtz (Giữa)',
    items: 'Hộp cổ ống xám bên phải (chốt đỏ Anốt trên đỉnh, chốt xanh lá nối đất mặt trước, 2 cọc đen đốt tim sau lưng) • Bầu thủy tinh có màn lưới cm phát quang + 2 bản tụ (chốt đỏ đỉnh & chốt đáy) • 2 cuộn Helmholtz đỏ (555 604 • 320 vòng • 2 A) mắc nối tiếp.',
  },
];

function hasWireBetween(wires, a, b) {
  return wires.some((w) => (w.from === a && w.to === b) || (w.from === b && w.to === a));
}

function formatComma(val, decimals = 2) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return '—';
  return Number(val).toFixed(decimals).replace('.', ',');
}

function computeTrajectory({ uA_kV, uP_kV, iCoil_A, coilSign, hasAnode, hasPlate, noiseOffsetCm = 0 }) {
  if (!hasAnode || uA_kV < 0.3) {
    return { pointsCm: [], yAtX: {}, clippedAtX: 0, beamVisible: false };
  }

  const uA_V = Math.max(400, uA_kV * 1000);
  // Hệ số thực nghiệm 1,05 * U_p / d phản ánh hiệu ứng rìa đo được ở Bảng 5 (~76 kV/m tại U_p = 4 kV)
  const E_eff = hasPlate ? (1.05 * uP_kV * 1000) / PLATE_GAP_M : 0;
  const B_eff = coilSign * C_B_HELMHOLTZ * iCoil_A;

  const v0 = Math.sqrt(2 * E_OVER_M_REF * uA_V);
  let x = 0; // m (gốc 0 tại mép vào màn lưới x = 0 cm, chiều dài 9 cm)
  let y = 0; // m (+ lên trên)
  let vx = v0;
  let vy = 0;

  const dt = 1.2e-11; // s
  const pointsCm = [{ x: 0, y: 0 }];
  const yAtX = {};
  let nextMarkCm = 1;
  let clippedAtX = 9.2;

  for (let step = 0; step < 320; step += 1) {
    const ax = E_OVER_M_REF * (vy * B_eff);
    const ay = E_OVER_M_REF * (E_eff - vx * B_eff);

    vx += ax * dt;
    vy += ay * dt;
    x += vx * dt;
    y += vy * dt;

    const xCm = x * 100;
    const yCm = y * 100 + (xCm >= 1 ? noiseOffsetCm * (xCm / 9) : 0);

    if (Math.abs(yCm) > 2.85) {
      clippedAtX = Math.min(9.2, xCm);
      pointsCm.push({ x: Number(clippedAtX.toFixed(3)), y: Math.sign(yCm) * 2.85 });
      break;
    }

    while (nextMarkCm <= 9 && xCm >= nextMarkCm) {
      yAtX[nextMarkCm] = Number(yCm.toFixed(2));
      nextMarkCm += 1;
    }

    if (step % 4 === 0 || xCm >= 9.0) {
      pointsCm.push({ x: Number(Math.min(9.0, xCm).toFixed(3)), y: Number(yCm.toFixed(4)) });
    }
    if (xCm >= 9.0) break;
  }

  return { pointsCm, yAtX, clippedAtX, beamVisible: true };
}

// ============================================================================
// PROCEDURAL CANVAS TEXTURES BÁM SÁT ẢNH THỰC TẾ BÀI 3
// ============================================================================

function createLeybold52170FrontTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext('2d');

  // Nền vỏ xám sáng LEYBOLD
  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(0, 0, 1024, 768);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 1004, 748);

  // Vùng cao thế xám đậm hơn ở giữa-dưới
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(46, 268, 932, 420);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 3;
  ctx.strokeRect(46, 268, 932, 420);

  // Nhãn "kV" ngay dưới cửa sổ LED đỏ
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('kV', 480, 232);

  // Vòng chia vạch quanh núm vặn xám bên phải
  const kx = 815;
  const ky = 152;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 10; i += 1) {
    const a = (-2.25 + (i / 10) * 4.5) - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(kx + Math.cos(a) * 68, ky + Math.sin(a) * 68);
    ctx.lineTo(kx + Math.cos(a) * 82, ky + Math.sin(a) * 82);
    ctx.stroke();
  }
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('0', 748, 226);
  ctx.fillText('max', 880, 226);

  // Khu vực đốt tim 6,3 V~ bên trái
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('6,3 V ~', 70, 326);
  ctx.fillText('⏚', 112, 434);

  // Sơ đồ mạch & 2 tia sét đỏ cao thế (đặc trưng LEYBOLD 521 70)
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.strokeRect(275, 310, 480, 290);
  const drawBolt = (bx, by) => {
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(bx + 8, by - 36);
    ctx.lineTo(bx - 16, by + 2);
    ctx.lineTo(bx + 2, by + 2);
    ctx.lineTo(bx - 10, by + 38);
    ctx.lineTo(bx + 20, by - 6);
    ctx.lineTo(bx + 2, by - 6);
    ctx.closePath();
    ctx.fill();
  };
  drawBolt(395, 450);
  drawBolt(635, 450);

  // Nhãn các chốt cao thế
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('0 / ±5 kV', 515, 535);
  ctx.fillText('−', 330, 668);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillText('0 / ⏚', 515, 668);
  ctx.fillStyle = '#dc2626';
  ctx.fillText('+ 10 kV', 705, 668);

  // Logo LEYBOLD góc dưới trái & mã 521 70 góc dưới phải
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('LEYBOLD', 52, 738);
  ctx.textAlign = 'right';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('521 70  •  HIGH VOLTAGE 10 kV', 972, 738);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createLeyboldDcBlueFrontTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#e2e5e9';
  ctx.fillRect(0, 0, 1024, 768);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 1004, 748);

  // Khung màn hình xanh dương kép ở giữa
  ctx.fillStyle = '#090d16';
  ctx.fillRect(280, 90, 440, 185);
  ctx.fillRect(280, 315, 440, 185);

  // Đèn báo CV / CC & nút nguồn bên trái
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('CV', 148, 355);
  ctx.fillText('CC', 148, 415);
  ctx.fillText('POWER', 88, 520);

  // Nhãn 3 núm vặn bên phải
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('U', 880, 120);
  ctx.fillText('U FINE', 880, 310);
  ctx.fillText('I LIMIT', 880, 495);

  // Nhãn 3 chốt cắm góc dưới phải (+ đỏ, ⏚ vàng, − xanh dương)
  ctx.font = 'bold 26px sans-serif';
  ctx.fillStyle = '#dc2626';
  ctx.fillText('+', 580, 725);
  ctx.fillStyle = '#a16207';
  ctx.fillText('⏚', 725, 725);
  ctx.fillStyle = '#2563eb';
  ctx.fillText('−', 870, 725);

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('LEYBOLD', 58, 725);
  ctx.font = 'bold 20px sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('DC POWER SUPPLY 0–16 V / 5 A', 58, 60);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createDcTopVentsTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d1d5db';
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = '#334155';
  for (let row = 0; row < 12; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      ctx.fillRect(36 + col * 36, 48 + row * 34, 24, 14);
      ctx.fillRect(310 + col * 36, 48 + row * 34, 24, 14);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCmGridScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 360;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d6e3da';
  ctx.fillRect(0, 0, 512, 360);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 10; i += 1) {
    const x = 16 + (i / 10) * 480;
    ctx.beginPath();
    ctx.moveTo(x, 12);
    ctx.lineTo(x, 348);
    ctx.stroke();
  }
  for (let j = 0; j <= 6; j += 1) {
    const y = 12 + (j / 6) * 336;
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(496, y);
    ctx.stroke();
  }
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(16, 180);
  ctx.lineTo(496, 180);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function HvSupplyUnit3D({
  position,
  title,
  readoutLabel,
  valueKv,
  maxKv,
  knobValue,
  onKnobChange,
  onDragStateChange,
  isPowerOn,
  hasTopHandle = false,
  terminalIds,
  selectedTerminal,
  connectedSet,
  onSelectTerminal,
  onHoverTerminal,
  showLabels,
}) {
  const frontTex = useMemo(() => createLeybold52170FrontTexture(), []);
  const ledCanvasRef = useRef(null);
  const ledTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    ledCanvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useEffect(
    () => () => {
      frontTex.dispose();
      ledTex.dispose();
    },
    [frontTex, ledTex]
  );

  useEffect(() => {
    const c = ledCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#140606';
    ctx.fillRect(0, 0, 256, 96);
    if (isPowerOn) {
      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#f87171';
      ctx.shadowBlur = 14;
      ctx.font = 'bold 68px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(valueKv.toFixed(1), 228, 72);
      ctx.shadowBlur = 0;
    } else {
      ctx.fillStyle = '#450a0a';
      ctx.font = 'bold 62px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('---', 228, 72);
    }
    ledTex.needsUpdate = true;
  }, [isPowerOn, valueKv, ledTex]);

  return (
    <group position={position}>
      {/* Thân máy LEYBOLD 521 70 màu xám sáng */}
      <mesh position={[0, 0.27, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.08, 0.54, 0.74]} />
        <meshStandardMaterial color="#d8dde4" roughness={0.44} metalness={0.12} />
      </mesh>
      {/* Quai xách đen lõm trên nóc (như ảnh thật ở máy trên) */}
      {hasTopHandle && (
        <group position={[0, 0.555, 0.04]}>
          <mesh castShadow>
            <boxGeometry args={[0.14, 0.035, 0.34]} />
            <meshStandardMaterial color="#18181b" roughness={0.55} />
          </mesh>
        </group>
      )}
      {/* Mặt bảng điều khiển in CanvasTexture 1024×768 */}
      <mesh position={[0, 0.27, 0.373]}>
        <planeGeometry args={[1.04, 0.51]} />
        <meshStandardMaterial map={frontTex} roughness={0.45} />
      </mesh>
      {/* Màn hình LED 7 đoạn đỏ live (không bị rơi chữ) */}
      <mesh position={[-0.03, 0.43, 0.378]}>
        <planeGeometry args={[0.28, 0.105]} />
        <meshBasicMaterial map={ledTex} />
      </mesh>
      {/* Công tắc nguồn cam phát sáng góc trên trái */}
      <mesh position={[-0.41, 0.43, 0.382]}>
        <boxGeometry args={[0.06, 0.085, 0.025]} />
        <meshStandardMaterial
          color={isPowerOn ? '#f97316' : '#7c2d12'}
          emissive={isPowerOn ? '#ea580c' : '#000000'}
          emissiveIntensity={isPowerOn ? 0.75 : 0}
        />
      </mesh>
      {/* Công tắc gạt đảo cực đen ở giữa trên vùng xám */}
      <mesh position={[0, 0.31, 0.386]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[0.042, 0.055, 0.032]} />
        <meshStandardMaterial color="#18181b" roughness={0.45} />
      </mesh>
      {/* Vòng sứ trắng nổi của chốt cao thế trung tâm (0/±5 kV) */}
      <mesh position={[0, 0.20, 0.384]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.046, 0.05, 0.028, 20]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>
      {/* Núm xoay chỉnh áp màu xám sáng góc trên phải (đúng ảnh thật) */}
      <RotaryKnob3D
        position={[0.32, 0.41, 0.39]}
        rotation={[Math.PI / 2, 0, 0]}
        radius={0.072}
        min={0}
        max={maxKv}
        step={0.5}
        value={knobValue}
        unit="kV"
        label={readoutLabel}
        color="#cbd5e1"
        accentColor="#1e293b"
        onChange={onKnobChange}
        onDragStateChange={onDragStateChange}
      />

      {showLabels && (
        <Html position={[0, 0.60, 0.15]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[11px] font-semibold text-amber-200 shadow">
            {title}
          </div>
        </Html>
      )}

      {/* Toàn bộ chốt cắm an toàn trên mặt máy */}
      {terminalIds.map((t) => (
        <TerminalNode
          key={t.terminalId}
          terminalId={t.terminalId}
          label={t.label}
          polarity={t.polarity}
          color={t.color}
          position={[t.position[0] - position[0], t.position[1] - position[1], t.position[2] - position[2]]}
          showLabel={showLabels}
          isSelected={selectedTerminal === t.terminalId}
          isConnected={connectedSet.has(t.terminalId)}
          isHighlighted={selectedTerminal && selectedTerminal !== t.terminalId}
          onSelect={onSelectTerminal}
          onHover={onHoverTerminal}
        />
      ))}
    </group>
  );
}

function ThomsonHelmholtzRig3D({
  trajectory,
  uA_kV,
  hasPlate,
  isPowerOn,
  selectedTerminal,
  connectedSet,
  onSelectTerminal,
  onHoverTerminal,
  showLabels,
  centerTerminals,
}) {
  const gridTex = useMemo(() => createCmGridScreenTexture(), []);
  useEffect(() => () => gridTex.dispose(), [gridTex]);

  const beamGeometry = useMemo(() => {
    if (!isPowerOn || !trajectory.beamVisible || trajectory.pointsCm.length < 2) return null;
    const pts = trajectory.pointsCm.map(
      (p) => new THREE.Vector3(0.38 - p.x * 0.10, 0.76 + p.y * 0.105, -0.20)
    );
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 44, 0.011, 8, false);
  }, [isPowerOn, trajectory]);

  useEffect(() => () => beamGeometry?.dispose(), [beamGeometry]);

  return (
    <group>
      {/* Đế nhựa trắng LEYBOLD trung tâm */}
      <mesh position={[0.10, 0.06, -0.20]} castShadow receiveShadow>
        <boxGeometry args={[2.35, 0.12, 1.08]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.35} />
      </mesh>
      {[-0.95, 1.12].map((xPos) =>
        [-0.64, 0.24].map((zPos) => (
          <mesh key={`${xPos}_${zPos}`} position={[xPos, 0.01, zPos]}>
            <cylinderGeometry args={[0.045, 0.05, 0.02, 12]} />
            <meshStandardMaterial color="#1e293b" roughness={0.7} />
          </mesh>
        ))
      )}

      {/* Trụ đứng trắng bên phải + Hộp trụ chụp cổ ống màu xám nhạt (bám sát ảnh thật) */}
      <mesh position={[0.92, 0.36, -0.20]} castShadow>
        <cylinderGeometry args={[0.06, 0.065, 0.56, 20]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.38} />
      </mesh>
      <mesh position={[0.92, 0.76, -0.20]} castShadow receiveShadow>
        <boxGeometry args={[0.82, 0.34, 0.32]} />
        <meshStandardMaterial color="#d1d5db" roughness={0.42} metalness={0.12} />
      </mesh>
      {/* Chốt xanh lá nối đất ở mặt trước hộp xám */}
      <mesh position={[0.96, 0.74, -0.035]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.032, 0.03, 14]} />
        <meshStandardMaterial color="#16a34a" roughness={0.4} />
      </mesh>
      {/* Chụp giắc đỏ cao thế đứng trên đỉnh hộp xám (Anốt +) */}
      <mesh position={[0.92, 0.96, -0.20]}>
        <cylinderGeometry args={[0.028, 0.032, 0.09, 14]} />
        <meshStandardMaterial color="#dc2626" roughness={0.35} />
      </mesh>

      {/* Cặp cuộn dây Helmholtz đối xứng (đế đen 555 604 • 320 • 2A + vành đỏ gạch + lõi đồng) */}
      {[-0.58, 0.22].map((zCoil, idx) => (
        <group key={idx} position={[-0.08, 0.72, zCoil]}>
          <mesh position={[0, -0.52, 0]} castShadow>
            <boxGeometry args={[0.38, 0.16, 0.16]} />
            <meshStandardMaterial color="#18181b" roughness={0.5} />
          </mesh>
          <mesh>
            <torusGeometry args={[0.54, 0.052, 18, 48]} />
            <meshStandardMaterial color="#991b1b" roughness={0.36} metalness={0.12} />
          </mesh>
          <mesh>
            <torusGeometry args={[0.495, 0.036, 14, 48]} />
            <meshStandardMaterial color="#b45309" roughness={0.3} metalness={0.65} />
          </mesh>
        </group>
      ))}

      {/* Bóng thủy tinh Thomson + cổ ống sang hộp xám bên phải */}
      <mesh position={[-0.08, 0.76, -0.20]}>
        <sphereGeometry args={[0.44, 32, 24]} />
        <meshPhysicalMaterial
          color="#e0f2fe"
          transparent
          opacity={0.22}
          roughness={0.08}
          metalness={0.05}
          transmission={0.65}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0.42, 0.76, -0.20]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.125, 0.36, 24]} />
        <meshPhysicalMaterial color="#e0f2fe" transparent opacity={0.32} roughness={0.1} depthWrite={false} />
      </mesh>

      {/* Màn lưới huỳnh quang kẻ ô cm thật trong bầu thủy tinh */}
      <mesh position={[-0.08, 0.76, -0.20]}>
        <planeGeometry args={[0.78, 0.52]} />
        <meshStandardMaterial map={gridTex} transparent opacity={0.86} side={THREE.DoubleSide} />
      </mesh>

      {/* Hai bản tụ phẳng song song (trên và dưới màn lưới) + trụ chốt đỏ trên đỉnh bầu */}
      <mesh position={[-0.08, 1.05, -0.20]}>
        <boxGeometry args={[0.72, 0.024, 0.20]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.65} roughness={0.28} />
      </mesh>
      <mesh position={[-0.08, 0.47, -0.20]}>
        <boxGeometry args={[0.72, 0.024, 0.20]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.65} roughness={0.28} />
      </mesh>
      <mesh position={[-0.08, 1.24, -0.20]}>
        <cylinderGeometry args={[0.026, 0.032, 0.18, 16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.35} />
      </mesh>
      <mesh position={[-0.08, 1.34, -0.20]}>
        <cylinderGeometry args={[0.03, 0.034, 0.09, 16]} />
        <meshStandardMaterial color="#dc2626" roughness={0.35} />
      </mesh>

      {/* Ánh sáng dây tóc đốt nóng màu cam vàng rực trong cổ ống thủy tinh (đúng ảnh thật!) */}
      <mesh position={[0.45, 0.76, -0.20]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive={isPowerOn ? '#f97316' : '#000000'}
          emissiveIntensity={isPowerOn ? 2.4 : 0}
        />
      </mesh>

      {/* Chùm tia điện tử xanh lá phát quang */}
      {beamGeometry && (
        <mesh geometry={beamGeometry}>
          <meshStandardMaterial
            color={hasPlate || true ? '#4ade80' : '#22c55e'}
            emissive="#22c55e"
            emissiveIntensity={uA_kV >= 2.5 ? 2.4 : 1.1}
            roughness={0.2}
          />
        </mesh>
      )}

      {/* Thước nhựa trong đặt trước mặt bàn trái (đồng bộ ảnh thật) */}
      <mesh position={[-1.45, 0.014, 1.02]} rotation={[0, -0.16, 0]}>
        <boxGeometry args={[0.92, 0.012, 0.16]} />
        <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.15} />
      </mesh>

      {showLabels && (
        <Html position={[-0.08, 1.48, -0.20]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 shadow">
            Ống Thomson &amp; Cặp Helmholtz (555 604 • 320 vòng • 2 A)
          </div>
        </Html>
      )}

      {centerTerminals.map((t) => (
        <TerminalNode
          key={t.terminalId}
          terminalId={t.terminalId}
          label={t.label}
          polarity={t.polarity}
          color={t.color}
          position={t.position}
          showLabel={showLabels}
          isSelected={selectedTerminal === t.terminalId}
          isConnected={connectedSet.has(t.terminalId)}
          isHighlighted={selectedTerminal && selectedTerminal !== t.terminalId}
          onSelect={onSelectTerminal}
          onHover={onHoverTerminal}
        />
      ))}
    </group>
  );
}

function DcPowerSupply3D({
  position,
  iCoil_A,
  onCurrentChange,
  onDragStateChange,
  isPowerOn,
  terminalIds,
  selectedTerminal,
  connectedSet,
  onSelectTerminal,
  onHoverTerminal,
  showLabels,
}) {
  const frontTex = useMemo(() => createLeyboldDcBlueFrontTexture(), []);
  const topTex = useMemo(() => createDcTopVentsTexture(), []);
  const vCanvasRef = useRef(null);
  const aCanvasRef = useRef(null);

  const vTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    vCanvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  const aTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    aCanvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useEffect(
    () => () => {
      frontTex.dispose();
      topTex.dispose();
      vTex.dispose();
      aTex.dispose();
    },
    [frontTex, topTex, vTex, aTex]
  );

  const displayVolt = Math.min(18, iCoil_A * 12.9 + 0.05);

  useEffect(() => {
    const drawBlueLed = (canvas, text, unit) => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#060c1f';
      ctx.fillRect(0, 0, 256, 96);
      if (isPowerOn) {
        ctx.fillStyle = '#38bdf8';
        ctx.shadowColor = '#0ea5e9';
        ctx.shadowBlur = 14;
        ctx.font = 'bold 62px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(text, 218, 66);
        ctx.shadowBlur = 0;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillStyle = '#93c5fd';
        ctx.fillText(unit, 246, 86);
      } else {
        ctx.fillStyle = '#1e3a5f';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('00.0', 218, 66);
      }
    };
    drawBlueLed(vCanvasRef.current, displayVolt.toFixed(1).padStart(4, '0'), 'V');
    drawBlueLed(aCanvasRef.current, iCoil_A.toFixed(2), 'A');
    vTex.needsUpdate = true;
    aTex.needsUpdate = true;
  }, [isPowerOn, displayVolt, iCoil_A, vTex, aTex]);

  return (
    <group position={position}>
      {/* Thân máy nguồn DC hạ áp LEYBOLD màu xám kem */}
      <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.62, 0.84]} />
        <meshStandardMaterial color="#d1d5db" roughness={0.44} metalness={0.14} />
      </mesh>
      {/* Nóc máy có khe tản nhiệt thật */}
      <mesh position={[0, 0.623, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.14, 0.80]} />
        <meshStandardMaterial map={topTex} roughness={0.5} />
      </mesh>
      {/* Tay xách kim loại dẹt dọc chính giữa nóc (đúng ảnh thật) */}
      <mesh position={[0, 0.655, 0]} castShadow>
        <boxGeometry args={[0.12, 0.032, 0.62]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.65} roughness={0.3} />
      </mesh>
      {/* Mặt bảng điều khiển CanvasTexture 1024×768 */}
      <mesh position={[0, 0.31, 0.423]}>
        <planeGeometry args={[1.14, 0.58]} />
        <meshStandardMaterial map={frontTex} roughness={0.45} />
      </mesh>
      {/* 2 Màn hình LED XANH DƯƠNG xếp chồng dọc (trên: V, dưới: A) */}
      <mesh position={[0.0, 0.46, 0.428]}>
        <planeGeometry args={[0.44, 0.13]} />
        <meshBasicMaterial map={vTex} />
      </mesh>
      <mesh position={[0.0, 0.29, 0.428]}>
        <planeGeometry args={[0.44, 0.13]} />
        <meshBasicMaterial map={aTex} />
      </mesh>
      {/* Đèn báo CV (xanh lá) & CC (cam) bên trái */}
      <mesh position={[-0.43, 0.34, 0.428]}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial color="#22c55e" emissive={isPowerOn ? '#16a34a' : '#000'} emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[-0.43, 0.29, 0.428]}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial color="#f97316" emissive={isPowerOn && iCoil_A > 0.05 ? '#ea580c' : '#000'} emissiveIntensity={0.8} />
      </mesh>

      {/* 3 núm xoay nhỏ xám-trắng xếp dọc bên phải (U thô, U tinh, I limit — đúng ảnh thật) */}
      {[0.47, 0.35].map((ky, idx) => (
        <mesh key={idx} position={[0.42, ky, 0.445]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.046, 0.05, 0.045, 18]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.38} />
        </mesh>
      ))}
      <RotaryKnob3D
        position={[0.42, 0.22, 0.45]}
        rotation={[Math.PI / 2, 0, 0]}
        radius={0.058}
        min={0}
        max={0.8}
        step={0.01}
        value={iCoil_A}
        unit="A"
        label="I Helmholtz"
        color="#cbd5e1"
        accentColor="#0284c7"
        onChange={onCurrentChange}
        onDragStateChange={onDragStateChange}
      />

      {/* Chốt đất màu vàng giữa 2 chốt đỏ/xanh ở góc dưới phải */}
      <mesh position={[0.25, 0.11, 0.44]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.028, 0.03, 0.04, 14]} />
        <meshStandardMaterial color="#eab308" roughness={0.35} />
      </mesh>

      {showLabels && (
        <Html position={[0, 0.76, 0.1]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[11px] font-semibold text-sky-300 shadow">
            Nguồn DC LEYBOLD (LED xanh: V trên / A dưới)
          </div>
        </Html>
      )}

      {terminalIds.map((t) => (
        <TerminalNode
          key={t.terminalId}
          terminalId={t.terminalId}
          label={t.label}
          polarity={t.polarity}
          color={t.color}
          position={[t.position[0] - position[0], t.position[1] - position[1], t.position[2] - position[2]]}
          showLabel={showLabels}
          isSelected={selectedTerminal === t.terminalId}
          isConnected={connectedSet.has(t.terminalId)}
          isHighlighted={selectedTerminal && selectedTerminal !== t.terminalId}
          onSelect={onSelectTerminal}
          onHover={onHoverTerminal}
        />
      ))}
    </group>
  );
}

function FluorescentScreen2D({ trajectory, uA_kV, uP_kV, iCoil_A, faultMode }) {
  // SVG 360x185 mapping x: [0..9 cm] -> [32..342], y: [-3..+3 cm] -> [158..22]
  const mapX = (xCm) => 32 + (xCm / 9) * 310;
  const mapY = (yCm) => 90 - (yCm / 3) * 66;

  const polylinePoints = useMemo(() => {
    if (!trajectory.beamVisible || trajectory.pointsCm.length === 0) return '';
    return trajectory.pointsCm.map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.y).toFixed(1)}`).join(' ');
  }, [trajectory]);

  const yAt6 = trajectory.yAtX[6];
  const isBalanced = Math.abs(trajectory.yAtX[7] ?? 9) <= 0.12 && uP_kV > 0.5 && iCoil_A > 0.1;

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-950 p-3">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-emerald-300">
          Màn huỳnh quang 2D (0–9 cm × ±3 cm)
        </span>
        <span
          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
            isBalanced
              ? 'bg-emerald-500/20 text-emerald-300'
              : faultMode !== 'none'
                ? 'bg-rose-500/20 text-rose-300'
                : 'bg-slate-800 text-slate-300'
          }`}
        >
          {isBalanced
            ? 'Cân bằng lọc vận tốc (y ≈ 0)'
            : yAt6 !== undefined
              ? `y(6 cm) = ${formatComma(yAt6, 2)} cm`
              : 'Tia chạm bản tụ'}
        </span>
      </div>

      <svg viewBox="0 0 364 185" className="w-full rounded-lg border border-emerald-900/60 bg-[#051a14]">
        {/* Lưới cm */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((xg) => (
          <g key={`x_${xg}`}>
            <line x1={mapX(xg)} y1={22} x2={mapX(xg)} y2={158} stroke="#114235" strokeWidth={xg === 0 ? 1.4 : 0.8} />
            <text x={mapX(xg)} y={173} textAnchor="middle" fill="#6ee7b7" fontSize="9">
              {xg}
            </text>
          </g>
        ))}
        {[-3, -2, -1, 0, 1, 2, 3].map((yg) => (
          <g key={`y_${yg}`}>
            <line
              x1={32}
              y1={mapY(yg)}
              x2={342}
              y2={mapY(yg)}
              stroke={yg === 0 ? '#10b981' : '#114235'}
              strokeWidth={yg === 0 ? 1.2 : 0.8}
              strokeDasharray={yg === 0 ? '4,3' : undefined}
            />
            <text x={24} y={mapY(yg) + 3} textAnchor="end" fill="#6ee7b7" fontSize="9">
              {yg}
            </text>
          </g>
        ))}
        <text x={352} y={93} fill="#a7f3d0" fontSize="9">x</text>
        <text x={14} y={18} fill="#a7f3d0" fontSize="9">y(cm)</text>

        {/* Vệt sáng huỳnh quang */}
        {polylinePoints && (
          <>
            <polyline fill="none" stroke="#10b981" strokeWidth="6" strokeOpacity="0.28" points={polylinePoints} />
            <polyline fill="none" stroke="#4ade80" strokeWidth="2.4" points={polylinePoints} />
          </>
        )}
      </svg>

      <div className="mt-2 grid grid-cols-5 gap-1 text-center text-[11px] text-slate-300">
        {[2, 4, 6, 8, 9].map((xk) => (
          <div key={xk} className="rounded bg-slate-900 px-1 py-1">
            <span className="block text-[10px] text-slate-400">x={xk}</span>
            <span className="font-mono font-semibold text-emerald-300">
              {trajectory.yAtX[xk] !== undefined ? `${formatComma(trajectory.yAtX[xk], 2)}` : '—'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Lab03({
  labMeta,
  labSpec,
  mobilePanel = '3d',
  onOpenStudy,
  onLabContextChange,
}) {
  const spec = labSpec || lab03SimFallback;
  const cameraPresets = spec.apparatus?.cameraPresets || [];
  const dp = spec.dataProcessing || {};

  const [isPowerOn, setIsPowerOn] = useState(true);
  const [uA_kV, setUA_kV] = useState(4.0);
  const [uP_kV, setUP_kV] = useState(4.0);
  const [iCoil_A, setICoil_A] = useState(0.0);
  const [wires, setWires] = useState(STANDARD_WIRES);
  const [selectedTerminal, setSelectedTerminal] = useState(null);
  const [selectedWireId, setSelectedWireId] = useState(null);
  const [hoveredTerminal, setHoveredTerminal] = useState(null);
  const [activePreset, setActivePreset] = useState(cameraPresets[0] || null);
  const [showLabels, setShowLabels] = useState(false);
  const [noiseEnabled, setNoiseEnabled] = useState(false);
  const [faultMode, setFaultMode] = useState('none');
  const [isDraggingControl, setIsDraggingControl] = useState(false);
  const [hudSubTab, setHudSubTab] = useState('electric'); // electric | magnetic | velocity | practice
  const [practiceRows, setPracticeRows] = useState([
    {
      id: 'p1',
      mode: 'Điện trường',
      ua: '4,0',
      up: '4,0',
      iCoil: '0,00',
      y6: '1,70',
      note: 'Số đo chuẩn Bảng 2',
    },
  ]);
  const [controlsOpen, setControlsOpen] = useState(true);

  // Kiểm tra đấu dây thực tế
  const hasAnode =
    hasWireBetween(wires, 'ua_pos', 'tube_anode') && hasWireBetween(wires, 'ua_neg', 'tube_cathode');
  const hasPlate =
    faultMode !== 'plate_disconnected' &&
    hasWireBetween(wires, 'up_pos', 'plate_top') &&
    hasWireBetween(wires, 'up_neg', 'plate_bot');
  const coilNormal =
    hasWireBetween(wires, 'dc_pos', 'coil_in') && hasWireBetween(wires, 'dc_neg', 'coil_out');
  const coilSwapped =
    hasWireBetween(wires, 'dc_pos', 'coil_out') && hasWireBetween(wires, 'dc_neg', 'coil_in');
  const rawCoilSign = coilNormal ? 1 : coilSwapped ? -1 : 0;
  const coilSign = faultMode === 'coil_reversed' ? -rawCoilSign : rawCoilSign;

  const effectiveUa = faultMode === 'ua_low' ? Math.min(uA_kV, 1.4) : uA_kV;
  const noiseOffsetCm = useMemo(
    () => (noiseEnabled ? (((Math.round((uP_kV + iCoil_A * 10) * 13) % 7) - 3) * 0.015) : 0),
    [noiseEnabled, uP_kV, iCoil_A]
  );

  const trajectory = useMemo(
    () =>
      computeTrajectory({
        uA_kV: effectiveUa,
        uP_kV,
        iCoil_A,
        coilSign,
        hasAnode: isPowerOn && hasAnode,
        hasPlate: isPowerOn && hasPlate,
        noiseOffsetCm,
      }),
    [effectiveUa, uP_kV, iCoil_A, coilSign, isPowerOn, hasAnode, hasPlate, noiseOffsetCm]
  );

  const bMilliTesla = Math.abs(coilSign) * C_B_HELMHOLTZ * iCoil_A * 1000;

  useEffect(() => {
    if (!onLabContextChange) return;
    onLabContextChange({
      labId: 'lab_03',
      isPowerOn,
      uA_kV: effectiveUa,
      uP_kV,
      iCoil_A,
      bMilliTesla: Number(bMilliTesla.toFixed(3)),
      faultMode,
      coilReversed: coilSign < 0,
      plateConnected: hasPlate,
      wireCount: wires.length,
    });
  }, [onLabContextChange, isPowerOn, effectiveUa, uP_kV, iCoil_A, bMilliTesla, faultMode, coilSign, hasPlate, wires.length]);

  const terminalMap = useMemo(() => {
    const map = {};
    LAB03_TERMINALS.forEach((t) => {
      map[t.terminalId] = t;
    });
    return map;
  }, []);

  const connectedSet = useMemo(() => {
    const set = new Set();
    wires.forEach((w) => {
      set.add(w.from);
      set.add(w.to);
    });
    return set;
  }, [wires]);

  const handleSelectTerminal = (terminalId) => {
    setSelectedWireId(null);
    if (!selectedTerminal) {
      setSelectedTerminal(terminalId);
      return;
    }
    if (selectedTerminal === terminalId) {
      setSelectedTerminal(null);
      return;
    }
    if (!hasWireBetween(wires, selectedTerminal, terminalId)) {
      const fromT = terminalMap[selectedTerminal];
      const newWire = {
        id: `w_${Date.now()}`,
        from: selectedTerminal,
        to: terminalId,
        color: fromT?.color || '#2563eb',
        role: 'custom',
      };
      setWires((prev) => [...prev, newWire]);
    }
    setSelectedTerminal(null);
  };

  const applyQuickMode = (mode) => {
    setFaultMode('none');
    setIsPowerOn(true);
    setWires(STANDARD_WIRES);
    if (mode === 'electric') {
      setUA_kV(4.0);
      setUP_kV(4.0);
      setICoil_A(0.0);
      setHudSubTab('electric');
    } else if (mode === 'magnetic') {
      setUA_kV(4.0);
      setUP_kV(0.0);
      setICoil_A(0.2);
      setHudSubTab('magnetic');
    } else if (mode === 'velocity') {
      setUA_kV(4.0);
      setUP_kV(4.0);
      setICoil_A(0.47);
      setHudSubTab('velocity');
    }
  };

  const handleRecordPractice = () => {
    const y6 = trajectory.yAtX[6];
    const modeLabel =
      uP_kV > 0 && iCoil_A > 0.05
        ? 'Lọc vận tốc'
        : uP_kV > 0
          ? 'Điện trường'
          : iCoil_A > 0
            ? 'Từ trường'
            : 'Tia gốc';
    setPracticeRows((prev) => [
      ...prev,
      {
        id: `r_${Date.now()}`,
        mode: modeLabel,
        ua: formatComma(effectiveUa, 1),
        up: formatComma(uP_kV, 1),
        iCoil: formatComma(iCoil_A, 2),
        y6: y6 !== undefined ? formatComma(y6, 2) : 'Chạm tụ',
        note: faultMode !== 'none' ? `Sự cố: ${faultMode}` : `B = ${formatComma(bMilliTesla, 2)} mT`,
      },
    ]);
  };

  // Dữ liệu đồ thị từ JSON khóa cứng
  const chart1ElectricData = useMemo(
    () => (dp.table2Electric || []).filter((r) => r.y2 !== null),
    [dp.table2Electric]
  );
  const chart2ElectricLinear = useMemo(
    () => (dp.table2Electric || []).filter((r) => r.y4 !== null),
    [dp.table2Electric]
  );
  const chart3MagneticArc = useMemo(() => {
    // Chỉ dựng điểm đo thực nghiệm và cung tròn lý thuyết y = r̄ − √(r̄² − x²), KHÔNG fit đa thức
    const rBarCm = 27.57; // I = 0,20 A
    return (dp.table3Magnetic || []).map((row) => ({
      x: row.x,
      yMeas: row.y020,
      yCircle: Number((rBarCm - Math.sqrt(rBarCm * rBarCm - row.x * row.x)).toFixed(2)),
    }));
  }, [dp.table3Magnetic]);
  const chart4MagneticReg = useMemo(() => dp.table6LinearMagnetic || [], [dp.table6LinearMagnetic]);
  const chart5VelocityReg = useMemo(() => dp.table4VelocityFilter || [], [dp.table4VelocityFilter]);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-slate-950 text-slate-100 lg:flex-row">
      {/* Khung 3D bên trái */}
      <section
        className={`relative flex-1 bg-slate-900 ${
          mobilePanel === 'hud' ? 'hidden lg:block' : 'block'
        }`}
      >
        <Canvas shadows camera={{ position: [0.1, 2.85, 5.2], fov: 42 }}>
          <color attach="background" args={['#0f172a']} />
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 7, 5]} intensity={1.1} castShadow />
          <pointLight position={[0, 1.8, 1.5]} intensity={0.55} color="#bae6fd" />

          <LabBench
            width={8.6}
            depth={4.6}
            showRuler={false}
            controlsEnabled={!isDraggingControl}
            activePreset={activePreset}
            onPresetSettled={() => {}}
          >
            {/* 2 nguồn cao thế LEYBOLD 521 70 xếp chồng bên trái (đúng thứ tự ảnh thật: Trên = U_A 5,0 kV, Dưới = U_p 4,0 kV) */}
            <HvSupplyUnit3D
              position={[-2.7, 0.56, -0.35]}
              title="Nguồn cao thế TRÊN — U_A (521 70)"
              readoutLabel="U_A"
              valueKv={effectiveUa}
              maxKv={5.0}
              knobValue={uA_kV}
              onKnobChange={setUA_kV}
              onDragStateChange={setIsDraggingControl}
              isPowerOn={isPowerOn}
              hasTopHandle
              terminalIds={LAB03_TERMINALS.filter((t) => t.deviceId === 'hv_ua')}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
            />
            <HvSupplyUnit3D
              position={[-2.7, 0.0, -0.35]}
              title="Nguồn cao thế DƯỚI — U_p (521 70)"
              readoutLabel="U_p"
              valueKv={uP_kV}
              maxKv={5.0}
              knobValue={uP_kV}
              onKnobChange={setUP_kV}
              onDragStateChange={setIsDraggingControl}
              isPowerOn={isPowerOn}
              terminalIds={LAB03_TERMINALS.filter((t) => t.deviceId === 'hv_up')}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
            />

            {/* Cụm ống tia điện tử Thomson & cặp cuộn Helmholtz ở giữa */}
            <ThomsonHelmholtzRig3D
              trajectory={trajectory}
              uA_kV={effectiveUa}
              hasPlate={hasPlate}
              isPowerOn={isPowerOn}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
              centerTerminals={LAB03_TERMINALS.filter(
                (t) => t.deviceId === 'thomson' || t.deviceId === 'helmholtz'
              )}
            />

            {/* Nguồn dòng DC hạ áp bên phải */}
            <DcPowerSupply3D
              position={[2.75, 0.0, -0.32]}
              iCoil_A={iCoil_A}
              onCurrentChange={setICoil_A}
              onDragStateChange={setIsDraggingControl}
              isPowerOn={isPowerOn}
              terminalIds={LAB03_TERMINALS.filter((t) => t.deviceId === 'dc_supply')}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
            />

            {/* Dây nối 3D cong tự nhiên không xuyên thiết bị */}
            {wires.map((w) => {
              const fromT = terminalMap[w.from];
              const toT = terminalMap[w.to];
              if (!fromT || !toT) return null;
              const isFaultyWire =
                (faultMode === 'coil_reversed' && (w.role === 'helmholtz_pos' || w.role === 'helmholtz_neg')) ||
                (faultMode === 'plate_disconnected' && w.role === 'plate_hv');
              return (
                <Wire3D
                  key={w.id}
                  id={w.id}
                  fromPos={fromT.position}
                  toPos={toT.position}
                  fromLabel={fromT.label}
                  toLabel={toT.label}
                  color={w.color}
                  role={w.role}
                  avoidZones={LAB03_AVOID_ZONES}
                  isSelected={selectedWireId === w.id}
                  isFaulty={isFaultyWire}
                  onSelect={(id) => setSelectedWireId(id)}
                  onRemove={(id) => {
                    setWires((prev) => prev.filter((item) => item.id !== id));
                    setSelectedWireId(null);
                  }}
                />
              );
            })}
          </LabBench>
        </Canvas>

        {/* Thanh góc camera nhanh & thao tác 3D */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-950/85 p-1.5 backdrop-blur">
            <span className="flex items-center gap-1 px-2 text-xs font-semibold text-sky-300">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              Góc nhìn:
            </span>
            {cameraPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setActivePreset({ ...preset })}
                className={`min-h-[32px] cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  activePreset?.id === preset.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-950/85 p-1.5 backdrop-blur">
            <button
              type="button"
              onClick={() => setIsPowerOn((p) => !p)}
              className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                isPowerOn ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-200'
              }`}
            >
              <Power className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isPowerOn ? 'Đang cấp nguồn' : 'Đã tắt nguồn'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                showLabels ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Nhãn thiết bị</span>
            </button>
          </div>
        </div>

        {/* Thanh chú thích trạng thái nối dây */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <div className="pointer-events-auto rounded-lg border border-slate-700/80 bg-slate-950/85 px-3 py-1.5 text-xs text-slate-200 backdrop-blur">
            {selectedTerminal
              ? `Đang chọn chốt "${terminalMap[selectedTerminal]?.label}" — nhấp chốt thứ 2 để nối dây.`
              : hoveredTerminal
                ? `Chốt: ${terminalMap[hoveredTerminal]?.label} — nhấp để chọn nối dây.`
                : `Bài 3 (${labMeta?.title || 'e/m'}): ${wires.length} dây đang nối | (e/m)₁ = 1,52×10¹¹ C/kg (−13,59%).`}
          </div>
          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setWires(STANDARD_WIRES);
                setFaultMode('none');
              }}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-950/80 px-2.5 py-1 text-xs font-semibold text-emerald-200 hover:bg-emerald-900"
            >
              <Cable className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kết nối chuẩn</span>
            </button>
            <button
              type="button"
              onClick={() => setWires([])}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-600 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Xóa hết dây</span>
            </button>
          </div>
        </div>
      </section>

      {/* Panel 2D HUD bên phải */}
      <aside
        className={`flex h-full w-full flex-col border-l border-slate-800 bg-slate-900/95 lg:w-[465px] xl:w-[515px] ${
          mobilePanel === '3d' ? 'hidden lg:flex' : 'flex'
        }`}
      >
        {/* Thanh nút học tập / báo cáo / vấn đáp */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-800 bg-slate-950/90 px-3 py-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onOpenStudy?.('eight')}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-500"
            >
              <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>8 Hạng mục</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenStudy?.('report')}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-600"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Báo cáo &amp; PDF</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenStudy?.('oral')}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-amber-500"
            >
              <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Vấn đáp</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setNoiseEnabled((v) => !v)}
            className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium ${
              noiseEnabled
                ? 'border-amber-500/60 bg-amber-950/60 text-amber-200'
                : 'border-slate-700 bg-slate-800 text-slate-300'
            }`}
          >
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{noiseEnabled ? 'Nhiễu & sai số: Bật' : 'Nhiễu & sai số: Tắt'}</span>
          </button>
        </div>

        {/* Nội dung cuộn 2D HUD */}
        <div className="flex-1 space-y-3 overflow-y-auto p-3">
          {/* Nút chuyển nhanh 3 chế độ thí nghiệm & Tạo sự cố */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 p-2.5">
            <div className="mb-2 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => applyQuickMode('electric')}
                className="min-h-[32px] cursor-pointer rounded-lg border border-sky-500/40 bg-sky-950/60 px-2.5 py-1 text-xs font-semibold text-sky-200 hover:bg-sky-900"
              >
                1. Điện trường (U_p = 4 kV)
              </button>
              <button
                type="button"
                onClick={() => applyQuickMode('magnetic')}
                className="min-h-[32px] cursor-pointer rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-2.5 py-1 text-xs font-semibold text-emerald-200 hover:bg-emerald-900"
              >
                2. Từ trường (I = 0,20 A)
              </button>
              <button
                type="button"
                onClick={() => applyQuickMode('velocity')}
                className="min-h-[32px] cursor-pointer rounded-lg border border-violet-500/40 bg-violet-950/60 px-2.5 py-1 text-xs font-semibold text-violet-200 hover:bg-violet-900"
              >
                3. Lọc vận tốc (I = 0,47 A)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-300">
                <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
                Tạo sự cố:
              </span>
              {[
                { id: 'none', label: 'Bình thường' },
                { id: 'coil_reversed', label: 'Đảo cực Helmholtz' },
                { id: 'plate_disconnected', label: 'Đứt cao áp U_p' },
                { id: 'ua_low', label: 'U_A quá thấp' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFaultMode(item.id)}
                  className={`min-h-[28px] cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium ${
                    faultMode === item.id
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Màn huỳnh quang 2D đồng bộ trực tiếp với 3D */}
          <FluorescentScreen2D
            trajectory={trajectory}
            uA_kV={effectiveUa}
            uP_kV={uP_kV}
            iCoil_A={iCoil_A}
            faultMode={faultMode}
          />

          {/* Bảng điều khiển thông số */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950/80 p-3">
            <button
              type="button"
              onClick={() => setControlsOpen((o) => !o)}
              className="flex w-full cursor-pointer items-center justify-between text-xs font-bold uppercase tracking-wide text-slate-200"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                Điều chỉnh thông số nguồn điện &amp; từ trường
              </span>
              {controlsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {controlsOpen && (
              <div className="mt-2.5 space-y-2.5 text-xs">
                <div>
                  <div className="mb-1 flex justify-between">
                    <span className="text-slate-300">Điện áp gia tốc anốt U_A:</span>
                    <span className="font-mono font-bold text-red-400">{formatComma(effectiveUa, 1)} kV</span>
                  </div>
                  <input
                    type="range"
                    min={2.0}
                    max={5.0}
                    step={0.5}
                    value={uA_kV}
                    onChange={(e) => setUA_kV(Number(e.target.value))}
                    className="w-full accent-red-500"
                  />
                </div>
                <div>
                  <div className="mb-1 flex justify-between">
                    <span className="text-slate-300">Điện áp bản tụ phẳng U_p:</span>
                    <span className="font-mono font-bold text-amber-300">{formatComma(uP_kV, 1)} kV</span>
                  </div>
                  <input
                    type="range"
                    min={0.0}
                    max={5.0}
                    step={0.5}
                    value={uP_kV}
                    onChange={(e) => setUP_kV(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div>
                  <div className="mb-1 flex justify-between">
                    <span className="text-slate-300">Dòng cuộn dây Helmholtz I:</span>
                    <span className="font-mono font-bold text-sky-400">
                      {formatComma(iCoil_A, 2)} A ({formatComma(bMilliTesla, 2)} mT)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.0}
                    max={0.8}
                    step={0.01}
                    value={iCoil_A}
                    onChange={(e) => setICoil_A(Number(e.target.value))}
                    className="w-full accent-sky-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Đồng hồ đo song song */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <AnalogMeterHUD
              label="Cao áp tụ U_p"
              unit="kV"
              value={isPowerOn && hasPlate ? uP_kV : 0}
              min={0}
              max={5}
              noiseEnabled={noiseEnabled}
              noiseAmplitude={0.05}
              status={hasPlate ? 'ok' : 'fault'}
              statusNote={hasPlate ? 'Đủ áp bản tụ' : 'Mất áp U_p'}
            />
            <DigitalMeterHUD
              label="Dòng cuộn Helmholtz"
              value={isPowerOn && coilSign !== 0 ? iCoil_A : 0}
              unit="A"
              precision={2}
              secondaryLabel="Cảm ứng từ B"
              secondaryValue={isPowerOn ? Number(bMilliTesla.toFixed(2)) : 0}
              secondaryUnit="mT"
              noiseEnabled={noiseEnabled}
              noiseAmplitude={0.01}
              status={coilSign > 0 ? 'ok' : coilSign < 0 ? 'fault' : 'warn'}
              rangeText="0,00 – 0,80 A"
              statusNote={
                coilSign < 0 ? 'Ngược cực từ trường!' : coilSign === 0 ? 'Chưa nối cuộn H' : 'Từ trường đều'
              }
            />
          </div>

          {/* 4 Tab số liệu khóa cứng & đồ thị */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-2.5">
            <div className="mb-2.5 flex flex-wrap gap-1">
              {[
                { id: 'wiring', label: 'Dây & Nút (10 dây)' },
                { id: 'electric', label: 'Bảng 2 & 5 (Đ.trường)' },
                { id: 'magnetic', label: 'Bảng 3 & 6 (Từ trường)' },
                { id: 'velocity', label: 'Bảng 4 (Lọc vận tốc)' },
                { id: 'practice', label: 'Ghi đo 3D' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setHudSubTab(t.id)}
                  className={`min-h-[32px] cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold ${
                    hudSubTab === t.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {hudSubTab === 'wiring' && (
              <div className="space-y-3 text-xs">
                <p className="text-[11px] leading-snug text-sky-200">
                  Bấm vào từng dòng dây để <strong>làm nổi bật sợi dây tương ứng trên 3D</strong> và xem rõ điểm đầu → điểm cuối theo đúng ảnh bàn thí nghiệm thực tế Bài 3:
                </p>
                <div className="space-y-1.5">
                  {STANDARD_WIRES.map((w, idx) => {
                    const isSel = selectedWireId === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setSelectedWireId(isSel ? null : w.id)}
                        className={`flex w-full cursor-pointer items-start gap-2 rounded-lg border p-2 text-left transition ${
                          isSel
                            ? 'border-sky-400 bg-sky-950/80 text-white'
                            : 'border-slate-800 bg-slate-900/80 text-slate-200 hover:border-slate-600'
                        }`}
                      >
                        <span
                          className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border border-white/40"
                          style={{ backgroundColor: w.color }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-bold text-slate-100">
                            Dây {idx + 1}: {terminalMap[w.from]?.label || w.from} → {terminalMap[w.to]?.label || w.to}
                          </p>
                          <p className="mt-0.5 text-[10.5px] leading-snug text-slate-300">{w.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="space-y-1.5 border-t border-slate-800 pt-2">
                  <p className="text-[11px] font-bold text-amber-300">Chức năng từng nút / chốt trên 3 máy:</p>
                  {LAB03_CONTROLS_GUIDE.map((g, i) => (
                    <div key={i} className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">
                      <p className="text-[11px] font-bold text-sky-300">{g.machine}</p>
                      <p className="mt-0.5 text-[10.5px] leading-snug text-slate-300">{g.items}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {hudSubTab === 'electric' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-300">
                  Khóa cứng Bảng 2 &amp; Bảng 5 (U_A = 4,0 kV): độ dốc hồi quy k_E ={' '}
                  <strong className="text-emerald-300">0,0263; 0,0390; 0,0484; 0,0557</strong> cm/cm².
                </p>
                <ExperimentChart
                  title="Đồ thị 1: y theo x (U_p = 2,0 kV — Bảng 2)"
                  data={chart1ElectricData}
                  xKey="x"
                  yKey="y2"
                  xLabel="x (cm)"
                  yLabel="y (cm)"
                  seriesName="U_p = 2,0 kV"
                  xDomain={[0, 10]}
                  xTicks={[0, 2, 4, 6, 8, 10]}
                  xTickDecimals={0}
                  yDomain={[0, 2.5]}
                  yTicks={[0, 0.5, 1.0, 1.5, 2.0, 2.5]}
                  yTickDecimals={1}
                  connectPoints
                  showTrendline={false}
                  showLegend={false}
                  decimalComma
                  height={200}
                />
                <ExperimentChart
                  title="Đồ thị 2: y theo x² tại U_p = 4,0 kV (k_E = 0,0484 cm/cm², R² = 0,9993)"
                  data={chart2ElectricLinear}
                  xKey="x2"
                  yKey="y4"
                  xLabel="x² (cm²)"
                  yLabel="y (cm)"
                  seriesName="U_p = 4,0 kV"
                  xDomain={[0, 55]}
                  xTicks={[0, 10, 20, 30, 40, 50]}
                  xTickDecimals={0}
                  yDomain={[0, 2.6]}
                  yTicks={[0, 0.5, 1.0, 1.5, 2.0, 2.5]}
                  yTickDecimals={1}
                  connectPoints={false}
                  showTrendline
                  showLegend
                  decimalComma
                  height={205}
                />
              </div>
            )}

            {hudSubTab === 'magnetic' && (
              <div className="space-y-3">
                <p className="text-xs text-amber-200">
                  Lưu ý HUS: Đồ thị 3 chỉ đối chiếu điểm đo với <strong>cung tròn y = r̄ − √(r̄² − x²)</strong>, không dùng fit đa thức. Kết quả phương pháp 1:{' '}
                  <strong className="text-emerald-300">(e/m)₁ = (1,52 ± 0,11) × 10¹¹ C/kg</strong> (lệch −13,59%).
                </p>
                <ExperimentChart
                  title="Đồ thị 3: Điểm đo y(x) tại I = 0,20 A (cung tròn r̄ = 27,57 cm)"
                  data={chart3MagneticArc}
                  xKey="x"
                  yKey="yMeas"
                  xLabel="x (cm)"
                  yLabel="y (cm)"
                  seriesName="Điểm đo Bảng 3"
                  xDomain={[0, 10]}
                  xTicks={[0, 2, 4, 6, 8, 10]}
                  xTickDecimals={0}
                  yDomain={[0, 2.5]}
                  yTicks={[0, 0.5, 1.0, 1.5, 2.0, 2.5]}
                  yTickDecimals={1}
                  connectPoints
                  showTrendline={false}
                  showLegend={false}
                  decimalComma
                  height={200}
                />
                <ExperimentChart
                  title="Đồ thị 4: 1/r̄² theo I² (k_r = 350,37 m⁻²/A², R² = 0,9890)"
                  data={chart4MagneticReg}
                  xKey="I2"
                  yKey="inv_r2"
                  xLabel="I² (A²)"
                  yLabel="1/r̄² (m⁻²)"
                  seriesName="Điểm đo Bảng 6"
                  xDomain={[0, 0.07]}
                  xTicks={[0, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07]}
                  xAllowDecimals
                  xTickDecimals={2}
                  yDomain={[0, 25]}
                  yTicks={[0, 5, 10, 15, 20, 25]}
                  yTickDecimals={0}
                  connectPoints={false}
                  showTrendline
                  showLegend
                  decimalComma
                  height={210}
                />
              </div>
            )}

            {hudSubTab === 'velocity' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-300">
                  Bảng 4 (U_p = 4,0 kV): Ī = <strong>0,620; 0,470; 0,400 A</strong> ⇒ k_v = 0,5766 kV⁻¹/A², (e/m)₂ ={' '}
                  <strong className="text-amber-300">4,65 × 10¹⁰ C/kg</strong> (−73,56% với E_lt; đạt 9,38 × 10¹⁰ C/kg nếu dùng E_đo = 77 467 V/m).
                </p>
                <ExperimentChart
                  title="Đồ thị 5: 1/U_A theo Ī² (k_v = 0,5766 kV⁻¹/A², R² = 0,9869)"
                  data={chart5VelocityReg}
                  xKey="I2_avg"
                  yKey="inv_UA"
                  xLabel="Ī² (A²)"
                  yLabel="1/U_A (kV⁻¹)"
                  seriesName="Điểm đo Bảng 4"
                  xDomain={[0, 0.45]}
                  xTicks={[0, 0.1, 0.2, 0.3, 0.4]}
                  xAllowDecimals
                  xTickDecimals={1}
                  yDomain={[0, 0.4]}
                  yTicks={[0, 0.1, 0.2, 0.3, 0.4]}
                  yTickDecimals={2}
                  connectPoints={false}
                  showTrendline
                  showLegend
                  decimalComma
                  height={220}
                />
              </div>
            )}

            {hudSubTab === 'practice' && (
              <DataTable
                title="Bảng ghi số liệu thực hành trên mô phỏng 3D"
                columns={[
                  { key: 'mode', label: 'Chế độ' },
                  { key: 'ua', label: 'U_A (kV)' },
                  { key: 'up', label: 'U_p (kV)' },
                  { key: 'iCoil', label: 'I (A)' },
                  { key: 'y6', label: 'y(6 cm)' },
                  { key: 'note', label: 'Ghi chú' },
                ]}
                rows={practiceRows}
                summaryText={`Đã ghi ${practiceRows.length} lần đo trực tiếp từ ống Thomson 3D.`}
                recordButtonLabel="Ghi trạng thái hiện tại"
                onRecordRow={handleRecordPractice}
                onDeleteRow={(id) => setPracticeRows((prev) => prev.filter((r) => r.id !== id))}
                onClearRows={() => setPracticeRows([])}
              />
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
