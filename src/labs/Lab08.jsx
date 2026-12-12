import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  Activity,
  BookOpenCheck,
  Cable,
  Camera,
  CheckCircle2,
  Cpu,
  FileText,
  Info,
  MessageSquareQuote,
  Power,
  RotateCcw,
  Sliders,
  Zap,
} from 'lucide-react';
import lab08SimFallback from '../../specs/lab_08_sim.json';
import LabBench from '../components/shared3d/LabBench.jsx';
import Os5030RearPanel3D from '../components/shared3d/Os5030RearPanel3D.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

const DEVICE_CONTROLS_GUIDE = {
  // --- EZ FG-7002C ---
  fg_power: { device: 'EZ FG-7002C', name: 'POWER', desc: 'Công tắc bật/tắt nguồn máy phát hàm EZ FG-7002C. Bật trước để màn LED xanh ổn định.' },
  fg_output: { device: 'EZ FG-7002C', name: 'OUTPUT 50 Ω (BNC)', desc: 'Ngõ ra sóng sin cấp suất điện động U_E = 6,0 V cho mạch RLC. Vỏ ngoài nối đất chung GND.' },
  fg_freq: { device: 'EZ FG-7002C', name: 'FREQUENCY', desc: 'Núm tinh chỉnh tần số f để dò đỉnh cộng hưởng nối tiếp (U_R cực đại) hoặc cực tiểu song song (U_R cực tiểu).' },
  fg_range: { device: 'EZ FG-7002C', name: 'FREQUENCY RANGE (Hz)', desc: 'Dãy nút chọn thang nhân tần số (100 Hz / 1 kHz / 10 kHz) phủ dải 50 Hz – 20 kHz của Bảng 4–5.' },
  fg_ampl: { device: 'EZ FG-7002C', name: 'AMPL & ATT (−20 dB)', desc: 'Chỉnh biên độ nguồn U_E = 6,0 V; nhả nút ATT để giữ đủ mức áp ra trên điện trở mẫu R.' },
  fg_func: { device: 'EZ FG-7002C', name: 'FUNCTION (Sóng Sin)', desc: 'Chọn dạng sóng Sin tinh khiết cho mọi phép đo cộng hưởng xoay chiều Bài 8.' },
  // --- EZ OS-5030 ---
  os_power: { device: 'OS-5030 30MHz', name: 'POWER', desc: 'Công tắc nguồn dao động ký tương tự 2 kênh OS-5030.' },
  os_inten: { device: 'OS-5030 30MHz', name: 'INTEN & FOCUS', desc: 'Chỉnh độ sáng và độ sắc nét của vệt tia phát quang trên màn lưới 8×10.' },
  os_ch1: { device: 'OS-5030 30MHz', name: 'CH1 [X] (BNC)', desc: 'Ngõ vào kênh 1: đo u_R(t) trong chế độ Y–t, hoặc đo điện áp nguồn u_E(t) trục X khi khảo sát pha X–Y.' },
  os_ch2: { device: 'OS-5030 30MHz', name: 'CH2 [Y] (BNC)', desc: 'Ngõ vào kênh 2: nối hai đầu điện trở mẫu R để đưa u_R(t) (cùng pha dòng i) lên trục Y khi đo pha X–Y.' },
  os_volts: { device: 'OS-5030 30MHz', name: 'VOLTS/DIV & VARIABLE', desc: 'Chọn độ nhạy biên độ (0,1 – 5 V/div). Bắt buộc khóa VARIABLE về CAL để đọc đúng U_R.' },
  os_time: { device: 'OS-5030 30MHz', name: 'TIME/DIV (Y–t / X–Y)', desc: 'Chọn tốc độ quét ngang; xoay về nấc cuối X–Y để quan sát elip lệch pha khép thành đoạn thẳng tại f_R.' },
  os_coupling: { device: 'OS-5030 30MHz', name: 'AC / GND / DC', desc: 'Gạt về GND để chỉnh vạch 0 vào giữa màn, sau đó gạt sang AC để đo điện áp xoay chiều u_R(t).' },
  os_trig: { device: 'OS-5030 30MHz', name: 'TRIG LEVEL & SLOPE', desc: 'Khóa đồng bộ để sóng sin đứng yên trên màn CRT, giúp đọc biên độ đỉnh–đỉnh chính xác.' },
  os_z: { device: 'OS-5030 30MHz (Mặt sau)', name: 'Ngõ Z — EXT BLANKING INPUT (Chốt 31)', desc: 'Cổng BNC phía mặt sau dao động ký dùng đưa xung ngoài điều chế độ sáng / ngắt tia sáng (blanking / đếm vết) lên lưới G ống phóng điện tử.' },
};

const VOLTS_STEPS = [0.1, 0.2, 0.5, 1, 2, 5];
const TIME_STEPS = [0.05, 0.1, 0.2, 0.5, 1, 2, 5];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function fmtVi(num, digits = 2) {
  if (!Number.isFinite(num)) return '—';
  return num.toFixed(digits).replace('.', ',');
}

// Tính toán vật lý mạch RLC thực tế (có kể r_L cuộn dây và nội trở nguồn R_0 = 50 Ω)
function computeLab08Physics({ circuitMode, N, C_uF, R_ohm, freqHz, U_E, fgPower, osPower, att20 }) {
  const L_H = N === 500 ? 4.41e-3 : 17.64e-3;
  const r_L = N === 500 ? 8.5 : 32.0;
  const R_out = 50.0;
  const C_F = C_uF * 1e-6;
  const w = 2 * Math.PI * Math.max(freqHz, 1);
  const f_lt = 1 / (2 * Math.PI * Math.sqrt(L_H * C_F));
  const U_src = fgPower ? (att20 ? U_E * 0.1 : U_E) : 0;

  if (!fgPower || U_src <= 0) {
    return {
      f_lt,
      U_R: 0,
      U_E_load: 0,
      Z_meas: 0,
      Z_vec: 0,
      Z_lt: 0,
      phiDeg: 0,
      isResonant: false,
      f_res_actual: f_lt,
    };
  }

  const X_L = w * L_H;
  const X_C = 1 / (w * C_F);

  if (circuitMode === 'series_rlc' || circuitMode === 'xy_phase') {
    const Re_LC = r_L;
    const Im_LC = X_L - X_C;
    const Re_tot = R_out + R_ohm + Re_LC;
    const Im_tot = Im_LC;
    const Z_tot = Math.hypot(Re_tot, Im_tot);
    const Z_circuit = Math.hypot(R_ohm + Re_LC, Im_LC);
    const I_rms = U_src / Z_tot;
    const U_R = I_rms * R_ohm;
    const U_E_load = I_rms * Z_circuit;
    const Z_meas = U_R > 1e-4 ? ((U_src - U_R) / U_R) * R_ohm : 9999;
    const ratio = U_R > 1e-4 ? U_src / U_R : 100;
    const Z_vec = ratio > 1 ? R_ohm * Math.sqrt(ratio * ratio - 1) : 0;
    const Z_lt = Math.abs(X_L - X_C);
    const phiRad = Math.atan2(Im_LC, R_ohm + Re_LC);
    const phiDeg = (phiRad * 180) / Math.PI;
    const isResonant = Math.abs(freqHz - f_lt) / f_lt < 0.025;
    return {
      f_lt,
      U_R,
      U_E_load,
      Z_meas,
      Z_vec,
      Z_lt,
      phiDeg,
      isResonant,
      f_res_actual: f_lt,
    };
  }

  // Mạch song song (L || C) nối tiếp R
  // Y_LC = 1/(r_L + jX_L) + j/X_C
  const denomL = r_L * r_L + X_L * X_L;
  const G_LC = r_L / denomL;
  const B_LC = 1 / X_C - X_L / denomL;
  const Y_mag2 = G_LC * G_LC + B_LC * B_LC;
  const Re_LC = G_LC / Math.max(Y_mag2, 1e-12);
  const Im_LC = -B_LC / Math.max(Y_mag2, 1e-12);

  const Re_tot = R_out + R_ohm + Re_LC;
  const Im_tot = Im_LC;
  const Z_tot = Math.hypot(Re_tot, Im_tot);
  const Z_circuit = Math.hypot(R_ohm + Re_LC, Im_LC);
  const I_rms = U_src / Z_tot;
  const U_R = I_rms * R_ohm;
  const U_E_load = I_rms * Z_circuit;
  const Z_meas = U_R > 1e-4 ? ((U_src - U_R) / U_R) * R_ohm : 9999;
  const ratio = U_R > 1e-4 ? U_src / U_R : 100;
  const Z_vec = ratio > 1 ? R_ohm * Math.sqrt(ratio * ratio - 1) : 0;
  const Z_lt_den = Math.abs(1 / X_L - 1 / X_C);
  const Z_lt = Z_lt_den > 1e-6 ? Math.min(1 / Z_lt_den, 9999) : 9999;
  const phiRad = Math.atan2(Im_LC, R_ohm + Re_LC);
  const phiDeg = (phiRad * 180) / Math.PI;
  const f_ss_rad = Math.max(1 / (L_H * C_F) - (r_L * r_L) / (L_H * L_H), 1);
  const f_res_actual = Math.sqrt(f_ss_rad) / (2 * Math.PI);
  const isResonant = Math.abs(freqHz - f_res_actual) / f_res_actual < 0.03;

  return {
    f_lt,
    U_R,
    U_E_load,
    Z_meas,
    Z_vec,
    Z_lt,
    phiDeg,
    isResonant,
    f_res_actual,
  };
}

// ============================================================================
// 3D PROCEDURAL CANVAS TEXTURES (Sắc nét, không rơi nhãn)
// ============================================================================

