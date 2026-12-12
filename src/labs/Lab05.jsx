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
  FileText,
  MessageSquareQuote,
  Play,
  Power,
  RotateCcw,
  Sliders,
  Tag,
  Zap,
} from 'lucide-react';
import lab05SimFallback from '../../specs/lab_05_sim.json';
import LabBench from '../components/shared3d/LabBench.jsx';
import TerminalNode from '../components/shared3d/TerminalNode.jsx';
import RotaryKnob3D from '../components/shared3d/RotaryKnob3D.jsx';
import DigitalMeterHUD from '../components/hud/DigitalMeterHUD.jsx';
import DataTable from '../components/hud/DataTable.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

// Chốt cắm 4mm chuẩn LEYBOLD bám sát ảnh bàn lab thực tế & sơ đồ 521 45 / 517 021 / 517 011
const LAB05_TERMINALS = [
  // 1. Bộ nguồn DC LEYBOLD 521 45 (mặt trước, hướng cắm +Z)
  { terminalId: 'dc_yel', deviceId: 'dc_supply', label: '521 45 (~ Vàng)', polarity: '~', color: '#eab308', position: [-1.10, 0.16, -0.49], normal: [0, 0, 1] },
  { terminalId: 'dc_neg', deviceId: 'dc_supply', label: '521 45 (0 / −)', polarity: '-', color: '#1e293b', position: [-0.92, 0.16, -0.49], normal: [0, 0, 1] },
  { terminalId: 'dc_pos', deviceId: 'dc_supply', label: '521 45 (+ Đỏ)', polarity: '+', color: '#dc2626', position: [-0.74, 0.16, -0.49], normal: [0, 0, 1] },

  // 2. Bảng đứng trái 40 μF (LEYBOLD 517 021 — hướng cắm +Z)
  { terminalId: 'cap_top', deviceId: 'board_cap', label: '40 µF (Đầu trên)', polarity: '+', color: '#dc2626', position: [-0.04, 0.58, -0.71], normal: [0, 0, 1] },
  { terminalId: 'cap_mid', deviceId: 'board_cap', label: '40 µF (Giữa / C)', polarity: '+', color: '#eab308', position: [-0.04, 0.36, -0.71], normal: [0, 0, 1] },
  { terminalId: 'k_pos1', deviceId: 'board_cap', label: 'Khóa K — Vị trí 1 (Nạp)', polarity: '1', color: '#dc2626', position: [-0.14, 0.19, -0.71], normal: [0, 0, 1] },
  { terminalId: 'k_pos2', deviceId: 'board_cap', label: 'Khóa K — Vị trí 2 (Xả/LC)', polarity: '2', color: '#16a34a', position: [0.10, 0.19, -0.71], normal: [0, 0, 1] },
  { terminalId: 'cap_gnd', deviceId: 'board_cap', label: '40 µF (Mass −)', polarity: '-', color: '#1e293b', position: [0.30, 0.58, -0.71], normal: [0, 0, 1] },

  // 3. Bảng đứng phải 500 H (LEYBOLD 517 011 — hướng cắm +Z)
  { terminalId: 'l_top', deviceId: 'board_ind', label: '500 H (Đầu L1)', polarity: 'L1', color: '#eab308', position: [0.74, 0.56, -0.71], normal: [0, 0, 1] },
  { terminalId: 'l_mid', deviceId: 'board_ind', label: '500 H (Tap giữa)', polarity: 'M', color: '#16a34a', position: [0.74, 0.36, -0.71], normal: [0, 0, 1] },
  { terminalId: 'l_bot', deviceId: 'board_ind', label: '500 H (Cuối L2)', polarity: 'L2', color: '#1e293b', position: [0.74, 0.18, -0.71], normal: [0, 0, 1] },

  // 4. Bảng lưới trắng đặt phía trước (LEYBOLD STE — hướng cắm +Y)
  { terminalId: 'mat_r_in', deviceId: 'matrix', label: 'Lưới — R 100kΩ (1)', polarity: '+', color: '#eab308', position: [-0.04, 0.11, 0.22], normal: [0, 1, 0] },
  { terminalId: 'mat_r_out', deviceId: 'matrix', label: 'Lưới — R 100kΩ (2)', polarity: '-', color: '#1e293b', position: [0.22, 0.11, 0.22], normal: [0, 1, 0] },
  { terminalId: 'mat_bus_a', deviceId: 'matrix', label: 'Lưới — Trạm A (+)', polarity: 'A', color: '#dc2626', position: [0.50, 0.11, 0.44], normal: [0, 1, 0] },
  { terminalId: 'mat_bus_b', deviceId: 'matrix', label: 'Lưới — Trạm B (Hồi tiếp)', polarity: 'B', color: '#16a34a', position: [0.78, 0.11, 0.44], normal: [0, 1, 0] },
  { terminalId: 'mat_tr_c', deviceId: 'matrix', label: 'Lưới — NPN (C)', polarity: 'C', color: '#dc2626', position: [0.92, 0.11, 0.18], normal: [0, 1, 0] },
  { terminalId: 'mat_gnd', deviceId: 'matrix', label: 'Lưới — Mass chung (−)', polarity: '-', color: '#1e293b', position: [0.36, 0.11, 0.46], normal: [0, 1, 0] },

  // 5. Khối cảm biến LEYBOLD trên giá đỡ nghiêng tối màu (bên phải — hướng cắm trái-trước)
  { terminalId: 'cassy_a_pos', deviceId: 'cassy', label: 'Cảm biến A (+i Đỏ)', polarity: '+', color: '#dc2626', position: [1.66, 0.37, 0.00], normal: [-0.92, 0.22, 0.28] },
  { terminalId: 'cassy_a_neg', deviceId: 'cassy', label: 'Cảm biến A (− Đen)', polarity: '-', color: '#1e293b', position: [1.70, 0.23, 0.14], normal: [-0.92, 0.22, 0.28] },
  { terminalId: 'cassy_b_pos', deviceId: 'cassy', label: 'Cảm biến B (+u Xanh dương)', polarity: '+', color: '#2563eb', position: [1.76, 0.37, 0.29], normal: [-0.92, 0.22, 0.28] },
  { terminalId: 'cassy_b_neg', deviceId: 'cassy', label: 'Cảm biến B (− Xanh lá)', polarity: '-', color: '#16a34a', position: [1.80, 0.23, 0.43], normal: [-0.92, 0.22, 0.28] },
];

// Vùng tránh va chạm nghiêm ngặt để dây rủ tự nhiên, tuyệt đối không xuyên bàn/chân đế/bảng/màn hình
const LAB05_AVOID_ZONES = [
  { min: [-3.36, 0, -1.36], max: [-2.74, 1.16, -0.40] }, // Thùng PC đen sau trái
  { min: [-2.94, 0, -0.80], max: [-1.52, 1.15, -0.06] }, // Màn hình Samsung
  { min: [-2.78, 0, 0.08], max: [-1.56, 0.14, 0.62] },   // Bàn phím đen
  { min: [-1.60, 0, 0.36], max: [-0.88, 0.10, 0.88] },   // Vở ghi & bút
  { min: [-1.34, 0, -1.12], max: [-0.42, 0.66, -0.53] }, // Bộ nguồn DC LEYBOLD 521 45
  { min: [-0.28, 0, -0.94], max: [0.46, 0.78, -0.74] },  // Bảng đứng 40 μF (517 021) + đôi chân đế đen
  { min: [0.58, 0, -0.96], max: [1.44, 0.78, -0.73] },   // Bảng đứng 500 H (517 011) + lõi từ
  { min: [-0.24, 0, -0.06], max: [1.14, 0.10, 0.62] },   // Bảng lưới trắng phía trước
  { min: [1.74, 0, -0.22], max: [2.46, 0.66, 0.60] },    // Khối cảm biến LEYBOLD + giá đỡ nghiêng tối màu
  { min: [2.16, 0, -1.16], max: [2.90, 0.34, -0.56] },   // Ổ cắm nhiều lỗ & adapter đen
];

function buildStandardWiresForMode(expMode) {
  if (expMode === 'rc') {
    // Hình 1 — Mạch RC: 521 45 (+) -> K(1) nạp; K(2) xả qua R 100 kΩ trên bảng lưới -> Mass; Cảm biến B đo u_C trên 40 µF
    return [
      { id: 'w_rc_1', from: 'dc_pos', to: 'k_pos1', color: '#dc2626', role: 'Nguồn 521 45 (+) → Khóa K vị trí 1 (Nạp)' },
      { id: 'w_rc_2', from: 'dc_neg', to: 'cap_gnd', color: '#1e293b', role: 'Nguồn 521 45 (0) → Thanh Mass trên bảng 40 µF' },
      { id: 'w_rc_3', from: 'k_pos2', to: 'mat_r_in', color: '#eab308', role: 'Khóa K vị trí 2 (Xả) → Điện trở R = 100 kΩ' },
      { id: 'w_rc_4', from: 'mat_r_out', to: 'mat_gnd', color: '#1e293b', role: 'Đầu cuối R 100 kΩ → Mass bảng lưới' },
      { id: 'w_rc_5', from: 'cap_gnd', to: 'mat_gnd', color: '#1e293b', role: 'Liên kết Mass chung bảng 40 µF ↔ bảng lưới' },
      { id: 'w_rc_6', from: 'cap_mid', to: 'mat_bus_a', color: '#dc2626', role: 'Trích điện áp tụ 40 µF (+) → Trạm A' },
      { id: 'w_rc_7', from: 'mat_bus_a', to: 'cassy_b_pos', color: '#dc2626', role: 'Đo u_C(t) → Cảm biến LEYBOLD INPUT B (+)' },
      { id: 'w_rc_8', from: 'mat_gnd', to: 'cassy_b_neg', color: '#16a34a', role: 'Mass tụ → Cảm biến LEYBOLD INPUT B (−)' },
    ];
  }
  if (expMode === 'lc_damped') {
    // Sơ đồ thực tế LC tắt dần (517 021 + 517 011): 521 45 (+) -> K(1) nạp; K(2) -> INPUT A (+i) -> 500 H (L1..L2) -> Mass; INPUT B đo u_C
    return [
      { id: 'w_lc_1', from: 'dc_pos', to: 'k_pos1', color: '#dc2626', role: 'Nguồn 521 45 (+) → Khóa K vị trí 1 (Nạp tụ 40 µF)' },
      { id: 'w_lc_2', from: 'dc_neg', to: 'cap_gnd', color: '#1e293b', role: 'Nguồn 521 45 (0) → Mass bảng 40 µF' },
      { id: 'w_lc_3', from: 'k_pos2', to: 'cassy_a_pos', color: '#dc2626', role: 'Khóa K vị trí 2 (Dao động) → Cảm biến dòng A (+i)' },
      { id: 'w_lc_4', from: 'cassy_a_neg', to: 'l_top', color: '#eab308', role: 'Cảm biến dòng A (−) → Đầu cuộn 500 H (L1)' },
      { id: 'w_lc_5', from: 'l_bot', to: 'mat_gnd', color: '#1e293b', role: 'Cuối cuộn 500 H (L2) → Mass chung' },
      { id: 'w_lc_6', from: 'cap_gnd', to: 'mat_gnd', color: '#1e293b', role: 'Mass bảng 40 µF → Mass chung bảng lưới' },
      { id: 'w_lc_7', from: 'cap_mid', to: 'cassy_b_pos', color: '#16a34a', role: 'Điện áp tụ 40 µF → Cảm biến áp B (+u)' },
      { id: 'w_lc_8', from: 'mat_gnd', to: 'cassy_b_neg', color: '#1e293b', role: 'Mass chung → Cảm biến áp B (−)' },
    ];
  }
  // TN3: Mạch dao động duy trì Hartley (hồi tiếp dương qua tap giữa cuộn 500 H + khóa K1 trên bảng lưới)
  return [
    { id: 'w_h_1', from: 'dc_pos', to: 'mat_tr_c', color: '#dc2626', role: 'Nguồn 521 45 (+) → Collector Transistor NPN' },
    { id: 'w_h_2', from: 'dc_neg', to: 'mat_gnd', color: '#1e293b', role: 'Nguồn 521 45 (0) → Emitter / Mass chung' },
    { id: 'w_h_3', from: 'cap_mid', to: 'mat_bus_a', color: '#eab308', role: 'Tụ 40 µF → Trạm A khung LC' },
    { id: 'w_h_4', from: 'mat_bus_a', to: 'cassy_a_pos', color: '#dc2626', role: 'Khung LC → Cảm biến dòng A (+i)' },
    { id: 'w_h_5', from: 'cassy_a_neg', to: 'l_top', color: '#eab308', role: 'Cảm biến dòng A (−) → Cuộn 500 H (L1)' },
    { id: 'w_h_6', from: 'l_bot', to: 'mat_gnd', color: '#1e293b', role: 'Cuộn 500 H (L2) → Mass chung' },
    { id: 'w_h_7', from: 'cap_gnd', to: 'mat_gnd', color: '#1e293b', role: 'Mass tụ 40 µF → Mass chung' },
    { id: 'w_h_8', from: 'l_mid', to: 'mat_bus_b', color: '#16a34a', role: 'Tap giữa 500 H → Khóa hồi tiếp K1 (Base NPN)' },
    { id: 'w_h_9', from: 'mat_bus_a', to: 'cassy_b_pos', color: '#16a34a', role: 'Đo áp u_C(t) → Cảm biến B (+u)' },
    { id: 'w_h_10', from: 'mat_gnd', to: 'cassy_b_neg', color: '#1e293b', role: 'Mass chung → Cảm biến B (−)' },
  ];
}

