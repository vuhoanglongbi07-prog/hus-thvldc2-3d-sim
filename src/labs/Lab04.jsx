import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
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
  Info,
  Magnet,
  MessageSquareQuote,
  Power,
  RotateCcw,
  Sliders,
  Tag,
} from 'lucide-react';
import lab04SimFallback from '../../specs/lab_04_sim.json';
import LabBench from '../components/shared3d/LabBench.jsx';
import TerminalNode from '../components/shared3d/TerminalNode.jsx';
import Wire3D from '../components/shared3d/Wire3D.jsx';
import RotaryKnob3D from '../components/shared3d/RotaryKnob3D.jsx';
import AnalogMeterHUD from '../components/hud/AnalogMeterHUD.jsx';
import DigitalMeterHUD from '../components/hud/DigitalMeterHUD.jsx';
import DataTable from '../components/hud/DataTable.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

// 16 chốt cắm rõ nhãn, phân mã màu sơ cấp (đỏ/đen) & thứ cấp (xanh dương/xanh lá)
const LAB04_TERMINALS = [
  { terminalId: 'src_a', deviceId: 'source', label: 'NGUỒN ~', polarity: '~', color: '#dc2626', position: [-2.42, 0.22, 0.14] },
  { terminalId: 'src_b', deviceId: 'source', label: 'NGUỒN 0', polarity: '0', color: '#1e293b', position: [-2.62, 0.22, 0.14] },
  { terminalId: 'rheo_in', deviceId: 'rheostat', label: 'TẢI R (A)', polarity: '+', color: '#16a34a', position: [-2.12, 0.34, -1.16] },
  { terminalId: 'rheo_wiper', deviceId: 'rheostat', label: 'TẢI R (C)', polarity: '-', color: '#15803d', position: [-1.22, 0.42, -1.16] },
  { terminalId: 'a1_15a', deviceId: 'a1', label: 'A1-1.5A', polarity: '+', color: '#dc2626', position: [1.46, 0.18, 0.12] },
  { terminalId: 'a1_com', deviceId: 'a1', label: 'A1-COM', polarity: '-', color: '#1e293b', position: [1.72, 0.18, 0.12] },
  { terminalId: 'n1_star', deviceId: 'transformer', label: 'N1 đầu (*)', polarity: '*', color: '#dc2626', position: [-0.36, 0.72, -0.40] },
  { terminalId: 'n1_end', deviceId: 'transformer', label: 'N1 cuối', polarity: '−', color: '#1e293b', position: [0.36, 0.72, -0.40] },
  { terminalId: 'n2_star', deviceId: 'transformer', label: 'N2 đầu (*)', polarity: '*', color: '#2563eb', position: [-0.36, 0.72, -0.02] },
  { terminalId: 'n2_end', deviceId: 'transformer', label: 'N2 cuối', polarity: '−', color: '#16a34a', position: [0.36, 0.72, -0.02] },
  { terminalId: 'a2_15a', deviceId: 'a2', label: 'A2-1.5A', polarity: '+', color: '#2563eb', position: [2.26, 0.18, 0.12] },
  { terminalId: 'a2_com', deviceId: 'a2', label: 'A2-COM', polarity: '-', color: '#16a34a', position: [2.52, 0.18, 0.12] },
  { terminalId: 'v1_hi', deviceId: 'v1', label: 'V1 (+)', polarity: '+', color: '#dc2626', position: [2.98, 0.22, 0.56] },
  { terminalId: 'v1_lo', deviceId: 'v1', label: 'V1 (COM)', polarity: '-', color: '#1e293b', position: [3.14, 0.22, 0.56] },
  { terminalId: 'v2_hi', deviceId: 'v2', label: 'V2 (+)', polarity: '+', color: '#2563eb', position: [3.48, 0.22, 0.56] },
  { terminalId: 'v2_lo', deviceId: 'v2', label: 'V2 (COM)', polarity: '-', color: '#16a34a', position: [3.64, 0.22, 0.56] },
];

const LAB04_AVOID_ZONES = [
  { min: [-3.42, 0, -0.78], max: [-2.28, 0.78, 0.16] }, // Nguồn AC trái
  { min: [-2.35, 0, -1.62], max: [-0.55, 0.56, -1.06] }, // Biến trở R sau trái
  { min: [-0.62, 0, -0.62], max: [0.62, 0.80, 0.25] }, // Biến thế LEYBOLD trung tâm
  { min: [1.18, 0, -0.75], max: [3.85, 0.68, 0.62] }, // Cụm 2 Ampe kế bàn Kyoritsu & Vôn kế V1/V2 phải
];

// Sơ đồ dây chuẩn tự động theo từng thí nghiệm TN1..TN4
function buildStandardWiresForMode(expMode, autoPhaseMode = 'additive') {
  if (expMode === 'noload') {
    // TN1 — Không tải: Nguồn -> A1 -> N1; V1 đo song song N1; N2 -> V2 hở mạch tải
    return [
      { id: 'w_tn1_1', from: 'src_a', to: 'a1_15a', color: '#dc2626', role: 'pri_feed' },
      { id: 'w_tn1_2', from: 'a1_com', to: 'n1_star', color: '#dc2626', role: 'pri_star' },
      { id: 'w_tn1_3', from: 'n1_end', to: 'src_b', color: '#1e293b', role: 'pri_ret' },
      { id: 'w_tn1_4', from: 'n1_star', to: 'v1_hi', color: '#dc2626', role: 'v1_hi' },
      { id: 'w_tn1_5', from: 'n1_end', to: 'v1_lo', color: '#1e293b', role: 'v1_lo' },
      { id: 'w_tn1_6', from: 'n2_star', to: 'v2_hi', color: '#2563eb', role: 'v2_hi' },
      { id: 'w_tn1_7', from: 'n2_end', to: 'v2_lo', color: '#16a34a', role: 'v2_lo' },
    ];
  }

  if (expMode === 'shortcircuit') {
    // TN2 — Đoản mạch: Nguồn -> Biến trở hạn dòng -> A1 -> N1; N2 nối trực tiếp vào Ampe kế bàn A2
    return [
      { id: 'w_tn2_1', from: 'src_a', to: 'rheo_in', color: '#dc2626', role: 'pri_limit_in' },
      { id: 'w_tn2_2', from: 'rheo_wiper', to: 'a1_15a', color: '#dc2626', role: 'pri_feed' },
      { id: 'w_tn2_3', from: 'a1_com', to: 'n1_star', color: '#dc2626', role: 'pri_star' },
      { id: 'w_tn2_4', from: 'n1_end', to: 'src_b', color: '#1e293b', role: 'pri_ret' },
      { id: 'w_tn2_5', from: 'n2_star', to: 'a2_15a', color: '#2563eb', role: 'sec_sc_hi' },
      { id: 'w_tn2_6', from: 'a2_com', to: 'n2_end', color: '#16a34a', role: 'sec_sc_lo' },
    ];
  }

  if (expMode === 'isolation') {
    if (autoPhaseMode === 'isolated') {
      // TN4a — Cô lập: N1 & N2 tách rời hoàn toàn, đo U2 bằng V2
      return [
        { id: 'w_tn4i_1', from: 'src_a', to: 'n1_star', color: '#dc2626', role: 'pri_star' },
        { id: 'w_tn4i_2', from: 'n1_end', to: 'src_b', color: '#1e293b', role: 'pri_ret' },
        { id: 'w_tn4i_3', from: 'n1_star', to: 'v1_hi', color: '#dc2626', role: 'v1_hi' },
        { id: 'w_tn4i_4', from: 'n1_end', to: 'v1_lo', color: '#1e293b', role: 'v1_lo' },
        { id: 'w_tn4i_5', from: 'n2_star', to: 'v2_hi', color: '#2563eb', role: 'v2_hi' },
        { id: 'w_tn4i_6', from: 'n2_end', to: 'v2_lo', color: '#16a34a', role: 'v2_lo' },
      ];
    }
    if (autoPhaseMode === 'additive') {
      // TN4b — Tự ngẫu cộng pha: nối N1 cuối <-> N2 đầu (*); đo V2 giữa N1 đầu (*) và N2 cuối
      return [
        { id: 'w_tn4a_1', from: 'src_a', to: 'n1_star', color: '#dc2626', role: 'pri_star' },
        { id: 'w_tn4a_2', from: 'n1_end', to: 'src_b', color: '#1e293b', role: 'pri_ret' },
        { id: 'w_tn4a_3', from: 'n1_end', to: 'n2_star', color: '#f59e0b', role: 'auto_bridge_add' },
        { id: 'w_tn4a_4', from: 'n1_star', to: 'v2_hi', color: '#2563eb', role: 'v2_hi' },
        { id: 'w_tn4a_5', from: 'n2_end', to: 'v2_lo', color: '#16a34a', role: 'v2_lo' },
      ];
    }
    // TN4c — Tự ngẫu ngược pha: nối N1 cuối <-> N2 cuối; đo V2 giữa N1 đầu (*) và N2 đầu (*)
    return [
      { id: 'w_tn4s_1', from: 'src_a', to: 'n1_star', color: '#dc2626', role: 'pri_star' },
      { id: 'w_tn4s_2', from: 'n1_end', to: 'src_b', color: '#1e293b', role: 'pri_ret' },
      { id: 'w_tn4s_3', from: 'n1_end', to: 'n2_end', color: '#f97316', role: 'auto_bridge_sub' },
      { id: 'w_tn4s_4', from: 'n1_star', to: 'v2_hi', color: '#2563eb', role: 'v2_hi' },
      { id: 'w_tn4s_5', from: 'n2_star', to: 'v2_lo', color: '#16a34a', role: 'v2_lo' },
    ];
  }

  // TN3 — Có tải (SOFT/HARD): Nguồn -> N1; N2 -> A2 -> Biến trở R -> N2; V2 song song N2
  return [
    { id: 'w_tn3_1', from: 'src_a', to: 'a1_15a', color: '#dc2626', role: 'pri_feed' },
    { id: 'w_tn3_2', from: 'a1_com', to: 'n1_star', color: '#dc2626', role: 'pri_star' },
    { id: 'w_tn3_3', from: 'n1_end', to: 'src_b', color: '#1e293b', role: 'pri_ret' },
    { id: 'w_tn3_4', from: 'n2_star', to: 'a2_15a', color: '#2563eb', role: 'sec_meter' },
    { id: 'w_tn3_5', from: 'a2_com', to: 'rheo_in', color: '#16a34a', role: 'sec_to_load' },
    { id: 'w_tn3_6', from: 'rheo_wiper', to: 'n2_end', color: '#16a34a', role: 'load_ret' },
    { id: 'w_tn3_7', from: 'n2_star', to: 'v2_hi', color: '#2563eb', role: 'v2_hi' },
    { id: 'w_tn3_8', from: 'n2_end', to: 'v2_lo', color: '#16a34a', role: 'v2_lo' },
  ];
}

