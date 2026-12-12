import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  Activity,
  BookOpenCheck,
  Cable,
  FileText,
  Info,
  MessageSquareQuote,
  Power,
  Sliders,
} from 'lucide-react';
import lab09SimFallback from '../../specs/lab_09_sim.json';
import LabBench from '../components/shared3d/LabBench.jsx';
import Os5030RearPanel3D from '../components/shared3d/Os5030RearPanel3D.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

const DEVICE_CONTROLS_GUIDE = {
  rx_box: {
    device: 'Hộp điện trở thập phân Rₓ',
    name: '4 núm thập phân (×1000, ×100, ×10, ×1 Ω)',
    desc: 'Chọn điện trở mẫu Rₓ chính xác (100–2000 Ω cho R; 1000–7000 Ω cho C; 100–900 Ω cho L) để quét tỉ số biên độ Uₓ₀/Uᵧ₀.',
  },
  coil_box: {
    device: 'Hộp cuộn hỗ cảm tròn (L₁, L₂)',
    name: '4 cọc cắm cuộn L₁ (19,68 mH) & L₂ (21,33 mH)',
    desc: 'Dùng đo riêng L₁, L₂ hoặc mắc dây cầu nối tiếp 2 cuộn theo Cách 1 (L₊ = 21,65 mH nghịch) và Cách 2 (L₋ = 60,38 mH thuận) để tính |M| = 9,68 mH.',
  },
  fg_power: { device: 'EZ FG-7002C', name: 'POWER & OUTPUT 50 Ω', desc: 'Cấp nguồn sóng sin ổn định vào hai đầu ngoài mạch nối tiếp Rₓ–Z.' },
  fg_freq: { device: 'EZ FG-7002C', name: 'FREQUENCY', desc: 'Đặt đúng tần số theo phần tử: 1015 Hz (đo R), 100 Hz (đo C để Z_C ≈ 4,2 kΩ), 2000 Hz (đo L để Z_L ≈ 250 Ω).' },
  fg_ampl: { device: 'EZ FG-7002C', name: 'AMPL & ATT (−20 dB)', desc: 'Chỉnh biên độ nguồn đủ lớn (~6–8 V) để hình đoạn thẳng/elip chiếm 5–7 ô màn CRT, giảm sai số đọc.' },
  os_power: { device: 'OS-5030 30MHz', name: 'POWER & INTEN', desc: 'Bật dao động ký và chỉnh độ sáng/nét vệt tia trên màn lưới 8×10.' },
  os_volts: { device: 'OS-5030 30MHz', name: 'VOLTS/DIV (CH1 & CH2)', desc: 'Đặt cùng thang đo trên cả 2 kênh (0,5 V/div cho R, L; 1,0 V/div cho C) và khóa VARIABLE về CAL.' },
  os_time: { device: 'OS-5030 30MHz', name: 'TIME/DIV → X–Y', desc: 'Xoay về nấc X–Y: CH1 (X) vẽ u_Rx, CH2 (Y) vẽ u_Z, chung mát GND tại nút giữa Rₓ và Z.' },
  os_z: {
    device: 'OS-5030 30MHz (Mặt sau)',
    name: 'Ngõ Z — EXT BLANKING INPUT (Chốt 31)',
    desc: 'Cổng BNC phía sau dùng đưa xung ngoài ngắt tia sáng (blanking). Khi đo trở kháng Bài 9 nên rút dây Z để đường thẳng/elip liền nét; bấm cắm thử để quan sát hiệu ứng ngắt vết.',
  },
};

const VOLTS_STEPS = [0.2, 0.5, 1, 2, 5];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function fmtVi(num, digits = 2) {
  if (!Number.isFinite(num)) return '—';
  return num.toFixed(digits).replace('.', ',');
}

// Tính toán vật lý mạch phân áp nối tiếp R_x – Z (bám sát kết quả thực nghiệm Bài 9)
function computeLab09Physics({ expMode, coilMode, Rx, freqHz, U_src, fgPower, att20 }) {
  const U = fgPower ? (att20 ? U_src * 0.1 : U_src) : 0;
  if (!fgPower || U <= 0) {
    return { Z_mag: 0, Ux0: 0, Uy0: 0, ratio: 0, phiDeg: 0, shapeLabel: 'Tắt nguồn' };
  }

  const w = 2 * Math.PI * Math.max(freqHz, 1);
  let Re_Z = 0;
  let Im_Z = 0;
  let shapeLabel = 'Đoạn thẳng nghiêng';

  if (expMode === 'measure_r') {
    Re_Z = 1017.35;
    Im_Z = 0;
    shapeLabel = 'Đoạn thẳng nghiêng (φ = 0°)';
  } else if (expMode === 'measure_c') {
    const C_F = 0.3805e-6;
    Re_Z = 0;
    Im_Z = -1 / (w * C_F);
    shapeLabel = 'Hình elip thẳng đứng (φ = −90°)';
  } else {
    const L_map = {
      L1: 19.68e-3,
      L2: 21.33e-3,
      Lplus: 21.65e-3,
      Lminus: 60.38e-3,
    };
    const L_H = L_map[coilMode] || 19.68e-3;
    const r_L = coilMode === 'Lplus' || coilMode === 'Lminus' ? 32.0 : 16.0;
    Re_Z = r_L;
    Im_Z = w * L_H;
    shapeLabel = 'Hình elip hơi nghiêng (r_L ≠ 0)';
  }

  const Z_mag = Math.hypot(Re_Z, Im_Z);
  const Z_tot = Math.hypot(Rx + Re_Z + 50, Im_Z); // kể nội trở nguồn 50 Ω
  const I0 = U / Math.max(Z_tot, 1);
  const Ux0 = Rx * I0;
  const Uy0 = Z_mag * I0;
  const ratio = Uy0 > 1e-4 ? Ux0 / Uy0 : 0;
  const phiDeg = (Math.atan2(Im_Z, Re_Z) * 180) / Math.PI;

  return { Z_mag, Ux0, Uy0, ratio, phiDeg, shapeLabel };
}

// ============================================================================
// PROCEDURAL CANVAS TEXTURES
// ============================================================================