const CAMERA_PRESETS = [
  { id: 'overview', label: 'Toàn cảnh bàn TN', position: [0.05, 2.20, 3.50], target: [-0.12, 0.34, -0.18] },
  { id: 'panels', label: 'Nguồn 521 45 & 40µF / 500H', position: [0.08, 0.95, 1.38], target: [0.08, 0.36, -0.75] },
  { id: 'inductor', label: 'Cận cảnh cuộn dây 500 H', position: [1.05, 0.85, 0.72], target: [1.02, 0.42, -0.75] },
  { id: 'matrix', label: 'Bảng lưới trắng & Dây nối', position: [0.46, 1.35, 1.75], target: [0.46, 0.16, 0.15] },
  { id: 'cassy', label: 'Cảm biến LEYBOLD (Phải)', position: [1.40, 1.05, 1.78], target: [1.96, 0.32, 0.08] },
  { id: 'monitor', label: 'Màn hình Samsung CASSY Lab', position: [-1.45, 0.96, 1.45], target: [-2.22, 0.56, -0.45] },
];

// Kiểm tra điểm điều khiển tránh toàn bộ avoidZones & mặt bàn để dây không bao giờ xuyên vật thể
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
        if (dFront <= dTop && dFront <= dBack) {
          out.z = z.max[2] + clearance;
        } else if (dTop <= dBack) {
          out.y = z.max[1] + clearance;
        } else {
          out.z = z.min[2] - clearance;
        }
      }
    }
    if (out.y < minY) out.y = minY;
  }
  return out;
}

