import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  Activity,
  AlertTriangle,
  BookOpenCheck,
  Cable,
  FileText,
  Info,
  MessageSquareQuote,
  Power,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import lab11SimFallback from '../../specs/lab_11_sim.json';
import LabBench from '../components/shared3d/LabBench.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

const DEVICE_CONTROLS_GUIDE = {
  dc_supply: {
    device: 'Nguồn DC 0–12 V',
    name: 'Công tắc POWER & Chiết áp chỉnh mịn',
    desc: 'Bắt buộc vặn chiết áp về 0 V trước khi bật/tắt nguồn để tránh dòng vọt > 2 A làm đứt cầu chì Ampe kế DMM.',
  },
  wire_board: {
    device: 'Giá đế 6 dây điện trở (l = 1,00 m)',
    name: '5 dây Constantan (1,00; 0,70×2; 0,50; 0,35 mm) & 1 dây Đồng thau (0,50 mm)',
    desc: 'Mỗi dây căng giữa hai chốt bắp chuối 4 mm. Khi đo l = 2,00 m dùng dây cầu nối ngắn 25 cm ghép nối tiếp hai dây 0,70 mm.',
  },
  dmm_amp: {
    device: 'Đồng hồ DMM — Ampe kế (DCA)',
    name: 'Mắc nối tiếp trong mạch chính (cầu chì bảo vệ 2 A)',
    desc: 'Đo cường độ dòng điện I (A) chạy qua dây dẫn. Luôn giữ I ≤ 2,0 A để an toàn.',
  },
  dmm_volt: {
    device: 'Đồng hồ DMM — Vôn kế (DCV)',
    name: 'Mắc song song sát hai đầu dây đo (R_V ≈ 10 MΩ)',
    desc: 'Kiểu mắc đo ngoài: loại bỏ hoàn toàn sụt áp trên Ampe kế và dây dẫn nguồn vì R_dây ≪ R_V.',
  },
};

const WIRE_DEFS = [
  { id: 'c100', name: 'Constantan 1,00 mm (1 m)', d_mm: 1.0, R: 0.6857, zOff: -0.45, color: '#cbd5e1', radius: 0.016, l_m: 1 },
  { id: 'c070', name: 'Constantan 0,70 mm (1 m) — Dây A', d_mm: 0.7, R: 1.3967, zOff: -0.27, color: '#cbd5e1', radius: 0.012, l_m: 1 },
  { id: 'c070_b', name: 'Constantan 0,70 mm (1 m) — Dây B', d_mm: 0.7, R: 1.414, zOff: -0.09, color: '#cbd5e1', radius: 0.012, l_m: 1 },
  { id: 'c050', name: 'Constantan 0,50 mm (1 m)', d_mm: 0.5, R: 2.5886, zOff: 0.09, color: '#e2e8f0', radius: 0.0095, l_m: 1 },
  { id: 'c035', name: 'Constantan 0,35 mm (1 m)', d_mm: 0.35, R: 5.1286, zOff: 0.27, color: '#e2e8f0', radius: 0.0075, l_m: 1 },
  { id: 'b050', name: 'Đồng thau 0,50 mm (1 m)', d_mm: 0.5, R: 0.4184, zOff: 0.45, color: '#eab308', radius: 0.0095, l_m: 1 },
];

function fmtVi(num, digits = 3) {
  if (!Number.isFinite(num)) return '—';
  return num.toFixed(digits).replace('.', ',');
}

// ============================================================================
// PROCEDURAL CANVAS TEXTURES
// ============================================================================

function createDcSupplyFrontTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 1008, 496);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('DC POWER SUPPLY  0 – 12 V', 42, 58);
  ctx.font = 'bold 18px sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('HUS THVLDC2 • BÀI 11 (ĐỊNH LUẬT ÔM)', 42, 90);

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('POWER', 135, 360);
  ctx.fillText('VOLTAGE ADJUST', 760, 162);
  ctx.fillStyle = '#dc2626';
  ctx.fillText('+ DC OUT', 400, 468);
  ctx.fillStyle = '#0f172a';
  ctx.fillText('− GND', 550, 468);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createDmmFaceTexture(title, modeLabel, accentColor) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 768;
  const ctx = c.getContext('2d');

  // Vỏ vàng-xám DMM phòng lab
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 0, 512, 768);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(24, 24, 464, 720);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 72);
  ctx.fillStyle = accentColor;
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(modeLabel, 256, 106);

  // Vòng xoay thang đo
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(256, 440, 118, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('OFF', 256, 308);
  ctx.fillText('DCV', 112, 446);
  ctx.fillText('DCA', 400, 446);
  ctx.fillText('Ω', 256, 586);

  ctx.fillStyle = '#ef4444';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('V / mA / A', 160, 718);
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('COM', 352, 718);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// ============================================================================
// 3D SUB-COMPONENTS
// ============================================================================

function DetailedWire3D({ start, end, color = '#ef4444', midLift = 0.24, radius = 0.019 }) {
  const { geometry, startDir, endDir } = useMemo(() => {
    const p0 = new THREE.Vector3(...start);
    const p3 = new THREE.Vector3(...end);
    const p1 = p0.clone().lerp(p3, 0.3);
    const p2 = p0.clone().lerp(p3, 0.7);
    p1.y = Math.max(p0.y, p3.y) + midLift;
    p2.y = Math.max(p0.y, p3.y) + midLift * 0.85;
    const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
    const geom = new THREE.TubeGeometry(curve, 44, radius, 12, false);
    const sDir = curve.getTangent(0.02).normalize();
    const eDir = curve.getTangent(0.98).normalize();
    return { geometry: geom, startDir: sDir, endDir: eDir };
  }, [start, end, midLift, radius]);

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
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.08} />
      </mesh>
      <mesh position={start} quaternion={startQuat}>
        <cylinderGeometry args={[radius * 1.9, radius * 1.7, 0.08, 12]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
      <mesh position={end} quaternion={endQuat}>
        <cylinderGeometry args={[radius * 1.9, radius * 1.7, 0.08, 12]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
    </group>
  );
}

// Nguồn DC 0–12 V 3D
function DcPowerSupply3D({ position, powerOn, voltage, onSelect }) {
  const frontTex = useMemo(() => createDcSupplyFrontTexture(), []);
  const ledCanvasRef = useRef(null);
  const ledTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 384;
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
    ctx.fillStyle = '#180909';
    ctx.fillRect(0, 0, 384, 128);
    if (powerOn) {
      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#f87171';
      ctx.shadowBlur = 12;
      ctx.font = 'bold 64px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${voltage.toFixed(2)} V`, 360, 88);
      ctx.shadowBlur = 0;
    } else {
      ctx.fillStyle = '#450a0a';
      ctx.font = 'bold 60px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('0.00 V', 360, 88);
    }
    ledTex.needsUpdate = true;
  }, [powerOn, voltage, ledTex]);

  const knobAngle = -2.2 + (voltage / 5.0) * 4.4;

  return (
    <group position={position} onClick={onSelect}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.86, 1.35]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.48} metalness={0.14} />
      </mesh>
      <mesh position={[0, 0, 0.678]}>
        <planeGeometry args={[1.61, 0.82]} />
        <meshStandardMaterial map={frontTex} roughness={0.45} />
      </mesh>
      {/* LED hiển thị áp đặt */}
      <mesh position={[-0.22, 0.14, 0.684]}>
        <planeGeometry args={[0.66, 0.22]} />
        <meshBasicMaterial map={ledTex} />
      </mesh>
      {/* Công tắc POWER đỏ */}
      <mesh position={[-0.58, -0.14, 0.7]}>
        <boxGeometry args={[0.14, 0.18, 0.06]} />
        <meshStandardMaterial color={powerOn ? '#dc2626' : '#64748b'} roughness={0.35} />
      </mesh>
      {/* Núm chiết áp chỉnh mịn 0–12 V */}
      <group position={[0.42, 0.0, 0.72]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.14, 0.16, 0.1, 24]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.055, 0]} rotation={[0, knobAngle, 0]}>
          <boxGeometry args={[0.026, 0.015, 0.12]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
      </group>
      {/* Chốt ra + (đỏ) và − (đen) */}
      <mesh position={[-0.18, -0.26, 0.71]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.044, 0.08, 16]} />
        <meshStandardMaterial color="#dc2626" roughness={0.35} />
      </mesh>
      <mesh position={[0.08, -0.26, 0.71]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.044, 0.08, 16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.35} />
      </mesh>
    </group>
  );
}