function createDecadeBoxTexture() {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 768;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, 768, 768);
  ctx.strokeStyle = '#52525b';
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, 744, 744);

  ctx.fillStyle = '#e4e4e7';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HỘP ĐIỆN TRỞ THẬP PHÂN MẪU Rₓ', 384, 56);

  const dials = [
    { cx: 210, cy: 270, label: '× 1000 Ω' },
    { cx: 558, cy: 270, label: '× 100 Ω' },
    { cx: 210, cy: 560, label: '× 10 Ω' },
    { cx: 558, cy: 560, label: '× 1 Ω' },
  ];
  dials.forEach(({ cx, cy, label }) => {
    ctx.strokeStyle = '#a1a1aa';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 108, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#f4f4f5';
    ctx.font = 'bold 22px monospace';
    for (let d = 0; d < 10; d += 1) {
      const a = (d / 10) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(String(d), cx + Math.cos(a) * 128, cy + Math.sin(a) * 128 + 8);
    }
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(label, cx, cy + 168);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createFg7002cFrontTexture() {
  const c = document.createElement('canvas');
  c.width = 1280;
  c.height = 480;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#d4d6d2';
  ctx.fillRect(0, 0, 1280, 480);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 1264, 464);

  ctx.fillStyle = '#c4c7c2';
  ctx.fillRect(22, 22, 310, 436);
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('EXT COUNTER IN', 102, 58);
  ctx.fillText('VCF IN', 252, 58);
  ctx.fillText('TTL/CMOS OUT', 102, 222);
  ctx.fillText('OUTPUT 50Ω', 252, 222);
  ctx.fillText('POWER', 92, 412);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(352, 24, 900, 195);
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

  const knobLabels = ['FREQUENCY', 'RATE', 'WIDTH', 'SYM', 'TTL/CMOS', 'DC OFFSET', 'AMPL'];
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  knobLabels.forEach((lbl, i) => {
    ctx.fillText(lbl, 415 + i * 130, 256);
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

  ctx.fillStyle = '#d6d8d4';
  ctx.fillRect(0, 0, 1536, 580);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 1520, 564);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(28, 30, 540, 440);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 28px serif';
  ctx.textAlign = 'left';
  ctx.fillText('OSCILLOSCOPE', 40, 526);
  ctx.font = 'bold 26px sans-serif';
  ctx.fillStyle = '#1d4ed8';
  ctx.fillText('EZ OS-5030 30MHz', 290, 526);

  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.strokeRect(590, 26, 480, 528);
  ctx.strokeRect(1086, 26, 424, 528);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VERTICAL  CH1 [X]  •  CH2 [Y]', 830, 56);
  ctx.fillText('TRIGGER & TIME BASE (X–Y)', 1298, 56);

  [730, 940].forEach((cx, idx) => {
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText(idx === 0 ? 'CH1 VOLTS/DIV' : 'CH2 VOLTS/DIV', cx, 178);
    ctx.strokeStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(cx, 280, 62, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillText(idx === 0 ? 'CH1 [X]' : 'CH2 [Y]', cx, 534);
  });
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('TIME/DIV (X–Y)', 1310, 224);
  ctx.beginPath();
  ctx.arc(1310, 320, 74, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = 'bold 15px sans-serif';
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

  for (let r = 0; r < 3; r += 1) {
    for (let col = 0; col < 5; col += 1) {
      const cx = 110 + col * 200;
      const cy = 130 + r * 190;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - 82, cy - 72, 164, 144);
      [
        [cx - 42, cy - 36],
        [cx + 42, cy - 36],
        [cx - 42, cy + 36],
        [cx + 42, cy + 36],
      ].forEach(([px, py]) => {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('LEYBOLD STE — BÀI 9 (ĐO TRỞ KHÁNG R, C)', 48, 32);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// ============================================================================
// 3D SUB-COMPONENTS
// ============================================================================

function MechanicalKnob3D({ position, radius = 0.08, height = 0.07, angle = 0, color = '#1e293b', onClick }) {
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]} onClick={onClick}>
      <mesh castShadow>
        <cylinderGeometry args={[radius * 0.9, radius, height, 24]} />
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
        <cylinderGeometry args={[0.052, 0.056, 0.085, 20]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.046, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.02, 16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.5} />
      </mesh>
    </group>
  );
}

function DetailedWire3D({ start, end, waypoints = null, color = '#ef4444', sag = 0.18, midLift = 0.24, radius = 0.02 }) {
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
      p1.y = Math.max(p0.y + midLift, baseY + 0.12);
      p2.y = Math.max(p3.y + midLift * 0.8, baseY + 0.12);
      p1.z += 0.1;
      p2.z += 0.1;
      pts = [p0, p1, p2, p3];
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geom = new THREE.TubeGeometry(curve, 52, radius, 12, false);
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
        <cylinderGeometry args={[radius * 1.9, radius * 1.7, 0.085, 14]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
      <mesh position={end} quaternion={endQuat}>
        <cylinderGeometry args={[radius * 1.9, radius * 1.7, 0.085, 14]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
    </group>
  );
}

// Hộp điện trở thập phân mẫu R_x (vỏ bakelite đen 4 núm vặn, bám sát ảnh thực tế)
function DecadeResistorBox3D({ position, Rx, onSelect }) {
  const topTex = useMemo(() => createDecadeBoxTexture(), []);
  useEffect(() => () => topTex.dispose(), [topTex]);

  const d1000 = Math.floor(Rx / 1000) % 10;
  const d100 = Math.floor(Rx / 100) % 10;
  const d10 = Math.floor(Rx / 10) % 10;
  const d1 = Math.floor(Rx) % 10;

  const dials = [
    { pos: [-0.28, 0.36, -0.18], digit: d1000 },
    { pos: [0.28, 0.36, -0.18], digit: d100 },
    { pos: [-0.28, 0.36, 0.24], digit: d10 },
    { pos: [0.28, 0.36, 0.24], digit: d1 },
  ];

  return (
    <group position={position} onClick={onSelect}>
      {/* Thân hộp bakelite đen */}
      <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.26, 0.34, 1.18]} />
        <meshStandardMaterial color="#18181b" roughness={0.32} metalness={0.18} />
      </mesh>
      {/* Mặt trên in thang chia thập phân */}
      <mesh position={[0, 0.343, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.22, 1.14]} />
        <meshStandardMaterial map={topTex} roughness={0.4} />
      </mesh>
      {/* 4 núm vặn thập phân 3D */}
      {dials.map((d, i) => (
        <group key={i} position={d.pos} rotation={[0, -(d.digit / 10) * Math.PI * 2, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.13, 0.15, 0.08, 22]} />
            <meshStandardMaterial color="#27272a" roughness={0.38} />
          </mesh>
          <mesh position={[0, 0.045, -0.05]}>
            <boxGeometry args={[0.025, 0.015, 0.1]} />
            <meshStandardMaterial color="#fbbf24" />
          </mesh>
        </group>
      ))}
      {/* Cặp cọc cắm đỏ & đen phía trên hộp */}
      <mesh position={[-0.22, 0.38, -0.46]}>
        <cylinderGeometry args={[0.036, 0.04, 0.09, 16]} />
        <meshStandardMaterial color="#dc2626" roughness={0.35} />
      </mesh>
      <mesh position={[0.22, 0.38, -0.46]}>
        <cylinderGeometry args={[0.036, 0.04, 0.09, 16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.35} />
      </mesh>
      <Html position={[0, 0.56, 0]} center zIndexRange={[20, 0]}>
        <div className="pointer-events-none select-none rounded border border-amber-400/70 bg-slate-950/90 px-2 py-0.5 text-[10px] font-bold text-amber-200 whitespace-nowrap">
          Hộp Rₓ = {Rx} Ω
        </div>
      </Html>
    </group>
  );
}

// Hộp cuộn hỗ cảm hình trụ tròn bakelite màu nâu sẫm (4 cọc cắm đen trên nắp)
function MutualInductanceCoil3D({ position, active, coilMode, onSelect }) {
  return (
    <group position={position} onClick={onSelect}>
      {/* Thân trụ tròn bakelite nâu sẫm */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.44, 0.48, 32]} />
        <meshStandardMaterial color="#451a03" roughness={0.38} metalness={0.12} />
      </mesh>
      {/* Viền sáng khi đang chọn đo L hoặc M */}
      {active && (
        <mesh position={[0, 0.485, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.37, 0.42, 32]} />
          <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.85} />
        </mesh>
      )}
      {/* 4 cọc cắm đen cho L1 (trái) và L2 (phải) */}
      {[
        [-0.22, 0.52, -0.18],
        [-0.22, 0.52, 0.18],
        [0.22, 0.52, -0.18],
        [0.22, 0.52, 0.18],
      ].map((p, i) => (
        <mesh key={i} position={p} castShadow>
          <cylinderGeometry args={[0.034, 0.038, 0.1, 16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} />
        </mesh>
      ))}
      {/* Dây cầu nối nối tiếp L1–L2 trên nắp khi đo hỗ cảm M */}
      {active && (coilMode === 'Lplus' || coilMode === 'Lminus') && (
        <DetailedWire3D
          start={[-0.22, 0.56, 0.18]}
          end={coilMode === 'Lplus' ? [0.22, 0.56, 0.18] : [0.22, 0.56, -0.18]}
          color="#f59e0b"
          sag={0.0}
          midLift={0.14}
          radius={0.016}
        />
      )}
      <Html position={[0, 0.72, 0]} center zIndexRange={[20, 0]}>
        <div
          className={`pointer-events-none select-none rounded px-2 py-0.5 text-[10px] font-bold whitespace-nowrap ${
            active
              ? 'border border-amber-400 bg-amber-950/90 text-amber-200'
              : 'border border-slate-600 bg-slate-900/80 text-slate-300'
          }`}
        >
          Cuộn hỗ cảm L₁ (19,68 mH) &amp; L₂ (21,33 mH)
        </div>
      </Html>
    </group>
  );
}

// Máy phát hàm EZ FG-7002C 3D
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
      ctx.fillStyle = '#22c55e';
      ctx.shadowColor = '#4ade80';
      ctx.shadowBlur = 14;
      ctx.font = 'bold 58px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${freqHz.toFixed(1)} Hz`, 488, 84);
      ctx.shadowBlur = 0;
      ctx.fillStyle = att20 ? '#facc15' : '#86efac';
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(att20 ? 'SIN • ATT -20dB' : 'SIN • OUTPUT 50Ω', 20, 32);
    } else {
      ctx.fillStyle = '#14532d';
      ctx.font = 'bold 56px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('------', 488, 84);
    }
    ledTex.needsUpdate = true;
  }, [freqHz, fgPower, att20, ledTex]);

  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.85, 0.72, 1.32]} />
        <meshStandardMaterial color="#cfd2cd" roughness={0.5} metalness={0.12} />
      </mesh>
      <mesh position={[0, 0, 0.664]}>
        <planeGeometry args={[1.81, 0.68]} />
        <meshStandardMaterial map={frontTex} roughness={0.45} />
      </mesh>
      <mesh position={[0.37, 0.16, 0.67]} onClick={() => onSelectGuide('fg_freq')}>
        <planeGeometry args={[0.82, 0.19]} />
        <meshBasicMaterial map={ledTex} />
      </mesh>
      <BncJack3D position={[-0.75, 0.17, 0.675]} onClick={() => onSelectGuide('fg_power')} />
      <BncJack3D position={[-0.54, -0.05, 0.675]} onClick={() => onSelectGuide('fg_power')} />
      <MechanicalKnob3D position={[-0.31, -0.09, 0.68]} radius={0.062} angle={0.6} onClick={() => onSelectGuide('fg_freq')} />
      <MechanicalKnob3D position={[0.64, -0.09, 0.68]} radius={0.062} angle={1.1} onClick={() => onSelectGuide('fg_ampl')} />
    </group>
  );
}