// Dây dẫn 3D chi tiết cao: CatmullRomCurve3 + TubeGeometry mượt (48×12) + đầu giắc cắm có cổ nhựa & vòng màu khớp thân dây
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

    // Điểm thoát khỏi cổ giắc nhựa (dài 0.085m)
    const pStart = sPos.clone().addScaledVector(sNorm, 0.082);
    const pEnd = ePos.clone().addScaledVector(eNorm, 0.082);
    const dist = pStart.distanceTo(pEnd);

    const p1 = pushPointOutsideZones(pStart.clone().addScaledVector(sNorm, 0.10), avoidZones);
    const p5 = pushPointOutsideZones(pEnd.clone().addScaledVector(eNorm, 0.10), avoidZones);

    // Điểm giữa cong rủ tự nhiên theo trọng lực và kéo nhẹ ra phía trước hành lang dây
    const mid = new THREE.Vector3().lerpVectors(p1, p5, 0.5);
    const droop = Math.min(0.24, Math.max(0.06, dist * 0.15));
    mid.y = Math.max(0.048, Math.min(p1.y, p5.y) - droop + 0.06);
    if (pStart.z < -0.35 && pEnd.z < -0.35 && dist > 0.35) {
      mid.z = Math.max(mid.z, -0.34);
    }
    const p3 = pushPointOutsideZones(mid, avoidZones);
    const p2 = pushPointOutsideZones(new THREE.Vector3().lerpVectors(p1, p3, 0.52), avoidZones);
    const p4 = pushPointOutsideZones(new THREE.Vector3().lerpVectors(p3, p5, 0.48), avoidZones);

    const curve = new THREE.CatmullRomCurve3([pStart, p1, p2, p3, p4, p5, pEnd], false, 'catmullrom', 0.45);
    const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.0125, 12, false);

    return {
      geometry: tubeGeo,
      startPlug: { pos: sPos.clone().addScaledVector(sNorm, 0.042), quat: sQuat },
      endPlug: { pos: ePos.clone().addScaledVector(eNorm, 0.042), quat: eQuat },
      midPt: curve.getPoint(0.5),
    };
  }, [fromPos, toPos, fromNormal, toNormal, avoidZones]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <group>
      {/* Thân dây dẫn cong rủ mượt */}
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

      {/* Đầu giắc cắm 4mm hai đầu: chốt kim loại + cổ nhựa + vòng màu khớp thân dây */}
      {[startPlug, endPlug].map((plug, idx) => (
        <group key={idx} position={plug.pos} quaternion={plug.quat}>
          {/* Chốt kim loại cắm vào lỗ giắc */}
          <mesh position={[0, -0.036, 0]}>
            <cylinderGeometry args={[0.010, 0.010, 0.024, 12]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
          </mesh>
          {/* Thân cổ nhựa giắc cắm đồng màu dây */}
          <mesh position={[0, 0.002, 0]} castShadow>
            <cylinderGeometry args={[0.020, 0.023, 0.056, 14]} />
            <meshStandardMaterial color={color} roughness={0.35} metalness={0.1} />
          </mesh>
          {/* Vòng màu & gờ chống gập cổ dây */}
          <mesh position={[0, 0.035, 0]}>
            <cylinderGeometry args={[0.015, 0.019, 0.018, 14]} />
            <meshStandardMaterial color={color} roughness={0.45} />
          </mesh>
          <mesh position={[0, -0.024, 0]}>
            <torusGeometry args={[0.022, 0.004, 8, 16]} />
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

// Tính toán vật lý thời gian thực cho 3 chế độ (khớp bộ số liệu đã khóa của Bài 5)
function computeLab05Sample(expMode, elapsed, params) {
  const { powerOn, uSupply, switchK, switchK1, fault } = params;
  if (!powerOn) {
    return { uC: 0, i_mA: 0, tau_s: 3.497, delta: 0.4268, freq: 0, phi: 0, statusText: 'Nguồn tắt' };
  }

  const C_F = 40e-6;
  const tauEff = fault === 'high_damping' ? 5.2 : 3.497;
  const deltaBase = fault === 'high_damping' ? 0.92 : 0.4268;
  const freqLC = fault === 'high_damping' ? 1.112 : 1.1482;
  const freqHartley = 1.1013;

  if (expMode === 'rc') {
    if (switchK === 'charge') {
      const uC = uSupply * (1 - Math.exp(-elapsed / tauEff));
      const i_mA = ((uSupply - uC) / 100000) * 1000;
      return {
        uC,
        i_mA,
        tau_s: tauEff,
        delta: 0,
        freq: 0,
        phi: 0,
        statusText: `Đang nạp tụ qua R = 100 kΩ (τ = ${tauEff.toFixed(3)} s)`,
      };
    }
    const uC = uSupply * Math.exp(-elapsed / tauEff);
    const i_mA = -(uC / 100000) * 1000;
    return {
      uC,
      i_mA,
      tau_s: tauEff,
      delta: 0,
      freq: 0,
      phi: 0,
      statusText: `Đang phóng tụ qua R = 100 kΩ (τ = ${tauEff.toFixed(3)} s)`,
    };
  }

  if (expMode === 'lc_damped') {
    if (switchK === 'charge') {
      const uC = uSupply * (1 - Math.exp(-elapsed / 0.18));
      return {
        uC,
        i_mA: 0,
        tau_s: 0,
        delta: deltaBase,
        freq: freqLC,
        phi: 89.47,
        statusText: `Đang nạp nhanh tụ C = 40 µF lên ${uSupply.toFixed(1)} V (Chuyển K sang Phóng để kích dao động)`,
      };
    }
    const omega = 2 * Math.PI * freqLC;
    const env = Math.exp(-deltaBase * elapsed);
    const u0 = uSupply * 0.72;
    const uC = u0 * env * Math.cos(omega * elapsed);
    // i(t) = C * du_C/dt
    const duDt = u0 * env * (-deltaBase * Math.cos(omega * elapsed) - omega * Math.sin(omega * elapsed));
    const i_mA = C_F * duDt * 1000;
    return {
      uC,
      i_mA,
      tau_s: 0,
      delta: deltaBase,
      freq: freqLC,
      phi: 89.47,
      statusText: `Dao động tắt dần LC: δ = ${deltaBase.toFixed(4)} s⁻¹, f = ${freqLC.toFixed(4)} Hz, φ = 89,47°`,
    };
  }

  // TN3: Hartley — quá độ từ mức nạp ban đầu về biên độ ổn định không đổi quanh 0 V (không phình dần)
  const feedbackActive = switchK1 && fault !== 'open_feedback' && fault !== 'reverse_phase' && uSupply >= 7.5;
  if (feedbackActive) {
    const omega = 2 * Math.PI * freqHartley;
    const uInit = Math.min(9.2, uSupply * 0.78);
    const ampSteady = Math.min(4.8, uSupply * 0.36);
    const env = ampSteady + (uInit - ampSteady) * Math.exp(-1.45 * elapsed);
    let uC = env * Math.cos(omega * elapsed);
    if (uSupply > 14) {
      const clip = 4.6;
      uC = Math.max(-clip, Math.min(clip, uC));
    }
    const phiRad = (90.03 * Math.PI) / 180;
    const i_mA = C_F * omega * env * Math.cos(omega * elapsed + phiRad) * 1000;
    return {
      uC,
      i_mA,
      tau_s: 0,
      delta: 0,
      freq: freqHartley,
      phi: 90.03,
      statusText:
        uSupply > 14
          ? 'Hartley duy trì (cảnh báo: nguồn > 14 V gây xén đỉnh sóng!)'
          : `Dao động duy trì Hartley ổn định: f = ${freqHartley.toFixed(4)} Hz, φ = 90,03°`,
    };
  }

  // Trường hợp hở hồi tiếp K1, đấu ngược pha, hoặc nguồn DC < 7.5 V
  const dFail = fault === 'reverse_phase' ? 1.45 : deltaBase;
  const omega = 2 * Math.PI * freqLC;
  const env = Math.exp(-dFail * elapsed);
  const u0 = uSupply * 0.6;
  const uC = u0 * env * Math.cos(omega * elapsed);
  const duDt = u0 * env * (-dFail * Math.cos(omega * elapsed) - omega * Math.sin(omega * elapsed));
  const i_mA = C_F * duDt * 1000;
  const reason =
    !switchK1 || fault === 'open_feedback'
      ? 'Hở khóa hồi tiếp K1 — dao động tắt dần, không tự duy trì'
      : fault === 'reverse_phase'
        ? 'Đấu ngược pha hồi tiếp âm — dập tắt dao động nhanh!'
        : 'Nguồn nuôi Transistor < 7,5 V — chưa đủ ngưỡng tự kích Hartley';
  return {
    uC,
    i_mA,
    tau_s: 0,
    delta: dFail,
    freq: freqLC,
    phi: 89.47,
    statusText: reason,
  };
}

// 1. Cụm bên trái: Màn hình Samsung (hiển thị CASSY Lab), thùng PC đen phía sau, bàn phím đen & vở/bút tham chiếu
function SamsungCassyStation3D({ expMode, historyRef, powerOn, showLabels }) {
  const canvasRef = useRef(null);
  const textureRef = useRef(null);
  const frameSkipRef = useRef(0);

  if (!canvasRef.current && typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    canvasRef.current = c;
    textureRef.current = new THREE.CanvasTexture(c);
    textureRef.current.colorSpace = THREE.SRGBColorSpace;
  }

  useFrame(() => {
    frameSkipRef.current += 1;
    if (frameSkipRef.current % 3 !== 0) return;
    const canvas = canvasRef.current;
    const tex = textureRef.current;
    if (!canvas || !tex) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Giao diện CASSY Lab sáng đặc trưng trên màn hình Samsung thực tế
    ctx.fillStyle = powerOn ? '#f8fafc' : '#111827';
    ctx.fillRect(0, 0, 512, 320);

    // Thanh tiêu đề CASSY Lab
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(0, 0, 512, 26);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('CASSY Lab — Bài 5: Dao động điện từ (HUS)', 10, 17);
    ctx.fillStyle = '#fde047';
    ctx.fillText(expMode === 'rc' ? 'RC (τ)' : expMode === 'lc_damped' ? 'LC tắt dần' : 'Hartley', 415, 17);

    // Lưới tọa độ đồ thị CASSY Lab
    ctx.strokeStyle = powerOn ? '#cbd5e1' : '#1e293b';
    ctx.lineWidth = 1;
    for (let gx = 42; gx <= 492; gx += 45) {
      ctx.beginPath();
      ctx.moveTo(gx, 38);
      ctx.lineTo(gx, 282);
      ctx.stroke();
    }
    for (let gy = 38; gy <= 282; gy += 40.6) {
      ctx.beginPath();
      ctx.moveTo(42, gy);
      ctx.lineTo(492, gy);
      ctx.stroke();
    }
    // Trục tọa độ
    ctx.strokeStyle = powerOn ? '#334155' : '#475569';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(42, 38);
    ctx.lineTo(42, 282);
    ctx.lineTo(492, 282);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(42, 160);
    ctx.lineTo(492, 160);
    ctx.stroke();

    // Đường cong u_C(t) đỏ/xanh và i(t) cam giảm theo thời gian trên CASSY Lab
    const pts = historyRef.current || [];
    if (powerOn && pts.length > 1) {
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      pts.forEach((p, idx) => {
        const x = 42 + (idx / Math.max(1, pts.length - 1)) * 450;
        const y = 160 - Math.max(-114, Math.min(114, (p.uC / 11) * 110));
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      if (expMode !== 'rc') {
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        pts.forEach((p, idx) => {
          const x = 42 + (idx / Math.max(1, pts.length - 1)) * 450;
          const y = 160 - Math.max(-114, Math.min(114, (p.i_mA / 2.8) * 102));
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }
    }

    ctx.fillStyle = powerOn ? '#0f172a' : '#64748b';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('U_B1 (V) — Đỏ | I_A1 (mA) — Xanh', 46, 304);
    ctx.fillText('t (s) →', 442, 304);

    tex.needsUpdate = true;
  });

  return (
    <group>
      {/* Thùng PC đen phía sau bên trái */}
      <group position={[-3.05, 0, -0.88]}>
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 1.04, 0.84]} />
          <meshStandardMaterial color="#111827" roughness={0.5} metalness={0.3} />
        </mesh>
        {/* Mặt trước thùng PC + ổ đĩa + nút nguồn LED xanh */}
        <mesh position={[0, 0.82, 0.425]}>
          <boxGeometry args={[0.34, 0.08, 0.015]} />
          <meshStandardMaterial color="#1f2937" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.28, 0.425]}>
          <boxGeometry args={[0.34, 0.36, 0.01]} />
          <meshStandardMaterial color="#0f172a" roughness={0.8} />
        </mesh>
        <mesh position={[0.12, 0.68, 0.43]}>
          <sphereGeometry args={[0.014, 10, 10]} />
          <meshStandardMaterial
            color={powerOn ? '#38bdf8' : '#334155'}
            emissive={powerOn ? '#0ea5e9' : '#000000'}
            emissiveIntensity={powerOn ? 1.8 : 0}
          />
        </mesh>
      </group>

      {/* Màn hình Samsung bên trái */}
      <group position={[-2.22, 0, -0.45]} rotation={[0, 0.24, 0]}>
        {/* Chân đế oval đen bóng Samsung */}
        <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.26, 0.28, 0.045, 24]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.20, -0.04]} castShadow>
          <boxGeometry args={[0.12, 0.32, 0.07]} />
          <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.4} />
        </mesh>
        {/* Khung viền màn hình Samsung */}
        <mesh position={[0, 0.60, 0]} castShadow>
          <boxGeometry args={[1.22, 0.78, 0.07]} />
          <meshStandardMaterial color="#0f172a" roughness={0.28} metalness={0.35} />
        </mesh>
        {/* Tấm hiển thị CASSY Lab */}
        {textureRef.current && (
          <mesh position={[0, 0.61, 0.039]}>
            <planeGeometry args={[1.12, 0.66]} />
            <meshBasicMaterial map={textureRef.current} />
          </mesh>
        )}
        {/* Logo SAMSUNG nhỏ dưới viền */}
        <Html position={[0, 0.245, 0.04]} center transform scale={0.07} zIndexRange={[20, 0]}>
          <div className="pointer-events-none select-none font-sans text-lg font-extrabold tracking-widest text-slate-300">
            SAMSUNG
          </div>
        </Html>
        {showLabels && (
          <Html position={[0, 1.08, 0]} center zIndexRange={[20, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-sky-300 shadow">
              PC Samsung — CASSY Lab
            </div>
          </Html>
        )}
      </group>

      {/* Bàn phím đen phía trước màn hình */}
      <group position={[-2.18, 0.02, 0.36]} rotation={[0, 0.14, 0]}>
        <mesh castShadow receiveShadow rotation={[0.06, 0, 0]}>
          <boxGeometry args={[1.06, 0.035, 0.38]} />
          <meshStandardMaterial color="#111827" roughness={0.55} />
        </mesh>
        {/* Các hàng phím gọn gàng */}
        {[-0.10, -0.03, 0.04, 0.11].map((zRow, idx) => (
          <mesh key={idx} position={[0, 0.022, zRow]} rotation={[0.06, 0, 0]}>
            <boxGeometry args={[0.96, 0.015, 0.045]} />
            <meshStandardMaterial color="#1f2937" roughness={0.65} />
          </mesh>
        ))}
      </group>

      {/* Vở ghi chép & bút tham chiếu gọn gàng cạnh bàn phím */}
      <group position={[-1.24, 0.015, 0.62]} rotation={[0, -0.10, 0]}>
        {/* Quyển vở mở trắng */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.022, 0.42]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.85} />
        </mesh>
        {/* Đường gáy giữa vở */}
        <mesh position={[0, 0.012, 0]}>
          <boxGeometry args={[0.012, 0.005, 0.41]} />
          <meshStandardMaterial color="#cbd5e1" />
        </mesh>
        {/* Dòng chữ ghi chú mô phỏng */}
        {[-0.12, -0.05, 0.02, 0.09].map((zLine, idx) => (
          <mesh key={idx} position={[-0.13, 0.013, zLine]}>
            <boxGeometry args={[0.20, 0.002, 0.008]} />
            <meshStandardMaterial color="#94a3b8" />
          </mesh>
        ))}
        {/* Bút bi xanh đặt chéo trên vở */}
        <mesh position={[0.14, 0.022, 0.02]} rotation={[0, 0.35, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.010, 0.010, 0.32, 10]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

// 2. Bộ nguồn DC LEYBOLD 521 45: vỏ có bậc/gờ góc cạnh, hốc tay nắm lõm viền nổi, công tắc đỏ bên trái, LED đỏ 5.0 V, núm chỉnh phải, nhãn "521 45" & giắc vòng màu chuẩn
function LeyboldDcSupply3D({ powerOn, uSupply, onTogglePower, onChangeU, showLabels }) {
  return (
    <group position={[-0.88, 0, -0.80]}>
      {/* 4 chân cao su nâng thân máy khỏi mặt bàn */}
      {[
        [-0.36, -0.22],
        [0.36, -0.22],
        [-0.36, 0.22],
        [0.36, 0.22],
      ].map(([fx, fz], i) => (
        <mesh key={i} position={[fx, 0.018, fz]} castShadow>
          <cylinderGeometry args={[0.042, 0.048, 0.036, 14]} />
          <meshStandardMaterial color="#18181b" roughness={0.8} />
        </mesh>
      ))}

      {/* Thân vỏ chính màu xám nhạt LEYBOLD */}
      <mesh position={[0, 0.29, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[0.88, 0.51, 0.54]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.46} metalness={0.18} />
      </mesh>
      {/* Viền bậc/gờ góc cạnh mặt trước (bevel bezel) */}
      <mesh position={[0, 0.29, 0.26]} castShadow>
        <boxGeometry args={[0.91, 0.54, 0.05]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.42} metalness={0.22} />
      </mesh>
      {/* Mặt điều khiển lõm bên trong viền bậc */}
      <mesh position={[0, 0.29, 0.282]}>
        <boxGeometry args={[0.83, 0.46, 0.014]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </mesh>

      {/* Hốc tay nắm lõm trên nóc có viền nổi */}
      <group position={[0, 0.545, -0.02]}>
        {/* Viền nổi bao quanh hốc tay nắm */}
        <mesh position={[0, 0.012, 0]} castShadow>
          <boxGeometry args={[0.44, 0.024, 0.19]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.25} />
        </mesh>
        {/* Hốc lõm tối bên trong */}
        <mesh position={[0, 0.016, 0]}>
          <boxGeometry args={[0.37, 0.022, 0.13]} />
          <meshStandardMaterial color="#334155" roughness={0.75} />
        </mesh>
        {/* Thanh tay nắm ngang nằm trong hốc */}
        <mesh position={[0, 0.032, 0]} castShadow>
          <boxGeometry args={[0.32, 0.022, 0.042]} />
          <meshStandardMaterial color="#64748b" roughness={0.35} metalness={0.35} />
        </mesh>
      </group>

      {/* Công tắc nguồn màu đỏ bên trái (bấm trực tiếp trên 3D) */}
      <group
        position={[-0.31, 0.39, 0.294]}
        onClick={(e) => {
          e.stopPropagation();
          onTogglePower();
        }}
      >
        <mesh>
          <boxGeometry args={[0.082, 0.12, 0.018]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.014]} rotation={[powerOn ? -0.22 : 0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.062, 0.095, 0.024]} />
          <meshStandardMaterial
            color={powerOn ? '#ef4444' : '#991b1b'}
            emissive={powerOn ? '#dc2626' : '#000000'}
            emissiveIntensity={powerOn ? 0.7 : 0}
            roughness={0.32}
          />
        </mesh>
      </group>

      {/* Ô hiển thị LED số đỏ 3 chữ số (5.0 V) */}
      <mesh position={[-0.01, 0.39, 0.292]}>
        <boxGeometry args={[0.32, 0.145, 0.016]} />
        <meshStandardMaterial color="#090d16" roughness={0.25} />
      </mesh>
      <Html position={[-0.01, 0.39, 0.305]} center transform scale={0.11} zIndexRange={[20, 0]}>
        <div className="pointer-events-none select-none rounded bg-black px-2 py-0.5 font-mono text-2xl font-bold tracking-wider text-red-500">
          {powerOn ? `${uSupply.toFixed(1)} V` : 'OFF'}
        </div>
      </Html>

      {/* Núm xoay điều chỉnh điện áp bên phải */}
      <group position={[0.29, 0.38, 0.305]} rotation={[Math.PI / 2, 0, 0]}>
        <RotaryKnob3D
          value={uSupply}
          min={5}
          max={15}
          step={0.5}
          onChange={onChangeU}
          color="#334155"
          accentColor="#ef4444"
          radius={0.072}
          height={0.056}
        />
      </group>

      {/* Các vòng màu quanh giắc cắm mặt trước (Vàng ~, Đen 0/−, Đỏ +) */}
      {[
        { x: -0.22, color: '#eab308' },
        { x: -0.04, color: '#1e293b' },
        { x: 0.14, color: '#dc2626' },
      ].map((sock, idx) => (
        <mesh key={idx} position={[sock.x, 0.16, 0.292]}>
          <torusGeometry args={[0.032, 0.009, 10, 20]} />
          <meshStandardMaterial color={sock.color} roughness={0.35} />
        </mesh>
      ))}

      {/* Nhãn model "521 45" góc dưới bên phải mặt nguồn */}
      <Html position={[0.30, 0.11, 0.296]} center transform scale={0.072} zIndexRange={[20, 0]}>
        <div className="pointer-events-none select-none rounded border border-slate-500 bg-slate-100 px-1.5 py-0.5 font-mono text-lg font-extrabold text-slate-900">
          521 45
        </div>
      </Html>

      {showLabels && (
        <Html position={[0, 0.69, 0]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-rose-300 shadow">
            Nguồn DC LEYBOLD 521 45 ({uSupply.toFixed(1)} V)
          </div>
        </Html>
      )}
    </group>
  );
}

// 3A. Bảng đứng trái 40 μF (LEYBOLD 517 021): in sơ đồ mạch tụ điện, khóa K (1 nạp / 2 xả), vòng màu chốt & cầu nối
function StandingCapBoard3D({ switchK, onToggleK, showLabels }) {
  const faceTex = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    if (!ctx) return null;

    // Nền bảng trắng xám LEYBOLD
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 496);

    // Đường mạch in đen sắc nét chuẩn sơ đồ 517 021
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    // Thanh ngang trên cùng & đường dẫn tụ
    ctx.moveTo(70, 74);
    ctx.lineTo(430, 74);
    ctx.moveTo(190, 74);
    ctx.lineTo(190, 215);
    // Hai bản cực tụ điện 40 μF
    ctx.moveTo(125, 215);
    ctx.lineTo(255, 215);
    ctx.moveTo(125, 245);
    ctx.lineTo(255, 245);
    // Đường xuống khóa chuyển K
    ctx.moveTo(190, 245);
    ctx.lineTo(190, 355);
    // Hai nhánh 1 và 2 từ khóa K
    ctx.moveTo(122, 405);
    ctx.lineTo(122, 430);
    ctx.moveTo(265, 405);
    ctx.lineTo(265, 430);
    // Đường Mass dọc bên phải
    ctx.moveTo(410, 74);
    ctx.lineTo(410, 440);
    ctx.stroke();

    // Ký hiệu & nhãn chữ sắc nét
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText('40 μF', 280, 250);
    ctx.font = 'bold 22px sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText('max 16 V', 284, 282);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('K', 142, 345);
    ctx.fillStyle = '#dc2626';
    ctx.fillText('1', 84, 412);
    ctx.fillStyle = '#16a34a';
    ctx.fillText('2', 288, 412);
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('517 021', 355, 478);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      if (faceTex) faceTex.dispose();
    };
  }, [faceTex]);

  return (
    <group position={[0.09, 0, -0.82]}>
      {/* Đôi chân đế đen vững chắc */}
      {[-0.24, 0.24].map((fx, i) => (
        <group key={i} position={[fx, 0, 0]}>
          <mesh position={[0, 0.032, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.095, 0.064, 0.34]} />
            <meshStandardMaterial color="#18181b" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.085, 0]} castShadow>
            <boxGeometry args={[0.085, 0.06, 0.11]} />
            <meshStandardMaterial color="#27272a" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Tấm bảng đứng 40 μF */}
      <mesh position={[0, 0.40, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.74, 0.68, 0.052]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </mesh>
      {/* Mặt in sơ đồ mạch 517 021 */}
      {faceTex && (
        <mesh position={[0, 0.40, 0.028]}>
          <planeGeometry args={[0.70, 0.64]} />
          <meshStandardMaterial map={faceTex} roughness={0.6} />
        </mesh>
      )}

      {/* Cầu nối chữ nhật đặc trưng trên đỉnh bảng (như hình tài liệu) */}
      <mesh position={[0.06, 0.63, 0.048]} castShadow>
        <boxGeometry args={[0.14, 0.055, 0.045]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Vòng màu quanh các chốt cắm trên mặt bảng 40 μF */}
      {[
        { pos: [-0.13, 0.58, 0.034], color: '#dc2626' },
        { pos: [-0.13, 0.36, 0.034], color: '#eab308' },
        { pos: [-0.23, 0.19, 0.034], color: '#dc2626' },
        { pos: [0.01, 0.19, 0.034], color: '#16a34a' },
        { pos: [0.21, 0.58, 0.034], color: '#1e293b' },
      ].map((r, i) => (
        <mesh key={i} position={r.pos}>
          <torusGeometry args={[0.028, 0.008, 8, 18]} />
          <meshStandardMaterial color={r.color} roughness={0.35} />
        </mesh>
      ))}

      {/* Khóa chuyển K vật lý 3D ngay trên mặt bảng 40 μF: gạt giữa vị trí 1 (Nạp) và 2 (Xả/LC) */}
      <group
        position={[-0.11, 0.25, 0.045]}
        onClick={(e) => {
          e.stopPropagation();
          onToggleK();
        }}
      >
        {/* Trục xoay đen của khóa K */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.036, 0.04, 0.036, 18]} />
          <meshStandardMaterial color="#18181b" roughness={0.4} />
        </mesh>
        {/* Cần chỉ vị trí 1 (trái dưới) hoặc 2 (phải dưới) */}
        <group rotation={[0, 0, switchK === 'charge' ? -0.58 : 0.58]}>
          <mesh position={[0, -0.055, 0.022]} castShadow>
            <boxGeometry args={[0.024, 0.11, 0.022]} />
            <meshStandardMaterial
              color={switchK === 'charge' ? '#ef4444' : '#16a34a'}
              roughness={0.35}
              metalness={0.25}
            />
          </mesh>
        </group>
      </group>

      {showLabels && (
        <Html position={[0, 0.82, 0]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-blue-950/90 px-2 py-0.5 text-[10px] font-bold text-sky-200 shadow">
            Bảng 40 μF (517 021) • K: {switchK === 'charge' ? 'Vị trí 1 (Nạp)' : 'Vị trí 2 (Xả/LC)'}
          </div>
        </Html>
      )}
    </group>
  );
}

// 3B. Bảng đứng phải 500 H (LEYBOLD 517 011): lõi từ có gông giữ, 2 bối dây quấn màu vàng nâu/cam sẫm có lớp dây quấn & nhãn "500 H"
function StandingInductorBoard3D({ showLabels }) {
  const { faceTex, coilTex } = useMemo(() => {
    if (typeof document === 'undefined') return { faceTex: null, coilTex: null };

    // Texture mặt bảng 517 011
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, 496, 496);

      // Ký hiệu 2 cuộn dây mắc nối tiếp + tap giữa bên trái bảng
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(76, 85);
      ctx.lineTo(76, 425);
      ctx.moveTo(76, 255);
      ctx.lineTo(132, 255);
      ctx.stroke();

      // 2 hình chữ nhật đặc ký hiệu lõi cuộn cảm
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(62, 130, 28, 95);
      ctx.fillRect(62, 285, 28, 95);

      // Nhãn 500 H & mã 517 011
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 48px sans-serif';
      ctx.fillText('500 H', 175, 456);
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 24px monospace';
      ctx.fillText('517 011', 360, 478);
    }

    // Texture lớp dây đồng quấn vàng nâu / cam sẫm
    const wc = document.createElement('canvas');
    wc.width = 128;
    wc.height = 256;
    const wctx = wc.getContext('2d');
    if (wctx) {
      wctx.fillStyle = '#9a3412';
      wctx.fillRect(0, 0, 128, 256);
      for (let y = 0; y < 256; y += 6) {
        wctx.fillStyle = y % 12 === 0 ? '#d97706' : '#b45309';
        wctx.fillRect(0, y, 128, 4);
        wctx.fillStyle = '#7c2d12';
        wctx.fillRect(0, y + 4, 128, 2);
      }
    }

    const fTex = new THREE.CanvasTexture(c);
    fTex.colorSpace = THREE.SRGBColorSpace;
    const cTex = new THREE.CanvasTexture(wc);
    cTex.colorSpace = THREE.SRGBColorSpace;
    return { faceTex: fTex, coilTex: cTex };
  }, []);

  useEffect(() => {
    return () => {
      if (faceTex) faceTex.dispose();
      if (coilTex) coilTex.dispose();
    };
  }, [faceTex, coilTex]);

  return (
    <group position={[1.00, 0, -0.82]}>
      {/* Đôi chân đế đen */}
      {[-0.26, 0.26].map((fx, i) => (
        <group key={i} position={[fx, 0, 0]}>
          <mesh position={[0, 0.032, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.10, 0.064, 0.36]} />
            <meshStandardMaterial color="#18181b" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.085, 0]} castShadow>
            <boxGeometry args={[0.088, 0.06, 0.11]} />
            <meshStandardMaterial color="#27272a" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Tấm bảng đứng 500 H */}
      <mesh position={[0, 0.40, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.80, 0.68, 0.052]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </mesh>
      {faceTex && (
        <mesh position={[0, 0.40, 0.028]}>
          <planeGeometry args={[0.76, 0.64]} />
          <meshStandardMaterial map={faceTex} roughness={0.6} />
        </mesh>
      )}

      {/* Vòng màu quanh 3 chốt L1, Tap giữa, L2 bên trái mặt bảng */}
      {[
        { pos: [-0.26, 0.56, 0.034], color: '#eab308' },
        { pos: [-0.26, 0.36, 0.034], color: '#16a34a' },
        { pos: [-0.26, 0.18, 0.034], color: '#1e293b' },
      ].map((r, i) => (
        <mesh key={i} position={r.pos}>
          <torusGeometry args={[0.028, 0.008, 8, 18]} />
          <meshStandardMaterial color={r.color} roughness={0.35} />
        </mesh>
      ))}

      {/* Cụm lõi từ ghép lá thép + gông giữ + 2 bối dây quấn màu vàng nâu/cam sẫm */}
      <group position={[0.11, 0.43, 0.11]}>
        {/* Lõi sắt từ lá ghép dạng C-core cong trên/dưới */}
        <mesh position={[0, 0.145, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.11, 24, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#475569" roughness={0.38} metalness={0.82} />
        </mesh>
        <mesh position={[0, -0.145, 0]} rotation={[Math.PI / 2, 0, Math.PI]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.11, 24, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#475569" roughness={0.38} metalness={0.82} />
        </mesh>
        {/* 2 trụ lõi thép bên trong cuộn dây */}
        <mesh position={[-0.10, 0, 0]} castShadow>
          <boxGeometry args={[0.11, 0.30, 0.11]} />
          <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.8} />
        </mesh>
        <mesh position={[0.10, 0, 0]} castShadow>
          <boxGeometry args={[0.11, 0.30, 0.11]} />
          <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.8} />
        </mesh>

        {/* Gông giữ lõi từ bằng thép sáng (đai kẹp trên-dưới + ốc siết) */}
        <mesh position={[0, 0, 0.062]} castShadow>
          <boxGeometry args={[0.042, 0.42, 0.024]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.88} />
        </mesh>
        <mesh position={[0, 0.21, 0]} castShadow>
          <boxGeometry args={[0.055, 0.024, 0.14]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.88} />
        </mesh>
        <mesh position={[0, -0.21, 0]} castShadow>
          <boxGeometry args={[0.055, 0.024, 0.14]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.88} />
        </mesh>

        {/* Hai bối dây quấn màu vàng nâu/cam sẫm có chi tiết lớp dây quấn & má nhựa bảo vệ */}
        {[-0.115, 0.115].map((cx, idx) => (
          <group key={idx} position={[cx, 0, 0]}>
            {/* Má bích trên/dưới của ống quấn dây */}
            <mesh position={[0, 0.125, 0]} castShadow>
              <boxGeometry args={[0.20, 0.016, 0.18]} />
              <meshStandardMaterial color="#f1f5f9" roughness={0.5} />
            </mesh>
            <mesh position={[0, -0.125, 0]} castShadow>
              <boxGeometry args={[0.20, 0.016, 0.18]} />
              <meshStandardMaterial color="#f1f5f9" roughness={0.5} />
            </mesh>
            {/* Khối bối dây quấn đồng có vân lớp dây */}
            <mesh castShadow>
              <boxGeometry args={[0.185, 0.23, 0.165]} />
              <meshStandardMaterial
                map={coilTex}
                color={idx === 0 ? '#d97706' : '#c2410c'}
                roughness={0.34}
                metalness={0.48}
              />
            </mesh>
          </group>
        ))}
      </group>

      {showLabels && (
        <Html position={[0, 0.82, 0]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-amber-950/90 px-2 py-0.5 text-[10px] font-bold text-amber-300 shadow">
            Bảng 500 H (517 011 — 2×250 H, R_Σ = 300 Ω)
          </div>
        </Html>
      )}
    </group>
  );
}

// 4. Bảng lưới trắng đặt phía trước: chia ô lưới chuẩn STE + khối chuyển mạch K1, R 100 kΩ & NPN gọn trên mặt bảng
function WhiteMatrixBoard3D({ switchK1, onToggleK1, hartleyRunning, showLabels }) {
  const gridTex = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 512, 256);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      for (let x = 32; x < 512; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 12);
        ctx.lineTo(x, 244);
        ctx.stroke();
      }
      for (let y = 28; y < 256; y += 48) {
        ctx.beginPath();
        ctx.moveTo(12, y);
        ctx.lineTo(500, y);
        ctx.stroke();
      }
      // Chấm lỗ cắm 4mm tại giao điểm lưới
      ctx.fillStyle = '#64748b';
      for (let x = 32; x < 512; x += 48) {
        for (let y = 28; y < 256; y += 48) {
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

  useEffect(() => {
    return () => {
      if (gridTex) gridTex.dispose();
    };
  }, [gridTex]);

  return (
    <group position={[0.45, 0, 0.28]}>
      {/* Thân bảng lưới trắng nằm ngang */}
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.08, 0.68]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.55} />
      </mesh>
      {/* Mặt trên in ô lưới chuẩn STE */}
      {gridTex && (
        <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[1.32, 0.62]} />
          <meshStandardMaterial map={gridTex} roughness={0.6} />
        </mesh>
      )}

      {/* Khối điện trở cắm STE R = 100 kΩ nằm gọn phía trái mặt bảng lưới */}
      <group position={[-0.36, 0.11, -0.06]}>
        <mesh castShadow>
          <boxGeometry args={[0.28, 0.05, 0.13]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.032, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.16, 14]} />
          <meshStandardMaterial color="#d97706" roughness={0.4} />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.10, 0]} center zIndexRange={[20, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded bg-amber-950/90 px-1 py-0.5 text-[8px] font-bold text-amber-200">
              R = 100 kΩ
            </div>
          </Html>
        )}
      </group>

      {/* Khối chuyển mạch nhỏ K1 (Hồi tiếp Hartley) + mô-đun Transistor NPN trên mặt bảng lưới */}
      <group
        position={[0.36, 0.11, -0.06]}
        onClick={(e) => {
          e.stopPropagation();
          onToggleK1();
        }}
      >
        <mesh castShadow>
          <boxGeometry args={[0.34, 0.055, 0.18]} />
          <meshStandardMaterial color="#1e293b" roughness={0.45} />
        </mesh>
        {/* Cần gạt khóa hồi tiếp K1 */}
        <mesh position={[-0.08, 0.06, 0]} castShadow rotation={[0, 0, switchK1 ? -0.38 : 0.38]}>
          <cylinderGeometry args={[0.014, 0.014, 0.10, 10]} />
          <meshStandardMaterial color={switchK1 ? '#10b981' : '#94a3b8'} metalness={0.65} roughness={0.25} />
        </mesh>
        {/* Thân Transistor NPN + đèn LED báo duy trì */}
        <mesh position={[0.08, 0.055, -0.02]} castShadow>
          <cylinderGeometry args={[0.032, 0.032, 0.065, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0.08, 0.04, 0.055]}>
          <sphereGeometry args={[0.015, 10, 10]} />
          <meshStandardMaterial
            color={hartleyRunning ? '#34d399' : '#475569'}
            emissive={hartleyRunning ? '#10b981' : '#000000'}
            emissiveIntensity={hartleyRunning ? 2.0 : 0}
          />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.15, 0]} center zIndexRange={[20, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded bg-emerald-950/90 px-1.5 py-0.5 text-[8px] font-bold text-emerald-300">
              NPN • K1: {switchK1 ? 'ĐÓNG' : 'MỞ'}
            </div>
          </Html>
        )}
      </group>

      {showLabels && (
        <Html position={[0, 0.14, 0.37]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-slate-200 shadow">
            Bảng lưới trắng (LEYBOLD STE)
          </div>
        </Html>
      )}
    </group>
  );
}