// Đồng hồ vạn năng hiện số DMM 3D (dùng cho cả Ampe kế DCA & Vôn kế DCV)
function DigitalMultimeter3D({ position, title, modeLabel, readingText, accentColor, blown = false, onSelect }) {
  const faceTex = useMemo(() => createDmmFaceTexture(title, modeLabel, accentColor), [title, modeLabel, accentColor]);
  const lcdCanvasRef = useRef(null);
  const lcdTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 384;
    c.height = 144;
    lcdCanvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useEffect(
    () => () => {
      faceTex.dispose();
      lcdTex.dispose();
    },
    [faceTex, lcdTex]
  );

  useEffect(() => {
    const c = lcdCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.fillStyle = blown ? '#450a0a' : '#d9e3cc';
    ctx.fillRect(0, 0, 384, 144);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 378, 138);
    ctx.fillStyle = blown ? '#fca5a5' : '#0f172a';
    ctx.font = 'bold 62px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(blown ? 'OL FUSE' : readingText, 360, 96);
    lcdTex.needsUpdate = true;
  }, [readingText, blown, lcdTex]);

  return (
    <group position={position} rotation={[-0.36, 0, 0]} onClick={onSelect}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.92, 1.36, 0.24]} />
        <meshStandardMaterial color="#eab308" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.124]}>
        <planeGeometry args={[0.88, 1.32]} />
        <meshStandardMaterial map={faceTex} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.34, 0.128]}>
        <planeGeometry args={[0.68, 0.24]} />
        <meshBasicMaterial map={lcdTex} />
      </mesh>
      {/* Núm xoay chọn thang đo */}
      <mesh position={[0, -0.09, 0.15]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.18, 0.06, 22]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} />
      </mesh>
      {/* 2 chốt giắc đo */}
      <mesh position={[-0.18, -0.48, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.042, 0.07, 14]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>
      <mesh position={[0.18, -0.48, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.042, 0.07, 14]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
    </group>
  );
}

// ============================================================================
// TOÀN CẢNH BÀN LAB 3D BÀI 11
// ============================================================================