// Dao động ký EZ OS-5030 30MHz 3D + Mặt sau cổng Z (Chốt 31) dùng chung
function EzOs50303D({
  position,
  osPower,
  xyMode,
  physics,
  voltsDiv,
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
    phaseRef.current += delta * 4.0;

    ctx.fillStyle = '#061a14';
    ctx.fillRect(0, 0, 512, 410);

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
    ctx.strokeStyle = 'rgba(148, 226, 213, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 205);
    ctx.lineTo(512, 205);
    ctx.moveTo(256, 0);
    ctx.lineTo(256, 410);
    ctx.stroke();

    if (osPower) {
      const pxPerDiv = 410 / 8;
      const ax = clamp((physics.Ux0 / Math.max(voltsDiv, 0.2)) * pxPerDiv * 0.42, 8, 215);
      const ay = clamp((physics.Uy0 / Math.max(voltsDiv, 0.2)) * pxPerDiv * 0.42, 8, 185);
      const phi = (physics.phiDeg * Math.PI) / 180;

      ctx.strokeStyle = `rgba(74, 222, 128, ${clamp(0.45 + inten * 0.55, 0.4, 1)})`;
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = 10 * inten;
      ctx.lineWidth = 3;
      ctx.setLineDash(zBlankingOn ? [14, 12] : []);
      ctx.beginPath();

      if (xyMode) {
        for (let i = 0; i <= 180; i += 1) {
          const t = (i / 180) * Math.PI * 2;
          const x = 256 + ax * Math.sin(t);
          const y = 205 - ay * Math.sin(t + phi);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      } else {
        for (let x = 0; x <= 512; x += 3) {
          const t = (x / 512) * Math.PI * 6 + phaseRef.current;
          const y = 205 - ay * Math.sin(t);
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

  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.35, 0.94, 1.56]} />
        <meshStandardMaterial color="#cfd3ce" roughness={0.5} metalness={0.14} />
      </mesh>
      <mesh position={[0, 0, 0.784]}>
        <planeGeometry args={[2.3, 0.9]} />
        <meshStandardMaterial map={frontTex} roughness={0.45} />
      </mesh>
      {/* Mặt sau: cổng BNC Ngõ Z (EXT BLANKING INPUT — Chốt 31) dùng chung */}
      <Os5030RearPanel3D
        width={2.35}
        height={0.94}
        depth={1.56}
        zConnected={zBlankingOn}
        onSelectZ={() => {
          if (typeof onToggleZBlanking === 'function') onToggleZBlanking();
          onSelectGuide('os_z');
        }}
      />
      <mesh position={[-0.68, 0.06, 0.79]} onClick={() => onSelectGuide('os_power')}>
        <planeGeometry args={[0.76, 0.62]} />
        <meshBasicMaterial map={crtTex} />
      </mesh>
      <MechanicalKnob3D position={[0.05, 0.01, 0.8]} radius={0.08} angle={-1.5 + Math.max(vIdx, 0) * 0.65} onClick={() => onSelectGuide('os_volts')} />
      <MechanicalKnob3D position={[0.38, 0.01, 0.8]} radius={0.08} angle={-1.5 + Math.max(vIdx, 0) * 0.65} onClick={() => onSelectGuide('os_volts')} />
      <MechanicalKnob3D position={[0.88, -0.04, 0.8]} radius={0.095} angle={xyMode ? 2.4 : -0.8} onClick={() => onSelectGuide('os_time')} />
      <BncJack3D position={[0.05, -0.32, 0.79]} onClick={() => onSelectGuide('os_volts')} />
      <BncJack3D position={[0.38, -0.32, 0.79]} onClick={() => onSelectGuide('os_volts')} />
      <mesh position={[1.03, -0.32, 0.8]} onClick={() => onSelectGuide('os_power')}>
        <boxGeometry args={[0.11, 0.08, 0.05]} />
        <meshStandardMaterial color={osPower ? '#22c55e' : '#ef4444'} roughness={0.35} />
      </mesh>
    </group>
  );
}

// ============================================================================
// TOÀN CẢNH BÀN LAB 3D BÀI 9
// ============================================================================

function Lab09Scene({
  expMode,
  coilMode,
  Rx,
  freqHz,
  fgPower,
  att20,
  osPower,
  xyMode,
  voltsDiv,
  inten,
  zBlankingOn,
  physics,
  onToggleZBlanking,
  onSelectGuide,
}) {
  const steTex = useMemo(() => createSteBoardTexture(), []);
  useEffect(() => () => steTex.dispose(), [steTex]);

  const isCoilExp = expMode === 'measure_l' || expMode === 'measure_m';
  const fgOut = [-1.09, 0.37, -0.01];
  const rxRed = [-2.67, 0.42, -0.04];
  const rxBlk = [-2.23, 0.42, -0.04];
  const steMid = [-0.55, 0.16, 0.68];
  const steOut = [-0.15, 0.16, 0.68];
  const coilIn = [-2.47, 0.56, -1.0];
  const coilOut = coilMode === 'L1' ? [-2.47, 0.56, -0.64] : [-2.03, 0.56, -0.64];
  const osCh1 = [2.10, 0.21, 0.64];
  const osCh2 = [2.43, 0.21, 0.64];
  // Tọa độ cổng Z mặt sau OS-5030 (width=2.35, depth=1.56, center=[2.05, 0.53, -0.15])
  const osRearZ = [2.21, 0.48, -0.98];

  return (
    <>
      <LabBench />

      {/* Hộp điện trở thập phân mẫu R_x bên trái */}
      <DecadeResistorBox3D position={[-2.45, 0, 0.42]} Rx={Rx} onSelect={() => onSelectGuide('rx_box')} />

      {/* Hộp cuộn hỗ cảm tròn bakelite nâu phía sau trái */}
      <MutualInductanceCoil3D
        position={[-2.25, 0, -0.82]}
        active={isCoilExp}
        coilMode={coilMode}
        onSelect={() => onSelectGuide('coil_box')}
      />

      {/* Máy phát hàm EZ FG-7002C giữa phía sau */}
      <EzFg7002c3D
        position={[-0.55, 0.42, -0.68]}
        freqHz={freqHz}
        fgPower={fgPower}
        att20={att20}
        onSelectGuide={onSelectGuide}
      />

      {/* Bảng cắm ma trận trắng LEYBOLD STE ở giữa phía trước */}
      <group position={[-0.55, 0.06, 0.68]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.9, 0.12, 1.15]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.062, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.86, 1.11]} />
          <meshStandardMaterial map={steTex} roughness={0.45} />
        </mesh>
        {/* Linh kiện R và C trên bảng STE */}
        <mesh position={[-0.22, 0.1, 0]} castShadow>
          <boxGeometry args={[0.34, 0.08, 0.2]} />
          <meshStandardMaterial color={expMode === 'measure_r' ? '#38bdf8' : '#94a3b8'} roughness={0.4} />
        </mesh>
        <mesh position={[0.28, 0.1, 0]} castShadow>
          <boxGeometry args={[0.34, 0.08, 0.2]} />
          <meshStandardMaterial color={expMode === 'measure_c' ? '#b91c1c' : '#7f1d1d'} roughness={0.4} />
        </mesh>
      </group>

      {/* Dao động ký EZ OS-5030 30MHz bên phải (có cổng Z mặt sau chốt 31) */}
      <EzOs50303D
        position={[2.05, 0.53, -0.15]}
        osPower={osPower}
        xyMode={xyMode}
        physics={physics}
        voltsDiv={voltsDiv}
        inten={inten}
        zBlankingOn={zBlankingOn}
        onToggleZBlanking={onToggleZBlanking}
        onSelectGuide={onSelectGuide}
      />

      {/* Hệ dây nối 3D (CatmullRomCurve3 + TubeGeometry) */}
      {/* Nguồn EZ FG-7002C -> Hộp R_x */}
      <DetailedWire3D start={fgOut} end={rxRed} color="#ef4444" midLift={0.26} />

      {isCoilExp ? (
        <>
          {/* Nối R_x -> Hộp cuộn hỗ cảm -> về nguồn */}
          <DetailedWire3D start={rxBlk} end={coilIn} color="#1e293b" midLift={0.28} />
          <DetailedWire3D start={coilOut} end={[-1.09, 0.30, -0.01]} color="#f59e0b" midLift={0.34} />
          {/* CH1 (X) đo R_x, CH2 (Y) đo L */}
          <DetailedWire3D start={rxRed} end={osCh1} color="#dc2626" midLift={0.36} />
          <DetailedWire3D start={coilOut} end={osCh2} color="#16a34a" midLift={0.42} />
        </>
      ) : (
        <>
          {/* Nối R_x -> bảng STE (R hoặc C) */}
          <DetailedWire3D start={rxBlk} end={steMid} color="#1e293b" midLift={0.2} />
          <DetailedWire3D start={steOut} end={[-1.09, 0.30, -0.01]} color="#3b82f6" midLift={0.24} />
          {/* CH1 (X) đo R_x, CH2 (Y) đo R/C */}
          <DetailedWire3D start={rxRed} end={osCh1} color="#dc2626" midLift={0.32} />
          <DetailedWire3D start={steOut} end={osCh2} color="#16a34a" midLift={0.26} />
        </>
      )}

      {/* Dây nối vòng gọn ra phía sau cắm vào cổng Z (Chốt 31 — EXT BLANKING) khi bật */}
      {zBlankingOn && (
        <DetailedWire3D
          start={[-1.30, 0.59, -0.01]}
          end={osRearZ}
          waypoints={[
            [-1.45, 0.62, -1.38],
            [0.35, 0.38, -1.48],
            [2.21, 0.48, -1.34],
          ]}
          color="#0ea5e9"
          radius={0.019}
        />
      )}
    </>
  );
}