function createFg7002cFrontTexture() {
  const c = document.createElement('canvas');
  c.width = 1280;
  c.height = 480;
  const ctx = c.getContext('2d');

  // Nền vỏ xám sáng đặc trưng EZ FG-7002C
  ctx.fillStyle = '#d4d6d2';
  ctx.fillRect(0, 0, 1280, 480);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 1264, 464);

  // Vùng BNC trái
  ctx.fillStyle = '#c4c7c2';
  ctx.fillRect(22, 22, 310, 436);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, 310, 436);

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('EXT COUNTER IN', 102, 58);
  ctx.fillText('VCF IN', 252, 58);
  ctx.fillText('TTL/CMOS OUT', 102, 222);
  ctx.fillText('OUTPUT 50Ω', 252, 222);

  // Nút POWER góc dưới trái
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('POWER', 92, 412);

  // Vùng màn hình đen trên phải
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(352, 24, 900, 195);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.strokeRect(352, 24, 900, 195);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('EZ', 392, 92);
  ctx.font = 'bold 20px sans-serif';
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText('FG-7002C', 392, 128);
  ctx.font = '15px sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('SWEEP FUNCTION GENERATOR', 392, 154);

  // Nhãn hàng núm xoay
  const knobLabels = ['FREQUENCY', 'RATE', 'WIDTH', 'SYM', 'TTL/CMOS', 'DC OFFSET', 'AMPL'];
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  knobLabels.forEach((lbl, i) => {
    const x = 415 + i * 130;
    ctx.fillText(lbl, x, 256);
    // Vòng chia vạch
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    for (let k = 0; k <= 10; k += 1) {
      const a = (-2.3 + (k / 10) * 4.6) - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * 32, 310 + Math.sin(a) * 32);
      ctx.lineTo(x + Math.cos(a) * 40, 310 + Math.sin(a) * 40);
      ctx.stroke();
    }
  });

  // Hàng nút dải tần và dạng sóng
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('FREQUENCY RANGE (Hz)', 640, 392);
  ctx.fillText('FUNCTION', 1030, 392);
  ctx.fillText('ATT', 1200, 392);

  const ranges = ['1', '10', '100', '1K', '10K', '100K'];
  ranges.forEach((r, i) => {
    const x = 435 + i * 74;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x - 24, 405, 48, 34);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(x - 24, 405, 48, 34);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(r, x, 428);
  });

  const funcs = ['∿', '△', '⊓'];
  funcs.forEach((f, i) => {
    const x = 965 + i * 62;
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x - 22, 405, 44, 34);
    ctx.strokeStyle = '#334155';
    ctx.strokeRect(x - 22, 405, 44, 34);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(f, x, 430);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createOs5030FrontTexture() {
  const c = document.createElement('canvas');
  c.width = 1536;
  c.height = 580;
  const ctx = c.getContext('2d');

  // Nền xám kem OS-5030
  ctx.fillStyle = '#d6d8d4';
  ctx.fillRect(0, 0, 1536, 580);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 1520, 564);

  // Khung màn hình CRT bên trái
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(28, 30, 540, 440);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 30, 540, 440);

  // Nhãn tên máy ngay dưới màn CRT
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 28px serif';
  ctx.textAlign = 'left';
  ctx.fillText('OSCILLOSCOPE', 40, 526);
  ctx.font = 'bold 26px sans-serif';
  ctx.fillStyle = '#1d4ed8';
  ctx.fillText('EZ OS-5030 30MHz', 290, 526);

  // Đường chia khu vực
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.strokeRect(590, 26, 480, 528);
  ctx.strokeRect(1086, 26, 424, 528);

  // Tiêu đề khu vực
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VERTICAL  CH1 [X]  •  CH2 [Y]', 830, 56);
  ctx.fillText('TRIGGER & TIME BASE', 1298, 56);

  // Vòng vạch chia VOLTS/DIV CH1 & CH2
  [730, 940].forEach((cx, idx) => {
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText(idx === 0 ? 'CH1 VOLTS/DIV' : 'CH2 VOLTS/DIV', cx, 178);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, 280, 62, 0, Math.PI * 2);
    ctx.stroke();
    for (let k = 0; k < 12; k += 1) {
      const a = (k / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 54, 280 + Math.sin(a) * 54);
      ctx.lineTo(cx + Math.cos(a) * 66, 280 + Math.sin(a) * 66);
      ctx.stroke();
    }
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('AC   GND   DC', cx, 390);
    ctx.fillText(idx === 0 ? 'CH1 [X]' : 'CH2 [Y]', cx, 534);
  });

  // INTEN / FOCUS
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('INTEN', 636, 98);
  ctx.fillText('FOCUS', 636, 178);
  ctx.fillText('MODE', 835, 98);
  ctx.fillText('GND', 628, 534);

  // Vòng TIME/DIV bên phải
  const tcx = 1310;
  const tcy = 320;
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('TIME/DIV (X–Y)', tcx, 224);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(tcx, tcy, 74, 0, Math.PI * 2);
  ctx.stroke();
  for (let k = 0; k < 16; k += 1) {
    const a = (k / 16) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(tcx + Math.cos(a) * 66, tcy + Math.sin(a) * 66);
    ctx.lineTo(tcx + Math.cos(a) * 80, tcy + Math.sin(a) * 80);
    ctx.stroke();
  }
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('TRIG LEVEL', 1160, 98);
  ctx.fillText('SLOPE', 1160, 178);
  ctx.fillText('EXT TRIG IN', 1170, 534);
  ctx.fillText('PROBE', 1315, 534);
  ctx.fillText('POWER', 1435, 534);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSteBoardTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 640;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(0, 0, 1024, 640);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 1016, 632);

  // Ma trận ô cắm STE (5 cột x 3 hàng)
  const cols = 5;
  const rows = 3;
  const padX = 56;
  const padY = 48;
  const cellW = (1024 - padX * 2) / cols;
  const cellH = (640 - padY * 2) / rows;

  for (let r = 0; r < rows; r += 1) {
    for (let col = 0; col < cols; col += 1) {
      const cx = padX + col * cellW + cellW / 2;
      const cy = padY + r * cellH + cellH / 2;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - cellW * 0.44, cy - cellH * 0.44, cellW * 0.88, cellH * 0.88);

      // 4 lỗ cắm giắc 4 mm mỗi cụm
      const pts = [
        [cx - 42, cy - 36],
        [cx + 42, cy - 36],
        [cx - 42, cy + 36],
        [cx + 42, cy + 36],
      ];
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[3][0], pts[3][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.closePath();
      ctx.stroke();

      pts.forEach(([px, py]) => {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }
  }

  ctx.fillStyle = '#334155';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('LEYBOLD STE — BẢNG MẠCH CỘNG HƯỞNG BÀI 8', 56, 32);
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'right';
  ctx.fillText('GND CHUNG (MÁT)', 968, 622);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// ============================================================================
// 3D SUB-COMPONENTS (MechanicalKnob, BNC, DetailedWire3D, Coils, Capacitors)
// ============================================================================

function MechanicalKnob3D({ position, radius = 0.085, height = 0.075, angle = 0, color = '#1e293b', onClick }) {
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]} onClick={onClick}>
      <mesh castShadow>
        <cylinderGeometry args={[radius * 0.92, radius, height, 24]} />
        <meshStandardMaterial color={color} roughness={0.45} metalness={0.2} />
      </mesh>
      <mesh position={[0, height / 2 + 0.004, 0]} rotation={[0, angle, 0]}>
        <boxGeometry args={[radius * 0.18, 0.012, radius * 0.85]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>
    </group>
  );
}

function BncJack3D({ position, onClick }) {
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]} onClick={onClick}>
      <mesh castShadow>
        <cylinderGeometry args={[0.055, 0.06, 0.09, 20]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.048, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.02, 16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.03, 12]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.18} />
      </mesh>
    </group>
  );
}

