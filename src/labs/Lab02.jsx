import React, { useEffect, useMemo, useState } from 'react';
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
  ClipboardPaste,
  FileText,
  MessageSquareQuote,
  Power,
  RotateCcw,
  Sliders,
  Tag,
} from 'lucide-react';
import lab02SimFallback from '../../specs/lab_02_sim.json';
import LabBench from '../components/shared3d/LabBench.jsx';
import TerminalNode from '../components/shared3d/TerminalNode.jsx';
import Wire3D from '../components/shared3d/Wire3D.jsx';
import RotaryKnob3D from '../components/shared3d/RotaryKnob3D.jsx';
import AnalogMeterHUD from '../components/hud/AnalogMeterHUD.jsx';
import DigitalMeterHUD from '../components/hud/DigitalMeterHUD.jsx';
import DataTable from '../components/hud/DataTable.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

// Tọa độ 8 chốt cắm đồng bộ trực tiếp với dáng bộ LEYBOLD ghép đôi & ống Solenoid nghiêng thực tế
const REALISTIC_TERMINALS = [
  { terminalId: 'pwr_i_pos', deviceId: 'power_cassy', label: 'Power U/I (+)', polarity: '+', color: '#dc2626', position: [0.56, 0.255, 0.2] },
  { terminalId: 'pwr_i_com', deviceId: 'power_cassy', label: 'Power COM (−)', polarity: '-', color: '#18181b', position: [0.74, 0.255, 0.2] },
  { terminalId: 'uv_in_pos', deviceId: 'sensor_cassy', label: 'µV box (+)', polarity: '+', color: '#dc2626', position: [-0.08, 0.34, 0.08] },
  { terminalId: 'uv_in_neg', deviceId: 'sensor_cassy', label: 'µV box (−)', polarity: '-', color: '#2563eb', position: [0.05, 0.34, 0.08] },
  { terminalId: 'sol_in_a', deviceId: 'solenoid_unit', label: 'Solenoid A', polarity: '+', color: '#dc2626', position: [1.62, 0.65, -0.62] },
  { terminalId: 'sol_in_b', deviceId: 'solenoid_unit', label: 'Solenoid B', polarity: '-', color: '#18181b', position: [2.66, 0.45, 0.04] },
  { terminalId: 'coil_out_a', deviceId: 'pickup_coil', label: 'Cuộn N₁ (+)', polarity: '+', color: '#dc2626', position: [2.69, 0.42, 0.1] },
  { terminalId: 'coil_out_b', deviceId: 'pickup_coil', label: 'Cuộn N₁ (−)', polarity: '-', color: '#2563eb', position: [2.67, 0.38, 0.15] },
];

const REALISTIC_AVOID_ZONES = [
  { min: [-2.75, 0, -1.05], max: [-1.15, 1.05, 0.35] }, // Cụm PC Acer
  { min: [-0.52, 0, -0.45], max: [0.95, 0.25, 0.52] }, // Cặp LEYBOLD nằm ngang
  { min: [-0.18, 0.24, -0.18], max: [0.14, 0.34, 0.28] }, // Hộp µV box
  { min: [1.58, 0.25, -0.68], max: [2.72, 0.72, 0.08] }, // Ống Solenoid nghiêng
  { min: [1.48, 0, 0.48], max: [2.42, 0.16, 1.02] }, // 2 cuộn cảm ứng đỏ trên bàn
];

const SAMPLE_CASSY_PASTE = `0.196\t0.0490
0.395\t0.0988
0.586\t0.1505
0.771\t0.1995
0.999\t0.2480
1.184\t0.3040
1.372\t0.3500
1.591\t0.4070
1.839\t0.4480
1.991\t0.5051`;

function hasWireBetween(wires, a, b) {
  return wires.some((w) => (w.from === a && w.to === b) || (w.from === b && w.to === a));
}

function formatComma(num, decimals = 4) {
  return Number(num).toFixed(decimals).replace('.', ',');
}