// ============================================================================
// 2D CRT PREVIEW (Live X-Y / Y-t + Z-Blanking)
// ============================================================================

function Lab09Crt2D({ osPower, xyMode, physics, voltsDiv, inten, zBlankingOn }) {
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
        phase += 0.06;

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
          const pxPerDiv = h / 8;
          const ax = clamp((physics.Ux0 / Math.max(voltsDiv, 0.2)) * pxPerDiv * 0.42, 6, w * 0.44);
          const ay = clamp((physics.Uy0 / Math.max(voltsDiv, 0.2)) * pxPerDiv * 0.42, 6, h * 0.44);
          const phi = (physics.phiDeg * Math.PI) / 180;

          ctx.strokeStyle = `rgba(74, 222, 128, ${clamp(0.45 + inten * 0.55, 0.4, 1)})`;
          ctx.shadowColor = '#22c55e';
          ctx.shadowBlur = 8 * inten;
          ctx.lineWidth = 2.4;
          ctx.setLineDash(zBlankingOn ? [10, 8] : []);
          ctx.beginPath();

          if (xyMode) {
            for (let i = 0; i <= 160; i += 1) {
              const t = (i / 160) * Math.PI * 2;
              const x = w / 2 + ax * Math.sin(t);
              const y = h / 2 - ay * Math.sin(t + phi);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
          } else {
            for (let x = 0; x <= w; x += 2) {
              const t = (x / w) * Math.PI * 6 + phase;
              const y = h / 2 - ay * Math.sin(t);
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
  }, [osPower, xyMode, physics, voltsDiv, inten, zBlankingOn]);

  return (
    <div className="relative overflow-hidden rounded-xl border border-emerald-500/40 bg-slate-950">
      <canvas ref={canvasRef} width={340} height={164} className="block h-[146px] w-full" />
      <div className="pointer-events-none absolute left-2 top-1.5 flex items-center gap-1.5 rounded bg-slate-950/75 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
        <span>{xyMode ? `OS-5030 • X–Y (${physics.shapeLabel})` : 'OS-5030 • Y–t'}</span>
        {zBlankingOn && <span className="rounded bg-sky-500/25 px-1.5 text-sky-200">Z-BLANKING</span>}
      </div>
      <div className="pointer-events-none absolute bottom-1.5 right-2 rounded bg-slate-950/75 px-2 py-0.5 text-[10px] text-slate-300">
        {voltsDiv} V/div • φ = {fmtVi(physics.phiDeg, 1)}°
      </div>
    </div>
  );
}

// ============================================================================
// 4 SƠ ĐỒ MẠCH 2D TÁCH RIÊNG ĐỂ HỌC THUỘC ĐI THI (1 MẠCH = 1 HÌNH)
// ============================================================================

function Lab09CircuitDiagrams2D({ activeMode }) {
  const items = [
    {
      id: 'measure_r',
      title: 'Hình 1: Mạch đo điện trở thuần R (1015 Hz)',
      elemLabel: 'R',
      color: '#0369a1',
      shape: 'line',
      note: 'Nút giữa Rₓ và R nối đất chung GND cho CH1 (X) và CH2 (Y). Vì u_Rx và u_R cùng pha (φ = 0°) nên màn X–Y hiện đoạn thẳng nghiêng.',
    },
    {
      id: 'measure_c',
      title: 'Hình 2: Mạch đo điện dung tụ điện C (100 Hz)',
      elemLabel: 'C',
      color: '#0284c7',
      shape: 'ellipse_v',
      note: 'Thay R bằng tụ C, giữ nút chung GND ở giữa. Do u_C trễ pha 90° so với dòng điện nên màn X–Y hiện hình elip thẳng đứng.',
    },
    {
      id: 'measure_l',
      title: 'Hình 3: Mạch đo độ tự cảm L₁ hoặc L₂ (2000 Hz)',
      elemLabel: 'L₁ / L₂',
      color: '#c2410c',
      shape: 'ellipse_t',
      note: 'Mắc nối tiếp Rₓ với 2 cọc cuộn L₁ (hoặc L₂) trên hộp tròn, nút giữa nối GND. Do dây quấn có r_L ≠ 0 nên elip hơi nghiêng nhẹ.',
    },
    {
      id: 'measure_m',
      title: 'Hình 4: Mạch đo hỗ cảm M (L₁–L₂ nối tiếp thuận & nghịch)',
      elemLabel: 'L₁ + L₂ (M)',
      color: '#9a3412',
      shape: 'mutual',
      note: 'Mắc dây cầu nối tiếp 2 cuộn trên hộp tròn rồi nối tiếp Rₓ (nút giữa nối GND). Đảo 2 đầu L₂ để đo L₊ (nghịch) và L₋ (thuận), suy ra |M| = |L₊ − L₋|/4.',
    },
  ];

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className={`rounded-xl border p-2.5 ${
            activeMode === item.id
              ? 'border-sky-400/70 bg-slate-900/95'
              : 'border-slate-700/80 bg-slate-900/70'
          }`}
        >
          <p className="mb-1.5 text-xs font-bold text-sky-300">{item.title}</p>
          <svg viewBox="0 0 380 138" className="w-full rounded-lg border border-slate-700 bg-white">
            <g stroke="#0f172a" strokeWidth="1.7" fill="none">
              <circle cx="36" cy="70" r="15" stroke="#0284c7" fill="#f8fafc" />
              <path d="M 28 70 Q 32 63 36 70 T 44 70" stroke="#0284c7" />
              <polyline points="36,55 36,24 94,24" />
              <rect x="94" y="14" width="52" height="20" fill="#fef3c7" stroke="#b45309" />
              <line x1="146" y1="24" x2="212" y2="24" />
              {item.shape === 'line' && (
                <rect x="212" y="14" width="52" height="20" fill="#e0f2fe" stroke="#0369a1" />
              )}
              {item.shape === 'ellipse_v' && (
                <>
                  <line x1="212" y1="24" x2="233" y2="24" />
                  <line x1="233" y1="10" x2="233" y2="38" stroke="#0284c7" strokeWidth="2.6" />
                  <line x1="243" y1="10" x2="243" y2="38" stroke="#0284c7" strokeWidth="2.6" />
                  <line x1="243" y1="24" x2="264" y2="24" />
                </>
              )}
              {item.shape === 'ellipse_t' && (
                <path d="M 212,24 C 216,12 224,12 228,24 C 232,12 240,12 244,24 C 248,12 256,12 260,24" stroke="#c2410c" strokeWidth="2.2" />
              )}
              {item.shape === 'mutual' && (
                <>
                  <rect x="208" y="8" width="68" height="32" rx="4" stroke="#78350f" strokeDasharray="3,2" fill="#fffbeb" />
                  <path d="M 212,24 C 215,14 221,14 224,24 C 227,14 233,14 236,24" stroke="#c2410c" strokeWidth="2" />
                  <line x1="236" y1="24" x2="248" y2="24" stroke="#78350f" />
                  <path d="M 248,24 C 251,14 257,14 260,24 C 263,14 269,14 272,24" stroke="#9a3412" strokeWidth="2" />
                </>
              )}
              <polyline points="264,24 294,24 294,116 36,116 36,85" />
              {/* Nút giữa GND */}
              <circle cx="178" cy="24" r="3.5" fill="#0f172a" />
              <line x1="178" y1="24" x2="178" y2="90" />
              <line x1="166" y1="90" x2="190" y2="90" />
              <line x1="170" y1="95" x2="186" y2="95" />
              {/* CH1 & CH2 */}
              <polyline points="72,24 72,68 110,68" stroke="#dc2626" />
              <rect x="110" y="56" width="46" height="22" rx="3" stroke="#dc2626" fill="#fef2f2" />
              <line x1="156" y1="68" x2="178" y2="68" strokeDasharray="3,2" />
              <polyline points="282,24 282,68 248,68" stroke="#15803d" />
              <rect x="202" y="56" width="46" height="22" rx="3" stroke="#15803d" fill="#f0fdf4" />
              <line x1="178" y1="68" x2="202" y2="68" strokeDasharray="3,2" />
              {/* Khung CRT nhỏ */}
              <rect x="310" y="28" width="60" height="60" rx="4" fill="#064e3b" stroke="#10b981" />
              {item.shape === 'line' && <line x1="320" y1="78" x2="360" y2="38" stroke="#4ade80" strokeWidth="2.2" />}
              {item.shape === 'ellipse_v' && <ellipse cx="340" cy="58" rx="15" ry="22" stroke="#4ade80" strokeWidth="2" />}
              {(item.shape === 'ellipse_t' || item.shape === 'mutual') && (
                <ellipse cx="340" cy="58" rx="20" ry="14" transform="rotate(-14 340 58)" stroke="#4ade80" strokeWidth="2" />
              )}
            </g>
            <g fill="#0f172a" fontFamily="Times New Roman, serif" fontSize="10.5" fontWeight="bold">
              <text x="112" y="28" fill="#b45309">Rₓ</text>
              <text x="226" y="48" fill={item.color}>{item.elemLabel}</text>
              <text x="114" y="70" fill="#dc2626">CH1(X)</text>
              <text x="206" y="70" fill="#15803d">CH2(Y)</text>
              <text x="166" y="109" fontSize="9.5">GND</text>
            </g>
          </svg>
          <p className="mt-1.5 text-[11px] leading-snug text-slate-300">{item.note}</p>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT: Lab09
// ============================================================================

export default function Lab09({ onOpenStudy, onLabContextChange }) {
  const simData = lab09SimFallback;

  const [expMode, setExpMode] = useState('measure_r'); // measure_r | measure_c | measure_l | measure_m
  const [coilMode, setCoilMode] = useState('L1'); // L1 | L2 | Lplus | Lminus
  const [Rx, setRx] = useState(1000);
  const [freqHz, setFreqHz] = useState(1015);
  const [U_src, setU_src] = useState(7.0);

  const [fgPower, setFgPower] = useState(true);
  const [att20, setAtt20] = useState(false);
  const [osPower, setOsPower] = useState(true);
  const [xyMode, setXyMode] = useState(true);
  const [voltsDiv, setVoltsDiv] = useState(0.5);
  const [inten, setInten] = useState(0.85);
  const [zBlankingOn, setZBlankingOn] = useState(false);

  const [rightSection, setRightSection] = useState('controls'); // controls | diagrams | data
  const [deviceTab, setDeviceTab] = useState('os5030'); // os5030 | fg7002c | rx_coil
  const [dataTab, setDataTab] = useState('summary'); // summary | r | c | lm | log
  const [selectedGuideKey, setSelectedGuideKey] = useState('rx_box');
  const [measurements, setMeasurements] = useState([]);

  const physics = useMemo(
    () =>
      computeLab09Physics({
        expMode,
        coilMode,
        Rx,
        freqHz,
        U_src,
        fgPower,
        att20,
      }),
    [expMode, coilMode, Rx, freqHz, U_src, fgPower, att20]
  );

  useEffect(() => {
    if (typeof onLabContextChange === 'function') {
      onLabContextChange({
        expMode,
        coilMode,
        Rx,
        freqHz,
        Ux0: Number(physics.Ux0.toFixed(2)),
        Uy0: Number(physics.Uy0.toFixed(2)),
        ratio: Number(physics.ratio.toFixed(3)),
      });
    }
  }, [expMode, coilMode, Rx, freqHz, physics.Ux0, physics.Uy0, physics.ratio, onLabContextChange]);

  const applyPreset = (mode) => {
    setExpMode(mode);
    setFgPower(true);
    setOsPower(true);
    setXyMode(true);
    setAtt20(false);
    setZBlankingOn(false);
    if (mode === 'measure_r') {
      setFreqHz(1015);
      setRx(1000);
      setVoltsDiv(0.5);
      setSelectedGuideKey('rx_box');
    } else if (mode === 'measure_c') {
      setFreqHz(100);
      setRx(4000);
      setVoltsDiv(1);
      setSelectedGuideKey('fg_freq');
    } else if (mode === 'measure_l') {
      setCoilMode('L1');
      setFreqHz(2000);
      setRx(300);
      setVoltsDiv(0.5);
      setSelectedGuideKey('coil_box');
    } else {
      setCoilMode('Lminus');
      setFreqHz(2000);
      setRx(500);
      setVoltsDiv(0.5);
      setSelectedGuideKey('coil_box');
    }
  };

  const handleRecordPoint = () => {
    const modeName =
      expMode === 'measure_r'
        ? 'R'
        : expMode === 'measure_c'
        ? 'C'
        : coilMode === 'Lplus'
        ? 'L₊'
        : coilMode === 'Lminus'
        ? 'L₋'
        : coilMode;
    setMeasurements((prev) => [
      {
        id: Date.now(),
        mode: modeName,
        rx: Rx,
        ux: fmtVi(physics.Ux0, 2),
        uy: fmtVi(physics.Uy0, 2),
        ratio: fmtVi(physics.ratio, 3),
      },
      ...prev.slice(0, 19),
    ]);
  };

  const activeGuide = DEVICE_CONTROLS_GUIDE[selectedGuideKey] || DEVICE_CONTROLS_GUIDE.rx_box;

  return (
    <div className="relative flex h-full w-full flex-col bg-slate-950 text-slate-100 lg:flex-row">
      {/* CỘT TRÁI: MÔ PHỎNG 3D */}
      <div className="relative h-[46vh] w-full flex-1 lg:h-full">
        <Canvas shadows camera={{ position: [0, 3.35, 4.85], fov: 40 }} dpr={[1, 2]}>
          <Lab09Scene
            expMode={expMode}
            coilMode={coilMode}
            Rx={Rx}
            freqHz={freqHz}
            fgPower={fgPower}
            att20={att20}
            osPower={osPower}
            xyMode={xyMode}
            voltsDiv={voltsDiv}
            inten={inten}
            zBlankingOn={zBlankingOn}
            physics={physics}
            onToggleZBlanking={() => setZBlankingOn((v) => !v)}
            onSelectGuide={(k) => setSelectedGuideKey(k)}
          />
        </Canvas>

        {/* Thanh nổi góc trên trái */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 backdrop-blur">
            <Activity className="h-4 w-4 text-sky-400" />
            <span className="text-xs font-bold text-slate-100">
              Bài 9: Đo trở kháng R, C, L, M bằng Dao động ký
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

        {/* Thẻ giải thích nút đang chọn */}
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

      {/* CỘT PHẢI: PANEL ĐIỀU KHIỂN 3 TAB + CRT 2D + SƠ ĐỒ 2D + SỐ LIỆU */}
      <aside className="flex h-[54vh] w-full flex-col border-t border-slate-800 bg-slate-900/95 lg:h-full lg:w-[445px] lg:border-l lg:border-t-0">
        {/* Thanh chọn nhanh 4 cấu hình */}
        <div className="border-b border-slate-800 p-2.5">
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Chọn nhanh cấu hình đo Bài 9
          </p>
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'measure_r', label: 'Đo R' },
              { id: 'measure_c', label: 'Đo C' },
              { id: 'measure_l', label: 'Đo L₁/L₂' },
              { id: 'measure_m', label: 'Hỗ cảm M' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p.id)}
                className={`min-h-[34px] cursor-pointer rounded-lg border px-1.5 py-1 text-[11px] font-bold transition ${
                  expMode === p.id
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                    : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Màn CRT 2D live + 3 chỉ số đo */}
        <div className="space-y-2 border-b border-slate-800 p-2.5">
          <Lab09Crt2D
            osPower={osPower}
            xyMode={xyMode}
            physics={physics}
            voltsDiv={voltsDiv}
            inten={inten}
            zBlankingOn={zBlankingOn}
          />
          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded-lg border border-amber-500/35 bg-slate-950/90 px-2 py-1.5">
              <p className="text-[10px] font-semibold text-amber-300">Mẫu <em>R</em><sub>x</sub></p>
              <p className="font-mono text-sm font-bold text-amber-100">{Rx} Ω</p>
            </div>
            <div className="rounded-lg border border-sky-500/35 bg-slate-950/90 px-2 py-1.5">
              <p className="text-[10px] font-semibold text-sky-300"><em>U</em><sub>x0</sub> / <em>U</em><sub>y0</sub></p>
              <p className="font-mono text-sm font-bold text-sky-100">{fmtVi(physics.ratio, 3)}</p>
            </div>
            <div className="rounded-lg border border-emerald-500/35 bg-slate-950/90 px-2 py-1.5">
              <p className="text-[10px] font-semibold text-emerald-300">Trở kháng <em>Z</em></p>
              <p className="font-mono text-sm font-bold text-emerald-100">{fmtVi(physics.Z_mag, 1)} Ω</p>
            </div>
          </div>
        </div>

        {/* 3 Khu vực chính: Nút máy | Sơ đồ 2D (4) | Số liệu */}
        <div className="grid grid-cols-3 border-b border-slate-800 bg-slate-950/60">
          {[
            { id: 'controls', label: 'Bảng nút (3)', icon: Sliders },
            { id: 'diagrams', label: 'Sơ đồ 2D (4)', icon: Cable },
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

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {rightSection === 'controls' && (
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 p-2.5 space-y-3">
              {/* 3 tab thiết bị */}
              <div className="grid grid-cols-3 gap-1">
                {[
                  { id: 'os5030', label: 'OS-5030' },
                  { id: 'fg7002c', label: 'EZ FG-7002C' },
                  { id: 'rx_coil', label: 'Hộp Rₓ & L' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDeviceTab(tab.id)}
                    className={`cursor-pointer rounded-lg border py-1.5 text-[11px] font-bold ${
                      deviceTab === tab.id
                        ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                        : 'border-slate-700 bg-slate-800 text-slate-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {deviceTab === 'os5030' && (
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 font-semibold">Nguồn POWER</span>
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
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Chế độ quét TIME/DIV</span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setXyMode(true);
                          setSelectedGuideKey('os_time');
                        }}
                        className={`cursor-pointer rounded border px-2.5 py-1 text-[11px] font-bold ${
                          xyMode ? 'border-emerald-400 bg-emerald-500/25 text-emerald-200' : 'border-slate-700 bg-slate-800 text-slate-300'
                        }`}
                      >
                        X–Y (Bài 9)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setXyMode(false);
                          setSelectedGuideKey('os_time');
                        }}
                        className={`cursor-pointer rounded border px-2.5 py-1 text-[11px] font-bold ${
                          !xyMode ? 'border-emerald-400 bg-emerald-500/25 text-emerald-200' : 'border-slate-700 bg-slate-800 text-slate-300'
                        }`}
                      >
                        Y–t
                      </button>
                    </div>
                  </div>
                  <div>
                    <span className="mb-1 block text-[11px] text-slate-400">VOLTS/DIV (CH1 &amp; CH2 đồng bộ)</span>
                    <div className="grid grid-cols-5 gap-1">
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
                        setSelectedGuideKey('os_power');
                      }}
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                    <span className="text-[11px] font-semibold text-sky-300">Ngõ Z mặt sau (Chốt 31)</span>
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
              )}

              {deviceTab === 'fg7002c' && (
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 font-semibold">Nguồn POWER</span>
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
                    <span className="mb-1 block text-[11px] text-slate-400">Tần số chuẩn Bài 9 (Hz)</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { f: 100, lbl: '100 Hz (Tụ C)' },
                        { f: 1015, lbl: '1015 Hz (Trở R)' },
                        { f: 2000, lbl: '2000 Hz (Cuộn L)' },
                      ].map((item) => (
                        <button
                          key={item.f}
                          type="button"
                          onClick={() => {
                            setFreqHz(item.f);
                            setSelectedGuideKey('fg_freq');
                          }}
                          className={`cursor-pointer rounded border py-1.5 text-[10px] font-bold ${
                            freqHz === item.f
                              ? 'border-sky-400 bg-sky-500/25 text-sky-200'
                              : 'border-slate-700 bg-slate-800 text-slate-300'
                          }`}
                        >
                          {item.lbl}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>AMPL (Biên độ nguồn)</span>
                      <span>{fmtVi(U_src, 1)} V</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={10}
                      step={0.5}
                      value={U_src}
                      onChange={(e) => {
                        setU_src(parseFloat(e.target.value));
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
                        att20 ? 'border-amber-400 bg-amber-500/25 text-amber-200' : 'border-slate-700 bg-slate-800 text-slate-300'
                      }`}
                    >
                      {att20 ? 'ĐANG BẬT' : 'TẮT'}
                    </button>
                  </div>
                </div>
              )}

              {deviceTab === 'rx_coil' && (
                <div className="space-y-2.5 text-xs">
                  <div>
                    <div className="mb-1 flex justify-between text-[11px]">
                      <span className="text-slate-300 font-semibold">Hộp điện trở thập phân Rₓ</span>
                      <span className="font-mono font-bold text-amber-300">{Rx} Ω</span>
                    </div>
                    <input
                      type="range"
                      min={expMode === 'measure_c' ? 1000 : 100}
                      max={expMode === 'measure_c' ? 7000 : expMode === 'measure_r' ? 2000 : 900}
                      step={expMode === 'measure_c' ? 1000 : 100}
                      value={Rx}
                      onChange={(e) => {
                        setRx(parseInt(e.target.value, 10));
                        setSelectedGuideKey('rx_box');
                      }}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                  {(expMode === 'measure_l' || expMode === 'measure_m') && (
                    <div>
                      <span className="mb-1 block text-[11px] text-slate-400">Chế độ cuộn hỗ cảm (Hộp tròn nâu)</span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {[
                          { id: 'L1', lbl: 'Riêng L₁ (19,68 mH)' },
                          { id: 'L2', lbl: 'Riêng L₂ (21,33 mH)' },
                          { id: 'Lplus', lbl: 'Cách 1: L₊ (21,65 mH nghịch)' },
                          { id: 'Lminus', lbl: 'Cách 2: L₋ (60,38 mH thuận)' },
                        ].map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setCoilMode(c.id);
                              setExpMode(c.id === 'L1' || c.id === 'L2' ? 'measure_l' : 'measure_m');
                              setSelectedGuideKey('coil_box');
                            }}
                            className={`cursor-pointer rounded border p-1.5 text-[10px] font-bold ${
                              coilMode === c.id
                                ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                                : 'border-slate-700 bg-slate-800 text-slate-300'
                            }`}
                          >
                            {c.lbl}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={handleRecordPoint}
                    className="w-full cursor-pointer rounded-lg border border-sky-500/50 bg-sky-500/20 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/30"
                  >
                    Ghi điểm đo 3D hiện tại ({measurements.length})
                  </button>
                </div>
              )}
            </div>
          )}

          {rightSection === 'diagrams' && <Lab09CircuitDiagrams2D activeMode={expMode} />}

          {rightSection === 'data' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-5 gap-1">
                {[
                  { id: 'summary', label: 'Tổng hợp' },
                  { id: 'r', label: 'Bảng R' },
                  { id: 'c', label: 'Bảng C' },
                  { id: 'lm', label: 'L & M' },
                  { id: 'log', label: `Đo (${measurements.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDataTab(t.id)}
                    className={`cursor-pointer rounded-lg border py-1 text-[10px] font-bold whitespace-nowrap ${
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
                  <table className="w-full text-left text-[10.5px]">
                    <thead className="bg-slate-800 text-slate-300">
                      <tr>
                        <th className="p-1.5">Đại lượng</th>
                        <th className="p-1.5"><em>f</em></th>
                        <th className="p-1.5"><em>R</em><sup>2</sup></th>
                        <th className="p-1.5">Kết quả</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {simData.datasets.summary.map((r, i) => (
                        <tr key={i}>
                          <td className="p-1.5 font-semibold">{r.name}</td>
                          <td className="p-1.5">{r.f_Hz}</td>
                          <td className="p-1.5">{fmtVi(r.r2, 4)}</td>
                          <td className="p-1.5 font-bold text-emerald-300">{r.result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="border-t border-slate-800 bg-slate-950/70 p-2 text-[10.5px] text-amber-200">
                    Hỗ cảm: <em>M</em> = −9,68 ± 0,16 mH ⇒ |<em>M</em>| = <strong>9,68 ± 0,16 mH</strong> (<em>k</em> = 0,473).
                  </p>
                </div>
              )}

              {dataTab === 'r' && (
                <div className="space-y-2">
                  <ExperimentChart
                    title="Đồ thị hồi quy Rₓ theo Uₓ₀/Uᵧ₀ — R = 1017,35 ± 14,26 Ω"
                    data={simData.datasets.tableR}
                    xKey="ratio"
                    yKey="Rx"
                    xLabel="U_x0 / U_y0"
                    yLabel="R_x (Ω)"
                    seriesName="Bảng 2 (R)"
                    color="#38bdf8"
                    showTrendline
                    height={180}
                    decimalComma
                  />
                </div>
              )}

              {dataTab === 'c' && (
                <div className="space-y-2">
                  <ExperimentChart
                    title="Đồ thị hồi quy Uₓ₀/Uᵧ₀ theo Rₓ — C = 0,380 ± 0,010 µF"
                    data={simData.datasets.tableC}
                    xKey="Rx"
                    yKey="ratio"
                    xLabel="R_x (Ω)"
                    yLabel="U_x0 / U_y0"
                    seriesName="Bảng 3 (C)"
                    color="#34d399"
                    showTrendline
                    height={180}
                    decimalComma
                  />
                </div>
              )}

              {dataTab === 'lm' && (
                <div className="space-y-2">
                  <ExperimentChart
                    title="Hồi quy L₋ = 60,38 mH (Ghép thuận — Cách 2)"
                    data={simData.datasets.tableL}
                    xKey="rLm"
                    yKey="Rx"
                    xLabel="U_x0 / U_y0"
                    yLabel="R_x (Ω)"
                    seriesName="Bảng 7 (L₋)"
                    color="#f59e0b"
                    showTrendline
                    height={175}
                    decimalComma
                  />
                  <div className="overflow-x-auto rounded-lg border border-slate-700">
                    <table className="w-full text-center text-[10px]">
                      <thead className="bg-slate-800 text-slate-300">
                        <tr>
                          <th className="p-1"><em>R</em><sub>x</sub></th>
                          <th className="p-1"><em>L</em><sub>1</sub></th>
                          <th className="p-1"><em>L</em><sub>2</sub></th>
                          <th className="p-1"><em>L</em><sub>+</sub></th>
                          <th className="p-1"><em>L</em><sub>−</sub></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {simData.datasets.tableL.map((r) => (
                          <tr key={r.Rx}>
                            <td className="p-1">{r.Rx}</td>
                            <td className="p-1">{fmtVi(r.rL1, 3)}</td>
                            <td className="p-1">{fmtVi(r.rL2, 3)}</td>
                            <td className="p-1">{fmtVi(r.rLp, 3)}</td>
                            <td className="p-1 text-amber-300 font-semibold">{fmtVi(r.rLm, 3)}</td>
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
                      Chưa có điểm đo nào. Hãy vào tab <strong>Hộp Rₓ &amp; L</strong> và bấm ghi điểm.
                    </p>
                  ) : (
                    <table className="w-full text-center text-[10.5px]">
                      <thead className="bg-slate-800 text-slate-300">
                        <tr>
                          <th className="p-1">Mục</th>
                          <th className="p-1"><em>R</em><sub>x</sub></th>
                          <th className="p-1"><em>U</em><sub>x0</sub></th>
                          <th className="p-1"><em>U</em><sub>y0</sub></th>
                          <th className="p-1">Tỉ số</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {measurements.map((m) => (
                          <tr key={m.id}>
                            <td className="p-1">{m.mode}</td>
                            <td className="p-1">{m.rx}</td>
                            <td className="p-1">{m.ux}</td>
                            <td className="p-1">{m.uy}</td>
                            <td className="p-1">{m.ratio}</td>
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