function DetailedWire3D({ start, end, waypoints = null, color = '#ef4444', sag = 0.22, midLift = 0.25, radius = 0.022 }) {
  const { geometry, startDir, endDir } = useMemo(() => {
    const p0 = new THREE.Vector3(...start);
    const p3 = new THREE.Vector3(...end);
    let pts;
    if (Array.isArray(waypoints) && waypoints.length > 0) {
      pts = [p0, ...waypoints.map((w) => new THREE.Vector3(...w)), p3];
    } else {
      const p1 = p0.clone().lerp(p3, 0.32);
      const p2 = p0.clone().lerp(p3, 0.68);
      const baseY = Math.max(Math.min(p0.y, p3.y) - sag, 0.06);
      p1.y = Math.max(p0.y + midLift, baseY + 0.14);
      p2.y = Math.max(p3.y + midLift * 0.8, baseY + 0.12);
      p1.z += 0.12;
      p2.z += 0.12;
      pts = [p0, p1, p2, p3];
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geom = new THREE.TubeGeometry(curve, 56, radius, 12, false);
    const sDir = curve.getTangent(0.02).normalize();
    const eDir = curve.getTangent(0.98).normalize();
    return { geometry: geom, startDir: sDir, endDir: eDir };
  }, [start, end, waypoints, sag, midLift, radius]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const startQuat = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), startDir);
    return q;
  }, [startDir]);

  const endQuat = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), endDir.clone().negate());
    return q;
  }, [endDir]);

  return (
    <group>
      <mesh geometry={geometry} castShadow>
        <meshStandardMaterial color={color} roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={start} quaternion={startQuat}>
        <cylinderGeometry args={[radius * 1.9, radius * 1.7, 0.09, 14]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
      <mesh position={end} quaternion={endQuat}>
        <cylinderGeometry args={[radius * 1.9, radius * 1.7, 0.09, 14]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
    </group>
  );
}

// Cuộn cảm STE lõi không khí (500 vòng cam nâu / 1000 vòng đỏ sẫm)
function SteCoil3D({ position, turns = 500, active = false, onClick }) {
  const is500 = turns === 500;
  const wireColor = is500 ? '#c2692b' : '#8c2323';
  const coilRadius = is500 ? 0.18 : 0.22;
  const coilHeight = is500 ? 0.28 : 0.34;

  return (
    <group position={position} onClick={onClick}>
      {/* Đế cắm STE trắng */}
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.08, 0.42]} />
        <meshStandardMaterial color={active ? '#ffffff' : '#e2e8f0'} roughness={0.4} />
      </mesh>
      {/* Viền phát sáng khi đang chọn */}
      {active && (
        <mesh position={[0, 0.084, 0]}>
          <boxGeometry args={[0.58, 0.012, 0.44]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.8} />
        </mesh>
      )}
      {/* Hai chốt giắc 4 mm */}
      {[-0.2, 0.2].map((dx, i) => (
        <mesh key={i} position={[dx, 0.095, 0.14]}>
          <cylinderGeometry args={[0.025, 0.025, 0.04, 12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}
      {/* Hai mặt bích nhựa đen trên/dưới */}
      <mesh position={[0, 0.11, -0.02]} castShadow>
        <cylinderGeometry args={[coilRadius + 0.03, coilRadius + 0.03, 0.03, 24]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.11 + coilHeight, -0.02]} castShadow>
        <cylinderGeometry args={[coilRadius + 0.03, coilRadius + 0.03, 0.03, 24]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>
      {/* Bối dây đồng quấn nhiều lớp */}
      <mesh position={[0, 0.11 + coilHeight / 2, -0.02]} castShadow>
        <cylinderGeometry args={[coilRadius, coilRadius, coilHeight - 0.02, 28]} />
        <meshStandardMaterial color={wireColor} metalness={0.58} roughness={0.32} />
      </mesh>
      {/* Lỗ lõi không khí bên trong */}
      <mesh position={[0, 0.11 + coilHeight / 2, -0.02]}>
        <cylinderGeometry args={[0.07, 0.07, coilHeight + 0.04, 20]} />
        <meshStandardMaterial color="#0f172a" roughness={0.7} />
      </mesh>
      <Html position={[0, 0.16 + coilHeight, 0]} center zIndexRange={[20, 0]}>
        <div
          className={`pointer-events-none select-none rounded px-1.5 py-0.5 text-[10px] font-bold shadow whitespace-nowrap ${
            active
              ? 'border border-sky-400 bg-sky-950/90 text-sky-200'
              : 'border border-slate-600 bg-slate-900/80 text-slate-300'
          }`}
        >
          L ({turns} vòng • {is500 ? '4,41' : '17,64'} mH)
        </div>
      </Html>
    </group>
  );
}

// Tụ điện STE xanh dương bán trong suốt
function SteCapacitor3D({ position, value_uF = 1.0, active = false, onClick }) {
  return (
    <group position={position} onClick={onClick}>
      <mesh position={[0, 0.04, 0]} castShadow>
        <boxGeometry args={[0.42, 0.08, 0.28]} />
        <meshStandardMaterial color={active ? '#38bdf8' : '#0284c7'} transparent opacity={0.82} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.13, 0]} castShadow>
        <boxGeometry args={[0.26, 0.14, 0.14]} />
        <meshStandardMaterial color={active ? '#0ea5e9' : '#1e40af'} roughness={0.35} />
      </mesh>
      {active && (
        <mesh position={[0, 0.084, 0]}>
          <boxGeometry args={[0.44, 0.012, 0.3]} />
          <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={0.8} />
        </mesh>
      )}
      <Html position={[0, 0.28, 0]} center zIndexRange={[20, 0]}>
        <div
          className={`pointer-events-none select-none rounded px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap ${
            active
              ? 'border border-cyan-400 bg-cyan-950/90 text-cyan-200'
              : 'border border-slate-600 bg-slate-900/80 text-slate-300'
          }`}
        >
          C = {fmtVi(value_uF, 1)} µF
        </div>
      </Html>
    </group>
  );
}

// Điện trở mẫu STE (đặt sát GND)
function SteResistor3D({ position, value_ohm = 100, active = false, onClick }) {
  return (
    <group position={position} onClick={onClick}>
      <mesh position={[0, 0.04, 0]} castShadow>
        <boxGeometry args={[0.42, 0.08, 0.26]} />
        <meshStandardMaterial color={active ? '#f8fafc' : '#cbd5e1'} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.11, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.042, 0.042, 0.22, 16]} />
        <meshStandardMaterial color={value_ohm === 100 ? '#d97706' : '#059669'} roughness={0.4} />
      </mesh>
      {active && (
        <mesh position={[0, 0.084, 0]}>
          <boxGeometry args={[0.44, 0.012, 0.28]} />
          <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.8} />
        </mesh>
      )}
      <Html position={[0, 0.24, 0]} center zIndexRange={[20, 0]}>
        <div
          className={`pointer-events-none select-none rounded px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap ${
            active
              ? 'border border-amber-400 bg-amber-950/90 text-amber-200'
              : 'border border-slate-600 bg-slate-900/80 text-slate-300'
          }`}
        >
          R = {value_ohm} Ω (GND)
        </div>
      </Html>
    </group>
  );
}

// Cụm máy phát hàm EZ FG-7002C 3D
function EzFg7002c3D({ position, freqHz, fgPower, att20, onSelectGuide }) {
  const frontTex = useMemo(() => createFg7002cFrontTexture(), []);
  const ledCanvasRef = useRef(null);
  const ledTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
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
    ctx.fillStyle = '#07130d';
    ctx.fillRect(0, 0, 512, 128);
    if (fgPower) {
      const displayStr =
        freqHz >= 1000 ? `${(freqHz / 1000).toFixed(3)} kHz` : `${freqHz.toFixed(1)} Hz`;
      ctx.fillStyle = '#22c55e';
      ctx.shadowColor = '#4ade80';
      ctx.shadowBlur = 14;
      ctx.font = 'bold 58px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(displayStr, 488, 84);
      ctx.shadowBlur = 0;
      ctx.fillStyle = att20 ? '#facc15' : '#86efac';
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(att20 ? 'SIN • ATT -20dB' : 'SIN • U_E=6.0V', 20, 32);
    } else {
      ctx.fillStyle = '#14532d';
      ctx.font = 'bold 56px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('------', 488, 84);
    }
    ledTex.needsUpdate = true;
  }, [freqHz, fgPower, att20, ledTex]);

  const freqAngle = ((Math.log10(Math.max(freqHz, 50)) - Math.log10(50)) / (Math.log10(20000) - Math.log10(50))) * 4.4 - 2.2;

  return (
    <group position={position}>
      {/* Thân vỏ máy phát hàm */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.82, 1.45]} />
        <meshStandardMaterial color="#cfd2cd" roughness={0.52} metalness={0.12} />
      </mesh>
      {/* Mặt máy CanvasTexture sắc nét */}
      <mesh position={[0, 0, 0.728]}>
        <planeGeometry args={[2.06, 0.78]} />
        <meshStandardMaterial map={frontTex} roughness={0.45} />
      </mesh>
      {/* Màn LED xanh live */}
      <mesh position={[0.42, 0.18, 0.735]} onClick={() => onSelectGuide('fg_freq')}>
        <planeGeometry args={[0.92, 0.22]} />
        <meshBasicMaterial map={ledTex} />
      </mesh>
      {/* 4 cổng BNC 3D */}
      <BncJack3D position={[-0.86, 0.2, 0.74]} onClick={() => onSelectGuide('fg_output')} />
      <BncJack3D position={[-0.62, 0.2, 0.74]} onClick={() => onSelectGuide('fg_output')} />
      <BncJack3D position={[-0.86, -0.05, 0.74]} onClick={() => onSelectGuide('fg_output')} />
      <BncJack3D position={[-0.62, -0.05, 0.74]} onClick={() => onSelectGuide('fg_output')} />
      {/* Nút POWER 3D */}
      <mesh position={[-0.78, -0.26, 0.75]} onClick={() => onSelectGuide('fg_power')}>
        <boxGeometry args={[0.14, 0.08, 0.05]} />
        <meshStandardMaterial color={fgPower ? '#22c55e' : '#64748b'} roughness={0.35} />
      </mesh>
      {/* Các núm xoay cơ khí 3D */}
      <MechanicalKnob3D position={[-0.36, -0.1, 0.75]} radius={0.072} angle={freqAngle} onClick={() => onSelectGuide('fg_freq')} />
      <MechanicalKnob3D position={[-0.14, -0.1, 0.75]} radius={0.055} angle={-1.2} onClick={() => onSelectGuide('fg_freq')} />
      <MechanicalKnob3D position={[0.08, -0.1, 0.75]} radius={0.055} angle={0} onClick={() => onSelectGuide('fg_freq')} />
      <MechanicalKnob3D position={[0.3, -0.1, 0.75]} radius={0.055} angle={0} onClick={() => onSelectGuide('fg_freq')} />
      <MechanicalKnob3D position={[0.52, -0.1, 0.75]} radius={0.055} angle={0} onClick={() => onSelectGuide('fg_freq')} />
      <MechanicalKnob3D position={[0.74, -0.1, 0.75]} radius={0.068} angle={1.2} onClick={() => onSelectGuide('fg_ampl')} />
    </group>
  );
}