function hasWireBetween(wires, a, b) {
  return wires.some((w) => (w.from === a && w.to === b) || (w.from === b && w.to === a));
}

function formatComma(val, decimals = 2) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return '—';
  return Number(val).toFixed(decimals).replace('.', ',');
}

function AcPowerSource3D({
  position,
  u1_V,
  onU1Change,
  onDragStateChange,
  isPowerOn,
  terminals,
  selectedTerminal,
  connectedSet,
  onSelectTerminal,
  onHoverTerminal,
  showLabels,
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.08, 0.50, 0.80]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.42} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.54, 0]}>
        <boxGeometry args={[0.56, 0.045, 0.09]} />
        <meshStandardMaterial color="#18181b" roughness={0.6} />
      </mesh>
      <mesh position={[-0.36, 0.28, 0.405]}>
        <boxGeometry args={[0.055, 0.09, 0.025]} />
        <meshStandardMaterial
          color={isPowerOn ? '#f97316' : '#7c2d12'}
          emissive={isPowerOn ? '#ea580c' : '#000000'}
          emissiveIntensity={isPowerOn ? 0.35 : 0}
        />
      </mesh>
      <RotaryKnob3D
        position={[0.06, 0.29, 0.415]}
        rotation={[Math.PI / 2, 0, 0]}
        radius={0.088}
        min={0}
        max={10}
        step={0.5}
        value={u1_V}
        unit="V"
        label="U₁ (AC)"
        color="#334155"
        accentColor="#ef4444"
        onChange={onU1Change}
        onDragStateChange={onDragStateChange}
      />

      <Html position={[0.06, 0.44, 0.415]} center transform distanceFactor={3.5} zIndexRange={[20, 0]}>
        <div className="pointer-events-none select-none rounded bg-slate-950/90 px-2 py-0.5 font-mono text-xs font-bold text-amber-300 shadow">
          {isPowerOn ? `${formatComma(u1_V, 1)} V AC` : 'OFF'}
        </div>
      </Html>

      {showLabels && (
        <Html position={[0, 0.68, 0.1]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[11px] font-semibold text-amber-200 shadow">
            Nguồn AC thấp áp LEYBOLD
          </div>
        </Html>
      )}

      {terminals.map((t) => (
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

function RheostatUnit3D({
  position,
  rheostatOhm,
  isActiveInCircuit,
  terminals,
  selectedTerminal,
  connectedSet,
  onSelectTerminal,
  onHoverTerminal,
  showLabels,
}) {
  const sliderX = -0.68 + Math.min(1, rheostatOhm / 30) * 1.36;

  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.68, 0.36, 0.44]} />
        <meshStandardMaterial
          color={isActiveInCircuit ? '#f8fafc' : '#cbd5e1'}
          roughness={0.38}
          metalness={0.12}
          transparent={!isActiveInCircuit}
          opacity={isActiveInCircuit ? 1 : 0.45}
        />
      </mesh>
      <mesh position={[0, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.016, 0.016, 1.48, 12]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[sliderX, 0.43, 0.02]} castShadow>
        <boxGeometry args={[0.14, 0.11, 0.18]} />
        <meshStandardMaterial color="#18181b" roughness={0.5} />
      </mesh>

      {showLabels && (
        <Html position={[0, 0.62, 0]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 shadow">
            {isActiveInCircuit ? `Biến trở TẢI R (${formatComma(rheostatOhm, 1)} Ω)` : 'Biến trở TẢI R (Đang hở mạch)'}
          </div>
        </Html>
      )}

      {terminals.map((t) => (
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

// Hạt/vệt mạt sắt 3D độ tương phản cao trên tấm bìa/mica trong suốt đặt trên 2 trụ lõi biến thế
function IronFilingsInstanced3D({ transformerType, visible, intensity }) {
  const meshRef = useRef(null);
  const count = 320;

  const transforms = useMemo(() => {
    const items = [];
    // Seed giả ngẫu nhiên cố định để các hạt mạt sắt ổn định không nhấp nháy
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    if (transformerType === 'hard') {
      // HARD: 320 vệt mạt sắt bám dày đặc dọc theo khung mạch từ chữ nhật khép kín trên mặt tấm mica
      // Khung chữ nhật nằm trên mặt XZ quanh x in [-0.30..0.30], z in [-0.08..0.22]
      for (let i = 0; i < count; i += 1) {
        const seg = i % 4;
        const t = rand();
        const jitter = (rand() - 0.5) * 0.045;
        let x = 0;
        let z = 0;
        let angle = 0;
        if (seg === 0) {
          x = -0.30 + t * 0.60;
          z = -0.08 + jitter;
          angle = 0;
        } else if (seg === 1) {
          x = -0.30 + t * 0.60;
          z = 0.22 + jitter;
          angle = 0;
        } else if (seg === 2) {
          x = -0.30 + jitter;
          z = -0.08 + t * 0.30;
          angle = Math.PI / 2;
        } else {
          x = 0.30 + jitter;
          z = -0.08 + t * 0.30;
          angle = Math.PI / 2;
        }
        items.push({ x, y: 0.525, z, angle, scale: 0.8 + rand() * 0.7 });
      }
    } else {
      // SOFT: 320 vệt mạt sắt xếp thành các đường cong hình cung tỏa rộng qua khe không khí giữa 2 trụ (-0.28 và +0.28)
      const numArcs = 8;
      for (let i = 0; i < count; i += 1) {
        const arcIdx = i % numArcs;
        const u = (rand() * 2 - 1) * 0.96; // -0.96..0.96 dọc khoảng cách 2 trụ
        const x = u * 0.31;
        // Độ võng cung theo khoảng cách tâm: các cung tỏa cả phía trước (+z) lẫn phía sau (-z) trong khe giữa hai trụ
        const sign = arcIdx % 2 === 0 ? 1 : -1;
        const band = Math.floor(arcIdx / 2) + 1;
        const archAmp = 0.045 * band;
        const zCenter = 0.07;
        const z = zCenter + sign * archAmp * (1 - u * u) + (rand() - 0.5) * 0.025;
        const dzdx = sign * archAmp * (-2 * u) / 0.31;
        const angle = Math.atan(dzdx);
        items.push({ x, y: 0.525, z, angle, scale: 0.75 + rand() * 0.75 });
      }
    }
    return items;
  }, [transformerType]);

  useLayoutEffect(() => {
    if (!meshRef.current || !visible) return;
    const dummy = new THREE.Object3D();
    transforms.forEach((item, idx) => {
      dummy.position.set(item.x, item.y, item.z);
      dummy.rotation.set(0, -item.angle, 0);
      const s = item.scale * (0.75 + Math.min(1, intensity) * 0.45);
      dummy.scale.set(s, 1, s);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(idx, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [transforms, visible, intensity]);

  if (!visible) return null;

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]} castShadow>
      <boxGeometry args={[0.028, 0.008, 0.009]} />
      <meshStandardMaterial color="#111827" roughness={0.6} metalness={0.35} />
    </instancedMesh>
  );
}

function TransformerUnit3D({
  position,
  transformerType,
  autoPhaseMode,
  ratioKey,
  showFieldLines,
  coreGapFault,
  intensity,
  terminals,
  selectedTerminal,
  connectedSet,
  onSelectTerminal,
  onHoverTerminal,
  showLabels,
}) {
  // SOFT: 2 cuộn tách trên 2 trụ (-0.28 và +0.28) và hở khe thanh gông trên; HARD: 2 cuộn quấn chung trụ khép kín
  const isSoft = transformerType === 'soft';
  const priPos = isSoft ? [-0.28, 0.29, 0.07] : [-0.28, 0.24, 0.07];
  const secPos = isSoft ? [0.28, 0.29, 0.07] : [-0.28, 0.36, 0.07];
  const yokeY = coreGapFault ? 0.56 : isSoft ? 0.48 : 0.46;

  const priColor = ratioKey === '150_300' ? '#d97706' : '#b45309';
  const secColor = ratioKey === '300_150' ? '#d97706' : '#92400e';

  return (
    <group position={position}>
      {/* Đế nhựa trắng LEYBOLD trung tâm */}
      <mesh position={[0, 0.07, -0.08]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.14, 0.96]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.35} />
      </mesh>
      {/* Lõi thép ghép lá chữ U (đáy + 2 trụ) */}
      <mesh position={[0, 0.17, 0.07]} castShadow>
        <boxGeometry args={[0.74, 0.10, 0.18]} />
        <meshStandardMaterial color="#475569" metalness={0.65} roughness={0.4} />
      </mesh>
      <mesh position={[-0.28, 0.31, 0.07]} castShadow>
        <boxGeometry args={[0.17, 0.28, 0.18]} />
        <meshStandardMaterial color="#475569" metalness={0.65} roughness={0.4} />
      </mesh>
      <mesh position={[0.28, 0.31, 0.07]} castShadow>
        <boxGeometry args={[0.17, 0.28, 0.18]} />
        <meshStandardMaterial color="#475569" metalness={0.65} roughness={0.4} />
      </mesh>
      {/* Thanh gông chữ I phía trên */}
      <mesh position={[0, yokeY, 0.07]} castShadow>
        <boxGeometry args={[isSoft ? 0.68 : 0.76, 0.075, 0.18]} />
        <meshStandardMaterial color="#334155" metalness={0.68} roughness={0.38} />
      </mesh>

      {/* Hai cuộn dây đồng N1 và N2 */}
      <mesh position={priPos} castShadow>
        <boxGeometry args={[0.27, isSoft ? 0.21 : 0.10, 0.25]} />
        <meshStandardMaterial color={priColor} metalness={0.55} roughness={0.3} />
      </mesh>
      <mesh position={secPos} castShadow>
        <boxGeometry args={[0.27, isSoft ? 0.21 : 0.10, 0.25]} />
        <meshStandardMaterial color={secColor} metalness={0.55} roughness={0.3} />
      </mesh>

      {/* Bảng chốt cắm sơ đồ phía sau biến thế */}
      <mesh position={[0, 0.50, -0.26]} castShadow>
        <boxGeometry args={[0.96, 0.14, 0.48]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
      </mesh>

      {/* Tấm bìa/mica trong suốt nằm ngang ngay trên mặt trên 2 trụ lõi từ */}
      <group>
        <mesh position={[0, 0.515, 0.07]} receiveShadow>
          <boxGeometry args={[0.92, 0.012, 0.52]} />
          <meshPhysicalMaterial
            color="#f8fafc"
            transparent
            opacity={showFieldLines ? 0.72 : 0.25}
            roughness={0.18}
          />
        </mesh>
        <IronFilingsInstanced3D
          transformerType={transformerType}
          visible={showFieldLines}
          intensity={intensity}
        />
      </group>

      {showLabels && (
        <Html position={[0, 0.90, -0.1]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 shadow">
            Biến thế LEYBOLD ({isSoft ? 'SOFT - Tách 2 trụ' : 'HARD - Lõi kín'}
            {autoPhaseMode !== 'isolated' ? ` | Tự ngẫu ${autoPhaseMode === 'additive' ? 'Cộng pha' : 'Ngược pha'}` : ''})
          </div>
        </Html>
      )}

      {terminals.map((t) => (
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

// Dựng 3D Ampe kế để bàn mặt nghiêng cỡ lớn (Kyoritsu) có thang chia vạch, kim quay động & cọc COM / 1,5 A / 3 A
function BenchtopKyoritsuAmmeter3D({
  position,
  title,
  currentA,
  isPowerOn,
  overcurrent,
  terminals,
  selectedTerminal,
  connectedSet,
  onSelectTerminal,
  onHoverTerminal,
  showLabels,
}) {
  // Góc kim từ +0,75 rad (0 A) sang -0,75 rad (1,5 A)
  const clamped = Math.min(1.65, Math.max(0, isPowerOn ? currentA : 0));
  const needleAngle = 0.72 - (clamped / 1.5) * 1.44;

  return (
    <group position={position}>
      {/* Thân máy để bàn cỡ lớn màu xám sáng */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.66, 0.32, 0.56]} />
        <meshStandardMaterial color="#d8dde4" roughness={0.42} metalness={0.12} />
      </mesh>
      {/* Mặt nghiêng chứa thang đo chia vạch */}
      <mesh position={[0, 0.34, -0.05]} rotation={[-0.42, 0, 0]} castShadow>
        <boxGeometry args={[0.58, 0.05, 0.36]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>
      {/* Vòng cung thang chia vạch & kim chỉ thị đỏ */}
      <group position={[0, 0.37, -0.05]} rotation={[-0.42, 0, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.13, 0.005, 8, 28, Math.PI * 0.75]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <group position={[0, 0.008, 0.08]} rotation={[0, needleAngle, 0]}>
          <mesh position={[0, 0, -0.065]}>
            <boxGeometry args={[0.008, 0.006, 0.13]} />
            <meshStandardMaterial color="#dc2626" />
          </mesh>
        </group>
        {/* Nhãn thang đo trực tiếp trên mặt đồng hồ */}
        <Html position={[0, 0.02, -0.02]} center transform distanceFactor={3.4} zIndexRange={[20, 0]}>
          <div className="pointer-events-none select-none rounded border border-slate-400 bg-white/95 px-2 py-0.5 text-center font-mono text-[10px] font-bold text-slate-900">
            <div>{title}: {formatComma(isPowerOn ? currentA : 0, 3)} A</div>
            <div className={`text-[8px] ${overcurrent ? 'text-red-600' : 'text-slate-600'}`}>
              KYORITSU 1,5 A / 3 A
            </div>
          </div>
        </Html>
      </group>

      {/* Cọc đo phụ 3 A trang trí màu đỏ cạnh cọc 1,5 A & COM */}
      <mesh position={[-0.01, 0.18, 0.29]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.024, 0.024, 0.04, 14]} />
        <meshStandardMaterial color="#b91c1c" />
      </mesh>

      {showLabels && (
        <Html position={[0, 0.56, -0.05]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-amber-200 shadow">
            {title} (Ampe kế bàn Kyoritsu)
          </div>
        </Html>
      )}

      {terminals.map((t) => (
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

// 2 Vôn kế số cầm tay V1, V2 đặt gọn bên phải để phân biệt rõ với Ampe kế bàn Kyoritsu
function HandheldVoltmeters3D({
  u1_V,
  u2_V,
  over15V,
  isPowerOn,
  terminals,
  selectedTerminal,
  connectedSet,
  onSelectTerminal,
  onHoverTerminal,
  showLabels,
}) {
  return (
    <group>
      {[
        { x: 3.06, label: 'V₁', val: u1_V, warn: false },
        { x: 3.56, label: 'V₂', val: u2_V, warn: over15V },
      ].map((vm) => (
        <group key={vm.label} position={[vm.x, 0.24, 0.42]} rotation={[-0.45, 0, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.46, 0.16]} />
            <meshStandardMaterial color="#0f766e" roughness={0.42} />
          </mesh>
          <mesh position={[0, 0.11, 0.085]}>
            <boxGeometry args={[0.32, 0.14, 0.01]} />
            <meshStandardMaterial color="#cbd5c0" roughness={0.3} />
          </mesh>
          <Html position={[0, 0.11, 0.095]} center transform distanceFactor={3.4} zIndexRange={[20, 0]}>
            <div className="pointer-events-none select-none rounded bg-[#b7c4a9] px-1.5 py-0.5 text-center font-mono text-[10px] font-bold text-slate-950">
              <div>{vm.label}: {formatComma(isPowerOn ? vm.val : 0, 2)} V</div>
              {vm.warn && <div className="text-[8px] text-red-700">QUÁ 15 V!</div>}
            </div>
          </Html>
        </group>
      ))}

      {showLabels && (
        <Html position={[3.31, 0.62, 0.35]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-teal-300 shadow">
            Vôn kế V₁, V₂ (AC)
          </div>
        </Html>
      )}

      {terminals.map((t) => (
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

// Khung 2D hiển thị từng hạt mạt sắt tương phản cao trên tấm mica đồng bộ trực tiếp với cảnh 3D
function MagneticFieldPattern2D({ transformerType, showFieldLines, i2_A }) {
  const active = showFieldLines;
  const grains = useMemo(() => {
    const arr = [];
    let seed = 2026;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    if (transformerType === 'hard') {
      // Hạt mạt sắt bám dày đặc dọc theo khung lõi chữ nhật (x: 82..278, y: 24..108)
      for (let i = 0; i < 180; i += 1) {
        const seg = i % 4;
        const t = rand();
        const j = (rand() - 0.5) * 9;
        let x = 82;
        let y = 24;
        let ang = 0;
        if (seg === 0) {
          x = 82 + t * 196;
          y = 24 + j;
          ang = 0;
        } else if (seg === 1) {
          x = 82 + t * 196;
          y = 108 + j;
          ang = 0;
        } else if (seg === 2) {
          x = 82 + j;
          y = 24 + t * 84;
          ang = 90;
        } else {
          x = 278 + j;
          y = 24 + t * 84;
          ang = 90;
        }
        arr.push({ x, y, ang });
      }
    } else {
      // Hạt mạt sắt rò cong hình cung tỏa rộng qua khe không khí giữa 2 trụ
      for (let i = 0; i < 180; i += 1) {
        const u = rand() * 2 - 1; // -1..1
        const band = (i % 6) - 2.5; // cung trên/dưới
        const x = 180 + u * 86;
        const y = 66 + band * 13 * (1 - 0.55 * u * u) + (rand() - 0.5) * 4;
        const dydu = band * 13 * (-1.1 * u);
        const ang = (Math.atan(dydu / 86) * 180) / Math.PI;
        arr.push({ x, y, ang });
      }
    }
    return arr;
  }, [transformerType]);

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-950 p-3">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-sky-300">
          Phổ mạt sắt 2D trên mica ({transformerType === 'hard' ? 'HARD: Lõi kín' : 'SOFT: Rò từ thông'})
        </span>
        <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
          {active ? `Đang rắc mạt sắt (I₂ = ${formatComma(i2_A, 2)} A)` : 'Bật "Rắc mạt sắt" để xem'}
        </span>
      </div>
      <svg viewBox="0 0 360 132" className="w-full rounded-lg border border-slate-600 bg-slate-200">
        {/* Khung lõi sắt chữ U/I */}
        <rect x="82" y="24" width="196" height="84" rx="6" fill="none" stroke="#94a3b8" strokeWidth="14" />
        <rect x="64" y="42" width="36" height="48" rx="4" fill="#b45309" opacity="0.88" />
        {transformerType === 'soft' ? (
          <rect x="260" y="42" width="36" height="48" rx="4" fill="#92400e" opacity="0.88" />
        ) : (
          <rect x="61" y="48" width="42" height="36" rx="4" fill="#d97706" opacity="0.75" />
        )}
        <text x="180" y="13" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="bold">
          {transformerType === 'hard'
            ? 'HARD: Mạt sắt bám dọc mạch từ khép kín, rất ít rò'
            : 'SOFT: Mạt sắt cong tỏa rộng qua khe không khí giữa 2 trụ'}
        </text>
        {active &&
          grains.map((g, idx) => (
            <line
              key={idx}
              x1={g.x - 3.2}
              y1={g.y}
              x2={g.x + 3.2}
              y2={g.y}
              stroke="#111827"
              strokeWidth="1.6"
              strokeLinecap="round"
              transform={`rotate(${g.ang} ${g.x} ${g.y})`}
            />
          ))}
      </svg>
    </div>
  );
}

export default function Lab04({
  labMeta,
  labSpec,
  mobilePanel = '3d',
  onOpenStudy,
  onLabContextChange,
}) {
  const spec = labSpec || lab04SimFallback;
  const cameraPresets = spec.apparatus?.cameraPresets || [];
  const dp = spec.dataProcessing || {};

  const [isPowerOn, setIsPowerOn] = useState(true);
  const [expMode, setExpMode] = useState('load'); // noload | shortcircuit | load | isolation
  const [ratioKey, setRatioKey] = useState('300_300'); // 300_300 | 300_150 | 150_300
  const [transformerType, setTransformerType] = useState('hard'); // soft | hard
  const [autoPhaseMode, setAutoPhaseMode] = useState('isolated'); // isolated | additive | subtractive
  const [u1_V, setU1_V] = useState(4.0);
  const [rheostatOhm, setRheostatOhm] = useState(6.0);
  const [i1Short_A, setI1Short_A] = useState(0.5);
  const [showFieldLines, setShowFieldLines] = useState(true);
  const [wires, setWires] = useState(() => buildStandardWiresForMode('load', 'isolated'));
  const [selectedTerminal, setSelectedTerminal] = useState(null);
  const [selectedWireId, setSelectedWireId] = useState(null);
  const [hoveredTerminal, setHoveredTerminal] = useState(null);
  const [activePreset, setActivePreset] = useState(cameraPresets[0] || null);
  const [showLabels, setShowLabels] = useState(true);
  const [noiseEnabled, setNoiseEnabled] = useState(false);
  const [faultMode, setFaultMode] = useState('none'); // none | zero_offset | core_gap | overcurrent
  const [isDraggingControl, setIsDraggingControl] = useState(false);
  const [hudSubTab, setHudSubTab] = useState('soft_hard'); // noload | shortcircuit | soft_hard | practice
  const [controlsOpen, setControlsOpen] = useState(true);
  const [practiceRows, setPracticeRows] = useState([
    {
      id: 'p1',
      mode: 'TN3 Tải HARD (300/300)',
      inputVal: '4,0 V',
      u2: '1,520',
      i2: '0,200',
      p2: '0,3040',
      note: 'Khớp Bảng 5',
    },
  ]);

  const ratioObj =
    ratioKey === '300_150' ? { n1: 300, n2: 150 } : ratioKey === '150_300' ? { n1: 150, n2: 300 } : { n1: 300, n2: 300 };

  // Kiểm tra lỗi cắm nhầm dây thực tế dựa trên các Wire3D đang nối trên bàn
  const wiringDiagnostics = useMemo(() => {
    const warnings = [];
    const directSourceShort = hasWireBetween(wires, 'src_a', 'src_b');
    if (directSourceShort) {
      warnings.push('CHẬP MẠCH NGUỒN: Đang nối trực tiếp NGUỒN ~ sang NGUỒN 0 không qua cuộn N1!');
    }
    const priGroup = ['src_a', 'src_b', 'n1_star', 'n1_end'];
    const secGroup = ['n2_star', 'n2_end', 'a2_15a', 'a2_com'];
    const crossBridge = wires.some(
      (w) =>
        (priGroup.includes(w.from) && secGroup.includes(w.to)) ||
        (secGroup.includes(w.from) && priGroup.includes(w.to))
    );
    if (expMode === 'isolation' && autoPhaseMode === 'isolated' && crossBridge) {
      warnings.push('MẤT CÁCH LY: Đang ở chế độ Cô lập nhưng lại nối cầu dây giữa sơ cấp N1 và thứ cấp N2!');
    }
    if (expMode === 'isolation' && autoPhaseMode === 'additive' && hasWireBetween(wires, 'n1_end', 'n2_end')) {
      warnings.push('NGƯỢC CỰC TÍNH (*): Chế độ Tự ngẫu Cộng pha đòi hỏi nối N1 cuối ↔ N2 đầu (*); bạn đang nối ngược cực N1 cuối ↔ N2 cuối!');
    }
    if (expMode === 'isolation' && autoPhaseMode === 'subtractive' && hasWireBetween(wires, 'n1_end', 'n2_star')) {
      warnings.push('NGƯỢC CỰC TÍNH (*): Chế độ Tự ngẫu Ngược pha đòi hỏi nối N1 cuối ↔ N2 cuối; bạn đang nối kiểu Cộng pha!');
    }
    const hasPriLoop =
      (hasWireBetween(wires, 'n1_star', 'src_a') || hasWireBetween(wires, 'a1_com', 'n1_star')) &&
      hasWireBetween(wires, 'n1_end', 'src_b');
    if (!hasPriLoop && !directSourceShort) {
      warnings.push('HỞ MẠCH SƠ CẤP: Cuộn N1 chưa khép kín với Nguồn AC.');
    }
    return { warnings, hasPriLoop, directSourceShort };
  }, [wires, expMode, autoPhaseMode]);

  // Tính giá trị điện áp/dòng điện theo mô hình vật lý sát số liệu thật
  const { simU2, simI1, simI2, simP2, statusWarning } = useMemo(() => {
    if (!isPowerOn) {
      return { simU2: 0, simI1: 0, simI2: 0, simP2: 0, statusWarning: 'Đã tắt nguồn AC' };
    }
    if (wiringDiagnostics.directSourceShort) {
      return { simU2: 0, simI1: 1.65, simI2: 0, simP2: 0, statusWarning: wiringDiagnostics.warnings[0] };
    }
    if (!wiringDiagnostics.hasPriLoop) {
      return { simU2: 0, simI1: 0, simI2: 0, simP2: 0, statusWarning: wiringDiagnostics.warnings[0] || 'Hở mạch sơ cấp' };
    }

    const coreFactor = faultMode === 'core_gap' ? 0.68 : 1.0;
    const noiseV = noiseEnabled ? (((Math.round((u1_V + rheostatOhm) * 11) % 7) - 3) * 0.004) : 0;
    const noiseI = noiseEnabled ? (((Math.round((i1Short_A * 17 + rheostatOhm) * 13) % 7) - 3) * 0.003) : 0;

    if (expMode === 'noload') {
      const u2 = Math.max(0, u1_V * (ratioObj.n2 / ratioObj.n1) * coreFactor + noiseV);
      const warn =
        wiringDiagnostics.warnings[0] ||
        (u2 > 14.5 ? `Vượt ngưỡng thang đo 15 V AC (${formatComma(u2, 2)} V)!` : '');
      return {
        simU2: Number(u2.toFixed(3)),
        simI1: Number((0.025 + (faultMode === 'core_gap' ? 0.14 : 0)).toFixed(3)),
        simI2: 0,
        simP2: 0,
        statusWarning: warn,
      };
    }

    if (expMode === 'isolation') {
      const u2Coil = u1_V * (ratioObj.n2 / ratioObj.n1) * coreFactor;
      const connectedAdd = hasWireBetween(wires, 'n1_end', 'n2_star');
      const connectedSub = hasWireBetween(wires, 'n1_end', 'n2_end');
      let uOut = u2Coil;
      if (connectedAdd && !connectedSub) uOut = u1_V + u2Coil;
      else if (connectedSub && !connectedAdd) uOut = Math.abs(u1_V - u2Coil);
      const u2 = Math.max(0, uOut + noiseV);
      const warn =
        wiringDiagnostics.warnings[0] ||
        (u2 > 14.5 ? `Cảnh báo: U_ra = ${formatComma(u2, 2)} V vượt thang 15 V AC!` : '');
      return {
        simU2: Number(u2.toFixed(3)),
        simI1: 0.03,
        simI2: 0,
        simP2: 0,
        statusWarning: warn,
      };
    }

    if (expMode === 'shortcircuit') {
      const kI = (ratioObj.n1 / ratioObj.n2) * 0.982 * coreFactor;
      const offset = faultMode === 'zero_offset' ? (ratioKey === '300_150' ? 0.7 : 0.18) : 0;
      const baseI1 = faultMode === 'overcurrent' ? 0.9 : i1Short_A;
      const i2 = Math.max(0, baseI1 * kI + offset + noiseI);
      return {
        simU2: 0,
        simI1: Number(baseI1.toFixed(2)),
        simI2: Number(i2.toFixed(3)),
        simP2: 0,
        statusWarning:
          wiringDiagnostics.warnings[0] ||
          (i2 > 1.4 ? `Cảnh báo quá dòng đoản mạch: I₂ = ${formatComma(i2, 3)} A > 1,4 A!` : ''),
      };
    }

    // TN3 — Có tải (SOFT vs HARD)
    const u0 = (transformerType === 'hard' ? 2.142 : 2.011) * (u1_V / 4.0) * coreFactor;
    const zInt = transformerType === 'hard' ? 3.06 : 5.98;
    const rLoad = Math.max(0.05, rheostatOhm);
    const i2 = faultMode === 'overcurrent' ? 1.56 : Math.max(0, u0 / (zInt + rLoad) + noiseI);
    const u2 = Math.max(0, i2 * rLoad + noiseV);
    const p2 = u2 * i2;
    return {
      simU2: Number(u2.toFixed(3)),
      simI1: Number((i2 * (ratioObj.n2 / ratioObj.n1) + 0.03).toFixed(3)),
      simI2: Number(i2.toFixed(3)),
      simP2: Number(p2.toFixed(4)),
      statusWarning:
        wiringDiagnostics.warnings[0] ||
        (i2 > 1.4 ? `Quá dòng giới hạn Ampe kế Kyoritsu (${formatComma(i2, 3)} A > 1,4 A)!` : ''),
    };
  }, [
    isPowerOn,
    wiringDiagnostics,
    faultMode,
    noiseEnabled,
    u1_V,
    rheostatOhm,
    i1Short_A,
    expMode,
    ratioObj,
    ratioKey,
    wires,
    transformerType,
  ]);

  useEffect(() => {
    if (!onLabContextChange) return;
    onLabContextChange({
      labId: 'lab_04',
      isPowerOn,
      expMode,
      ratioKey,
      transformerType,
      autoPhaseMode,
      u1_V,
      simU2,
      simI2,
      simP2,
      faultMode,
      wireCount: wires.length,
    });
  }, [onLabContextChange, isPowerOn, expMode, ratioKey, transformerType, autoPhaseMode, u1_V, simU2, simI2, simP2, faultMode, wires.length]);

  const terminalMap = useMemo(() => {
    const m = {};
    LAB04_TERMINALS.forEach((t) => {
      m[t.terminalId] = t;
    });
    return m;
  }, []);

  const connectedSet = useMemo(() => {
    const s = new Set();
    wires.forEach((w) => {
      s.add(w.from);
      s.add(w.to);
    });
    return s;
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
      setWires((prev) => [
        ...prev,
        {
          id: `w_${Date.now()}`,
          from: selectedTerminal,
          to: terminalId,
          color: fromT?.color || '#2563eb',
          role: 'custom',
        },
      ]);
    }
    setSelectedTerminal(null);
  };

  const applyExpMode = (mode, phaseOverride = autoPhaseMode) => {
    setFaultMode('none');
    setIsPowerOn(true);
    setExpMode(mode);
    setWires(buildStandardWiresForMode(mode, phaseOverride));
    if (mode === 'noload') {
      setTransformerType('hard');
      setU1_V(5.0);
      setHudSubTab('noload');
    } else if (mode === 'shortcircuit') {
      setTransformerType('hard');
      setRatioKey('300_150');
      setI1Short_A(0.6);
      setHudSubTab('shortcircuit');
    } else if (mode === 'load') {
      setRatioKey('300_300');
      setU1_V(4.0);
      setRheostatOhm(4.5);
      setHudSubTab('soft_hard');
    } else if (mode === 'isolation') {
      setTransformerType('hard');
      setRatioKey('300_300');
      setU1_V(4.0);
    }
  };

  const handleAutoPhaseSelect = (phase) => {
    setAutoPhaseMode(phase);
    applyExpMode('isolation', phase);
  };

  const handleRecordPractice = () => {
    setPracticeRows((prev) => [
      ...prev,
      {
        id: `r_${Date.now()}`,
        mode: `${expMode === 'noload' ? 'TN1 Không tải' : expMode === 'shortcircuit' ? 'TN2 Đoản mạch' : expMode === 'isolation' ? `TN4 ${autoPhaseMode}` : `TN3 Tải ${transformerType.toUpperCase()}`} (${ratioObj.n1}/${ratioObj.n2})`,
        inputVal: expMode === 'shortcircuit' ? `${formatComma(simI1, 2)} A` : `${formatComma(u1_V, 1)} V`,
        u2: formatComma(simU2, 3),
        i2: formatComma(simI2, 3),
        p2: formatComma(simP2, 4),
        note: statusWarning || (faultMode !== 'none' ? `Sự cố: ${faultMode}` : 'Đo bình thường'),
      },
    ]);
  };

  const noLoadChartData = useMemo(() => (dp.table2NoLoad || []).filter((r) => r.uUp !== null), [dp.table2NoLoad]);
  const shortChartData = useMemo(() => (dp.table3ShortCircuit || []).filter((r) => r.i1 <= 0.7), [dp.table3ShortCircuit]);
  const hardLoadData = useMemo(() => dp.table5Hard || [], [dp.table5Hard]);
  const softLoadData = useMemo(() => dp.table4Soft || [], [dp.table4Soft]);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-slate-950 text-slate-100 lg:flex-row">
      {/* Khung 3D bên trái */}
      <section
        className={`relative flex-1 bg-slate-900 ${
          mobilePanel === 'hud' ? 'hidden lg:block' : 'block'
        }`}
      >
        <Canvas shadows camera={{ position: [0.1, 3.15, 5.35], fov: 42 }}>
          <color attach="background" args={['#0f172a']} />
          <ambientLight intensity={0.68} />
          <directionalLight position={[4, 7, 5]} intensity={1.15} castShadow />
          <pointLight position={[0, 2.0, 1.5]} intensity={0.55} color="#bae6fd" />

          <LabBench
            width={8.6}
            depth={4.6}
            showRuler={false}
            controlsEnabled={!isDraggingControl}
            activePreset={activePreset}
            onPresetSettled={() => {}}
          >
            <AcPowerSource3D
              position={[-2.85, 0.0, -0.25]}
              u1_V={u1_V}
              onU1Change={setU1_V}
              onDragStateChange={setIsDraggingControl}
              isPowerOn={isPowerOn}
              terminals={LAB04_TERMINALS.filter((t) => t.deviceId === 'source')}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
            />

            <RheostatUnit3D
              position={[-1.45, 0.0, -1.35]}
              rheostatOhm={rheostatOhm}
              isActiveInCircuit={expMode === 'load' || expMode === 'shortcircuit'}
              terminals={LAB04_TERMINALS.filter((t) => t.deviceId === 'rheostat')}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
            />

            <TransformerUnit3D
              position={[0.0, 0.0, -0.20]}
              transformerType={transformerType}
              autoPhaseMode={expMode === 'isolation' ? autoPhaseMode : 'isolated'}
              ratioKey={ratioKey}
              showFieldLines={showFieldLines}
              coreGapFault={faultMode === 'core_gap'}
              intensity={Math.max(0.25, simI2)}
              terminals={LAB04_TERMINALS.filter((t) => t.deviceId === 'transformer')}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
            />

            {/* 2 Ampe kế bàn mặt nghiêng cỡ lớn Kyoritsu A1 (sơ cấp) và A2 (thứ cấp) */}
            <BenchtopKyoritsuAmmeter3D
              position={[1.58, 0.0, -0.25]}
              title="Ampe kế A₁ (I₁)"
              currentA={simI1}
              isPowerOn={isPowerOn}
              overcurrent={simI1 > 1.4}
              terminals={LAB04_TERMINALS.filter((t) => t.deviceId === 'a1')}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
            />
            <BenchtopKyoritsuAmmeter3D
              position={[2.38, 0.0, -0.25]}
              title="Ampe kế A₂ (I₂)"
              currentA={simI2}
              isPowerOn={isPowerOn}
              overcurrent={simI2 > 1.4}
              terminals={LAB04_TERMINALS.filter((t) => t.deviceId === 'a2')}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
            />

            {/* 2 Vôn kế số cầm tay V1, V2 */}
            <HandheldVoltmeters3D
              u1_V={u1_V}
              u2_V={simU2}
              over15V={simU2 > 14.5}
              isPowerOn={isPowerOn}
              terminals={LAB04_TERMINALS.filter((t) => t.deviceId === 'v1' || t.deviceId === 'v2')}
              selectedTerminal={selectedTerminal}
              connectedSet={connectedSet}
              onSelectTerminal={handleSelectTerminal}
              onHoverTerminal={setHoveredTerminal}
              showLabels={showLabels}
            />

            {wires.map((w) => {
              const fromT = terminalMap[w.from];
              const toT = terminalMap[w.to];
              if (!fromT || !toT) return null;
              const isFaultyWire =
                Boolean(statusWarning && (w.role === 'custom' || w.role.includes('sec') || w.role.includes('auto'))) ||
                (faultMode === 'overcurrent' && (w.role.includes('sec') || w.role.includes('load'))) ||
                (faultMode === 'zero_offset' && w.role.includes('sec'));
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
                  avoidZones={LAB04_AVOID_ZONES}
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
                  activePreset?.id === preset.id ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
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
              onClick={() => setShowFieldLines((v) => !v)}
              className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                showFieldLines ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <Magnet className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Rắc mạt sắt</span>
            </button>
            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                showLabels ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Nhãn chốt (*)</span>
            </button>
          </div>
        </div>

        {/* Thanh chú thích nối dây & cảnh báo */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <div
            className={`pointer-events-auto rounded-lg border px-3 py-1.5 text-xs backdrop-blur ${
              statusWarning
                ? 'border-rose-500/70 bg-rose-950/90 font-semibold text-rose-200'
                : 'border-slate-700/80 bg-slate-950/85 text-slate-200'
            }`}
          >
            {selectedTerminal
              ? `Đang chọn chốt "${terminalMap[selectedTerminal]?.label}" — nhấp chốt thứ 2 để nối dây.`
              : hoveredTerminal
                ? `Chốt: ${terminalMap[hoveredTerminal]?.label} — nhấp để nối/gỡ dây.`
                : statusWarning
                  ? `CẢNH BÁO: ${statusWarning}`
                  : `Bài 4 (${labMeta?.title || 'Máy biến thế'}): ${wires.length} dây | Sơ cấp (Đỏ/Đen) — Thứ cấp (Xanh dương/Xanh lá).`}
          </div>
          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setWires(buildStandardWiresForMode(expMode, autoPhaseMode));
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

        <div className="flex-1 space-y-3 overflow-y-auto p-3">
          {/* Cảnh báo đấu dây / quá tải nổi bật */}
          {statusWarning && (
            <div className="rounded-xl border border-rose-500/70 bg-rose-950/75 p-2.5 text-xs text-rose-100">
              <strong className="inline-flex items-center gap-1 text-rose-300">
                <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" /> Cảnh báo thực hành:
              </strong>{' '}
              {statusWarning}
            </div>
          )}

          {/* Chuyển đổi 4 thí nghiệm tự động bố trí thiết bị + dây + TN4 cộng/ngược pha */}
          <div className="space-y-2 rounded-xl border border-slate-700/80 bg-slate-950/75 p-2.5">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {[
                { id: 'noload', label: 'TN1. Không tải' },
                { id: 'shortcircuit', label: 'TN2. Đoản mạch' },
                { id: 'load', label: 'TN3. Có tải' },
                { id: 'isolation', label: 'TN4. Cô lập/Tự ngẫu' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => applyExpMode(m.id)}
                  className={`min-h-[32px] cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold ${
                    expMode === m.id ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {expMode === 'isolation' && (
              <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-950/30 p-1.5 text-xs">
                <span className="font-semibold text-amber-200">Kiểu đấu N₁–N₂:</span>
                {[
                  { id: 'isolated', label: 'Cô lập (cách ly)' },
                  { id: 'additive', label: 'Tự ngẫu Cộng pha (U₁+U₂)' },
                  { id: 'subtractive', label: 'Tự ngẫu Ngược pha (|U₁−U₂|)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleAutoPhaseSelect(opt.id)}
                    className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-semibold ${
                      autoPhaseMode === opt.id ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1">
                <span className="text-slate-400">N₁/N₂:</span>
                {[
                  { id: '300_300', label: '300/300' },
                  { id: '300_150', label: '300/150' },
                  { id: '150_300', label: '150/300' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRatioKey(r.id)}
                    className={`cursor-pointer rounded px-2 py-0.5 font-mono font-semibold ${
                      ratioKey === r.id ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setTransformerType((t) => (t === 'hard' ? 'soft' : 'hard'))}
                className={`cursor-pointer rounded px-2.5 py-0.5 font-bold ${
                  transformerType === 'hard' ? 'bg-blue-600 text-white' : 'bg-orange-600 text-white'
                }`}
              >
                {transformerType === 'hard' ? 'HARD (lõi kín)' : 'SOFT (tách 2 trụ)'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-300">
                <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
                Sự cố:
              </span>
              {[
                { id: 'none', label: 'Bình thường' },
                { id: 'core_gap', label: 'Hở lõi chữ I' },
                { id: 'zero_offset', label: 'Lệch gốc Ampe kế' },
                { id: 'overcurrent', label: 'Quá dòng >1,5 A' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFaultMode(item.id)}
                  className={`min-h-[28px] cursor-pointer rounded px-2 py-0.5 text-[11px] font-medium ${
                    faultMode === item.id ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Phổ mạt sắt 2D đồng bộ 3D */}
          <MagneticFieldPattern2D
            transformerType={transformerType}
            showFieldLines={showFieldLines}
            i2_A={simI2}
          />

          {/* Giải thích lý do dùng Ampe kế bàn cỡ lớn Kyoritsu thay vì đồng hồ số cầm tay */}
          <div className="rounded-xl border border-amber-500/35 bg-amber-950/20 p-2.5 text-xs text-slate-200">
            <p className="mb-1 flex items-center gap-1.5 font-bold text-amber-300">
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Vì sao dùng Ampe kế bàn cỡ lớn (Kyoritsu) thay đồng hồ số cầm tay?
            </p>
            <ul className="list-disc space-y-0.5 pl-4 text-[11.5px] leading-snug text-slate-300">
              <li>Nội trở rất nhỏ nên không gây sụt áp và làm sai lệch dòng đoản mạch / dòng thứ cấp.</li>
              <li>Chịu dòng lớn tức thời an toàn tới 1,5 A – 3 A, tránh đứt cầu chì bảo vệ nhỏ của đồng hồ số.</li>
              <li>Kim chỉ thị phản ứng liên tục theo thời gian thực giúp người đo ngắt kịp trước khi quá tải cháy cuộn dây.</li>
            </ul>
          </div>

          {/* Điều chỉnh thông số */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950/80 p-3">
            <button
              type="button"
              onClick={() => setControlsOpen((o) => !o)}
              className="flex w-full cursor-pointer items-center justify-between text-xs font-bold uppercase tracking-wide text-slate-200"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                Điều chỉnh thông số mạch biến thế
              </span>
              {controlsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {controlsOpen && (
              <div className="mt-2.5 space-y-2.5 text-xs">
                {expMode === 'shortcircuit' ? (
                  <div>
                    <div className="mb-1 flex justify-between">
                      <span className="text-slate-300">Dòng sơ cấp I₁ (qua biến trở hạn dòng):</span>
                      <span className="font-mono font-bold text-amber-300">{formatComma(i1Short_A, 2)} A</span>
                    </div>
                    <input
                      type="range"
                      min={0.1}
                      max={1.0}
                      step={0.1}
                      value={i1Short_A}
                      onChange={(e) => setI1Short_A(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                ) : (
                  <div>
                    <div className="mb-1 flex justify-between">
                      <span className="text-slate-300">Điện áp nguồn sơ cấp U₁:</span>
                      <span className="font-mono font-bold text-amber-300">{formatComma(u1_V, 1)} V</span>
                    </div>
                    <input
                      type="range"
                      min={1.0}
                      max={10.0}
                      step={0.5}
                      value={u1_V}
                      onChange={(e) => setU1_V(Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                )}

                {expMode === 'load' && (
                  <div>
                    <div className="mb-1 flex justify-between">
                      <span className="text-slate-300">Biến trở phụ tải R_tải:</span>
                      <span className="font-mono font-bold text-emerald-300">{formatComma(rheostatOhm, 1)} Ω</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={30.0}
                      step={0.5}
                      value={rheostatOhm}
                      onChange={(e) => setRheostatOhm(Number(e.target.value))}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2 Đồng hồ đo song song */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <AnalogMeterHUD
              label={expMode === 'shortcircuit' ? 'Ampe kế bàn A₁ (I₁)' : 'Vôn kế V₂ (U_ra)'}
              unit={expMode === 'shortcircuit' ? 'A' : 'V'}
              value={expMode === 'shortcircuit' ? simI1 : simU2}
              min={0}
              max={expMode === 'shortcircuit' ? 1.5 : 15}
              noiseEnabled={noiseEnabled}
              noiseAmplitude={0.02}
              status={statusWarning ? 'warn' : 'ok'}
              statusNote={simU2 > 14.5 ? 'Vượt thang 15 V!' : 'Ổn định'}
            />
            <DigitalMeterHUD
              label="Ampe kế bàn A₂ (I₂)"
              value={simI2}
              unit="A"
              precision={3}
              secondaryLabel="Công suất P₂"
              secondaryValue={simP2}
              secondaryUnit="W"
              noiseEnabled={noiseEnabled}
              noiseAmplitude={0.005}
              status={simI2 > 1.4 ? 'fault' : 'ok'}
              rangeText="An toàn ≤ 1,40 A (Cọc 1,5 A)"
              statusNote={simI2 > 1.4 ? 'Quá ngưỡng an toàn!' : 'Trong giới hạn bảo vệ'}
            />
          </div>

          {/* 4 Tab số liệu & đồ thị Recharts */}
          <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-2.5">
            <div className="mb-2.5 flex flex-wrap gap-1">
              {[
                { id: 'noload', label: 'Bảng 2 (Không tải)' },
                { id: 'shortcircuit', label: 'Bảng 3 (Đoản mạch)' },
                { id: 'soft_hard', label: 'SOFT & HARD' },
                { id: 'practice', label: 'Ghi đo 3D' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setHudSubTab(t.id)}
                  className={`min-h-[32px] cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold ${
                    hudSubTab === t.id ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {hudSubTab === 'noload' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-300">
                  Bảng 2 Phương án A: a_tn = <strong className="text-emerald-300">0,9998; 0,4985; 2,0098</strong> (sai số ≤ 0,49%). Cột 150/300 dừng ở 7,0 V (14,01 V) theo thang 15 V.
                </p>
                <ExperimentChart
                  title="Đồ thị 1: U₂(U₁) tỉ số 150/300 (7 điểm ≤ 15 V)"
                  data={noLoadChartData}
                  xKey="u1"
                  yKey="uUp"
                  xLabel="U₁ (V)"
                  yLabel="U₂ (V)"
                  seriesName="150/300"
                  xDomain={[0, 8]}
                  xTicks={[0, 2, 4, 6, 8]}
                  xTickDecimals={0}
                  yDomain={[0, 16]}
                  yTicks={[0, 4, 8, 12, 16]}
                  yTickDecimals={0}
                  connectPoints={false}
                  showTrendline
                  showLegend
                  decimalComma
                  height={210}
                />
              </div>
            )}

            {hudSubTab === 'shortcircuit' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-300">
                  Bảng 3 Phương án 3B (an toàn ≤ 1,4 A): a_tn = <strong className="text-emerald-300">0,9821; 1,9607; 0,4910</strong> (sai số 1,79%–1,96%), loại bộ Excel lệch gốc +0,18–0,70 A.
                </p>
                <ExperimentChart
                  title="Đồ thị 2: I₂(I₁) đoản mạch tỉ số 300/150 (I₂ ≤ 1,372 A)"
                  data={shortChartData}
                  xKey="i1"
                  yKey="i150"
                  xLabel="I₁ (A)"
                  yLabel="I₂ (A)"
                  seriesName="300/150 (PA 3B)"
                  xDomain={[0, 0.8]}
                  xTicks={[0, 0.2, 0.4, 0.6, 0.8]}
                  xAllowDecimals
                  xTickDecimals={1}
                  yDomain={[0, 1.5]}
                  yTicks={[0, 0.3, 0.6, 0.9, 1.2, 1.5]}
                  yTickDecimals={1}
                  connectPoints={false}
                  showTrendline
                  showLegend
                  decimalComma
                  height={210}
                />
              </div>
            )}

            {hudSubTab === 'soft_hard' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-300">
                  HARD (18 gốc + 11 bổ sung về 0,700 A): <strong className="text-sky-300">P_max = 0,3802 W</strong> (đỉnh fit 0,376 W). SOFT (16 gốc + 2 bổ sung về 0,336 A): <strong className="text-amber-300">P_max = 0,2115 W</strong>.
                </p>
                <ExperimentChart
                  title="Đồ thị 3: Đặc trưng tải U₂(I₂) — Biến thế HARD (đầy đủ 0–0,70 A)"
                  data={hardLoadData}
                  xKey="i2"
                  yKey="u2"
                  xLabel="I₂ (A)"
                  yLabel="U₂ (V)"
                  seriesName="HARD"
                  xDomain={[0, 0.75]}
                  xTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7]}
                  xAllowDecimals
                  xTickDecimals={1}
                  yDomain={[0, 2.4]}
                  yTicks={[0, 0.5, 1.0, 1.5, 2.0]}
                  yTickDecimals={1}
                  connectPoints
                  showTrendline={false}
                  showLegend={false}
                  decimalComma
                  height={200}
                />
                <ExperimentChart
                  title="Đồ thị 4: Parabol công suất P₂(I₂) — Biến thế HARD & SOFT"
                  data={transformerType === 'hard' ? hardLoadData : softLoadData}
                  xKey="i2"
                  yKey="p2"
                  xLabel="I₂ (A)"
                  yLabel="P₂ (W)"
                  seriesName={transformerType === 'hard' ? 'HARD (P_max = 0,3802 W)' : 'SOFT (P_max = 0,2115 W)'}
                  xDomain={[0, transformerType === 'hard' ? 0.75 : 0.36]}
                  xTicks={transformerType === 'hard' ? [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7] : [0, 0.1, 0.2, 0.3]}
                  xAllowDecimals
                  xTickDecimals={1}
                  yDomain={[0, 0.42]}
                  yTicks={[0, 0.1, 0.2, 0.3, 0.4]}
                  yTickDecimals={1}
                  connectPoints
                  showTrendline={false}
                  showLegend
                  decimalComma
                  height={200}
                />
              </div>
            )}

            {hudSubTab === 'practice' && (
              <DataTable
                title="Bảng ghi số liệu thực hành trên mô phỏng 3D"
                columns={[
                  { key: 'mode', label: 'Chế độ' },
                  { key: 'inputVal', label: 'Đầu vào' },
                  { key: 'u2', label: 'U₂ (V)' },
                  { key: 'i2', label: 'I₂ (A)' },
                  { key: 'p2', label: 'P₂ (W)' },
                  { key: 'note', label: 'Ghi chú' },
                ]}
                rows={practiceRows}
                summaryText={`Đã ghi ${practiceRows.length} lần đo trực tiếp từ bàn thí nghiệm 3D.`}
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