function parseCassyText(rawText) {
  const lines = String(rawText || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const parsed = [];
  lines.forEach((line, idx) => {
    // Tách theo tab, chấm phẩy hoặc nhiều khoảng trắng; hỗ trợ dấu phẩy thập phân tiếng Việt
    const tokens = line
      .split(/[\t;]+|\s{1,}/)
      .map((t) => Number(t.trim().replace(',', '.')))
      .filter((n) => Number.isFinite(n));

    if (tokens.length === 2) {
      parsed.push({ idx: idx + 1, dIdt: tokens[0], uCassy: tokens[1] });
    } else if (tokens.length >= 3) {
      // Nếu dán 3 cột (I_max, dI/dt, U)
      parsed.push({ idx: idx + 1, dIdt: tokens[1], uCassy: tokens[2] });
    }
  });
  return parsed;
}

function computeLinearRegression(points) {
  if (points.length < 2) return null;
  const n = points.length;
  const mx = points.reduce((s, p) => s + p.dIdt, 0) / n;
  const my = points.reduce((s, p) => s + p.uCassy, 0) / n;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  points.forEach((p) => {
    const dx = p.dIdt - mx;
    const dy = p.uCassy - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  });
  if (sxx === 0) return null;
  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  const r2 = syy === 0 ? 1 : (sxy * sxy) / (sxx * syy);
  return { slope, intercept, r2 };
}

/**
 * Dây cáp nguồn / USB cong rủ tự nhiên không xuyên bàn hay tường.
 */
function BenchCable3D({ points, radius = 0.012, color = '#18181b' }) {
  const geometry = useMemo(() => {
    const vectors = points.map((p) => new THREE.Vector3(...p));
    const curve = new THREE.CatmullRomCurve3(vectors, false, 'catmullrom', 0.45);
    return new THREE.TubeGeometry(curve, 36, radius, 10, false);
  }, [points, radius]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <mesh geometry={geometry} castShadow>
      <meshStandardMaterial color={color} roughness={0.55} metalness={0.12} />
    </mesh>
  );
}

/**
 * Các giắc cắm 4 mm trang trí trên mặt Sensor-CASSY 2 & Power-CASSY cho giống máy thật.
 */
function DummySocketStrip({ sockets = [] }) {
  return (
    <group>
      {sockets.map((sk, idx) => (
        <mesh key={idx} position={sk.pos}>
          <cylinderGeometry args={[0.018, 0.02, 0.018, 14]} />
          <meshStandardMaterial color={sk.color} roughness={0.4} metalness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Màn hình CASSY Lab 2 2D HUD hiển thị đồng thời I2(t) tam giác và U_B1(t) xung vuông.
 */
function CassyWaveformHUD({
  iMaxA,
  periodS,
  uAmpMv,
  dcOffsetMv,
  reversedPolarity,
  noiseEnabled,
  noiseAmplitude,
  status,
  statusNote,
}) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!noiseEnabled || status === 'no-signal') {
      setTick(0);
      return undefined;
    }
    const id = setInterval(() => setTick((t) => (t + 0.45) % (Math.PI * 2)), 200);
    return () => clearInterval(id);
  }, [noiseEnabled, status]);

  const width = 340;
  const height = 165;
  const maxTimeS = 5;
  const midY = height / 2;

  const { iPath, uPath } = useMemo(() => {
    if (status === 'no-signal') {
      return {
        iPath: `M 0 ${midY} L ${width} ${midY}`,
        uPath: `M 0 ${midY} L ${width} ${midY}`,
      };
    }

    const samples = 220;
    let dI = '';
    let dU = '';
    const signU = reversedPolarity ? -1 : 1;
    const scaleI = 52;
    const scaleU = 95;

    for (let k = 0; k <= samples; k += 1) {
      const t = (k / samples) * maxTimeS;
      const x = (k / samples) * width;
      const phase = (t % periodS) / periodS;
      const triNorm = phase < 0.5 ? -1 + 4 * phase : 3 - 4 * phase;
      const iVal = iMaxA * triNorm;

      const edgeDist = Math.min(phase, Math.abs(phase - 0.5), 1 - phase);
      const edgeFactor = Math.min(1, edgeDist / 0.032);
      const sqIdeal = phase < 0.5 ? -1 : 1;
      const noise = noiseEnabled ? Math.sin(k * 2.1 + tick * 5) * noiseAmplitude : 0;
      const uVal = signU * uAmpMv * sqIdeal * edgeFactor + dcOffsetMv + noise;

      const yI = Math.min(height - 4, Math.max(4, midY - iVal * scaleI));
      const yU = Math.min(height - 4, Math.max(4, midY - (uVal / 0.55) * scaleU));

      dI += `${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yI.toFixed(1)} `;
      dU += `${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yU.toFixed(1)} `;
    }
    return { iPath: dI.trim(), uPath: dU.trim() };
  }, [iMaxA, periodS, uAmpMv, dcOffsetMv, reversedPolarity, noiseEnabled, noiseAmplitude, status, tick, midY]);

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-900/95 p-3 shadow-lg">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-100">
          <Activity className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>Màn hình CASSY Lab 2: I₂(t) tam giác &amp; U_B1(t) xung vuông</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-medium">
          <span className="flex items-center gap-1 text-slate-300">
            <span className="inline-block h-2 w-2 rounded-full bg-slate-300" />
            I₂ (A)
          </span>
          <span className="flex items-center gap-1 text-rose-300">
            <span className="inline-block h-2 w-2 rounded-full bg-rose-400" />
            U_B1 (mV)
          </span>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-700 bg-[#f8fafc] p-1 shadow-inner">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full" aria-label="Đồ thị CASSY Lab 2">
          {[0.2, 0.4, 0.6, 0.8].map((r, i) => (
            <line key={`gx_${i}`} x1={width * r} y1={0} x2={width * r} y2={height} stroke="#e2e8f0" strokeWidth="1" />
          ))}
          {[0.25, 0.5, 0.75].map((r, i) => (
            <line
              key={`gy_${i}`}
              x1={0}
              y1={height * r}
              x2={width}
              y2={height * r}
              stroke={r === 0.5 ? '#94a3b8' : '#e2e8f0'}
              strokeWidth={r === 0.5 ? '1.2' : '1'}
            />
          ))}
          <path d={iPath} fill="none" stroke="#334155" strokeWidth="1.6" />
          <path d={uPath} fill="none" stroke="#dc2626" strokeWidth="1.9" />
        </svg>
      </div>

      {statusNote && <p className="mt-1.5 text-[11px] text-amber-300">{statusNote}</p>}
    </div>
  );
}

/**
 * Mô phỏng 3D Lai + 2D HUD cho Bài 2: Hiện tượng cảm ứng điện từ (THVLDC2 - HUS).
 */
export default function Lab02({
  labMeta,
  labSpec,
  mobilePanel = '3d',
  onOpenStudy,
  onLabContextChange,
}) {
  const spec = labSpec || lab02SimFallback;
  const { constants } = spec.physicsModel;
  const cameraPresets = spec.meta.cameraPresets || [];
  const terminals = REALISTIC_TERMINALS;
  const faultCases = spec.wiring.faultCases || [];

  // Thông số điều khiển thí nghiệm
  const [power220V, setPower220V] = useState(true);
  const [uvBoxZeroed, setUvBoxZeroed] = useState(true);
  const [areaM2, setAreaM2] = useState(0.0025);
  const [n1Turns, setN1Turns] = useState(300);
  const [iMaxA, setIMaxA] = useState(0.5);
  const [periodS, setPeriodS] = useState(2.0);
  const [coilOffsetCm, setCoilOffsetCm] = useState(0);
  const [coilTiltDeg, setCoilTiltDeg] = useState(0);

  // Dây nối & tương tác 3D
  const [wires, setWires] = useState(() => spec.wiring.standardConnections.map((w) => ({ ...w })));
  const [selectedTerminal, setSelectedTerminal] = useState(null);
  const [selectedWireId, setSelectedWireId] = useState(null);
  const [showTerminalLabels, setShowTerminalLabels] = useState(true);
  const [activePreset, setActivePreset] = useState(cameraPresets[0] || null);
  const [isDraggingControl, setIsDraggingControl] = useState(false);

  // Nhiễu, sự cố, bảng số liệu HUD & đối chiếu CASSY Lab
  const [noiseEnabled, setNoiseEnabled] = useState(false);
  const [activeFaultId, setActiveFaultId] = useState(null);
  const [hudDataTab, setHudDataTab] = useState('locked'); // 'locked' | 'practice'
  const [lockedTableTab, setLockedTableTab] = useState('t4'); // 't2' | 't3' | 't4'
  const [practiceRows, setPracticeRows] = useState([]);
  const [cassyCompareOpen, setCassyCompareOpen] = useState(false);
  const [cassyRawText, setCassyRawText] = useState('');

  const terminalMap = useMemo(() => {
    const m = {};
    terminals.forEach((t) => {
      m[t.terminalId] = t;
    });
    return m;
  }, [terminals]);

  const activeFault = useMemo(
    () => faultCases.find((f) => f.id === activeFaultId) || null,
    [faultCases, activeFaultId]
  );

  // Kiểm tra mạch Power-CASSY -> Solenoid và Cuộn N1 -> µV box
  const circuitCheck = useMemo(() => {
    const solConnected =
      (hasWireBetween(wires, 'pwr_i_pos', 'sol_in_a') && hasWireBetween(wires, 'pwr_i_com', 'sol_in_b')) ||
      (hasWireBetween(wires, 'pwr_i_pos', 'sol_in_b') && hasWireBetween(wires, 'pwr_i_com', 'sol_in_a'));

    const pickupNormal =
      hasWireBetween(wires, 'coil_out_a', 'uv_in_pos') &&
      hasWireBetween(wires, 'coil_out_b', 'uv_in_neg');
    const pickupReversed =
      hasWireBetween(wires, 'coil_out_a', 'uv_in_neg') &&
      hasWireBetween(wires, 'coil_out_b', 'uv_in_pos');

    const crossModuleMistake =
      hasWireBetween(wires, 'pwr_i_pos', 'uv_in_pos') ||
      hasWireBetween(wires, 'pwr_i_com', 'uv_in_neg') ||
      hasWireBetween(wires, 'sol_in_a', 'uv_in_pos');

    if (!power220V) {
      return { code: 'no-signal', note: 'Nguồn điện 220 V cấp cho Power-CASSY đang tắt.', ready: false, reversed: false };
    }
    if (crossModuleMistake) {
      return {
        code: 'reversed',
        note: 'Cắm nhầm dây từ ngõ cấp dòng Power-CASSY trực tiếp vào hộp µV box!',
        ready: false,
        reversed: true,
      };
    }
    if (!solConnected) {
      return {
        code: 'no-signal',
        note: 'Mạch cấp dòng từ Power-CASSY sang cuộn Solenoid N₂ đang hở.',
        ready: false,
        reversed: false,
      };
    }
    if (!pickupNormal && !pickupReversed) {
      return {
        code: 'no-signal',
        note: 'Chưa nối đủ 2 dây từ cuộn cảm ứng N₁ về hộp µV box (INPUT B).',
        ready: false,
        reversed: false,
      };
    }
    if (pickupReversed || activeFaultId === 'reversed_pickup_polarity') {
      return {
        code: 'reversed',
        note: 'Hai đầu cuộn N₁ đang cắm đảo cực vào µV box: xung vuông U(t) đảo pha 180°.',
        ready: true,
        reversed: true,
      };
    }
    if (activeFault) {
      return { code: 'fault', note: activeFault.label, ready: true, reversed: false };
    }
    if (!uvBoxZeroed) {
      return {
        code: 'fault',
        note: 'Chưa chuẩn hóa điểm 0 hộp µV box: tín hiệu có độ lệch nền DC.',
        ready: true,
        reversed: false,
      };
    }
    return { code: 'ok', note: 'Hệ Sensor-CASSY 2 & Power-CASSY sẵn sàng đo.', ready: true, reversed: false };
  }, [wires, power220V, uvBoxZeroed, activeFault, activeFaultId]);

  const physics = useMemo(() => {
    const dIdt = (4 * iMaxA) / periodS;
    if (!circuitCheck.ready) {
      return { dIdt, uIdealMv: 0, uMeasuredMv: 0, dcOffsetMv: 0 };
    }

    const L = constants.solenoidLengthM || 0.41;
    const R = (constants.solenoidDiameterM || 0.12) / 2;
    const N2 = constants.solenoidTurnsN2 || 120;
    const mu0 = constants.mu0 || 4 * Math.PI * 1e-7;

    const effOffsetCm = activeFault?.effect?.offsetCmOverride ?? coilOffsetCm;
    const xM = effOffsetCm / 100;
    const bCenterNorm = L / Math.sqrt(L * L + 4 * R * R);
    const bAtXNorm =
      (L / 2 - xM) / Math.sqrt((L / 2 - xM) ** 2 + R * R) +
      (L / 2 + xM) / Math.sqrt((L / 2 + xM) ** 2 + R * R);
    const finiteRatio = (0.5 * bAtXNorm) / bCenterNorm;

    const effTiltDeg = activeFault?.effect?.tiltDegOverride ?? coilTiltDeg;
    const tiltFactor = Math.abs(Math.cos((effTiltDeg * Math.PI) / 180));

    const uIdealMv = 1000 * mu0 * (N2 / L) * areaM2 * n1Turns * dIdt;
    const faultMult = Math.abs(activeFault?.effect?.signalMultiplier ?? 1);
    const uMeasuredMv =
      uIdealMv * (constants.labCalibrationFactor || 0.945) * finiteRatio * tiltFactor * faultMult;

    const dcOffsetMv = (activeFault?.effect?.dcOffsetMv ?? 0) + (!uvBoxZeroed ? 0.032 : 0);

    return { dIdt, uIdealMv, uMeasuredMv, dcOffsetMv };
  }, [
    constants,
    iMaxA,
    periodS,
    circuitCheck.ready,
    activeFault,
    coilOffsetCm,
    coilTiltDeg,
    areaM2,
    n1Turns,
    uvBoxZeroed,
  ]);

  useEffect(() => {
    if (!onLabContextChange) return;
    onLabContextChange({
      areaM2,
      n1Turns,
      iMaxA,
      periodS,
      dIdt: physics.dIdt,
      uMeasuredMv: physics.uMeasuredMv,
      activeFault: activeFault ? { id: activeFault.id, label: activeFault.label } : null,
      circuitStatus: circuitCheck,
    });
  }, [onLabContextChange, areaM2, n1Turns, iMaxA, periodS, physics.dIdt, physics.uMeasuredMv, activeFault, circuitCheck]);

  const handleTerminalSelect = (tid) => {
    setSelectedWireId(null);
    if (!selectedTerminal) {
      setSelectedTerminal(tid);
      return;
    }
    if (selectedTerminal === tid) {
      setSelectedTerminal(null);
      return;
    }
    if (!hasWireBetween(wires, selectedTerminal, tid)) {
      const fromT = terminalMap[selectedTerminal];
      const toT = terminalMap[tid];
      setWires((prev) => [
        ...prev,
        {
          id: `w_${Date.now()}`,
          from: selectedTerminal,
          to: tid,
          color: fromT?.color || '#dc2626',
          role: `Dây nối ${fromT?.label || selectedTerminal} → ${toT?.label || tid}`,
        },
      ]);
    }
    setSelectedTerminal(null);
  };

  const handleConnectStandard = () => {
    setActiveFaultId(null);
    setPower220V(true);
    setUvBoxZeroed(true);
    setCoilOffsetCm(0);
    setCoilTiltDeg(0);
    setWires(spec.wiring.standardConnections.map((w) => ({ ...w })));
  };

  const handleCycleFault = () => {
    if (!faultCases.length) return;
    if (!activeFaultId) {
      handleSelectFault(faultCases[0].id);
      return;
    }
    const idx = faultCases.findIndex((f) => f.id === activeFaultId);
    if (idx === -1 || idx === faultCases.length - 1) handleSelectFault('');
    else handleSelectFault(faultCases[idx + 1].id);
  };

  const handleSelectFault = (faultId) => {
    setActiveFaultId(faultId || null);
    if (faultId === 'coil_near_edge') {
      setCoilOffsetCm(15);
      setCoilTiltDeg(0);
    } else if (faultId === 'coil_tilted_45') {
      setCoilOffsetCm(0);
      setCoilTiltDeg(45);
    } else {
      setCoilOffsetCm(0);
      setCoilTiltDeg(0);
    }
  };

  const handleRecordPractice = () => {
    setPracticeRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        areaM2,
        n1Turns,
        iMaxA,
        dIdt: Number(physics.dIdt.toFixed(4)),
        U_mV: Number(physics.uMeasuredMv.toFixed(4)),
      },
    ]);
  };

  // Dữ liệu gốc khóa cứng Bảng 2, 3, 4
  const { table2Area, table3Turns, table4dIdt } = spec.dataProcessing.lockedRawDatasets;
  const refRes = spec.dataProcessing.referenceResults;

  // Đối chiếu số liệu dán từ app CASSY Lab trên máy tính với Bảng 4 khóa cứng
  const cassyParsed = useMemo(() => parseCassyText(cassyRawText), [cassyRawText]);
  const cassyRegression = useMemo(() => computeLinearRegression(cassyParsed), [cassyParsed]);

  // Đường SVG thu nhỏ hiển thị ngay trên màn hình PC Acer trong cảnh 3D
  const miniScreenPaths = useMemo(() => {
    if (!circuitCheck.ready) {
      return { iD: 'M 4 22 L 92 22', uD: 'M 4 22 L 92 22' };
    }
    let iD = '';
    let uD = '';
    const signU = circuitCheck.reversed ? -1 : 1;
    const ampRatio = Math.min(1.2, Math.max(0.1, physics.uMeasuredMv / 0.35));
    const iRatio = Math.min(1.0, Math.max(0.15, iMaxA));
    const cycles = 4 / Math.max(1, periodS);
    for (let s = 0; s <= 44; s += 1) {
      const x = 4 + (s / 44) * 88;
      const ph = ((s / 44) * cycles) % 1;
      const tri = ph < 0.5 ? -1 + 4 * ph : 3 - 4 * ph;
      const sq = ph < 0.5 ? -1 : 1;
      const yI = 22 - tri * 14 * iRatio;
      const yU = 22 - signU * sq * 12 * ampRatio - physics.dcOffsetMv * 30;
      iD += `${s === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${Math.min(40, Math.max(4, yI)).toFixed(1)} `;
      uD += `${s === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${Math.min(40, Math.max(4, yU)).toFixed(1)} `;
    }
    return { iD: iD.trim(), uD: uD.trim() };
  }, [circuitCheck.ready, circuitCheck.reversed, physics.uMeasuredMv, physics.dcOffsetMv, iMaxA, periodS]);

  // Dây nguồn & USB
  const wallToAdapterPoints = useMemo(
    () => [
      [0.32, 0.72, -2.14],
      [0.24, 0.44, -1.62],
      [0.14, 0.14, -1.16],
      [0.08, 0.08, -0.92],
    ],
    []
  );
  const adapterToPowerCassyPoints = useMemo(
    () => [
      [0.12, 0.07, -0.76],
      [0.3, 0.04, -0.58],
      [0.5, 0.05, -0.44],
      [0.6, 0.11, -0.36],
    ],
    []
  );
  const usbToPcPoints = useMemo(
    () => [
      [-0.3, 0.12, -0.35],
      [-0.68, 0.03, -0.42],
      [-1.15, 0.03, -0.54],
      [-1.45, 0.18, -0.6],
    ],
    []
  );

  // Kích thước cuộn N1 bên trong Solenoid nghiêng
  const coilScaleY = areaM2 === 0.0025 ? 1.0 : areaM2 === 0.0015 ? 0.74 : 0.56;
  const effOffsetX = (activeFault?.effect?.offsetCmOverride ?? coilOffsetCm) * 0.026;
  const effTiltRad = ((activeFault?.effect?.tiltDegOverride ?? coilTiltDeg) * Math.PI) / 180;

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12 lg:overflow-hidden">
      {/* Vùng 3D Procedural Lai bám ảnh thực tế */}
      <section
        className={`relative min-h-[440px] bg-slate-950 lg:col-span-7 lg:h-full ${
          mobilePanel === 'hud' ? 'hidden lg:block' : 'block'
        }`}
      >
        <Canvas shadows camera={{ position: [-0.35, 1.85, 3.55], fov: 44 }}>
          <LabBench
            width={8.6}
            depth={4.6}
            showRuler={false}
            controlsEnabled={!isDraggingControl}
            activePreset={activePreset}
            onPresetSettled={() => {}}
          >
            {/* 0. Tường phòng thí nghiệm & ổ cắm điện tường */}
            <group position={[0, 1.35, -2.28]}>
              <mesh receiveShadow>
                <boxGeometry args={[12, 3.4, 0.12]} />
                <meshStandardMaterial color="#dfd4bc" roughness={0.92} />
              </mesh>
              <group position={[0.32, -0.63, 0.075]}>
                <mesh castShadow>
                  <boxGeometry args={[0.3, 0.18, 0.03]} />
                  <meshStandardMaterial color="#f1f5f9" roughness={0.45} />
                </mesh>
                <mesh position={[0, 0, 0.035]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <cylinderGeometry args={[0.028, 0.03, 0.04, 16]} />
                  <meshStandardMaterial color="#18181b" roughness={0.5} />
                </mesh>
              </group>
            </group>

            {/* 1. Cụm máy tính bên trái (Thùng máy + Màn hình Acer chạy CASSY Lab 2 + Bàn phím đen) */}
            <group position={[-1.95, 0, -0.42]} rotation={[0, 0.08, 0]}>
              <mesh position={[-0.28, 0.56, -0.46]} castShadow receiveShadow>
                <boxGeometry args={[0.92, 0.66, 0.36]} />
                <meshStandardMaterial color="#1f2937" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.52, 0.04, 0.36]} />
                <meshStandardMaterial color="#0f172a" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.22, -0.05]} castShadow>
                <boxGeometry args={[0.12, 0.36, 0.08]} />
                <meshStandardMaterial color="#0f172a" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.62, 0.02]} castShadow>
                <boxGeometry args={[1.4, 0.86, 0.06]} />
                <meshStandardMaterial color="#111827" roughness={0.42} />
              </mesh>
              <mesh position={[0, 0.62, 0.055]}>
                <planeGeometry args={[1.28, 0.74]} />
                <meshBasicMaterial color="#f1f5f9" />
              </mesh>

              {/* Giao diện CASSY Lab 2 thu nhỏ trực quan ngay trên màn hình 3D */}
              <Html
                position={[0, 0.62, 0.07]}
                center
                distanceFactor={5.2}
                zIndexRange={[20, 0]}
                style={{ pointerEvents: 'none' }}
              >
                <div className="w-[186px] rounded border border-slate-400 bg-white/95 p-1.5 text-[8.5px] text-slate-900 shadow">
                  <div className="mb-1 flex items-center justify-between border-b border-slate-300 pb-0.5">
                    <span className="font-bold text-blue-700">CASSY Lab 2</span>
                    <span className="font-mono text-[8px] font-semibold text-slate-700">
                      I_max = {formatComma(iMaxA, 1)} A
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-1">
                    <div className="col-span-5 rounded border border-slate-300 bg-slate-50 p-0.5 font-mono text-[7.5px] leading-tight">
                      <div className="font-bold text-slate-700">I₂ | U_B1</div>
                      <div>{formatComma(iMaxA * 0.4, 2)} | {formatComma(physics.uMeasuredMv * 0.9, 3)}</div>
                      <div>{formatComma(iMaxA * 0.8, 2)} | {formatComma(physics.uMeasuredMv, 3)}</div>
                      <div className="text-rose-700 font-semibold">
                        ±{formatComma(physics.uMeasuredMv, 3)} mV
                      </div>
                    </div>
                    <div className="col-span-7 rounded border border-slate-300 bg-white p-0.5">
                      <svg viewBox="0 0 96 44" className="h-9 w-full">
                        <line x1="2" y1="22" x2="94" y2="22" stroke="#cbd5e1" strokeWidth="0.8" />
                        <path d={miniScreenPaths.iD} fill="none" stroke="#334155" strokeWidth="1.2" />
                        <path d={miniScreenPaths.uD} fill="none" stroke="#dc2626" strokeWidth="1.3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Html>

              {/* Bàn phím đen phía trước */}
              <mesh position={[-0.04, 0.025, 0.66]} rotation={[0.06, 0, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.18, 0.038, 0.4]} />
                <meshStandardMaterial color="#18181b" roughness={0.55} />
              </mesh>
            </group>

            {/* 2. Adapter nguồn đen & cáp nguồn / USB */}
            <mesh position={[0.08, 0.065, -0.84]} castShadow receiveShadow>
              <boxGeometry args={[0.28, 0.13, 0.2]} />
              <meshStandardMaterial color="#18181b" roughness={0.5} />
            </mesh>
            <BenchCable3D points={wallToAdapterPoints} radius={0.012} color="#18181b" />
            <BenchCable3D points={adapterToPowerCassyPoints} radius={0.011} color="#18181b" />
            <BenchCable3D points={usbToPcPoints} radius={0.01} color="#334155" />

            {/* 3. Cụm LEYBOLD ghép đôi nằm ngang: Sensor-CASSY 2 (trái) + Power-CASSY (phải) */}
            <group position={[0.22, 0, 0.04]}>
              {/* Sensor-CASSY 2 (trái) */}
              <group position={[-0.37, 0.125, 0]}>
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[0.68, 0.23, 0.88]} />
                  <meshStandardMaterial color="#e5e7eb" roughness={0.42} metalness={0.08} />
                </mesh>
                {/* Mảng bảng xám INPUT A & B */}
                <mesh position={[0, 0.118, -0.04]}>
                  <boxGeometry args={[0.58, 0.008, 0.56]} />
                  <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
                </mesh>
                {/* Dải chữ LEYBOLD dưới đáy */}
                <mesh position={[0, 0.118, 0.37]}>
                  <boxGeometry args={[0.6, 0.008, 0.08]} />
                  <meshStandardMaterial color="#1e293b" />
                </mesh>

                {/* Giắc cắm 4 mm đỏ/xanh/đen/vàng trên INPUT A và hàng dưới */}
                <DummySocketStrip
                  sockets={[
                    { pos: [-0.24, 0.122, -0.22], color: '#dc2626' },
                    { pos: [-0.24, 0.122, -0.14], color: '#2563eb' },
                    { pos: [-0.24, 0.122, -0.06], color: '#18181b' },
                    { pos: [-0.24, 0.122, 0.02], color: '#eab308' },
                    { pos: [-0.15, 0.122, 0.25], color: '#18181b' },
                    { pos: [-0.07, 0.122, 0.25], color: '#dc2626' },
                    { pos: [0.01, 0.122, 0.25], color: '#18181b' },
                    { pos: [0.09, 0.122, 0.25], color: '#eab308' },
                  ]}
                />

                {/* Mô-đun µV box gắn nổi trên khe INPUT B */}
                <group position={[0.14, 0.16, -0.06]}>
                  <mesh castShadow>
                    <boxGeometry args={[0.25, 0.09, 0.44]} />
                    <meshStandardMaterial color="#f8fafc" roughness={0.34} />
                  </mesh>
                  {/* Đèn LED báo trạng thái µV box */}
                  <mesh position={[0, 0.048, -0.14]}>
                    <sphereGeometry args={[0.012, 12, 12]} />
                    <meshStandardMaterial
                      color={uvBoxZeroed ? '#22c55e' : '#f59e0b'}
                      emissive={uvBoxZeroed ? '#22c55e' : '#f59e0b'}
                      emissiveIntensity={1.1}
                    />
                  </mesh>
                </group>
              </group>

              {/* Power-CASSY (phải) */}
              <group position={[0.37, 0.125, 0]}>
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[0.68, 0.23, 0.88]} />
                  <meshStandardMaterial color="#d1d5db" roughness={0.44} metalness={0.08} />
                </mesh>
                {/* Mảng xám mặt điều khiển Power-CASSY */}
                <mesh position={[0, 0.118, -0.02]}>
                  <boxGeometry args={[0.58, 0.008, 0.58]} />
                  <meshStandardMaterial color="#9ca3af" roughness={0.48} />
                </mesh>
                <mesh position={[0, 0.118, 0.37]}>
                  <boxGeometry args={[0.6, 0.008, 0.08]} />
                  <meshStandardMaterial color="#1e293b" />
                </mesh>
                {/* Đèn báo nguồn & đầu ra */}
                <mesh position={[0.12, 0.125, -0.02]}>
                  <sphereGeometry args={[0.015, 12, 12]} />
                  <meshStandardMaterial
                    color={power220V ? '#ef4444' : '#3f3f46'}
                    emissive={power220V ? '#ef4444' : '#000000'}
                    emissiveIntensity={power220V ? 1.2 : 0}
                  />
                </mesh>
                {/* Hàng giắc 4 mm dưới cùng của Power-CASSY */}
                <DummySocketStrip
                  sockets={[
                    { pos: [-0.14, 0.122, 0.25], color: '#18181b' },
                    { pos: [-0.06, 0.122, 0.25], color: '#18181b' },
                    { pos: [0.02, 0.122, 0.25], color: '#dc2626' },
                    { pos: [0.1, 0.122, 0.25], color: '#2563eb' },
                  ]}
                />
              </group>
            </group>

            {/* Núm xoay chỉnh I_max trực tiếp trên Power-CASSY */}
            <RotaryKnob3D
              position={[0.64, 0.245, -0.15]}
              min={0.1}
              max={1.0}
              step={0.1}
              value={iMaxA}
              unit="A"
              label="Biên độ I_max"
              color="#1e293b"
              onChange={setIMaxA}
              onDragStateChange={setIsDraggingControl}
            />

            {/* 4. Ống Solenoid dây đồng lớn đặt nghiêng đúng hướng trên giá đỡ mica trong suốt phía bên phải */}
            <group position={[2.16, 0.54, -0.3]} rotation={[0, -0.58, -0.14]}>
              {/* Giá đỡ mica trong suốt hai đầu */}
              <mesh position={[-0.52, -0.32, 0]} castShadow>
                <boxGeometry args={[0.04, 0.44, 0.56]} />
                <meshStandardMaterial color="#e2e8f0" transparent opacity={0.32} roughness={0.15} />
              </mesh>
              <mesh position={[0.52, -0.3, 0]} castShadow>
                <boxGeometry args={[0.04, 0.42, 0.56]} />
                <meshStandardMaterial color="#e2e8f0" transparent opacity={0.32} roughness={0.15} />
              </mesh>

              {/* Thân ống dây đồng Solenoid lớn */}
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.24, 0.24, 1.24, 32, 1, true]} />
                <meshStandardMaterial
                  color="#b45309"
                  roughness={0.34}
                  metalness={0.75}
                  transparent
                  opacity={0.8}
                  side={THREE.DoubleSide}
                />
              </mesh>

              {/* Gân vòng dây đồng đều quanh ống Solenoid */}
              {[-0.45, -0.22, 0, 0.22, 0.45].map((xRing, idx) => (
                <mesh key={idx} position={[xRing, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                  <torusGeometry args={[0.242, 0.006, 8, 28]} />
                  <meshStandardMaterial color="#d97706" roughness={0.3} metalness={0.8} />
                </mesh>
              ))}

              {/* Vành mica hai đầu ống Solenoid */}
              <mesh position={[-0.62, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.242, 0.015, 12, 28]} />
                <meshStandardMaterial color="#f1f5f9" transparent opacity={0.72} />
              </mesh>
              <mesh position={[0.62, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.242, 0.015, 12, 28]} />
                <meshStandardMaterial color="#f1f5f9" transparent opacity={0.72} />
              </mesh>

              {/* Cuộn cảm ứng N1 vỏ đỏ đang lồng bên trong lòng Solenoid */}
              <group position={[effOffsetX, 0, 0]} rotation={[0, effTiltRad, 0]}>
                <mesh castShadow>
                  <boxGeometry args={[0.26, 0.16 * coilScaleY, 0.16]} />
                  <meshStandardMaterial color="#dc2626" roughness={0.35} metalness={0.15} />
                </mesh>
                <mesh position={[0.14, 0, 0]}>
                  <boxGeometry args={[0.04, 0.1 * coilScaleY, 0.12]} />
                  <meshStandardMaterial color="#f1f5f9" transparent opacity={0.75} />
                </mesh>
              </group>

              <Html
                position={[0, 0.35, 0]}
                center
                distanceFactor={5.8}
                zIndexRange={[20, 0]}
                style={{ pointerEvents: 'none' }}
              >
                <div className="whitespace-nowrap rounded border border-slate-700 bg-slate-950/90 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                  Solenoid L=0,41 m | Cuộn N₁={n1Turns} vòng
                </div>
              </Html>
            </group>

            {/* 5. Hai cuộn cảm ứng vỏ đỏ còn lại đặt gọn phía trước bên phải mặt bàn */}
            <group position={[1.68, 0.06, 0.72]} rotation={[0, 0.24, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.24, 0.1, 0.44]} />
                <meshStandardMaterial color="#dc2626" roughness={0.38} />
              </mesh>
              <mesh position={[0, 0, 0.24]} castShadow>
                <boxGeometry args={[0.21, 0.085, 0.06]} />
                <meshStandardMaterial color="#e2e8f0" transparent opacity={0.65} />
              </mesh>
            </group>
            <group position={[2.16, 0.05, 0.76]} rotation={[0, 0.22, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.19, 0.085, 0.42]} />
                <meshStandardMaterial color="#dc2626" roughness={0.38} />
              </mesh>
              <mesh position={[0, 0, 0.23]} castShadow>
                <boxGeometry args={[0.17, 0.075, 0.06]} />
                <meshStandardMaterial color="#e2e8f0" transparent opacity={0.65} />
              </mesh>
            </group>

            {/* 6. Toàn bộ 8 chốt cắm TerminalNode */}
            {terminals.map((term) => {
              const isConnected = wires.some(
                (w) => w.from === term.terminalId || w.to === term.terminalId
              );
              return (
                <TerminalNode
                  key={term.terminalId}
                  {...term}
                  showLabel={showTerminalLabels}
                  isSelected={selectedTerminal === term.terminalId}
                  isConnected={isConnected}
                  isHighlighted={Boolean(selectedTerminal && selectedTerminal !== term.terminalId)}
                  onSelect={handleTerminalSelect}
                />
              );
            })}

            {/* 7. Dây nối 3D cong rủ tự nhiên (không xuyên bàn/thiết bị) */}
            {wires.map((w) => {
              const fromT = terminalMap[w.from];
              const toT = terminalMap[w.to];
              if (!fromT || !toT) return null;
              const isCrossed =
                (w.from === 'coil_out_a' && w.to === 'uv_in_neg') ||
                (w.from === 'coil_out_b' && w.to === 'uv_in_pos') ||
                (w.from.startsWith('pwr_') && w.to.startsWith('uv_'));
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
                  avoidZones={REALISTIC_AVOID_ZONES}
                  isSelected={selectedWireId === w.id}
                  isFaulty={isCrossed}
                  onSelect={setSelectedWireId}
                  onRemove={(id) => setWires((prev) => prev.filter((item) => item.id !== id))}
                />
              );
            })}
          </LabBench>
        </Canvas>

        {/* Camera Presets + Ẩn/hiện nhãn chốt */}
        <div className="pointer-events-auto absolute left-3 top-3 right-3 flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-700/80 bg-slate-900/90 p-1.5 backdrop-blur">
            <span className="flex items-center gap-1 px-1.5 text-[11px] font-semibold text-slate-300">
              <Camera className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              Góc nhìn:
            </span>
            {cameraPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setActivePreset({ ...preset })}
                className={`cursor-pointer rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                  activePreset?.id === preset.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowTerminalLabels((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-medium backdrop-blur transition ${
              showTerminalLabels
                ? 'border-sky-500/40 bg-slate-900/90 text-sky-200'
                : 'border-slate-700 bg-slate-900/90 text-slate-300'
            }`}
          >
            <Tag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showTerminalLabels ? 'Ẩn nhãn chốt' : 'Hiện nhãn chốt'}</span>
          </button>
        </div>

        {/* Thanh điều khiển thực nghiệm phía dưới 3D */}
        <div className="pointer-events-auto absolute bottom-3 left-3 right-3 space-y-2 rounded-xl border border-slate-700/80 bg-slate-900/92 p-2.5 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleConnectStandard}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
              >
                <Cable className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Nối chuẩn mẫu</span>
              </button>
              <button
                type="button"
                onClick={() => setWires([])}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tháo hết dây</span>
              </button>
              <button
                type="button"
                onClick={() => setNoiseEnabled((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  noiseEnabled
                    ? 'border-sky-400 bg-sky-600/30 text-sky-200'
                    : 'border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Nhiễu &amp; sai số thực tế</span>
              </button>
              <button
                type="button"
                onClick={handleCycleFault}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  activeFaultId
                    ? 'border-orange-400 bg-orange-600/30 text-orange-200'
                    : 'border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tạo sự cố trên lab</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-200">
              <Sliders className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span className="font-mono">I_max = {formatComma(iMaxA, 1)} A</span>
              <input
                type="range"
                min={0.1}
                max={1.0}
                step={0.1}
                value={iMaxA}
                onChange={(e) => setIMaxA(Number(e.target.value))}
                aria-label="Điều chỉnh biên độ dòng điện I_max"
                className="w-24 cursor-pointer accent-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-1.5 border-t border-slate-800 pt-2 text-[11px] sm:grid-cols-2 xl:grid-cols-4">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPower220V((p) => !p)}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded px-2 py-1 font-semibold ${
                  power220V
                    ? 'border border-emerald-500/40 bg-emerald-600/25 text-emerald-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                <Power className="h-3 w-3" aria-hidden="true" />
                220 V: {power220V ? 'BẬT' : 'TẮT'}
              </button>
              <button
                type="button"
                onClick={() => setUvBoxZeroed((z) => !z)}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center rounded px-2 py-1 font-semibold ${
                  uvBoxZeroed
                    ? 'border border-sky-500/40 bg-sky-600/25 text-sky-300'
                    : 'border border-amber-500/40 bg-amber-600/20 text-amber-300'
                }`}
              >
                {uvBoxZeroed ? '0 µV: Chuẩn' : '0 µV: Lệch'}
              </button>
            </div>

            <select
              value={areaM2}
              onChange={(e) => {
                const nextA = Number(e.target.value);
                setAreaM2(nextA);
                if (nextA !== 0.0025) setN1Turns(300);
              }}
              aria-label="Chọn tiết diện cuộn cảm ứng A"
              className="cursor-pointer rounded border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100"
            >
              <option value={0.0025}>Tiết diện A₁ = 0,0025 m²</option>
              <option value={0.0015}>Tiết diện A₂ = 0,0015 m²</option>
              <option value={0.001}>Tiết diện A₃ = 0,0010 m²</option>
            </select>

            <select
              value={n1Turns}
              disabled={areaM2 !== 0.0025}
              onChange={(e) => setN1Turns(Number(e.target.value))}
              aria-label="Chọn số vòng dây N1"
              className="cursor-pointer rounded border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100 disabled:opacity-50"
            >
              <option value={300}>Số vòng N₁ = 300 vòng</option>
              <option value={200}>Số vòng N₁ = 200 vòng</option>
              <option value={100}>Số vòng N₁ = 100 vòng</option>
            </select>

            <select
              value={activeFaultId || ''}
              onChange={(e) => handleSelectFault(e.target.value)}
              aria-label="Chọn sự cố trên bàn lab"
              className="cursor-pointer rounded border border-slate-700 bg-slate-950 px-2 py-1 text-orange-200"
            >
              <option value="">Sự cố: Không có (Bình thường)</option>
              {faultCases.map((fc) => (
                <option key={fc.id} value={fc.id}>
                  {fc.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Vùng 2D HUD bên phải */}
      <aside
        className={`overflow-y-auto border-l border-slate-800 bg-slate-950/95 p-3 lg:col-span-5 lg:h-full ${
          mobilePanel === '3d' ? 'hidden lg:block' : 'block'
        }`}
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/90 p-2.5">
            <div className="text-xs">
              <p className="font-semibold text-slate-100">
                {labMeta.title} • |dI/dt| = {formatComma(physics.dIdt, 4)} A/s
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                A = {formatComma(areaM2, 4)} m² | N₁ = {n1Turns} vòng | T = {formatComma(periodS, 1)} s
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onOpenStudy?.('report')}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1.5 text-[11px] font-semibold text-slate-100 hover:bg-slate-700"
              >
                <FileText className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>Báo cáo &amp; PDF</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenStudy?.('oral')}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-amber-500"
              >
                <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Vấn đáp HUS</span>
              </button>
            </div>
          </div>

          <CassyWaveformHUD
            iMaxA={iMaxA}
            periodS={periodS}
            uAmpMv={physics.uMeasuredMv}
            dcOffsetMv={physics.dcOffsetMv}
            reversedPolarity={circuitCheck.reversed}
            noiseEnabled={noiseEnabled}
            noiseAmplitude={0.014 * (activeFault?.effect?.noiseMultiplier ?? 1)}
            status={circuitCheck.code}
            statusNote={circuitCheck.note}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <AnalogMeterHUD
              label="Chỉ thị biên độ U_B1"
              unit="mV"
              value={physics.uMeasuredMv}
              min={0}
              max={0.6}
              noiseEnabled={noiseEnabled}
              noiseAmplitude={0.008 * (activeFault?.effect?.noiseMultiplier ?? 1)}
              status={circuitCheck.code}
              statusNote={circuitCheck.note}
            />
            <DigitalMeterHUD
              label="Hộp đo µV box (INPUT B)"
              value={physics.uMeasuredMv}
              unit="mV"
              precision={4}
              secondaryLabel="Độ lệch nền DC"
              secondaryValue={formatComma(physics.dcOffsetMv, 3)}
              secondaryUnit="mV"
              noiseEnabled={noiseEnabled}
              noiseAmplitude={0.0025 * (activeFault?.effect?.noiseMultiplier ?? 1)}
              status={circuitCheck.code}
              rangeText="0 – 0,60 mV"
              statusNote={circuitCheck.note}
            />
          </div>

          <div className="grid grid-cols-1 gap-2 rounded-xl border border-slate-800 bg-slate-900/90 p-2.5 text-xs sm:grid-cols-3">
            <label className="space-y-1">
              <span className="flex justify-between text-[11px] text-slate-300">
                <span>Chu kỳ T</span>
                <span className="font-mono text-sky-300">{formatComma(periodS, 1)} s</span>
              </span>
              <input
                type="range"
                min={1.0}
                max={4.0}
                step={0.5}
                value={periodS}
                onChange={(e) => setPeriodS(Number(e.target.value))}
                className="w-full cursor-pointer accent-sky-500"
              />
            </label>
            <label className="space-y-1">
              <span className="flex justify-between text-[11px] text-slate-300">
                <span>Lệch tâm ống</span>
                <span className="font-mono text-sky-300">{coilOffsetCm} cm</span>
              </span>
              <input
                type="range"
                min={-18}
                max={18}
                step={1}
                value={coilOffsetCm}
                onChange={(e) => setCoilOffsetCm(Number(e.target.value))}
                className="w-full cursor-pointer accent-sky-500"
              />
            </label>
            <label className="space-y-1">
              <span className="flex justify-between text-[11px] text-slate-300">
                <span>Góc nghiêng N₁</span>
                <span className="font-mono text-sky-300">{coilTiltDeg}°</span>
              </span>
              <input
                type="range"
                min={0}
                max={90}
                step={5}
                value={coilTiltDeg}
                onChange={(e) => setCoilTiltDeg(Number(e.target.value))}
                className="w-full cursor-pointer accent-sky-500"
              />
            </label>
          </div>

          {/* Tiện ích dán & đối chiếu nhanh chuỗi số liệu từ app CASSY Lab trên máy tính */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/90">
            <button
              type="button"
              onClick={() => setCassyCompareOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs font-semibold text-slate-100 hover:bg-slate-800/60"
            >
              <span className="flex items-center gap-1.5">
                <ClipboardPaste className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Đối chiếu số liệu từ app CASSY Lab (không sửa bảng gốc)</span>
              </span>
              {cassyCompareOpen ? (
                <ChevronUp className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              )}
            </button>

            {cassyCompareOpen && (
              <div className="space-y-2 border-t border-slate-800 p-3 text-xs">
                <p className="text-[11px] text-slate-300">
                  Dán các dòng từ CASSY Lab theo định dạng <code>dI/dt  U(mV)</code> (hoặc <code>I_max  dI/dt  U</code>) để đối chiếu độ dốc với Bảng 4 khóa cứng (<i>a</i><sub>tn3</sub> = 0,2503 mV/(A/s), <i>R</i>² = 0,9982).
                </p>
                <textarea
                  rows={4}
                  value={cassyRawText}
                  onChange={(e) => setCassyRawText(e.target.value)}
                  placeholder="Ví dụ:&#10;0,196  0,0490&#10;0,395  0,0988"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 font-mono text-[11px] text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCassyRawText(SAMPLE_CASSY_PASTE)}
                    className="cursor-pointer rounded bg-emerald-600/25 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/35"
                  >
                    Nạp mẫu CASSY Bảng 4
                  </button>
                  <button
                    type="button"
                    onClick={() => setCassyRawText('')}
                    className="cursor-pointer rounded bg-slate-800 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-slate-700"
                  >
                    Xóa ô dán
                  </button>
                </div>

                {cassyParsed.length > 0 && (
                  <div className="space-y-1.5 rounded-lg border border-slate-800 bg-slate-950 p-2 text-[11px]">
                    <div className="font-mono text-sky-300">
                      Đã nhận {cassyParsed.length} điểm
                      {cassyRegression
                        ? ` | Độ dốc CASSY = ${formatComma(cassyRegression.slope, 4)} mV/(A/s) | R² = ${formatComma(cassyRegression.r2, 4)} | Lệch so với Bảng 4 gốc: ${formatComma(
                            (Math.abs(cassyRegression.slope - refRes.slope3dIdt.slopeExp) /
                              refRes.slope3dIdt.slopeExp) *
                              100,
                            2
                          )}%`
                        : ''}
                    </div>
                    <div className="max-h-28 overflow-auto">
                      <table className="w-full text-left font-mono text-[10.5px]">
                        <thead className="text-slate-400">
                          <tr>
                            <th className="py-0.5">#</th>
                            <th className="py-0.5">dI/dt</th>
                            <th className="py-0.5">U CASSY</th>
                            <th className="py-0.5">U gốc Bảng 4</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/70">
                          {cassyParsed.map((row, idx) => (
                            <tr key={row.idx}>
                              <td className="py-0.5 text-slate-400">{row.idx}</td>
                              <td className="py-0.5">{formatComma(row.dIdt, 3)}</td>
                              <td className="py-0.5 text-emerald-300">{formatComma(row.uCassy, 4)}</td>
                              <td className="py-0.5 text-slate-300">
                                {table4dIdt[idx] ? formatComma(table4dIdt[idx].U_mV, 4) : '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Chuyển tab Số liệu gốc khóa cứng / Tự đo 3D */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900 p-1.5">
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setHudDataTab('locked')}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  hudDataTab === 'locked' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                Số liệu gốc khóa cứng (PDF)
              </button>
              <button
                type="button"
                onClick={() => setHudDataTab('practice')}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  hudDataTab === 'practice' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                Tự đo trên 3D ({practiceRows.length})
              </button>
            </div>

            {hudDataTab === 'locked' && (
              <div className="flex gap-1 text-[11px]">
                <button
                  type="button"
                  onClick={() => setLockedTableTab('t2')}
                  className={`cursor-pointer rounded px-2 py-1 font-medium ${
                    lockedTableTab === 't2' ? 'border border-sky-500/40 bg-sky-500/20 text-sky-300' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Bảng 2: U(A)
                </button>
                <button
                  type="button"
                  onClick={() => setLockedTableTab('t3')}
                  className={`cursor-pointer rounded px-2 py-1 font-medium ${
                    lockedTableTab === 't3' ? 'border border-sky-500/40 bg-sky-500/20 text-sky-300' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Bảng 3: U(N₁)
                </button>
                <button
                  type="button"
                  onClick={() => setLockedTableTab('t4')}
                  className={`cursor-pointer rounded px-2 py-1 font-medium ${
                    lockedTableTab === 't4' ? 'border border-amber-500/40 bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Bảng 4: U(dI/dt)
                </button>
              </div>
            )}
          </div>

          {hudDataTab === 'locked' ? (
            lockedTableTab === 't2' ? (
              <>
                <DataTable
                  title="Bảng 2 — U theo tiết diện A (Khóa cứng từ Bài 2_THVL2.pdf)"
                  columns={[
                    { key: 'A_m2', label: 'A', unit: 'm²', raw: true },
                    { key: 'u1', label: 'Lần 1', unit: 'mV', raw: true },
                    { key: 'u2', label: 'Lần 2', unit: 'mV', raw: true },
                    { key: 'u3', label: 'Lần 3', unit: 'mV', raw: true },
                    { key: 'uMean', label: 'U_tb', unit: 'mV', raw: false },
                  ]}
                  rows={table2Area}
                  summaryText={`a_tn1 = (${formatComma(refRes.slope1Area.slopeExp, 1)} ± ${formatComma(refRes.slope1Area.slopeStd, 1)}) mV/m² | R² = ${formatComma(refRes.slope1Area.rSquared, 4)} | Lý thuyết (dI/dt=1,0000): ${formatComma(refRes.slope1Area.slopeTheoryStandard, 2)} (lệch ${formatComma(refRes.slope1Area.deviationPctStandard, 2)}%)`}
                />
                <ExperimentChart
                  title="Đồ thị 1: U_tb theo tiết diện A"
                  data={table2Area}
                  xKey="A_m2"
                  yKey="uMean"
                  xLabel="Tiết diện A (m²)"
                  yLabel="U_tb (mV)"
                  seriesName="Số liệu đo gốc U_tb"
                  xDomain={[0.0005, 0.003]}
                  xTicks={[0.0005, 0.001, 0.0015, 0.002, 0.0025, 0.003]}
                  xAllowDecimals={true}
                  xTickDecimals={4}
                  yDomain={[0, 0.3]}
                  yTicks={[0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]}
                  yTickDecimals={2}
                  connectPoints={false}
                  showTrendline={true}
                  showLegend={true}
                  decimalComma={true}
                />
              </>
            ) : lockedTableTab === 't3' ? (
              <>
                <DataTable
                  title="Bảng 3 — U theo số vòng N₁ (Đã chuẩn hóa trục 300; 200; 100 vòng)"
                  columns={[
                    { key: 'N1', label: 'N₁', unit: 'vòng', raw: true },
                    { key: 'u1', label: 'Lần 1', unit: 'mV', raw: true },
                    { key: 'u2', label: 'Lần 2', unit: 'mV', raw: true },
                    { key: 'u3', label: 'Lần 3', unit: 'mV', raw: true },
                    { key: 'uMean', label: 'U_tb', unit: 'mV', raw: false },
                  ]}
                  rows={table3Turns}
                  summaryText={`a_tn2 = (0,000821 ± 0,000006) mV/vòng | R² = 0,99995 | Lý thuyết (dI/dt=1,0000): 0,0009195 (lệch 10,69%). Ghi chú: Excel ghi ô N1=100 lần 2 là 0,08395 mV.`}
                />
                <ExperimentChart
                  title="Đồ thị 2: U_tb theo số vòng dây N₁"
                  data={table3Turns}
                  xKey="N1"
                  yKey="uMean"
                  xLabel="Số vòng N₁ (vòng)"
                  yLabel="U_tb (mV)"
                  seriesName="Số liệu đo gốc U_tb"
                  xDomain={[50, 350]}
                  xTicks={[50, 100, 150, 200, 250, 300, 350]}
                  xAllowDecimals={false}
                  yDomain={[0, 0.3]}
                  yTicks={[0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]}
                  yTickDecimals={2}
                  connectPoints={false}
                  showTrendline={true}
                  showLegend={true}
                  decimalComma={true}
                />
              </>
            ) : (
              <>
                <DataTable
                  title="Bảng 4 — U và dI/dt theo I_max (Khóa cứng từ Bài 2_THVL2.pdf)"
                  columns={[
                    { key: 'iMaxA', label: 'I_max', unit: 'A', raw: true },
                    { key: 'dIdt', label: 'dI/dt', unit: 'A/s', raw: true },
                    { key: 'U_mV', label: 'U', unit: 'mV', raw: true },
                  ]}
                  rows={table4dIdt}
                  summaryText={`a_tn3 = (0,250 ± 0,004) mV/(A/s) [1σ] / ±0,009 [95%] | R² = 0,9982 | Lý thuyết: 0,2758 mV/(A/s) (lệch 9,25%; nếu hiệu chỉnh solenoid hữu hạn còn 5,45%)`}
                />
                <ExperimentChart
                  title="Đồ thị 3: U theo tốc độ biến thiên dI/dt"
                  data={table4dIdt}
                  xKey="dIdt"
                  yKey="U_mV"
                  xLabel="Tốc độ biến thiên dI/dt (A/s)"
                  yLabel="U (mV)"
                  seriesName="Số liệu đo gốc U"
                  xDomain={[0, 2.2]}
                  xTicks={[0, 0.4, 0.8, 1.2, 1.6, 2.0, 2.2]}
                  xAllowDecimals={true}
                  xTickDecimals={1}
                  yDomain={[0, 0.6]}
                  yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]}
                  yTickDecimals={2}
                  connectPoints={false}
                  showTrendline={true}
                  showLegend={true}
                  decimalComma={true}
                />
              </>
            )
          ) : (
            <>
              <DataTable
                title="Bảng tự ghi điểm đo từ mô phỏng 3D"
                columns={[
                  { key: 'areaM2', label: 'A', unit: 'm²', raw: true },
                  { key: 'n1Turns', label: 'N₁', unit: 'vòng', raw: true },
                  { key: 'iMaxA', label: 'I_max', unit: 'A', raw: true },
                  { key: 'dIdt', label: 'dI/dt', unit: 'A/s', raw: false },
                  { key: 'U_mV', label: 'U đo', unit: 'mV', raw: true },
                ]}
                rows={practiceRows}
                recordButtonLabel="Ghi điểm đo 3D"
                onRecordRow={handleRecordPractice}
                onDeleteRow={(id) => setPracticeRows((prev) => prev.filter((r) => r.id !== id))}
                onClearRows={() => setPracticeRows([])}
              />
              <ExperimentChart
                title="Đồ thị tự đo U theo dI/dt"
                data={practiceRows}
                xKey="dIdt"
                yKey="U_mV"
                xLabel="dI/dt (A/s)"
                yLabel="U (mV)"
                seriesName="Điểm tự đo 3D"
                showTrendline={true}
                decimalComma={true}
              />
            </>
          )}

          <button
            type="button"
            onClick={() => onOpenStudy?.('eight')}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            <BookOpenCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>Mở đủ 8 hạng mục chuẩn, Báo cáo TNR 16 &amp; Tải PDF Bài 2</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