// Dao động ký EZ OS-5030 30MHz 3D với màn CRT live + Mặt sau cổng Z (Chốt 31)
function EzOs50303D({
  position,
  osPower,
  circuitMode,
  physics,
  voltsDiv,
  timeDiv,
  inten,
  zBlankingOn,
  onToggleZBlanking,
  onSelectGuide,
}) {
  const frontTex = useMemo(() => createOs5030FrontTexture(), []);
  const crtCanvasRef = useRef(null);
  const phaseRef = useRef(0);

  const crtTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 410;
    crtCanvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useEffect(
    () => () => {
      frontTex.dispose();
      crtTex.dispose();
    },
    [frontTex, crtTex]
  );

  useFrame((_, delta) => {
    const c = crtCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    phaseRef.current += delta * 4.5;

    ctx.fillStyle = '#061a14';
    ctx.fillRect(0, 0, 512, 410);

    // Lưới 8 x 10 ô
    ctx.strokeStyle = 'rgba(148, 226, 213, 0.22)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i += 1) {
      const x = (i / 10) * 512;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 410);
      ctx.stroke();
    }
    for (let j = 0; j <= 8; j += 1) {
      const y = (j / 8) * 410;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    // Trục giữa
    ctx.strokeStyle = 'rgba(148, 226, 213, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 205);
    ctx.lineTo(512, 205);
    ctx.moveTo(256, 0);
    ctx.lineTo(256, 410);
    ctx.stroke();

    if (osPower) {
      const pxPerDivY = 410 / 8;
      const ampPx = clamp((physics.U_R / Math.max(voltsDiv, 0.1)) * pxPerDivY * 0.72, 2, 185);
      ctx.strokeStyle = `rgba(74, 222, 128, ${clamp(0.45 + inten * 0.55, 0.4, 1)})`;
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = 10 * inten;
      ctx.lineWidth = 3;
      ctx.setLineDash(zBlankingOn ? [14, 12] : []);
      ctx.beginPath();

      if (circuitMode === 'xy_phase') {
        const phi = (physics.phiDeg * Math.PI) / 180;
        const ax = clamp((physics.U_E_load / Math.max(voltsDiv * 2, 0.2)) * pxPerDivY * 0.72, 20, 210);
        const ay = ampPx;
        for (let i = 0; i <= 180; i += 1) {
          const t = (i / 180) * Math.PI * 2;
          const x = 256 + ax * Math.sin(t);
          const y = 205 - ay * Math.sin(t - phi);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      } else {
        const cycles = clamp((timeDiv * 10) / (1000 / Math.max(physics.f_lt, 100)) * 2.2, 1.5, 9);
        for (let x = 0; x <= 512; x += 3) {
          const t = (x / 512) * Math.PI * 2 * cycles + phaseRef.current;
          const y = 205 - ampPx * Math.sin(t);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.shadowBlur = 0;
    }
    crtTex.needsUpdate = true;
  });

  const vIdx = VOLTS_STEPS.indexOf(voltsDiv);
  const tIdx = TIME_STEPS.indexOf(timeDiv);

  return (
    <group position={position}>
      {/* Thân dao động ký */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.55, 1.02, 1.65]} />
        <meshStandardMaterial color="#cfd3ce" roughness={0.5} metalness={0.14} />
      </mesh>
      {/* Mặt trước CanvasTexture */}
      <mesh position={[0, 0, 0.828]}>
        <planeGeometry args={[2.5, 0.98]} />
        <meshStandardMaterial map={frontTex} roughness={0.45} />
      </mesh>
      {/* Mặt sau: cổng BNC Ngõ Z (EXT BLANKING INPUT — Chốt 31) */}
      <Os5030RearPanel3D
        width={2.55}
        height={1.02}
        depth={1.65}
        zConnected={zBlankingOn}
        onSelectZ={() => {
          if (typeof onToggleZBlanking === 'function') onToggleZBlanking();
          onSelectGuide('os_z');
        }}
      />
      {/* Màn hình CRT live bên trái */}
      <mesh position={[-0.74, 0.07, 0.836]} onClick={() => onSelectGuide('os_inten')}>
        <planeGeometry args={[0.82, 0.68]} />
        <meshBasicMaterial map={crtTex} />
      </mesh>
      {/* Núm cơ khí 3D */}
      <MechanicalKnob3D position={[-0.1, 0.3, 0.85]} radius={0.048} angle={(inten - 0.5) * 3} onClick={() => onSelectGuide('os_inten')} />
      <MechanicalKnob3D position={[-0.1, 0.16, 0.85]} radius={0.048} angle={0.2} onClick={() => onSelectGuide('os_inten')} />
      <MechanicalKnob3D position={[0.06, 0.01, 0.85]} radius={0.09} angle={-1.8 + Math.max(vIdx, 0) * 0.6} onClick={() => onSelectGuide('os_volts')} />
      <MechanicalKnob3D position={[0.41, 0.01, 0.85]} radius={0.09} angle={-1.8 + Math.max(vIdx, 0) * 0.6} onClick={() => onSelectGuide('os_volts')} />
      <MechanicalKnob3D
        position={[0.96, -0.04, 0.85]}
        radius={0.105}
        angle={circuitMode === 'xy_phase' ? 2.4 : -2.0 + Math.max(tIdx, 0) * 0.55}
        onClick={() => onSelectGuide('os_time')}
      />
      {/* Cổng BNC CH1, CH2, EXT TRIG */}
      <BncJack3D position={[0.06, -0.35, 0.84]} onClick={() => onSelectGuide('os_ch1')} />
      <BncJack3D position={[0.41, -0.35, 0.84]} onClick={() => onSelectGuide('os_ch2')} />
      <BncJack3D position={[0.74, -0.35, 0.84]} onClick={() => onSelectGuide('os_trig')} />
      {/* Nút POWER */}
      <mesh position={[1.12, -0.35, 0.85]} onClick={() => onSelectGuide('os_power')}>
        <boxGeometry args={[0.12, 0.09, 0.05]} />
        <meshStandardMaterial color={osPower ? '#22c55e' : '#ef4444'} roughness={0.35} />
      </mesh>
    </group>
  );
}

// ============================================================================
// TOÀN CẢNH BÀN LAB 3D BÀI 8
// ============================================================================

function Lab08Scene({
  circuitMode,
  N,
  C_uF,
  R_ohm,
  freqHz,
  fgPower,
  osPower,
  att20,
  voltsDiv,
  timeDiv,
  inten,
  zBlankingOn,
  onToggleZBlanking,
  physics,
  onSelectCoil,
  onSelectCap,
  onSelectRes,
  onSelectGuide,
}) {
  const steTex = useMemo(() => createSteBoardTexture(), []);
  useEffect(() => () => steTex.dispose(), [steTex]);

  // Tọa độ các chốt nối dây 3D
  const fgOut = [-2.87, 0.42, 0.42];
  const fgGnd = [-2.87, 0.34, 0.42];
  const osCh1 = [2.31, 0.19, 0.52];
  const osCh2 = [2.66, 0.19, 0.52];

  const coilPos = N === 500 ? [-0.62, 0.12, 0.48] : [-0.02, 0.12, 0.48];
  const capPos = C_uF === 1.0 ? [0.58, 0.12, 0.48] : [0.58, 0.12, 0.92];
  const resPos = R_ohm === 100 ? [0.02, 0.12, 1.08] : [-0.62, 0.12, 1.08];

  const coilLeft = [coilPos[0] - 0.2, 0.22, coilPos[2] + 0.14];
  const coilRight = [coilPos[0] + 0.2, 0.22, coilPos[2] + 0.14];
  const capLeft = [capPos[0] - 0.16, 0.22, capPos[2]];
  const capRight = [capPos[0] + 0.16, 0.22, capPos[2]];
  const resTop = [resPos[0] - 0.16, 0.22, resPos[2]];
  const resGnd = [resPos[0] + 0.16, 0.22, resPos[2]];

  return (
    <>
      <LabBench />

      {/* Máy phát hàm EZ FG-7002C bên trái */}
      <EzFg7002c3D
        position={[-2.25, 0.47, -0.35]}
        freqHz={freqHz}
        fgPower={fgPower}
        att20={att20}
        onSelectGuide={onSelectGuide}
      />

      {/* Dao động ký EZ OS-5030 30MHz bên phải */}
      <EzOs50303D
        position={[2.25, 0.57, -0.35]}
        osPower={osPower}
        circuitMode={circuitMode}
        physics={physics}
        voltsDiv={voltsDiv}
        timeDiv={timeDiv}
        inten={inten}
        zBlankingOn={zBlankingOn}
        onToggleZBlanking={onToggleZBlanking}
        onSelectGuide={onSelectGuide}
      />

      {/* Bảng cắm ma trận trắng LEYBOLD STE ở giữa phía trước */}
      <group position={[0, 0.06, 0.78]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.15, 0.12, 1.32]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.062, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.1, 1.28]} />
          <meshStandardMaterial map={steTex} roughness={0.45} />
        </mesh>
      </group>

      {/* Hai cuộn cảm STE (500 vòng cam nâu & 1000 vòng đỏ sẫm) */}
      <SteCoil3D position={[-0.62, 0.12, 0.48]} turns={500} active={N === 500} onClick={() => onSelectCoil(500)} />
      <SteCoil3D position={[-0.02, 0.12, 0.48]} turns={1000} active={N === 1000} onClick={() => onSelectCoil(1000)} />

      {/* Hai tụ điện STE xanh dương (1,0 µF & 4,7 µF) */}
      <SteCapacitor3D position={[0.58, 0.12, 0.48]} value_uF={1.0} active={C_uF === 1.0} onClick={() => onSelectCap(1.0)} />
      <SteCapacitor3D position={[0.58, 0.12, 0.92]} value_uF={4.7} active={C_uF === 4.7} onClick={() => onSelectCap(4.7)} />

      {/* Hai điện trở mẫu STE (100 Ω & 10 Ω) sát phía GND */}
      <SteResistor3D position={[0.02, 0.12, 1.08]} value_ohm={100} active={R_ohm === 100} onClick={() => onSelectRes(100)} />
      <SteResistor3D position={[-0.62, 0.12, 1.08]} value_ohm={10} active={R_ohm === 10} onClick={() => onSelectRes(10)} />

      {/* Hệ dây nối 3D tự động đổi theo 3 cấu hình mạch */}
      {/* Dây đỏ từ OUTPUT máy phát -> đầu vào cuộn L */}
      <DetailedWire3D start={fgOut} end={coilLeft} color="#ef4444" midLift={0.28} />
      {/* Dây đen mát chung từ máy phát -> chân GND của R */}
      <DetailedWire3D start={fgGnd} end={resGnd} color="#1e293b" midLift={0.14} />

      {circuitMode === 'parallel_lc' ? (
        <>
          {/* L song song C: nối chung đầu trái L-C và đầu phải L-C -> đầu trên R */}
          <DetailedWire3D start={coilLeft} end={capLeft} color="#f59e0b" midLift={0.22} />
          <DetailedWire3D start={coilRight} end={capRight} color="#f59e0b" midLift={0.2} />
          <DetailedWire3D start={capRight} end={resTop} color="#3b82f6" midLift={0.18} />
        </>
      ) : (
        <>
          {/* RLC nối tiếp: L -> C -> R */}
          <DetailedWire3D start={coilRight} end={capLeft} color="#f59e0b" midLift={0.22} />
          <DetailedWire3D start={capRight} end={resTop} color="#3b82f6" midLift={0.18} />
        </>
      )}

      {/* Dây đo về Dao động ký OS-5030 */}
      {circuitMode === 'xy_phase' ? (
        <>
          {/* CH1 [X] đo u_E tại đầu vào mạch; CH2 [Y] đo u_R trên R */}
          <DetailedWire3D start={coilLeft} end={osCh1} color="#22c55e" midLift={0.34} />
          <DetailedWire3D start={resTop} end={osCh2} color="#eab308" midLift={0.28} />
        </>
      ) : (
        <>
          {/* CH1 đo trực tiếp u_R trên điện trở mẫu R */}
          <DetailedWire3D start={resTop} end={osCh1} color="#22c55e" midLift={0.28} />
          <DetailedWire3D start={resGnd} end={[osCh1[0] - 0.14, osCh1[1], osCh1[2]]} color="#0f172a" midLift={0.16} />
        </>
      )}

      {/* Dây nối vòng ra mặt sau vào Ngõ Z (Chốt 31 — EXT BLANKING) của OS-5030 khi bật */}
      {zBlankingOn && (
        <DetailedWire3D
          start={[-3.11, 0.42, 0.42]}
          end={[2.43, 0.51, -1.23]}
          waypoints={[
            [-3.42, 0.46, 0.15],
            [-3.45, 0.38, -1.35],
            [0.0, 0.28, -1.48],
            [2.43, 0.48, -1.46],
          ]}
          color="#0ea5e9"
          radius={0.02}
        />
      )}
    </>
  );
}