function Lab11Scene({
  selectedWireId,
  powerOn,
  voltage,
  currentA,
  overcurrent,
  onSelectWire,
  onSelectGuide,
}) {
  const is2m = selectedWireId === 'c070_2m';
  const activeWire = WIRE_DEFS.find((w) => w.id === (is2m ? 'c070' : selectedWireId)) || WIRE_DEFS[0];
  const boardX = 0.35;
  const boardZ = 0.78;
  const leftPostX = boardX - 1.45;
  const rightPostX = boardX + 1.45;
  const activeZ = boardZ + activeWire.zOff;
  const secondZ = boardZ + WIRE_DEFS[2].zOff; // Dây B 0,70 mm

  const dcPos = [-2.53, 0.28, 0.38];
  const dcNeg = [-2.27, 0.28, 0.38];
  const ampRed = [-0.43, 0.28, -0.42];
  const ampCom = [-0.07, 0.28, -0.42];
  const voltRed = [1.47, 0.28, -0.42];
  const voltCom = [1.83, 0.28, -0.42];

  return (
    <>
      <LabBench />

      {/* Nguồn DC 0–12 V bên trái */}
      <DcPowerSupply3D
        position={[-2.35, 0.48, -0.32]}
        powerOn={powerOn}
        voltage={voltage}
        onSelect={() => onSelectGuide('dc_supply')}
      />

      {/* DMM 1: Ampe kế (DCA) */}
      <DigitalMultimeter3D
        position={[-0.25, 0.68, -0.68]}
        title="AMPE KẾ (DMM 1)"
        modeLabel="THANG DCA (A)"
        readingText={`${currentA.toFixed(3)} A`}
        accentColor="#fbbf24"
        blown={overcurrent}
        onSelect={() => onSelectGuide('dmm_amp')}
      />

      {/* DMM 2: Vôn kế (DCV) */}
      <DigitalMultimeter3D
        position={[1.65, 0.68, -0.68]}
        title="VÔN KẾ (DMM 2)"
        modeLabel="THANG DCV (V)"
        readingText={`${(powerOn && !overcurrent ? voltage : 0).toFixed(3)} V`}
        accentColor="#4ade80"
        onSelect={() => onSelectGuide('dmm_volt')}
      />

      {/* Giá đế 6 dây điện trở kéo căng song song (l = 1,00 m) */}
      <group position={[boardX, 0.05, boardZ]} onClick={() => onSelectGuide('wire_board')}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.3, 0.1, 1.24]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.55} />
        </mesh>
        {/* 2 thanh gỗ nâng chốt hai đầu */}
        {[-1.45, 1.45].map((x, idx) => (
          <mesh key={idx} position={[x, 0.08, 0]} castShadow>
            <boxGeometry args={[0.18, 0.07, 1.18]} />
            <meshStandardMaterial color="#334155" roughness={0.5} />
          </mesh>
        ))}

        {/* 6 sợi dây điện trở song song */}
        {WIRE_DEFS.map((w) => {
          const isHighlighted =
            w.id === selectedWireId || (is2m && (w.id === 'c070' || w.id === 'c070_b'));
          return (
            <group
              key={w.id}
              position={[0, 0.13, w.zOff]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectWire(w.id === 'c070_b' ? 'c070_2m' : w.id);
              }}
            >
              {/* Chốt cắm trái & phải */}
              {[-1.45, 1.45].map((px, i) => (
                <mesh key={i} position={[px, 0.01, 0]}>
                  <cylinderGeometry args={[0.032, 0.036, 0.07, 14]} />
                  <meshStandardMaterial
                    color={isHighlighted ? '#38bdf8' : '#94a3b8'}
                    metalness={0.8}
                    roughness={0.2}
                  />
                </mesh>
              ))}
              {/* Sợi dây kim loại kéo căng */}
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[w.radius, w.radius, 2.9, 12]} />
                <meshStandardMaterial
                  color={isHighlighted && overcurrent ? '#ef4444' : w.color}
                  emissive={isHighlighted ? (overcurrent ? '#dc2626' : '#0284c7') : '#000000'}
                  emissiveIntensity={isHighlighted ? (overcurrent ? 0.9 : 0.35) : 0}
                  metalness={0.75}
                  roughness={0.28}
                />
              </mesh>
            </group>
          );
        })}

        <Html position={[0, 0.28, 0.66]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none select-none rounded border border-sky-400/60 bg-slate-950/90 px-2.5 py-0.5 text-[10px] font-bold text-sky-200 whitespace-nowrap">
            Giá 6 dây điện trở (l = 1,00 m) — Bấm chọn từng dây trên giá
          </div>
        </Html>
      </group>

      {/* Hệ dây nối 3D (CatmullRomCurve3 + TubeGeometry) */}
      {/* Nguồn DC (+) -> Ampe kế (DCA) */}
      <DetailedWire3D start={dcPos} end={ampRed} color="#dc2626" midLift={0.28} />
      {/* Ampe kế (COM) -> Đầu trái dây đo */}
      <DetailedWire3D start={ampCom} end={[leftPostX, 0.21, activeZ]} color="#f59e0b" midLift={0.25} />

      {is2m ? (
        <>
          {/* Dây cầu nối ngắn 25 cm ghép nối tiếp 2 dây 0,70 mm ở đầu phải */}
          <DetailedWire3D
            start={[rightPostX, 0.21, activeZ]}
            end={[rightPostX, 0.21, secondZ]}
            color="#ea580c"
            midLift={0.14}
            radius={0.022}
          />
          {/* Đầu trái dây B hồi về cực âm nguồn DC */}
          <DetailedWire3D start={[leftPostX, 0.21, secondZ]} end={dcNeg} color="#1e293b" midLift={0.22} />
          {/* Vôn kế đo áp tổng hai chốt đầu trái của cụm 2 m */}
          <DetailedWire3D start={[leftPostX, 0.21, activeZ]} end={voltRed} color="#16a34a" midLift={0.34} />
          <DetailedWire3D start={[leftPostX, 0.21, secondZ]} end={voltCom} color="#0f172a" midLift={0.3} />
        </>
      ) : (
        <>
          {/* Đầu phải dây đo hồi về cực âm nguồn DC */}
          <DetailedWire3D start={[rightPostX, 0.21, activeZ]} end={dcNeg} color="#1e293b" midLift={0.32} />
          {/* Vôn kế mắc song song sát 2 đầu dây đo (mạch đo ngoài) */}
          <DetailedWire3D start={[leftPostX, 0.21, activeZ]} end={voltRed} color="#16a34a" midLift={0.32} />
          <DetailedWire3D start={[rightPostX, 0.21, activeZ]} end={voltCom} color="#0f172a" midLift={0.26} />
        </>
      )}
    </>
  );
}

// ============================================================================
// 2 SƠ ĐỒ MẠCH 2D HỌC THUỘC ĐI THI (1 MẠCH = 1 HÌNH)
// ============================================================================