// 5. Bên phải: Khối cảm biến LEYBOLD trên giá đỡ nghiêng tối màu (cổng/nút đỏ, xanh dương, xanh lá + đầu nối cáp) + Ổ cắm nhiều lỗ & Adapter đen
function LeyboldSensorAndPowerStrip3D({ powerOn, showLabels }) {
  return (
    <group>
      {/* Khối cảm biến LEYBOLD (Sensor-CASSY 2) đặt trên giá đỡ nghiêng tối màu */}
      <group position={[2.06, 0, 0.18]} rotation={[0, -0.26, 0]}>
        {/* Đế & giá đỡ nghiêng tối màu */}
        <mesh position={[0, 0.035, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.07, 0.72]} />
          <meshStandardMaterial color="#0f172a" roughness={0.6} metalness={0.2} />
        </mesh>
        <mesh position={[0.08, 0.14, 0]} rotation={[0, 0, -0.22]} castShadow>
          <boxGeometry args={[0.44, 0.16, 0.64]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.25} />
        </mesh>

        {/* Thân khối cảm biến LEYBOLD nghiêng hướng về bàn mạch */}
        <group position={[0, 0.31, 0]} rotation={[0, 0, 0.24]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.44, 0.30, 0.64]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.42} metalness={0.15} />
          </mesh>
          {/* Viền xanh lá đặc trưng LEYBOLD */}
          <mesh position={[-0.222, 0.02, 0]}>
            <boxGeometry args={[0.012, 0.25, 0.58]} />
            <meshStandardMaterial color="#15803d" roughness={0.4} />
          </mesh>
          {/* Các nút bấm & cổng đỏ, xanh dương, xanh lá rõ nét */}
          {[
            { z: -0.20, color: '#dc2626', glow: '#ef4444' },
            { z: 0.0, color: '#2563eb', glow: '#3b82f6' },
            { z: 0.20, color: '#16a34a', glow: '#22c55e' },
          ].map((btn, idx) => (
            <group key={idx} position={[-0.23, 0.09, btn.z]}>
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.026, 0.028, 0.018, 16]} />
                <meshStandardMaterial
                  color={btn.color}
                  emissive={powerOn ? btn.glow : '#000000'}
                  emissiveIntensity={powerOn ? 0.55 : 0}
                  roughness={0.35}
                />
              </mesh>
            </group>
          ))}
          {/* Đầu nối cáp USB & nguồn rõ ràng phía sau khối cảm biến */}
          <mesh position={[0.05, -0.04, -0.34]} castShadow>
            <boxGeometry args={[0.09, 0.06, 0.08]} />
            <meshStandardMaterial color="#111827" roughness={0.45} />
          </mesh>
          <mesh position={[0.05, -0.04, -0.44]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.014, 0.014, 0.18, 10]} />
            <meshStandardMaterial color="#1f2937" roughness={0.6} />
          </mesh>
        </group>

        {showLabels && (
          <Html position={[0, 0.65, 0]} center zIndexRange={[20, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded bg-emerald-950/90 px-2 py-0.5 text-[10px] font-bold text-emerald-300 shadow">
              Cảm biến LEYBOLD (INPUT A / B)
            </div>
          </Html>
        )}
      </group>

      {/* Phía sau phải: Ổ cắm điện nhiều lỗ & Adapter đen */}
      <group position={[2.50, 0, -0.86]} rotation={[0, -0.18, 0]}>
        <mesh position={[0, 0.036, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.66, 0.072, 0.22]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.55} />
        </mesh>
        <mesh position={[-0.25, 0.076, 0]}>
          <boxGeometry args={[0.055, 0.018, 0.08]} />
          <meshStandardMaterial color="#ef4444" emissive={powerOn ? '#dc2626' : '#000000'} emissiveIntensity={0.7} />
        </mesh>
        {[-0.12, -0.02, 0.08, 0.18].map((xSock, i) => (
          <mesh key={i} position={[xSock, 0.074, 0]}>
            <cylinderGeometry args={[0.036, 0.036, 0.008, 14]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
        ))}
        {/* Adapter nguồn đen cắm trên ổ điện */}
        <mesh position={[0.18, 0.148, 0]} castShadow>
          <boxGeometry args={[0.14, 0.15, 0.12]} />
          <meshStandardMaterial color="#0f172a" roughness={0.45} />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.30, 0]} center zIndexRange={[20, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded bg-slate-900/90 px-1.5 py-0.5 text-[9px] font-semibold text-slate-300 shadow">
              Ổ cắm &amp; Adapter
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

// Bộ điều khiển vật lý chạy trong Canvas
function Lab05PhysicsTicker({ expMode, powerOn, uSupply, switchK, switchK1, fault, simTimeRef, historyRef, onTelemetry }) {
  const uiTickRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (powerOn) {
      simTimeRef.current += dt;
    }
    const sample = computeLab05Sample(expMode, simTimeRef.current, {
      powerOn,
      uSupply,
      switchK,
      switchK1,
      fault,
    });

    const arr = historyRef.current;
    arr.push({ t: simTimeRef.current, uC: sample.uC, i_mA: sample.i_mA });
    if (arr.length > 220) {
      arr.shift();
    }

    uiTickRef.current += 1;
    if (uiTickRef.current % 4 === 0) {
      onTelemetry(sample, [...arr]);
    }
  });

  return null;
}

// Đồ thị dao động ký 2D CASSY Lab 2 sắc nét — bám sát dáng đường cong thực tế từ ảnh đo CASSY (RC, LC tắt dần, Hartley duy trì)
function CassyScope2D({ expMode, powerOn, uSupply, switchK, switchK1, fault, simTime }) {
  const width = 460;
  const height = 182;
  const padL = 42;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const midY = padT + plotH / 2;

  const { uPath, iPath, tMax, triggerDot, cursorX } = useMemo(() => {
    const C_F = 40e-6;
    const tauEff = fault === 'high_damping' ? 5.2 : 3.497;
    const deltaBase = fault === 'high_damping' ? 0.92 : 0.4268;
    const freqLC = fault === 'high_damping' ? 1.112 : 1.1482;
    const freqHartley = 1.1013;

    const winT = expMode === 'rc' ? 16.0 : expMode === 'lc_damped' ? 6.5 : 11.5;
    if (!powerOn) {
      return { uPath: '', iPath: '', tMax: winT, triggerDot: null, cursorX: null };
    }

    const N = 300;
    const uPts = [];
    const iPts = [];
    let dot = null;

    const toX = (t) => padL + (t / winT) * plotW;
    const toYU = (val) => midY - Math.max(-plotH / 2 + 2, Math.min(plotH / 2 - 2, (val / 10.5) * (plotH / 2 - 4)));
    const toYI = (val) => midY - Math.max(-plotH / 2 + 2, Math.min(plotH / 2 - 2, (val / 2.6) * (plotH / 2 - 4)));

    if (expMode === 'rc') {
      // Khớp ảnh đo RC thực tế: 0 V -> bước nhảy thẳng đứng lên U0 nạp ban đầu -> giảm mượt theo hàm mũ exp(-t/τ)
      const tStep = 1.4;
      const tRelease = 3.4;
      const u0 = uSupply;
      if (switchK === 'discharge') {
        dot = { x: toX(tRelease), y: toYU(u0) };
      }
      for (let k = 0; k <= N; k += 1) {
        const t = (k / N) * winT;
        let uC = 0;
        if (switchK === 'charge') {
          uC = t < tStep ? 0 : u0 * (1 - Math.exp(-(t - tStep) / tauEff));
        } else if (t < tStep) {
          uC = 0;
        } else if (t < tRelease) {
          uC = u0;
        } else {
          uC = u0 * Math.exp(-(t - tRelease) / tauEff);
        }
        uPts.push(`${k === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYU(uC).toFixed(1)}`);
      }
    } else if (expMode === 'lc_damped') {
      // Khớp ảnh đo LC tắt dần thực tế: giai đoạn nạp ban đầu phẳng -> gạt K sang 2 -> dao động điều hòa tắt dần biên độ
      const tStep = 0.45;
      const tStartOsc = 1.65;
      const u0 = Math.min(9.6, Math.max(5.5, uSupply * 0.92));
      const omega = 2 * Math.PI * freqLC;
      if (switchK === 'discharge') {
        dot = { x: toX(tStartOsc), y: toYU(u0) };
      }
      for (let k = 0; k <= N; k += 1) {
        const t = (k / N) * winT;
        let uC = 0;
        let i_mA = 0;
        if (switchK === 'charge') {
          uC = t < tStep ? 0 : u0 * (1 - Math.exp(-(t - tStep) / 0.14));
        } else if (t < tStep) {
          uC = 0;
        } else if (t < tStartOsc) {
          uC = u0;
        } else {
          const dt = t - tStartOsc;
          const env = Math.exp(-deltaBase * dt);
          uC = u0 * env * Math.cos(omega * dt);
          const duDt = u0 * env * (-deltaBase * Math.cos(omega * dt) - omega * Math.sin(omega * dt));
          i_mA = C_F * duDt * 1000;
        }
        uPts.push(`${k === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYU(uC).toFixed(1)}`);
        iPts.push(`${k === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYI(i_mA).toFixed(1)}`);
      }
    } else {
      // Khớp ảnh đo Hartley duy trì thực tế: bậc phẳng ban đầu -> 1-2 chu kỳ quá độ -> dao động duy trì biên độ đều quanh 0 V
      const tStartOsc = 0.95;
      const uInit = Math.min(9.2, Math.max(6.2, uSupply * 0.78));
      const feedbackActive = switchK1 && fault !== 'open_feedback' && fault !== 'reverse_phase' && uSupply >= 7.5;
      const ampSteady = Math.min(4.6, uSupply * 0.35);
      const omegaH = 2 * Math.PI * freqHartley;
      const dFail = fault === 'reverse_phase' ? 1.45 : deltaBase;
      const omegaLC = 2 * Math.PI * freqLC;
      dot = { x: toX(tStartOsc), y: toYU(uInit) };

      for (let k = 0; k <= N; k += 1) {
        const t = (k / N) * winT;
        let uC = uInit;
        let i_mA = 0;
        if (t >= tStartOsc) {
          const dt = t - tStartOsc;
          if (feedbackActive) {
            const env = ampSteady + (uInit - ampSteady) * Math.exp(-1.55 * dt);
            uC = env * Math.cos(omegaH * dt);
            if (uSupply > 14) {
              uC = Math.max(-4.5, Math.min(4.5, uC));
            }
            const phiRad = (90.03 * Math.PI) / 180;
            i_mA = C_F * omegaH * env * Math.cos(omegaH * dt + phiRad) * 1000;
          } else {
            const env = Math.exp(-dFail * dt);
            uC = uInit * env * Math.cos(omegaLC * dt);
            const duDt = uInit * env * (-dFail * Math.cos(omegaLC * dt) - omegaLC * Math.sin(omegaLC * dt));
            i_mA = C_F * duDt * 1000;
          }
        }
        uPts.push(`${k === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYU(uC).toFixed(1)}`);
        iPts.push(`${k === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toYI(i_mA).toFixed(1)}`);
      }
    }

    const sweepT = simTime % winT;
    return {
      uPath: uPts.join(' '),
      iPath: iPts.join(' '),
      tMax: winT,
      triggerDot: dot,
      cursorX: toX(sweepT),
    };
  }, [expMode, powerOn, uSupply, switchK, switchK1, fault, simTime, plotW, plotH, midY]);

  const timeTicks = useMemo(() => {
    const count = 5;
    return Array.from({ length: count + 1 }, (_, i) => ({
      ratio: i / count,
      label: ((i / count) * tMax).toFixed(tMax >= 10 ? 0 : 1),
    }));
  }, [tMax]);

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-950/90 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px]">
        <span className="font-bold text-sky-300">Dao động ký 2D — CASSY Lab 2</span>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="flex items-center gap-1 text-sky-400">
            <span className="inline-block h-1.5 w-3 rounded bg-sky-400" />
            <span>
              <em>u</em><sub>C</sub>(<em>t</em>) [V]
            </span>
          </span>
          {expMode !== 'rc' && (
            <span className="flex items-center gap-1 text-amber-400">
              <span className="inline-block h-1.5 w-3 rounded bg-amber-400" />
              <span>
                <em>i</em>(<em>t</em>) [mA]
              </span>
            </span>
          )}
        </div>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-[158px] w-full rounded bg-[#070d19]">
        {/* Lưới chia ô rõ ràng chuẩn CASSY Lab */}
        {[0, 0.25, 0.5, 0.75, 1].map((r) => (
          <line
            key={`h-${r}`}
            x1={padL}
            y1={padT + plotH * r}
            x2={width - padR}
            y2={padT + plotH * r}
            stroke={r === 0.5 ? '#475569' : '#1e293b'}
            strokeWidth={r === 0.5 ? '1.3' : '0.9'}
            strokeDasharray={r === 0.5 ? undefined : '3 3'}
          />
        ))}
        {timeTicks.map((tk) => (
          <g key={`v-${tk.ratio}`}>
            <line
              x1={padL + plotW * tk.ratio}
              y1={padT}
              x2={padL + plotW * tk.ratio}
              y2={height - padB}
              stroke="#1e293b"
              strokeWidth="0.9"
              strokeDasharray={tk.ratio === 0 ? undefined : '3 3'}
            />
            <text
              x={padL + plotW * tk.ratio}
              y={height - 8}
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="8.5"
            >
              {tk.label}s
            </text>
          </g>
        ))}

        {/* Trục tung */}
        <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke="#64748b" strokeWidth="1.2" />
        <text x={padL - 5} y={padT + 4} textAnchor="end" fill="#94a3b8" fontSize="8.5">+10V</text>
        <text x={padL - 5} y={padT + plotH * 0.25 + 3} textAnchor="end" fill="#64748b" fontSize="8">+5V</text>
        <text x={padL - 5} y={midY + 3} textAnchor="end" fill="#cbd5e1" fontSize="8.5">0</text>
        <text x={padL - 5} y={padT + plotH * 0.75 + 3} textAnchor="end" fill="#64748b" fontSize="8">−5V</text>
        <text x={padL - 5} y={height - padB + 2} textAnchor="end" fill="#94a3b8" fontSize="8.5">−10V</text>

        {/* Đường cong tín hiệu */}
        {iPath && <path d={iPath} fill="none" stroke="#f59e0b" strokeWidth="1.45" strokeOpacity="0.88" />}
        {uPath && <path d={uPath} fill="none" stroke="#38bdf8" strokeWidth="2.1" />}

        {/* Điểm đánh dấu thời điểm chuyển khóa K (trigger CASSY) */}
        {triggerDot && (
          <circle cx={triggerDot.x} cy={triggerDot.y} r="3.4" fill="#22d3ee" stroke="#082f49" strokeWidth="1.2" />
        )}

        {/* Thanh quét thời gian thực */}
        {cursorX !== null && (
          <line
            x1={cursorX}
            y1={padT}
            x2={cursorX}
            y2={height - padB}
            stroke="#38bdf8"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
        )}
      </svg>
    </div>
  );
}