// ============================================================================
// 2D CRT OSCILLOSCOPE PREVIEW (Live)
// ============================================================================

function Lab08Crt2D({ osPower, circuitMode, physics, voltsDiv, timeDiv, inten, zBlankingOn }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    let phase = 0;
    const render = () => {
      const c = canvasRef.current;
      if (c) {
        const ctx = c.getContext('2d');
        const w = c.width;
        const h = c.height;
        phase += 0.07;

        ctx.fillStyle = '#04140f';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(110, 231, 183, 0.18)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 10; i += 1) {
          const x = (i / 10) * w;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let j = 0; j <= 8; j += 1) {
          const y = (j / 8) * h;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(110, 231, 183, 0.42)';
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.moveTo(w / 2, 0);
        ctx.lineTo(w / 2, h);
        ctx.stroke();

        if (osPower) {
          const pxPerDivY = h / 8;
          const ampPx = clamp((physics.U_R / Math.max(voltsDiv, 0.1)) * pxPerDivY * 0.75, 2, h * 0.46);
          ctx.strokeStyle = `rgba(74, 222, 128, ${clamp(0.45 + inten * 0.55, 0.4, 1)})`;
          ctx.shadowColor = '#22c55e';
          ctx.shadowBlur = 8 * inten;
          ctx.lineWidth = 2.4;
          ctx.setLineDash(zBlankingOn ? [10, 8] : []);
          ctx.beginPath();

          if (circuitMode === 'xy_phase') {
            const phi = (physics.phiDeg * Math.PI) / 180;
            const ax = clamp((physics.U_E_load / Math.max(voltsDiv * 2, 0.2)) * pxPerDivY * 0.75, 16, w * 0.42);
            const ay = ampPx;
            for (let i = 0; i <= 160; i += 1) {
              const t = (i / 160) * Math.PI * 2;
              const x = w / 2 + ax * Math.sin(t);
              const y = h / 2 - ay * Math.sin(t - phi);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
          } else {
            const cycles = clamp((timeDiv * 10) / (1000 / Math.max(physics.f_lt, 100)) * 2.2, 1.5, 8);
            for (let x = 0; x <= w; x += 2) {
              const t = (x / w) * Math.PI * 2 * cycles + phase;
              const y = h / 2 - ampPx * Math.sin(t);
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.shadowBlur = 0;
        }
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [osPower, circuitMode, physics, voltsDiv, timeDiv, inten, zBlankingOn]);

  return (
    <div className="relative overflow-hidden rounded-xl border border-emerald-500/40 bg-slate-950">
      <canvas ref={canvasRef} width={340} height={164} className="block h-[148px] w-full" />
      <div className="pointer-events-none absolute left-2 top-1.5 flex items-center gap-1.5 rounded bg-slate-950/75 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
        <span>{circuitMode === 'xy_phase' ? 'OS-5030 • X–Y (Lissajous)' : 'OS-5030 • CH1 (Y–t)'}</span>
        {physics.isResonant && (
          <span className="rounded bg-amber-500/25 px-1.5 py-0.2 text-amber-200">CỘNG HƯỞNG!</span>
        )}
        {zBlankingOn && (
          <span className="rounded bg-sky-500/25 px-1.5 py-0.2 text-sky-200">Z-BLANKING</span>
        )}
      </div>
      <div className="pointer-events-none absolute bottom-1.5 right-2 rounded bg-slate-950/75 px-2 py-0.5 text-[10px] text-slate-300">
        {voltsDiv} V/div • {circuitMode === 'xy_phase' ? 'X–Y' : `${timeDiv} ms/div`}
      </div>
    </div>
  );
}

// ============================================================================
// 2 SƠ ĐỒ MẠCH 2D CHUẨN GIÁO TRÌNH ĐỂ HỌC THUỘC ĐI THI (1 MẠCH = 1 HÌNH)
// ============================================================================

function Lab08CircuitDiagrams2D({ activeMode }) {
  return (
    <div className="space-y-3">
      {/* Hình 1: Mạch RLC mắc nối tiếp (chuẩn giáo trình HUS) */}
      <div
        className={`rounded-xl border p-3 ${
          activeMode === 'series_rlc' || activeMode === 'xy_phase'
            ? 'border-sky-400/70 bg-slate-900/95'
            : 'border-slate-700/80 bg-slate-900/70'
        }`}
      >
        <p className="mb-1.5 text-xs font-bold text-sky-300">
          Hình 1: Mạch <em>R</em>–<em>L</em>–<em>C</em> mắc nối tiếp (chuẩn giáo trình)
        </p>
        <svg viewBox="0 0 420 260" className="w-full rounded-lg border border-slate-700 bg-white">
          <g stroke="#0f172a" strokeWidth="2" fill="none">
            {/* Dây trên từ Nguồn (trái) -> nút đỉnh -> chốt đo U_E (phải) */}
            <line x1="68" y1="34" x2="346" y2="34" />
            <circle cx="62" cy="34" r="5" fill="#ffffff" />
            <circle cx="62" cy="218" r="5" fill="#ffffff" />
            <circle cx="62" cy="126" r="18" fill="#f8fafc" stroke="#0284c7" />
            <path d="M 52 126 Q 57 117 62 126 T 72 126" stroke="#0284c7" />
            <line x1="62" y1="39" x2="62" y2="108" />
            <line x1="62" y1="144" x2="62" y2="213" />

            {/* Trục dọc chính: nút đỉnh -> L -> C -> nút U_R -> R -> GND */}
            <circle cx="196" cy="34" r="3.5" fill="#0f172a" />
            <line x1="196" y1="34" x2="196" y2="50" />
            {/* Cuộn cảm L */}
            <path d="M 196,50 C 211,53 211,61 196,64 C 211,67 211,75 196,78 C 211,81 211,89 196,92 C 211,95 211,103 196,106" stroke="#c2410c" strokeWidth="2.2" />
            <line x1="196" y1="106" x2="196" y2="122" />
            {/* Tụ điện C */}
            <line x1="178" y1="122" x2="214" y2="122" stroke="#0284c7" strokeWidth="2.8" />
            <line x1="178" y1="132" x2="214" y2="132" stroke="#0284c7" strokeWidth="2.8" />
            <line x1="196" y1="132" x2="196" y2="164" />

            {/* Nút trích đo U_R */}
            <circle cx="196" cy="150" r="3.5" fill="#15803d" />
            <line x1="196" y1="150" x2="296" y2="150" stroke="#15803d" />
            <circle cx="301" cy="150" r="5" fill="#ffffff" stroke="#15803d" />

            {/* Điện trở mẫu R đặt sát GND */}
            <rect x="186" y="164" width="20" height="38" fill="#fef3c7" stroke="#b45309" />
            <line x1="196" y1="202" x2="196" y2="218" />

            {/* Dây chung nối đất (GND) phía dưới */}
            <line x1="68" y1="218" x2="346" y2="218" />
            <circle cx="196" cy="218" r="3.5" fill="#0f172a" />
            <line x1="196" y1="218" x2="196" y2="233" />
            <line x1="181" y1="233" x2="211" y2="233" strokeWidth="2.2" />
            <line x1="186" y1="239" x2="206" y2="239" />
            <line x1="191" y1="245" x2="201" y2="245" />

            {/* Chốt đo U_E & U_R bên phải */}
            <circle cx="351" cy="34" r="5" fill="#ffffff" stroke="#dc2626" />
            <circle cx="351" cy="218" r="5" fill="#ffffff" />
            <circle cx="301" cy="218" r="5" fill="#ffffff" />
            <line x1="351" y1="43" x2="351" y2="209" stroke="#dc2626" strokeWidth="1.4" strokeDasharray="4,3" />
            <line x1="301" y1="159" x2="301" y2="209" stroke="#15803d" strokeWidth="1.4" strokeDasharray="4,3" />
          </g>
          <g fill="#0f172a" fontFamily="Times New Roman, serif" fontSize="13" fontWeight="bold">
            <text x="12" y="130" fill="#0284c7">Nguồn</text>
            <text x="220" y="82" fill="#c2410c">L</text>
            <text x="220" y="132" fill="#0284c7">C</text>
            <text x="168" y="187" fill="#b45309">R</text>
            <text x="364" y="130" fill="#dc2626">U<tspan dy="3" fontSize="10">E</tspan></text>
            <text x="312" y="188" fill="#15803d">U<tspan dy="3" fontSize="10">R</tspan></text>
            <text x="218" y="244" fontSize="11">GND chung</text>
          </g>
        </svg>
        <p className="mt-1.5 text-[11px] leading-snug text-slate-300">
          <strong>Cấu tạo &amp; lý do mắc:</strong> Cuộn <em>L</em> nối tiếp tụ <em>C</em> tạo cộng hưởng điện áp tại <em>f</em><sub>R</sub>; điện trở mẫu <em>R</em> đặt sát dây chung <code>GND</code> để trích dòng qua <em>U</em><sub>R</sub> = <em>I·R</em> (đạt cực đại tại <em>f</em><sub>R</sub>). Chốt <em>U</em><sub>E</sub> đo áp toàn mạch, chốt <em>U</em><sub>R</sub> đo áp trên <em>R</em>, dùng chung dây mát <code>GND</code> nên hai kênh dao động ký không làm ngắn mạch <em>L</em> hoặc <em>C</em>.
        </p>
      </div>

      {/* Hình 2: Mạch RLC mắc song song (chuẩn giáo trình HUS) */}
      <div
        className={`rounded-xl border p-3 ${
          activeMode === 'parallel_lc'
            ? 'border-sky-400/70 bg-slate-900/95'
            : 'border-slate-700/80 bg-slate-900/70'
        }`}
      >
        <p className="mb-1.5 text-xs font-bold text-amber-300">
          Hình 2: Mạch <em>R</em>–<em>L</em>–<em>C</em> mắc song song — (<em>L</em> ∥ <em>C</em>) nối tiếp <em>R</em>
        </p>
        <svg viewBox="0 0 420 260" className="w-full rounded-lg border border-slate-700 bg-white">
          <g stroke="#0f172a" strokeWidth="2" fill="none">
            <line x1="68" y1="34" x2="346" y2="34" />
            <circle cx="62" cy="34" r="5" fill="#ffffff" />
            <circle cx="62" cy="218" r="5" fill="#ffffff" />
            <circle cx="62" cy="126" r="18" fill="#f8fafc" stroke="#0284c7" />
            <path d="M 52 126 Q 57 117 62 126 T 72 126" stroke="#0284c7" />
            <line x1="62" y1="39" x2="62" y2="108" />
            <line x1="62" y1="144" x2="62" y2="213" />

            {/* Nút đỉnh rẽ 2 nhánh song song L (x=156) và C (x=236) */}
            <circle cx="196" cy="34" r="3.5" fill="#0f172a" />
            <line x1="196" y1="34" x2="196" y2="54" />
            <line x1="156" y1="54" x2="236" y2="54" />

            {/* Nhánh trái: Cuộn cảm L */}
            <line x1="156" y1="54" x2="156" y2="66" />
            <path d="M 156,66 C 171,69 171,77 156,80 C 171,83 171,91 156,94 C 171,97 171,105 156,108 C 171,111 171,119 156,122" stroke="#c2410c" strokeWidth="2.2" />
            <line x1="156" y1="122" x2="156" y2="138" />

            {/* Nhánh phải: Tụ điện C */}
            <line x1="236" y1="54" x2="236" y2="90" />
            <line x1="220" y1="90" x2="252" y2="90" stroke="#0284c7" strokeWidth="2.8" />
            <line x1="220" y1="100" x2="252" y2="100" stroke="#0284c7" strokeWidth="2.8" />
            <line x1="236" y1="100" x2="236" y2="138" />

            {/* Chập 2 nhánh tại nút trích đo U_R */}
            <line x1="156" y1="138" x2="236" y2="138" />
            <line x1="196" y1="138" x2="196" y2="164" />
            <circle cx="196" cy="150" r="3.5" fill="#15803d" />
            <line x1="196" y1="150" x2="296" y2="150" stroke="#15803d" />
            <circle cx="301" cy="150" r="5" fill="#ffffff" stroke="#15803d" />

            {/* Điện trở mẫu R đặt sát GND */}
            <rect x="186" y="164" width="20" height="38" fill="#fef3c7" stroke="#b45309" />
            <line x1="196" y1="202" x2="196" y2="218" />

            {/* Dây chung nối đất (GND) */}
            <line x1="68" y1="218" x2="346" y2="218" />
            <circle cx="196" cy="218" r="3.5" fill="#0f172a" />
            <line x1="196" y1="218" x2="196" y2="233" />
            <line x1="181" y1="233" x2="211" y2="233" strokeWidth="2.2" />
            <line x1="186" y1="239" x2="206" y2="239" />
            <line x1="191" y1="245" x2="201" y2="245" />

            {/* Chốt đo U_E & U_R bên phải */}
            <circle cx="351" cy="34" r="5" fill="#ffffff" stroke="#dc2626" />
            <circle cx="351" cy="218" r="5" fill="#ffffff" />
            <circle cx="301" cy="218" r="5" fill="#ffffff" />
            <line x1="351" y1="43" x2="351" y2="209" stroke="#dc2626" strokeWidth="1.4" strokeDasharray="4,3" />
            <line x1="301" y1="159" x2="301" y2="209" stroke="#15803d" strokeWidth="1.4" strokeDasharray="4,3" />
          </g>
          <g fill="#0f172a" fontFamily="Times New Roman, serif" fontSize="13" fontWeight="bold">
            <text x="12" y="130" fill="#0284c7">Nguồn</text>
            <text x="130" y="99" fill="#c2410c">L</text>
            <text x="258" y="99" fill="#0284c7">C</text>
            <text x="168" y="187" fill="#b45309">R</text>
            <text x="364" y="130" fill="#dc2626">U<tspan dy="3" fontSize="10">E</tspan></text>
            <text x="312" y="188" fill="#15803d">U<tspan dy="3" fontSize="10">R</tspan></text>
            <text x="218" y="244" fontSize="11">GND chung</text>
          </g>
        </svg>
        <p className="mt-1.5 text-[11px] leading-snug text-slate-300">
          <strong>Cấu tạo &amp; lý do mắc:</strong> Nhánh song song <em>L</em> ∥ <em>C</em> có tổng trở đạt cực đại tại <em>f</em><sub>R</sub> làm dòng mạch chính giảm nhỏ nhất; điện trở mẫu <em>R</em> đặt sát <code>GND</code> trích dòng qua <em>U</em><sub>R</sub> = <em>I·R</em> (cực tiểu tại <em>f</em><sub>R</sub>). Khi đo pha <code>X–Y</code>, nối <code>CH1</code> vào chốt <em>U</em><sub>E</sub> và <code>CH2</code> vào chốt <em>U</em><sub>R</sub> chung dây <code>GND</code> phía dưới.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT: Lab08
// ============================================================================

export default function Lab08({ onOpenStudy, onLabContextChange }) {
  const simData = lab08SimFallback;

  const [circuitMode, setCircuitMode] = useState('series_rlc');
  const [N, setN] = useState(1000);
  const [C_uF, setC_uF] = useState(1.0);
  const [R_ohm, setR_ohm] = useState(100);
  const [freqHz, setFreqHz] = useState(1220);
  const [U_E, setU_E] = useState(6.0);

  // Trạng thái thiết bị
  const [fgPower, setFgPower] = useState(true);
  const [att20, setAtt20] = useState(false);
  const [osPower, setOsPower] = useState(true);
  const [voltsDiv, setVoltsDiv] = useState(2);
  const [timeDiv, setTimeDiv] = useState(0.5);
  const [coupling, setCoupling] = useState('AC');
  const [inten, setInten] = useState(0.85);
  const [zBlankingOn, setZBlankingOn] = useState(false);

  // Điều hướng panel bên phải
  const [rightSection, setRightSection] = useState('controls'); // controls | diagrams | data
  const [deviceTab, setDeviceTab] = useState('os5030'); // os5030 | fg7002c
  const [dataTab, setDataTab] = useState('summary'); // summary | series | parallel | log
  const [selectedGuideKey, setSelectedGuideKey] = useState('fg_freq');
  const [measurements, setMeasurements] = useState([]);

  const physics = useMemo(
    () =>
      computeLab08Physics({
        circuitMode,
        N,
        C_uF,
        R_ohm,
        freqHz,
        U_E,
        fgPower,
        osPower,
        att20,
      }),
    [circuitMode, N, C_uF, R_ohm, freqHz, U_E, fgPower, osPower, att20]
  );

  // Báo ngữ cảnh lên App
  useEffect(() => {
    if (typeof onLabContextChange === 'function') {
      onLabContextChange({
        circuitMode,
        N,
        C_uF,
        R_ohm,
        freqHz,
        U_R: Number(physics.U_R.toFixed(2)),
        Z_meas: Number(physics.Z_meas.toFixed(1)),
      });
    }
  }, [circuitMode, N, C_uF, R_ohm, freqHz, physics.U_R, physics.Z_meas, onLabContextChange]);

  const applyPreset = (mode) => {
    setCircuitMode(mode);
    setFgPower(true);
    setOsPower(true);
    setAtt20(false);
    setCoupling('AC');
    setZBlankingOn(false);
    if (mode === 'series_rlc') {
      setN(1000);
      setC_uF(1.0);
      setR_ohm(100);
      setFreqHz(1220);
      setVoltsDiv(2);
      setTimeDiv(0.5);
      setSelectedGuideKey('fg_freq');
    } else if (mode === 'parallel_lc') {
      setN(1000);
      setC_uF(1.0);
      setR_ohm(100);
      setFreqHz(1220);
      setVoltsDiv(0.5);
      setTimeDiv(0.5);
      setSelectedGuideKey('os_volts');
    } else {
      setN(1000);
      setC_uF(1.0);
      setR_ohm(100);
      setFreqHz(1198);
      setVoltsDiv(2);
      setSelectedGuideKey('os_time');
    }
  };

  const handleSnapResonance = () => {
    setFreqHz(Math.round(physics.f_res_actual));
  };

  const handleRecordPoint = () => {
    setMeasurements((prev) => [
      {
        id: Date.now(),
        mode: circuitMode === 'series_rlc' ? 'Nối tiếp' : circuitMode === 'parallel_lc' ? 'Song song' : 'Pha X–Y',
        combo: `${N}v / ${fmtVi(C_uF, 1)}µF / ${R_ohm}Ω`,
        f: Math.round(freqHz),
        ur: fmtVi(physics.U_R, 2),
        z: fmtVi(physics.Z_meas, 1),
        phi: `${fmtVi(physics.phiDeg, 1)}°`,
      },
      ...prev.slice(0, 19),
    ]);
  };

  const activeGuide = DEVICE_CONTROLS_GUIDE[selectedGuideKey] || DEVICE_CONTROLS_GUIDE.fg_freq;

  // Dữ liệu đồ thị Z_s(f) và Z_p(f)
  const seriesChartData = useMemo(
    () =>
      simData.datasets.seriesImpedance.map((row) => ({
        x: row.f_Hz,
        z100: row.Zs_100,
        z10: row.Zs_10,
        zlt: row.Zs_lt,
      })),
    [simData]
  );

  const parallelChartData = useMemo(
    () =>
      simData.datasets.parallelImpedance.map((row) => ({
        x: row.f_Hz,
        z100: row.Zp_100,
        z10: row.Zp_10,
        zlt: Math.min(row.Zp_lt, 1500),
      })),
    [simData]
  );

  return (
    <div className="relative flex h-full w-full flex-col bg-slate-950 text-slate-100 lg:flex-row">
      {/* CỘT TRÁI: KHUNG MÔ PHỎNG 3D */}
      <div className="relative h-[46vh] w-full flex-1 lg:h-full">
        <Canvas shadows camera={{ position: [0, 3.25, 4.75], fov: 40 }} dpr={[1, 2]}>
          <Lab08Scene
            circuitMode={circuitMode}
            N={N}
            C_uF={C_uF}
            R_ohm={R_ohm}
            freqHz={freqHz}
            fgPower={fgPower}
            osPower={osPower}
            att20={att20}
            voltsDiv={voltsDiv}
            timeDiv={timeDiv}
            inten={inten}
            zBlankingOn={zBlankingOn}
            onToggleZBlanking={() => setZBlankingOn((v) => !v)}
            physics={physics}
            onSelectCoil={(val) => setN(val)}
            onSelectCap={(val) => setC_uF(val)}
            onSelectRes={(val) => setR_ohm(val)}
            onSelectGuide={(key) => setSelectedGuideKey(key)}
          />
        </Canvas>

        {/* Thanh nổi trên góc trái 3D: Tên bài & nút mở hồ sơ ôn thi */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 backdrop-blur">
            <Activity className="h-4 w-4 text-sky-400" />
            <span className="text-xs font-bold text-slate-100">
              Bài 8: Cộng hưởng điện RLC (EZ FG-7002C • STE • OS-5030)
            </span>
          </div>
          {typeof onOpenStudy === 'function' && (
            <div className="pointer-events-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenStudy('report')}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-950/90 px-2.5 py-1 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-900"
              >
                <FileText className="h-3.5 w-3.5" /> Báo cáo &amp; PDF
              </button>
              <button
                type="button"
                onClick={() => onOpenStudy('qa')}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-amber-500/50 bg-amber-950/90 px-2.5 py-1 text-xs font-semibold text-amber-200 transition hover:bg-amber-900"
              >
                <MessageSquareQuote className="h-3.5 w-3.5" /> Vấn đáp HUS
              </button>
            </div>
          )}
        </div>

        {/* Thẻ giải thích nút đang chọn góc dưới trái */}
        <div className="pointer-events-auto absolute bottom-3 left-3 max-w-md rounded-xl border border-sky-500/40 bg-slate-950/90 px-3 py-2 shadow-lg backdrop-blur">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-300">
            <Info className="h-3.5 w-3.5 shrink-0" />
            <span>
              [{activeGuide.device}] {activeGuide.name}
            </span>
          </div>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-200">{activeGuide.desc}</p>
        </div>
      </div>

      {/* CỘT PHẢI: PANEL ĐIỀU KHIỂN + DAO ĐỘNG KÝ 2D + SƠ ĐỒ 2D + SỐ LIỆU */}
      <aside className="flex h-[54vh] w-full flex-col border-t border-slate-800 bg-slate-900/95 lg:h-full lg:w-[440px] lg:border-l lg:border-t-0">
        {/* Thanh chọn nhanh 3 cấu hình mạch */}
        <div className="border-b border-slate-800 p-2.5">
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Chọn nhanh cấu hình mạch Bài 8
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'series_rlc', label: 'RLC nối tiếp' },
              { id: 'parallel_lc', label: '(L ∥ C) nt R' },
              { id: 'xy_phase', label: 'Đo pha X–Y' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p.id)}
                className={`min-h-[36px] cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
                  circuitMode === p.id
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                    : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Màn CRT 2D live + Đồng hồ số */}
        <div className="space-y-2 border-b border-slate-800 p-2.5">
          <Lab08Crt2D
            osPower={osPower}
            circuitMode={circuitMode}
            physics={physics}
            voltsDiv={voltsDiv}
            timeDiv={timeDiv}
            inten={inten}
            zBlankingOn={zBlankingOn}
          />
          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded-lg border border-emerald-500/35 bg-slate-950/90 px-2 py-1.5">
              <p className="text-[10px] font-semibold text-emerald-300">Tần số <em>f</em></p>
              <p className="font-mono text-sm font-bold text-emerald-100">
                {freqHz >= 1000 ? `${fmtVi(freqHz / 1000, 3)} kHz` : `${Math.round(freqHz)} Hz`}
              </p>
            </div>
            <div className="rounded-lg border border-sky-500/35 bg-slate-950/90 px-2 py-1.5">
              <p className="text-[10px] font-semibold text-sky-300">Áp mẫu <em>U</em><sub>R</sub></p>
              <p className="font-mono text-sm font-bold text-sky-100">{fmtVi(physics.U_R, 2)} V</p>
            </div>
            <div className="rounded-lg border border-amber-500/35 bg-slate-950/90 px-2 py-1.5">
              <p className="text-[10px] font-semibold text-amber-300">
                Tổng trở {circuitMode === 'parallel_lc' ? <><em>Z</em><sub>p</sub></> : <><em>Z</em><sub>s</sub></>}
              </p>
              <p className="font-mono text-sm font-bold text-amber-100">
                {physics.Z_meas > 5000 ? '>5k Ω' : `${fmtVi(physics.Z_meas, 1)} Ω`}
              </p>
            </div>
          </div>
        </div>

        {/* Thanh chuyển 3 khu vực: Điều khiển | Sơ đồ 2D | Số liệu */}
        <div className="grid grid-cols-3 border-b border-slate-800 bg-slate-950/60">
          {[
            { id: 'controls', label: 'Nút & Linh kiện', icon: Sliders },
            { id: 'diagrams', label: 'Sơ đồ 2D (2)', icon: Cable },
            { id: 'data', label: 'Số liệu & Đồ thị', icon: BookOpenCheck },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setRightSection(t.id)}
                className={`flex min-h-[38px] cursor-pointer items-center justify-center gap-1 border-b-2 px-2 py-1.5 text-[11px] font-bold transition ${
                  rightSection === t.id
                    ? 'border-sky-400 bg-slate-900 text-sky-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap">{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* NỘI DUNG CUỘN CỦA PANEL PHẢI */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {rightSection === 'controls' && (
            <>
              {/* Chọn linh kiện STE + thanh trượt tần số */}
              <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 p-2.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-200">Linh kiện trên bảng STE</span>
                  <span className="text-[11px] text-sky-300">
                    <em>f</em><sub>R,lt</sub> = {fmtVi(physics.f_lt, 2)} Hz
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                  <div className="space-y-1">
                    <span className="block text-[10px] text-slate-400">Cuộn cảm L</span>
                    <div className="flex gap-1">
                      {[500, 1000].map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setN(v)}
                          className={`flex-1 cursor-pointer rounded border py-1 font-bold ${
                            N === v
                              ? 'border-orange-400 bg-orange-500/20 text-orange-200'
                              : 'border-slate-700 bg-slate-800 text-slate-300'
                          }`}
                        >
                          {v}v
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] text-slate-400">Tụ điện C</span>
                    <div className="flex gap-1">
                      {[1.0, 4.7].map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setC_uF(v)}
                          className={`flex-1 cursor-pointer rounded border py-1 font-bold ${
                            C_uF === v
                              ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                              : 'border-slate-700 bg-slate-800 text-slate-300'
                          }`}
                        >
                          {fmtVi(v, 1)}µ
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] text-slate-400">Điện trở R</span>
                    <div className="flex gap-1">
                      {[100, 10].map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setR_ohm(v)}
                          className={`flex-1 cursor-pointer rounded border py-1 font-bold ${
                            R_ohm === v
                              ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                              : 'border-slate-700 bg-slate-800 text-slate-300'
                          }`}
                        >
                          {v}Ω
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Chỉnh tần số f */}
                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-300">Tần số phát <em>f</em> (50 – 20000 Hz)</span>
                    <span className="font-mono font-bold text-emerald-300">{Math.round(freqHz)} Hz</span>
                  </div>
                  <input
                    type="range"
                    min={Math.log10(50)}
                    max={Math.log10(20000)}
                    step={0.002}
                    value={Math.log10(clamp(freqHz, 50, 20000))}
                    onChange={(e) => {
                      setFreqHz(Math.round(Math.pow(10, parseFloat(e.target.value))));
                      setSelectedGuideKey('fg_freq');
                    }}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                  <div className="mt-1.5 flex gap-1.5">
                    <button
                      type="button"
                      onClick={handleSnapResonance}
                      className="flex-1 cursor-pointer rounded-lg border border-amber-500/50 bg-amber-500/15 py-1.5 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25"
                    >
                      Nhảy tới cộng hưởng ({Math.round(physics.f_res_actual)} Hz)
                    </button>
                    <button
                      type="button"
                      onClick={handleRecordPoint}
                      className="cursor-pointer rounded-lg border border-sky-500/50 bg-sky-500/20 px-3 py-1.5 text-[11px] font-bold text-sky-200 hover:bg-sky-500/30"
                    >
                      Ghi điểm ({measurements.length})
                    </button>
                  </div>
                </div>
              </div>

              {/* 2 Tab thiết bị: OS-5030 | EZ FG-7002C */}
              <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 p-2.5">
                <div className="mb-2.5 grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDeviceTab('os5030')}
                    className={`cursor-pointer rounded-lg border py-1.5 text-xs font-bold ${
                      deviceTab === 'os5030'
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-slate-700 bg-slate-800 text-slate-300'
                    }`}
                  >
                    OS-5030 30MHz
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeviceTab('fg7002c')}
                    className={`cursor-pointer rounded-lg border py-1.5 text-xs font-bold ${
                      deviceTab === 'fg7002c'
                        ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                        : 'border-slate-700 bg-slate-800 text-slate-300'
                    }`}
                  >
                    EZ FG-7002C
                  </button>
                </div>

                {deviceTab === 'os5030' ? (
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-300">Nguồn POWER</span>
                      <button
                        type="button"
                        onClick={() => {
                          setOsPower((v) => !v);
                          setSelectedGuideKey('os_power');
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded px-2.5 py-1 text-[11px] font-bold ${
                          osPower ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        <Power className="h-3 w-3" /> {osPower ? 'BẬT' : 'TẮT'}
                      </button>
                    </div>
                    <div>
                      <span className="mb-1 block text-[11px] text-slate-400">VOLTS/DIV (Độ nhạy đứng)</span>
                      <div className="grid grid-cols-6 gap-1">
                        {VOLTS_STEPS.map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => {
                              setVoltsDiv(v);
                              setSelectedGuideKey('os_volts');
                            }}
                            className={`cursor-pointer rounded border py-1 text-[10px] font-bold ${
                              voltsDiv === v
                                ? 'border-emerald-400 bg-emerald-500/25 text-emerald-200'
                                : 'border-slate-700 bg-slate-800 text-slate-300'
                            }`}
                          >
                            {v}V
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="mb-1 block text-[11px] text-slate-400">TIME/DIV (Quét ngang / X–Y)</span>
                      <div className="grid grid-cols-4 gap-1">
                        {[0.1, 0.2, 0.5, 1, 2, 5].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              setTimeDiv(t);
                              if (circuitMode === 'xy_phase') setCircuitMode('series_rlc');
                              setSelectedGuideKey('os_time');
                            }}
                            className={`cursor-pointer rounded border py-1 text-[10px] font-bold ${
                              circuitMode !== 'xy_phase' && timeDiv === t
                                ? 'border-emerald-400 bg-emerald-500/25 text-emerald-200'
                                : 'border-slate-700 bg-slate-800 text-slate-300'
                            }`}
                          >
                            {t}ms
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            setCircuitMode('xy_phase');
                            setSelectedGuideKey('os_time');
                          }}
                          className={`col-span-2 cursor-pointer rounded border py-1 text-[10px] font-bold ${
                            circuitMode === 'xy_phase'
                              ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                              : 'border-slate-700 bg-slate-800 text-slate-300'
                          }`}
                        >
                          X–Y (Pha φ)
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400">AC / GND / DC</span>
                      <div className="flex gap-1">
                        {['AC', 'GND', 'DC'].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              setCoupling(c);
                              setSelectedGuideKey('os_coupling');
                            }}
                            className={`cursor-pointer rounded border px-2 py-0.5 text-[10px] font-bold ${
                              coupling === c
                                ? 'border-sky-400 bg-sky-500/25 text-sky-200'
                                : 'border-slate-700 bg-slate-800 text-slate-300'
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>INTEN (Độ sáng tia)</span>
                        <span>{Math.round(inten * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={0.3}
                        max={1}
                        step={0.05}
                        value={inten}
                        onChange={(e) => {
                          setInten(parseFloat(e.target.value));
                          setSelectedGuideKey('os_inten');
                        }}
                        className="w-full accent-emerald-400 cursor-pointer"
                      />
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                      <span className="text-[11px] text-sky-300 font-semibold">Ngõ Z mặt sau (Chốt 31)</span>
                      <button
                        type="button"
                        onClick={() => {
                          setZBlankingOn((v) => !v);
                          setSelectedGuideKey('os_z');
                        }}
                        className={`cursor-pointer rounded border px-2.5 py-1 text-[10.5px] font-bold ${
                          zBlankingOn
                            ? 'border-sky-400 bg-sky-500/25 text-sky-200'
                            : 'border-slate-700 bg-slate-800 text-slate-300'
                        }`}
                      >
                        {zBlankingOn ? 'Rút dây Z (Đang cắm)' : 'Cắm dây Z (Blanking)'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-300">Nguồn POWER</span>
                      <button
                        type="button"
                        onClick={() => {
                          setFgPower((v) => !v);
                          setSelectedGuideKey('fg_power');
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded px-2.5 py-1 text-[11px] font-bold ${
                          fgPower ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        <Power className="h-3 w-3" /> {fgPower ? 'BẬT' : 'TẮT'}
                      </button>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-[11px] text-slate-400">
                        <span>AMPL — Suất điện động nguồn U_E</span>
                        <span className="font-bold text-sky-300">{fmtVi(U_E, 1)} V</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        step={0.5}
                        value={U_E}
                        onChange={(e) => {
                          setU_E(parseFloat(e.target.value));
                          setSelectedGuideKey('fg_ampl');
                        }}
                        className="w-full accent-sky-400 cursor-pointer"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">Suy giảm ATT (−20 dB)</span>
                      <button
                        type="button"
                        onClick={() => {
                          setAtt20((v) => !v);
                          setSelectedGuideKey('fg_ampl');
                        }}
                        className={`cursor-pointer rounded border px-2.5 py-1 text-[11px] font-bold ${
                          att20
                            ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                            : 'border-slate-700 bg-slate-800 text-slate-300'
                        }`}
                      >
                        {att20 ? 'ĐANG BẬT (−20 dB)' : 'TẮT (Chuẩn)'}
                      </button>
                    </div>
                    <div>
                      <span className="mb-1 block text-[11px] text-slate-400">Mốc tần số chuẩn Bảng 4–5 (Hz)</span>
                      <div className="grid grid-cols-5 gap-1">
                        {[50, 200, 500, 1000, 1220, 1500, 2000, 5000, 10000, 20000].map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => {
                              setFreqHz(f);
                              setSelectedGuideKey('fg_range');
                            }}
                            className={`cursor-pointer rounded border py-1 text-[10px] font-bold ${
                              Math.round(freqHz) === f
                                ? 'border-sky-400 bg-sky-500/25 text-sky-200'
                                : 'border-slate-700 bg-slate-800 text-slate-300'
                            }`}
                          >
                            {f >= 1000 ? `${f / 1000}k` : f}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {rightSection === 'diagrams' && <Lab08CircuitDiagrams2D activeMode={circuitMode} />}

          {rightSection === 'data' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: 'summary', label: 'Bảng 2–3–6' },
                  { id: 'series', label: 'Z_s (B4–7)' },
                  { id: 'parallel', label: 'Z_p (B5–8)' },
                  { id: 'log', label: `Đo 3D (${measurements.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDataTab(t.id)}
                    className={`cursor-pointer rounded-lg border py-1.5 text-[10px] font-bold whitespace-nowrap ${
                      dataTab === t.id
                        ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                        : 'border-slate-700 bg-slate-800 text-slate-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {dataTab === 'summary' && (
                <div className="overflow-x-auto rounded-lg border border-slate-700">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-slate-800 text-slate-300">
                      <tr>
                        <th className="p-1.5">Tổ hợp</th>
                        <th className="p-1.5"><em>f</em><sub>lt</sub></th>
                        <th className="p-1.5"><em>f</em><sub>NT</sub></th>
                        <th className="p-1.5"><em>f</em><sub>SS</sub></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {simData.datasets.resonanceSummary.map((r, i) => (
                        <tr key={i} className="hover:bg-slate-800/60">
                          <td className="p-1.5 font-semibold">{r.N}v / {fmtVi(r.C_uF, 1)}µF</td>
                          <td className="p-1.5">{fmtVi(r.f_lt_Hz, 2)}</td>
                          <td className="p-1.5 text-emerald-300">
                            {fmtVi(r.f_nt_Hz, 2)} ({fmtVi(r.saiSo_nt_pct, 2)}%)
                          </td>
                          <td className="p-1.5 text-amber-300">
                            {fmtVi(r.f_ss_Hz, 2)} ({fmtVi(r.saiSo_ss_pct, 2)}%)
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {dataTab === 'series' && (
                <div className="space-y-2">
                  <ExperimentChart
                    title="Đặc tuyến tổng trở nối tiếp Z_s(f) — R = 100 Ω (N = 1000, C = 1,0 µF)"
                    data={seriesChartData}
                    xKey="x"
                    yKey="z100"
                    xLabel="f (Hz)"
                    yLabel="Z_s (Ω)"
                    seriesName="Z_s (R = 100 Ω)"
                    color="#38bdf8"
                    height={185}
                    decimalComma
                  />
                  <div className="overflow-x-auto rounded-lg border border-slate-700">
                    <table className="w-full text-center text-[10.5px]">
                      <thead className="bg-slate-800 text-slate-300">
                        <tr>
                          <th className="p-1"><em>f</em> (Hz)</th>
                          <th className="p-1"><em>U</em><sub>R,100</sub></th>
                          <th className="p-1"><em>Z</em><sub>s,100</sub></th>
                          <th className="p-1"><em>U</em><sub>R,10</sub></th>
                          <th className="p-1"><em>Z</em><sub>s,10</sub></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {simData.datasets.seriesImpedance.map((r) => (
                          <tr key={r.f_Hz} className={r.f_Hz === 1220 ? 'bg-sky-950/60 font-bold text-sky-200' : ''}>
                            <td className="p-1">{r.f_Hz}</td>
                            <td className="p-1">{fmtVi(r.UR_100, 2)}</td>
                            <td className="p-1">{fmtVi(r.Zs_100, 1)}</td>
                            <td className="p-1">{fmtVi(r.UR_10, 2)}</td>
                            <td className="p-1">{fmtVi(r.Zs_10, 1)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {dataTab === 'parallel' && (
                <div className="space-y-2">
                  <ExperimentChart
                    title="Đặc tuyến tổng trở song song Z_p(f) — R = 100 Ω (N = 1000, C = 1,0 µF)"
                    data={parallelChartData}
                    xKey="x"
                    yKey="z100"
                    xLabel="f (Hz)"
                    yLabel="Z_p (Ω)"
                    seriesName="Z_p (R = 100 Ω)"
                    color="#34d399"
                    height={185}
                    decimalComma
                  />
                  <div className="overflow-x-auto rounded-lg border border-slate-700">
                    <table className="w-full text-center text-[10.5px]">
                      <thead className="bg-slate-800 text-slate-300">
                        <tr>
                          <th className="p-1"><em>f</em> (Hz)</th>
                          <th className="p-1"><em>U</em><sub>R,100</sub></th>
                          <th className="p-1"><em>Z</em><sub>p,100</sub></th>
                          <th className="p-1"><em>U</em><sub>R,10</sub></th>
                          <th className="p-1"><em>Z</em><sub>p,10</sub></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {simData.datasets.parallelImpedance.map((r) => (
                          <tr key={r.f_Hz} className={r.f_Hz === 1220 ? 'bg-emerald-950/60 font-bold text-emerald-200' : ''}>
                            <td className="p-1">{r.f_Hz}</td>
                            <td className="p-1">{fmtVi(r.UR_100, 2)}</td>
                            <td className="p-1">{fmtVi(r.Zp_100, 1)}</td>
                            <td className="p-1">{fmtVi(r.UR_10, 2)}</td>
                            <td className="p-1">{fmtVi(r.Zp_10, 1)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {dataTab === 'log' && (
                <div className="rounded-lg border border-slate-700 p-2">
                  {measurements.length === 0 ? (
                    <p className="py-4 text-center text-xs text-slate-400">
                      Chưa có điểm đo nào. Hãy chỉnh tần số và bấm <strong>Ghi điểm</strong>.
                    </p>
                  ) : (
                    <table className="w-full text-center text-[10.5px]">
                      <thead className="bg-slate-800 text-slate-300">
                        <tr>
                          <th className="p-1">Mạch</th>
                          <th className="p-1"><em>f</em> (Hz)</th>
                          <th className="p-1"><em>U</em><sub>R</sub> (V)</th>
                          <th className="p-1"><em>Z</em> (Ω)</th>
                          <th className="p-1">φ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {measurements.map((m) => (
                          <tr key={m.id}>
                            <td className="p-1">{m.mode}</td>
                            <td className="p-1">{m.f}</td>
                            <td className="p-1">{m.ur}</td>
                            <td className="p-1">{m.z}</td>
                            <td className="p-1">{m.phi}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