function Lab11CircuitDiagrams2D({ is2m }) {
  return (
    <div className="space-y-3">
      {/* Hình 1: Mạch đo 1 dây (l = 1 m) */}
      <div
        className={`rounded-xl border p-2.5 ${
          !is2m ? 'border-sky-400/70 bg-slate-900/95' : 'border-slate-700/80 bg-slate-900/70'
        }`}
      >
        <p className="mb-1.5 text-xs font-bold text-sky-300">
          Hình 1: Mạch đo 1 dây dẫn (<em>l</em> = 1,00 m — Tiết diện &amp; Vật liệu)
        </p>
        <svg viewBox="0 0 380 142" className="w-full rounded-lg border border-slate-700 bg-white">
          <g stroke="#0f172a" strokeWidth="1.8" fill="none">
            <rect x="14" y="34" width="68" height="62" rx="5" fill="#f8fafc" stroke="#0284c7" />
            <line x1="82" y1="48" x2="122" y2="48" stroke="#dc2626" />
            <circle cx="139" cy="48" r="16" fill="#fef3c7" stroke="#b45309" />
            <line x1="155" y1="48" x2="208" y2="48" stroke="#dc2626" />
            <rect x="208" y="37" width="110" height="22" rx="3" fill="#ffedd5" stroke="#c2410c" />
            <polyline points="318,48 352,48 352,84 82,84" />
            <polyline points="208,48 208,116 246,116" stroke="#15803d" />
            <circle cx="263" cy="116" r="16" fill="#f0fdf4" stroke="#15803d" />
            <polyline points="279,116 318,116 318,48" stroke="#15803d" />
          </g>
          <g fill="#0f172a" fontFamily="Times New Roman, serif" fontSize="10.5" fontWeight="bold">
            <text x="24" y="62" fill="#0284c7">DC 0–12V</text>
            <text x="135" y="52" fontSize="13" fill="#b45309">A</text>
            <text x="224" y="52" fill="#c2410c">Dây đo (1 m)</text>
            <text x="259" y="120" fontSize="13" fill="#15803d">V</text>
          </g>
        </svg>
        <p className="mt-1.5 text-[11px] leading-snug text-slate-300">
          <strong>Lý do mắc ngoài:</strong> Vôn kế (<em>R</em><sub>V</sub> ≈ 10 MΩ) mắc sát hai đầu dây đo để loại trừ hoàn toàn sụt áp trên Ampe kế và dây nối nguồn (vì <em>R</em><sub>dây</sub> ≪ <em>R</em><sub>V</sub>).
        </p>
      </div>

      {/* Hình 2: Mạch ghép nối tiếp 2 dây (l = 2 m) */}
      <div
        className={`rounded-xl border p-2.5 ${
          is2m ? 'border-sky-400/70 bg-slate-900/95' : 'border-slate-700/80 bg-slate-900/70'
        }`}
      >
        <p className="mb-1.5 text-xs font-bold text-amber-300">
          Hình 2: Mạch ghép nối tiếp 2 dây Constantan 0,70 mm (<em>l</em> = 2,00 m)
        </p>
        <svg viewBox="0 0 380 152" className="w-full rounded-lg border border-slate-700 bg-white">
          <g stroke="#0f172a" strokeWidth="1.8" fill="none">
            <rect x="14" y="38" width="64" height="68" rx="5" fill="#f8fafc" stroke="#0284c7" />
            <line x1="78" y1="52" x2="112" y2="52" stroke="#dc2626" />
            <circle cx="128" cy="52" r="15" fill="#fef3c7" stroke="#b45309" />
            <line x1="143" y1="52" x2="188" y2="52" stroke="#dc2626" />
            <rect x="188" y="42" width="124" height="19" rx="3" fill="#ffedd5" stroke="#c2410c" />
            <rect x="188" y="84" width="124" height="19" rx="3" fill="#ffedd5" stroke="#c2410c" />
            {/* Cầu nối ngắn 25 cm */}
            <path d="M 312,52 L 342,52 L 342,93 L 312,93" stroke="#ea580c" strokeWidth="2.8" />
            <line x1="188" y1="93" x2="78" y2="93" />
            {/* Vôn kế đo tổng 2 đầu trái */}
            <polyline points="188,52 188,22 162,22 162,126 234,126" stroke="#15803d" strokeDasharray="3,2" />
            <polyline points="188,93 188,126 234,126" stroke="#15803d" />
            <circle cx="250" cy="126" r="15" fill="#f0fdf4" stroke="#15803d" />
          </g>
          <g fill="#0f172a" fontFamily="Times New Roman, serif" fontSize="10" fontWeight="bold">
            <text x="20" y="75" fill="#0284c7">DC 0–12V</text>
            <text x="124" y="56" fontSize="12" fill="#b45309">A</text>
            <text x="202" y="55" fill="#c2410c">0,70 mm (1 m)</text>
            <text x="202" y="97" fill="#c2410c">0,70 mm (1 m)</text>
            <text x="322" y="76" fontSize="9.5" fill="#ea580c">25cm</text>
            <text x="246" y="130" fontSize="12" fill="#15803d">V</text>
          </g>
        </svg>
        <p className="mt-1.5 text-[11px] leading-snug text-slate-300">
          <strong>Lý do mắc:</strong> Cầu nối 25 cm ghép nối tiếp hai dây 1 m ở đầu phải, Vôn kế đo điện áp tổng hai chốt đầu trái giúp kiểm chứng <em>R</em>(2 m) / <em>R</em>(1 m) = 2,0123 (+0,62%).
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT: Lab11
// ============================================================================

export default function Lab11({ onOpenStudy, onLabContextChange }) {
  const simData = lab11SimFallback;

  const [expTab, setExpTab] = useState('area'); // area | length | material
  const [selectedWireId, setSelectedWireId] = useState('c050');
  const [powerOn, setPowerOn] = useState(true);
  const [voltage, setVoltage] = useState(2.0);

  const [rightSection, setRightSection] = useState('controls'); // controls | diagrams | data
  const [deviceTab, setDeviceTab] = useState('dc'); // dc | wires | dmm
  const [dataTab, setDataTab] = useState('summary'); // summary | r_inva | ui | log
  const [selectedGuideKey, setSelectedGuideKey] = useState('wire_board');
  const [measurements, setMeasurements] = useState([]);

  const wireInfo = useMemo(
    () => simData.datasets.wiresSummary.find((w) => w.id === selectedWireId) || simData.datasets.wiresSummary[2],
    [simData, selectedWireId]
  );

  const rawCurrent = powerOn ? voltage / wireInfo.R : 0;
  const overcurrent = rawCurrent > 2.05;
  const currentA = overcurrent ? 0 : rawCurrent;
  const is2m = selectedWireId === 'c070_2m';

  useEffect(() => {
    if (typeof onLabContextChange === 'function') {
      onLabContextChange({
        selectedWireId,
        wireLabel: wireInfo.label,
        voltage,
        currentA: Number(currentA.toFixed(3)),
        R: wireInfo.R,
      });
    }
  }, [selectedWireId, wireInfo, voltage, currentA, onLabContextChange]);

  const applyPreset = (mode) => {
    setExpTab(mode);
    setPowerOn(true);
    if (mode === 'area') {
      setSelectedWireId('c050');
      setVoltage(2.0);
    } else if (mode === 'length') {
      setSelectedWireId('c070_2m');
      setVoltage(2.8);
    } else {
      setSelectedWireId('b050');
      setVoltage(0.5);
    }
  };

  const handleRecordPoint = () => {
    if (!powerOn || overcurrent || currentA <= 0) return;
    setMeasurements((prev) => [
      {
        id: Date.now(),
        wire: wireInfo.label.replace('Constantan ', 'Const '),
        u: fmtVi(voltage, 3),
        i: fmtVi(currentA, 3),
        r: fmtVi(voltage / currentA, 4),
      },
      ...prev.slice(0, 19),
    ]);
  };

  const rInvAData = useMemo(
    () =>
      simData.datasets.wiresSummary
        .filter((w) => w.material === 'Constantan' && w.l_m === 1.0)
        .map((w) => ({ invA: w.invA, R: w.R })),
    [simData]
  );

  const uiData = simData.datasets.rawUI[selectedWireId] || simData.datasets.rawUI.c050;
  const activeGuide = DEVICE_CONTROLS_GUIDE[selectedGuideKey] || DEVICE_CONTROLS_GUIDE.wire_board;

  return (
    <div className="relative flex h-full w-full flex-col bg-slate-950 text-slate-100 lg:flex-row">
      {/* CỘT TRÁI: MÔ PHỎNG 3D */}
      <div className="relative h-[46vh] w-full flex-1 lg:h-full">
        <Canvas shadows camera={{ position: [0, 3.25, 4.75], fov: 40 }} dpr={[1, 2]}>
          <Lab11Scene
            selectedWireId={selectedWireId}
            powerOn={powerOn}
            voltage={voltage}
            currentA={currentA}
            overcurrent={overcurrent}
            onSelectWire={(id) => {
              setSelectedWireId(id);
              setVoltage(id === 'b050' ? 0.5 : id === 'c100' ? 0.8 : 2.0);
              setSelectedGuideKey('wire_board');
            }}
            onSelectGuide={(k) => setSelectedGuideKey(k)}
          />
        </Canvas>

        {/* Thanh nổi góc trên trái */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 backdrop-blur">
            <Activity className="h-4 w-4 text-sky-400" />
            <span className="text-xs font-bold text-slate-100">
              Bài 11: Định luật Ôm (6 dây điện trở • DC 0–12 V • 2 DMM)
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

        {/* Cảnh báo quá dòng > 2 A */}
        {overcurrent && (
          <div className="pointer-events-auto absolute left-3 top-14 flex items-center gap-2 rounded-xl border border-rose-500 bg-rose-950/95 px-3 py-2 text-xs font-bold text-rose-200 shadow-lg">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>Quá dòng (&gt; 2,0 A)! Đứt cầu chì Ampe kế — hãy vặn chiết áp về 0 V ngay!</span>
          </div>
        )}

        {/* Thẻ giải thích thiết bị */}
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

      {/* CỘT PHẢI: PANEL ĐIỀU KHIỂN + 2 SƠ ĐỒ 2D + SỐ LIỆU & ĐỒ THỊ */}
      <aside className="flex h-[54vh] w-full flex-col border-t border-slate-800 bg-slate-900/95 lg:h-full lg:w-[445px] lg:border-l lg:border-t-0">
        {/* Thanh chọn nhanh 3 thí nghiệm */}
        <div className="border-b border-slate-800 p-2.5">
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Chọn nhanh thí nghiệm Bài 11
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'area', label: 'Tiết diện A' },
              { id: 'length', label: 'Chiều dài 2 m' },
              { id: 'material', label: 'Vật liệu' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p.id)}
                className={`min-h-[34px] cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
                  expTab === p.id
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                    : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3 thẻ đồng hồ số live */}
        <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800 p-2.5">
          <div className="rounded-lg border border-emerald-500/35 bg-slate-950/90 px-2 py-1.5">
            <p className="text-[10px] font-semibold text-emerald-300">Vôn kế <em>U</em></p>
            <p className="font-mono text-sm font-bold text-emerald-100">
              {powerOn && !overcurrent ? fmtVi(voltage, 3) : '0,000'} V
            </p>
          </div>
          <div className="rounded-lg border border-amber-500/35 bg-slate-950/90 px-2 py-1.5">
            <p className="text-[10px] font-semibold text-amber-300">Ampe kế <em>I</em></p>
            <p className={`font-mono text-sm font-bold ${overcurrent ? 'text-rose-400' : 'text-amber-100'}`}>
              {overcurrent ? 'OL (>2A)' : `${fmtVi(currentA, 3)} A`}
            </p>
          </div>
          <div className="rounded-lg border border-sky-500/35 bg-slate-950/90 px-2 py-1.5">
            <p className="text-[10px] font-semibold text-sky-300">Điện trở <em>R</em></p>
            <p className="font-mono text-sm font-bold text-sky-100">{fmtVi(wireInfo.R, 4)} Ω</p>
          </div>
        </div>

        {/* 3 khu vực: Bảng nút | Sơ đồ 2D (2) | Số liệu & Đồ thị */}
        <div className="grid grid-cols-3 border-b border-slate-800 bg-slate-950/60">
          {[
            { id: 'controls', label: 'Bảng nút (3)', icon: Sliders },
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

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {rightSection === 'controls' && (
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/70 p-2.5 space-y-3">
              <div className="grid grid-cols-3 gap-1">
                {[
                  { id: 'dc', label: 'Nguồn DC' },
                  { id: 'wires', label: 'Giá 6 dây' },
                  { id: 'dmm', label: '2 DMM' },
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

              {deviceTab === 'dc' && (
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-300">Nguồn DC 0–12 V</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setVoltage(0);
                          setSelectedGuideKey('dc_supply');
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-600 bg-slate-800 px-2 py-1 text-[10.5px] font-bold text-slate-200 hover:bg-slate-700"
                      >
                        <RotateCcw className="h-3 w-3" /> Về 0 V
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPowerOn((v) => !v);
                          setSelectedGuideKey('dc_supply');
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded px-2.5 py-1 text-[11px] font-bold ${
                          powerOn ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        <Power className="h-3 w-3" /> {powerOn ? 'BẬT' : 'TẮT'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[11px]">
                      <span className="text-slate-300">Chiết áp điện áp <em>U</em> (0 – 4,5 V)</span>
                      <span className="font-mono font-bold text-emerald-300">{fmtVi(voltage, 2)} V</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={4.5}
                      step={0.05}
                      value={voltage}
                      onChange={(e) => {
                        setVoltage(parseFloat(e.target.value));
                        setSelectedGuideKey('dc_supply');
                      }}
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleRecordPoint}
                    disabled={!powerOn || overcurrent || currentA <= 0}
                    className="w-full cursor-pointer rounded-lg border border-sky-500/50 bg-sky-500/20 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/30 disabled:opacity-40"
                  >
                    Ghi điểm đo (U, I) vào bảng 3D ({measurements.length})
                  </button>
                </div>
              )}

              {deviceTab === 'wires' && (
                <div className="space-y-1.5 text-xs">
                  <p className="text-[11px] text-slate-400">Chọn dây cần mắc trên giá đế 6 dây:</p>
                  {simData.datasets.wiresSummary.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => {
                        setSelectedWireId(w.id);
                        setVoltage(w.id === 'b050' ? 0.5 : w.id === 'c100' ? 0.8 : 2.0);
                        setSelectedGuideKey('wire_board');
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-semibold ${
                        selectedWireId === w.id
                          ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                          : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span>{w.label}</span>
                      <span className="font-mono text-amber-300">{fmtVi(w.R, 4)} Ω</span>
                    </button>
                  ))}
                </div>
              )}

              {deviceTab === 'dmm' && (
                <div className="space-y-2 text-[11px] text-slate-300">
                  <div className="rounded-lg border border-amber-500/40 bg-slate-900 p-2">
                    <p className="font-bold text-amber-300">DMM 1 — Ampe kế (DCA)</p>
                    <p>Mắc nối tiếp trong mạch chính, độ phân giải ΔI = 0,001 A, cầu chì bảo vệ 2,0 A.</p>
                  </div>
                  <div className="rounded-lg border border-emerald-500/40 bg-slate-900 p-2">
                    <p className="font-bold text-emerald-300">DMM 2 — Vôn kế (DCV)</p>
                    <p>Mắc song song sát hai đầu dây đo (kiểu đo ngoài), nội trở R<sub>V</sub> ≈ 10 MΩ, ΔU = 0,001 V (≤ 2 V) / 0,01 V (&gt; 2 V).</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {rightSection === 'diagrams' && <Lab11CircuitDiagrams2D is2m={is2m} />}

          {rightSection === 'data' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: 'summary', label: '6 dây' },
                  { id: 'r_inva', label: 'Đồ thị R(1/A)' },
                  { id: 'ui', label: 'Đồ thị U(I)' },
                  { id: 'log', label: `Đo 3D (${measurements.length})` },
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
                        <th className="p-1.5">Dây dẫn</th>
                        <th className="p-1.5"><em>R</em> (Ω)</th>
                        <th className="p-1.5">ρ (µΩ·m)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {simData.datasets.wiresSummary.map((w) => (
                        <tr key={w.id} className={w.id === selectedWireId ? 'bg-sky-950/60' : ''}>
                          <td className="p-1.5 font-semibold">{w.label}</td>
                          <td className="p-1.5">{fmtVi(w.R, 4)} ± {fmtVi(w.dR_tot, 4)}</td>
                          <td className="p-1.5 text-emerald-300 font-semibold">{fmtVi(w.rho, 4)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="border-t border-slate-800 bg-slate-950/70 p-2 text-[10.5px] text-amber-200">
                    ρ<sub>đồ thị</sub> = <strong>0,4987 ± 0,0065 µΩ·m</strong> (+1,78%) • R(2m)/R(1m) = <strong>2,0123</strong> (+0,62%) • Const/Đồng thau = <strong>6,1876</strong>.
                  </p>
                </div>
              )}

              {dataTab === 'r_inva' && (
                <ExperimentChart
                  title="Đồ thị R theo 1/A (4 dây Constantan, l = 1 m) — ρ = 0,4987 µΩ·m"
                  data={rInvAData}
                  xKey="invA"
                  yKey="R"
                  xLabel="1/A (mm⁻²)"
                  yLabel="R (Ω)"
                  seriesName="Constantan (1 m)"
                  color="#38bdf8"
                  showTrendline
                  height={190}
                  decimalComma
                />
              )}

              {dataTab === 'ui' && (
                <ExperimentChart
                  title={`Đường đặc tuyến U(I) — ${wireInfo.label}`}
                  data={uiData}
                  xKey="I"
                  yKey="U"
                  xLabel="I (A)"
                  yLabel="U (V)"
                  seriesName={wireInfo.label}
                  color="#34d399"
                  showTrendline
                  height={190}
                  decimalComma
                />
              )}

              {dataTab === 'log' && (
                <div className="rounded-lg border border-slate-700 p-2">
                  {measurements.length === 0 ? (
                    <p className="py-4 text-center text-xs text-slate-400">
                      Chưa có điểm đo nào. Hãy chỉnh nguồn DC và bấm <strong>Ghi điểm đo (U, I)</strong>.
                    </p>
                  ) : (
                    <table className="w-full text-center text-[10.5px]">
                      <thead className="bg-slate-800 text-slate-300">
                        <tr>
                          <th className="p-1">Dây</th>
                          <th className="p-1"><em>U</em> (V)</th>
                          <th className="p-1"><em>I</em> (A)</th>
                          <th className="p-1"><em>R</em> (Ω)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {measurements.map((m) => (
                          <tr key={m.id}>
                            <td className="p-1">{m.wire}</td>
                            <td className="p-1">{m.u}</td>
                            <td className="p-1">{m.i}</td>
                            <td className="p-1 font-semibold text-sky-300">{m.r}</td>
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