export default function Lab05({ onOpenStudy, onLabContextChange }) {
  const simData = lab05SimFallback;

  const [expMode, setExpMode] = useState('lc_damped'); // 'rc' | 'lc_damped' | 'hartley'
  const [powerOn, setPowerOn] = useState(true);
  const [uSupply, setUSupply] = useState(5.0);
  const [switchK, setSwitchK] = useState('discharge'); // 'charge' | 'discharge'
  const [switchK1, setSwitchK1] = useState(false); // Khóa hồi tiếp Hartley
  const [fault, setFault] = useState('normal'); // normal | open_feedback | high_damping | reverse_phase

  const [wires, setWires] = useState(() => buildStandardWiresForMode('lc_damped'));
  const [selectedTerminal, setSelectedTerminal] = useState(null);
  const [showWires, setShowWires] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [activeCamera, setActiveCamera] = useState(CAMERA_PRESETS[0]);

  const [leftOpen, setLeftOpen] = useState(true);
  const [hudTab, setHudTab] = useState('table34'); // 'table2' | 'table34' | 'table56' | 'practice'
  const [recordedRows, setRecordedRows] = useState([]);

  const simTimeRef = useRef(0);
  const historyRef = useRef([]);
  const [telemetry, setTelemetry] = useState({
    uC: 0,
    i_mA: 0,
    tau_s: 3.497,
    delta: 0.4268,
    freq: 1.1482,
    phi: 89.47,
    statusText: 'Sẵn sàng đo với Sensor-CASSY 2',
  });
  const [scopeSamples, setScopeSamples] = useState([]);

  // Chuyển chế độ TN1 / TN2 / TN3 tự động đổi sơ đồ dây & khóa chuẩn
  const handleSelectMode = (mode) => {
    setExpMode(mode);
    setWires(buildStandardWiresForMode(mode));
    setSelectedTerminal(null);
    simTimeRef.current = 0;
    historyRef.current = [];
    if (mode === 'rc') {
      setSwitchK('discharge');
      setSwitchK1(false);
      setUSupply(5.0);
      setHudTab('table2');
    } else if (mode === 'lc_damped') {
      setSwitchK('discharge');
      setSwitchK1(false);
      setUSupply(10.0);
      setHudTab('table34');
    } else {
      setSwitchK('discharge');
      setSwitchK1(true);
      setUSupply(12.0);
      setHudTab('table56');
    }
  };

  const handleTriggerReset = (nextK = switchK) => {
    setSwitchK(nextK);
    simTimeRef.current = 0;
    historyRef.current = [];
  };

  const handleToggleK = () => {
    const next = switchK === 'charge' ? 'discharge' : 'charge';
    handleTriggerReset(next);
  };

  const handleToggleK1 = () => {
    setSwitchK1((prev) => !prev);
    simTimeRef.current = 0;
    historyRef.current = [];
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
    const existsIdx = wires.findIndex(
      (w) =>
        (w.from === selectedTerminal && w.to === terminalId) ||
        (w.from === terminalId && w.to === selectedTerminal)
    );
    if (existsIdx >= 0) {
      setWires((prev) => prev.filter((_, i) => i !== existsIdx));
    } else {
      const term = LAB05_TERMINALS.find((t) => t.terminalId === selectedTerminal);
      setWires((prev) => [
        ...prev,
        {
          id: `w_user_${Date.now()}`,
          from: selectedTerminal,
          to: terminalId,
          color: term?.color || '#38bdf8',
        },
      ]);
    }
    setSelectedTerminal(null);
  };

  const handleRecordSample = () => {
    const modeName = expMode === 'rc' ? 'RC' : expMode === 'lc_damped' ? 'LC tắt dần' : 'Hartley';
    setRecordedRows((prev) => [
      {
        stt: prev.length + 1,
        mode: modeName,
        uDC: uSupply.toFixed(1),
        uC: telemetry.uC.toFixed(2),
        i_mA: telemetry.i_mA.toFixed(3),
        metric:
          expMode === 'rc'
            ? `τ = ${(telemetry.tau_s * 1000).toFixed(0)} ms`
            : `f = ${telemetry.freq.toFixed(4)} Hz | φ = ${telemetry.phi.toFixed(2)}°`,
      },
      ...prev,
    ]);
    setHudTab('practice');
  };

  useEffect(() => {
    if (onLabContextChange) {
      onLabContextChange({
        labId: 'lab_05',
        expMode,
        uSupply,
        switchK,
        switchK1,
        fault,
        telemetry,
      });
    }
  }, [expMode, uSupply, switchK, switchK1, fault, telemetry, onLabContextChange]);

  const terminalMap = useMemo(() => {
    const m = {};
    LAB05_TERMINALS.forEach((t) => {
      m[t.terminalId] = t;
    });
    return m;
  }, []);

  const hartleyRunning =
    powerOn && expMode === 'hartley' && switchK1 && fault !== 'open_feedback' && fault !== 'reverse_phase' && uSupply >= 7.5;

  // Dữ liệu biểu đồ cho các tab HUD
  const table2ChartPoints = useMemo(
    () => simData.datasets.table2_rc.rows.map((r) => ({ x: r.U_V, y: r.tauMean_ms })),
    [simData]
  );
  const table34ChartPoints = useMemo(
    () =>
      simData.datasets.table3_lc_maxima.rows.map((r, idx) => ({
        x: r.t_s,
        y: r.ln_ratio,
        y2: simData.datasets.table4_lc_minima.rows[idx]?.ln_ratio ?? 0,
      })),
    [simData]
  );

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-slate-950 text-slate-100">
      {/* Thanh công cụ trên cùng */}
      <div className="z-30 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/95 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'rc', label: 'TN1: Mạch RC (τ)' },
            { id: 'lc_damped', label: 'TN2: LC tắt dần (δ, f, φ)' },
            { id: 'hartley', label: 'TN3: Hartley duy trì (f₀, φ)' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleSelectMode(m.id)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                expMode === m.id
                  ? 'bg-sky-500 text-slate-950 shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Chọn góc camera */}
          <div className="flex items-center gap-1 rounded-lg bg-slate-800/90 px-2 py-1">
            <Camera className="h-3.5 w-3.5 text-sky-400" />
            <select
              aria-label="Chọn góc máy ảnh 3D"
              value={activeCamera.id}
              onChange={(e) => {
                const found = CAMERA_PRESETS.find((c) => c.id === e.target.value);
                if (found) setActiveCamera(found);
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

      {/* Khu vực chính: 3D Scene + Panel trái + HUD số liệu phải */}
      <div className="relative flex flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Cột 3D Canvas */}
        <div className="relative flex-1 min-h-[360px]">
          <Canvas shadows camera={{ position: activeCamera.position, fov: 42 }}>
            <color attach="background" args={['#0b1120']} />
            <ambientLight intensity={0.62} />
            <directionalLight position={[4, 7, 5]} intensity={1.15} castShadow />
            <pointLight position={[-3, 3, 2]} intensity={0.45} color="#38bdf8" />

            <LabBench
              cameraPosition={activeCamera.position}
              cameraTarget={activeCamera.target}
              benchWidth={7.8}
              benchDepth={3.8}
            >
              <SamsungCassyStation3D
                expMode={expMode}
                historyRef={historyRef}
                powerOn={powerOn}
                showLabels={showLabels}
              />
              <LeyboldDcSupply3D
                powerOn={powerOn}
                uSupply={uSupply}
                onTogglePower={() => setPowerOn((v) => !v)}
                onChangeU={setUSupply}
                showLabels={showLabels}
              />
              <StandingCapBoard3D switchK={switchK} onToggleK={handleToggleK} showLabels={showLabels} />
              <StandingInductorBoard3D showLabels={showLabels} />
              <WhiteMatrixBoard3D
                switchK1={switchK1}
                onToggleK1={handleToggleK1}
                hartleyRunning={hartleyRunning}
                showLabels={showLabels}
              />
              <LeyboldSensorAndPowerStrip3D powerOn={powerOn} showLabels={showLabels} />

              {/* Các chốt cắm 4mm chuẩn LEYBOLD */}
              {LAB05_TERMINALS.map((term) => {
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

              {/* Dây dẫn 3D chi tiết cao (CatmullRomCurve3 + TubeGeometry mượt + đầu giắc nhựa & vòng màu) */}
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
                      role={w.role || 'Dây nối mạch thí nghiệm Bài 5'}
                      avoidZones={LAB05_AVOID_ZONES}
                    />
                  );
                })}
            </LabBench>

            <Lab05PhysicsTicker
              expMode={expMode}
              powerOn={powerOn}
              uSupply={uSupply}
              switchK={switchK}
              switchK1={switchK1}
              fault={fault}
              simTimeRef={simTimeRef}
              historyRef={historyRef}
              onTelemetry={(sample, arr) => {
                setTelemetry(sample);
                setScopeSamples(arr);
              }}
            />
          </Canvas>

          {/* Bảng điều khiển nổi góc trái trên màn 3D */}
          <div className="absolute left-3 top-3 z-20 w-[265px] rounded-xl border border-slate-700/80 bg-slate-900/92 shadow-xl backdrop-blur">
            <button
              type="button"
              onClick={() => setLeftOpen((v) => !v)}
              className="cursor-pointer flex w-full items-center justify-between px-3 py-2 text-xs font-bold text-sky-300"
            >
              <span className="flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5" /> Điều khiển bàn LEYBOLD
              </span>
              {leftOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {leftOpen && (
              <div className="space-y-2.5 border-t border-slate-800 px-3 py-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setPowerOn((v) => !v)}
                    className={`cursor-pointer flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 font-bold ${
                      powerOn ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <Power className="h-3.5 w-3.5" /> {powerOn ? 'Nguồn BẬT' : 'Nguồn TẮT'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTriggerReset(switchK)}
                    className="cursor-pointer flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1.5 font-semibold text-sky-300 hover:bg-slate-700"
                    title="Kích lại xung đo từ t = 0"
                  >
                    <Play className="h-3.5 w-3.5" /> Kích lại
                  </button>
                </div>

                {/* Điện áp DC */}
                <div>
                  <div className="mb-1 flex justify-between">
                    <span className="text-slate-300">Điện áp DC (U):</span>
                    <span className="font-mono font-bold text-rose-300">{uSupply.toFixed(1)} V</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={15}
                    step={0.5}
                    value={uSupply}
                    onChange={(e) => setUSupply(parseFloat(e.target.value))}
                    className="w-full accent-sky-500"
                  />
                </div>

                {/* Khóa K & K1 */}
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={handleToggleK}
                    className={`cursor-pointer rounded-lg px-2 py-1.5 font-bold ${
                      switchK === 'charge'
                        ? 'bg-rose-600/90 text-white'
                        : 'bg-sky-600/90 text-white'
                    }`}
                  >
                    Khóa K: {switchK === 'charge' ? 'NẠP' : 'PHÓNG'}
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleK1}
                    className={`cursor-pointer rounded-lg px-2 py-1.5 font-bold ${
                      switchK1
                        ? 'bg-emerald-600/90 text-white'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    K1: {switchK1 ? 'ĐÓNG' : 'MỞ'}
                  </button>
                </div>

                {/* Giả lập sự cố thực nghiệm */}
                <div>
                  <label className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                    <AlertOctagon className="h-3.5 w-3.5" /> Tình huống / Sự cố:
                  </label>
                  <select
                    value={fault}
                    onChange={(e) => {
                      setFault(e.target.value);
                      simTimeRef.current = 0;
                      historyRef.current = [];
                    }}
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

          {/* Dải trạng thái ngắn phía dưới màn 3D */}
          <div className="pointer-events-none absolute bottom-2 left-3 right-3 z-10 flex items-center justify-between rounded-lg bg-slate-950/85 px-3 py-1.5 text-[11px] text-slate-200 ring-1 ring-slate-800">
            <span className="flex items-center gap-1.5 truncate">
              <Activity className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              {telemetry.statusText}
            </span>
            <span className="ml-2 shrink-0 font-mono text-[10px] text-slate-400">
              {selectedTerminal ? `Đang nối từ: ${selectedTerminal}` : 'Click 2 chốt để nối/gỡ dây'}
            </span>
          </div>
        </div>

        {/* Cột phải: HUD 2D CASSY + Đồng hồ số + 4 Tab số liệu & đồ thị */}
        <aside className="flex w-full flex-col gap-2.5 overflow-y-auto border-t border-slate-800 bg-slate-900/95 p-3 lg:w-[440px] lg:border-l lg:border-t-0">
          {/* Đồng hồ số đọc trực tiếp */}
          <div className="grid grid-cols-2 gap-2">
            <DigitalMeterHUD
              label={
                <span>
                  INPUT B — Điện áp <em>u</em><sub>C</sub>
                </span>
              }
              value={telemetry.uC.toFixed(2)}
              unit="V"
              accent="sky"
            />
            <DigitalMeterHUD
              label={
                <span>
                  INPUT A — Dòng điện <em>i</em>
                </span>
              }
              value={telemetry.i_mA.toFixed(3)}
              unit="mA"
              accent="amber"
            />
          </div>

          {/* Dao động ký 2D thời gian thực chuẩn dáng đường cong CASSY Lab */}
          <CassyScope2D
            expMode={expMode}
            powerOn={powerOn}
            uSupply={uSupply}
            switchK={switchK}
            switchK1={switchK1}
            fault={fault}
            simTime={scopeSamples.length ? scopeSamples[scopeSamples.length - 1].t : 0}
          />

          {/* 4 Tab số liệu & đồ thị chuẩn HUS */}
          <div className="flex flex-wrap items-center gap-1">
            {[
              { id: 'table2', label: 'Bảng 2 (RC)' },
              { id: 'table34', label: 'Bảng 3–4 (LC δ)' },
              { id: 'table56', label: 'Bảng 5–6 (f, φ)' },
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

          {hudTab === 'table2' && (
            <div className="space-y-2">
              <div className="rounded-lg bg-slate-950/80 p-2 text-[11px] text-slate-300">
                <strong>τ_tn = 3497,22 ms (3,497 s)</strong> • σ = 83,53 ms • τ_lt = 4000 ms (sai số <strong>−12,57%</strong>)
              </div>
              <DataTable
                columns={[
                  { key: 'U_V', label: 'U (V)' },
                  { key: 'tau1_ms', label: 'τ₁ (ms)' },
                  { key: 'tau2_ms', label: 'τ₂ (ms)' },
                  { key: 'tau3_ms', label: 'τ₃ (ms)' },
                  { key: 'tauMean_ms', label: 'τ_tb (ms)' },
                ]}
                rows={simData.datasets.table2_rc.rows}
              />
              <ExperimentChart
                title="Kiểm chứng τ độc lập với điện áp U (Bảng 2)"
                xLabel="U (V)"
                yLabel="τ_tb (ms)"
                data={table2ChartPoints}
                lineColor="#38bdf8"
              />
            </div>
          )}

          {hudTab === 'table34' && (
            <div className="space-y-2">
              <div className="rounded-lg bg-slate-950/80 p-2 text-[11px] text-slate-300">
                <strong>δ₁ = 0,4325 s⁻¹</strong> (R² = 0,9990) • <strong>δ₂ = 0,4211 s⁻¹</strong> (R² = 0,9993) →{' '}
                <strong>δ_tn = 0,4268 s⁻¹</strong> (+42,27% vs δ_lt = 0,3000 s⁻¹)
              </div>
              <DataTable
                columns={[
                  { key: 'i', label: 'i' },
                  { key: 't_s', label: 't_i (s)' },
                  { key: 'U_mean_V', label: 'U_đại (V)' },
                  { key: 'ln_ratio', label: 'ln(U₁/U_i)' },
                ]}
                rows={simData.datasets.table3_lc_maxima.rows}
              />
              <ExperimentChart
                title="Hồi quy tuyến tính ln(U₁/U_i) theo t_i (Bảng 3)"
                xLabel="t_i (s)"
                yLabel="ln(U₁/U_i)"
                data={table34ChartPoints}
                lineColor="#f59e0b"
              />
            </div>
          )}

          {hudTab === 'table56' && (
            <div className="space-y-3 text-[11px]">
              {/* Bảng 5 — Dao động tắt dần LC */}
              <div className="rounded-lg border border-sky-500/35 bg-slate-950/90 p-2">
                <div className="mb-1.5 font-bold text-sky-300">
                  Bảng 5 — Tần số <em>f</em> và độ lệch pha <em>φ</em> (Dao động tắt dần LC)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[10px] tabular-nums">
                    <thead>
                      <tr className="border-b border-slate-700 bg-slate-900/90 text-slate-300">
                        <th className="whitespace-nowrap px-1.5 py-1.5 font-semibold">Đại lượng đo</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Lần 1</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Lần 2</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Lần 3</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Giá trị trung bình</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Lý thuyết</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Sai số tỉ đối (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-200">
                      <tr>
                        <td className="whitespace-nowrap px-1.5 py-1.5 font-medium text-sky-200">
                          Tần số <em>f</em> (Hz)
                        </td>
                        <td className="px-1.5 py-1.5 text-right">1,1520</td>
                        <td className="px-1.5 py-1.5 text-right">1,1430</td>
                        <td className="px-1.5 py-1.5 text-right">1,1495</td>
                        <td className="whitespace-nowrap px-1.5 py-1.5 text-right font-bold text-sky-300">
                          <em>f</em><sub>tb</sub> = 1,1482
                        </td>
                        <td className="px-1.5 py-1.5 text-right">1,1244</td>
                        <td className="px-1.5 py-1.5 text-right font-semibold text-amber-300">+2,12%</td>
                      </tr>
                      <tr>
                        <td className="whitespace-nowrap px-1.5 py-1.5 font-medium text-sky-200">
                          Độ lệch pha <em>φ</em> (°)
                        </td>
                        <td className="px-1.5 py-1.5 text-right">89,5</td>
                        <td className="px-1.5 py-1.5 text-right">89,2</td>
                        <td className="px-1.5 py-1.5 text-right">89,7</td>
                        <td className="whitespace-nowrap px-1.5 py-1.5 text-right font-bold text-sky-300">
                          <em>φ</em><sub>tb</sub> = 89,47°
                        </td>
                        <td className="px-1.5 py-1.5 text-right">90,0°</td>
                        <td className="px-1.5 py-1.5 text-right font-semibold text-emerald-300">−0,59%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-1.5 text-[10px] text-slate-400">
                  Đối chiếu khi thay <em>δ</em><sub>tn</sub> = 0,4268 s<sup>−1</sup>: <em>f</em><sub>lt</sub>* = 1,1233 Hz (sai số tỉ đối +2,21%).
                </p>
              </div>

              {/* Bảng 6 — Dao động duy trì Hartley */}
              <div className="rounded-lg border border-emerald-500/35 bg-slate-950/90 p-2">
                <div className="mb-1.5 font-bold text-emerald-300">
                  Bảng 6 — Tần số <em>f</em> và độ lệch pha <em>φ</em> (Dao động duy trì Hartley)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[10px] tabular-nums">
                    <thead>
                      <tr className="border-b border-slate-700 bg-slate-900/90 text-slate-300">
                        <th className="whitespace-nowrap px-1.5 py-1.5 font-semibold">Đại lượng đo</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Lần 1</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Lần 2</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Lần 3</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Giá trị trung bình</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Lý thuyết</th>
                        <th className="whitespace-nowrap px-1.5 py-1.5 text-right font-semibold">Sai số tỉ đối (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-200">
                      <tr>
                        <td className="whitespace-nowrap px-1.5 py-1.5 font-medium text-emerald-200">
                          Tần số <em>f</em> (Hz)
                        </td>
                        <td className="px-1.5 py-1.5 text-right">1,1070</td>
                        <td className="px-1.5 py-1.5 text-right">1,0900</td>
                        <td className="px-1.5 py-1.5 text-right">1,1070</td>
                        <td className="whitespace-nowrap px-1.5 py-1.5 text-right font-bold text-emerald-300">
                          <em>f</em><sub>tb</sub> = 1,1013
                        </td>
                        <td className="whitespace-nowrap px-1.5 py-1.5 text-right">
                          <em>f</em><sub>0</sub> = 1,1254
                        </td>
                        <td className="px-1.5 py-1.5 text-right font-semibold text-amber-300">−2,14%</td>
                      </tr>
                      <tr>
                        <td className="whitespace-nowrap px-1.5 py-1.5 font-medium text-emerald-200">
                          Độ lệch pha <em>φ</em> (°)
                        </td>
                        <td className="px-1.5 py-1.5 text-right">90,1</td>
                        <td className="px-1.5 py-1.5 text-right">90,1</td>
                        <td className="px-1.5 py-1.5 text-right">89,9</td>
                        <td className="whitespace-nowrap px-1.5 py-1.5 text-right font-bold text-emerald-300">
                          <em>φ</em><sub>tb</sub> = 90,03°
                        </td>
                        <td className="px-1.5 py-1.5 text-right">90,0°</td>
                        <td className="px-1.5 py-1.5 text-right font-semibold text-emerald-300">+0,04%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {hudTab === 'practice' && (
            <div className="space-y-2">
              {recordedRows.length === 0 ? (
                <p className="rounded-lg bg-slate-950/80 p-3 text-center text-xs text-slate-400">
                  Chưa có điểm đo tự ghi. Nhấn nút <strong>Ghi điểm đo</strong> trên bảng điều khiển 3D để lưu giá trị hiện tại.
                </p>
              ) : (
                <DataTable
                  columns={[
                    { key: 'stt', label: '#' },
                    { key: 'mode', label: 'Mạch' },
                    { key: 'uDC', label: 'U (V)' },
                    { key: 'uC', label: 'u_C (V)' },
                    { key: 'metric', label: 'Thông số' },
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
