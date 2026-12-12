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
  FileText,
  MessageSquareQuote,
  Power,
  Radio,
  RotateCcw,
  Sliders,
  Tag,
} from 'lucide-react';
import lab01SimFallback from '../../specs/lab_01_sim.json';
import LabBench from '../components/shared3d/LabBench.jsx';
import TerminalNode from '../components/shared3d/TerminalNode.jsx';
import Wire3D from '../components/shared3d/Wire3D.jsx';
import SliderRail3D from '../components/shared3d/SliderRail3D.jsx';
import RotaryKnob3D from '../components/shared3d/RotaryKnob3D.jsx';
import AnalogMeterHUD from '../components/hud/AnalogMeterHUD.jsx';
import DigitalMeterHUD from '../components/hud/DigitalMeterHUD.jsx';
import DataTable from '../components/hud/DataTable.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

const BASE_WIRE_PAIRS = [
  ['uhf_out_a', 'dipole_in_a'],
  ['uhf_out_b', 'dipole_in_b'],
  ['dipole_out_a', 'lecher_in_a'],
  ['dipole_out_b', 'lecher_in_b'],
];

function hasWireBetween(wires, a, b) {
  return wires.some((w) => (w.from === a && w.to === b) || (w.from === b && w.to === a));
}

function formatComma(num, decimals = 2) {
  return Number(num).toFixed(decimals).replace('.', ',');
}

function buildStandardWires(spec, terminationMode) {
  const std = spec.wiring.standardConnections || [];
  return std
    .filter((conn) => {
      if (!conn.optionalForModes) return true;
      return !conn.optionalForModes.includes(terminationMode);
    })
    .map((conn) => ({ ...conn }));
}

function buildAvoidZones(spec) {
  const devices = spec.apparatus.devices || [];
  const baseZones = devices
    .filter((d) => d.id !== 'lecher_rails' && d.id !== 'current_probe' && d.id !== 'voltage_probe')
    .map((d) => d.avoidZone)
    .filter(Boolean);

  // Vùng tránh thêm cho adapter nguồn đen và các đế trụ đỡ
  return [
    ...baseZones,
    { min: [-2.78, 0, -1.02], max: [-2.32, 0.2, -0.68] },
    { min: [-1.2, 0, -0.22], max: [-0.96, 0.48, 0.22] },
    { min: [0.23, 0, -0.22], max: [0.47, 0.48, 0.22] },
    { min: [1.66, 0, -0.22], max: [1.9, 0.48, 0.22] },
  ];
}

/**
 * Dây nguồn 3D cong rủ tự nhiên không xuyên bàn/tường/trụ.
 */
function PowerCord3D({ points, radius = 0.014, color = '#18181b' }) {
  const geometry = useMemo(() => {
    const vectors = points.map((p) => new THREE.Vector3(...p));
    const curve = new THREE.CatmullRomCurve3(vectors, false, 'catmullrom', 0.45);
    return new THREE.TubeGeometry(curve, 40, radius, 12, false);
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
 * Đế trụ tròn trắng/xám có trụ thép đứng và núm vặn hãm màu đen đặc trưng của bàn lab HUS.
 */
function RoundStandBase({
  position = [0, 0, 0],
  standHeight = 0.44,
  baseRadius = 0.16,
  knobSide = 1,
}) {
  return (
    <group position={position}>
      {/* Đế trụ tròn trắng/xám */}
      <mesh position={[0, 0.025, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[baseRadius * 0.92, baseRadius, 0.05, 28]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.42} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.055, 0]} castShadow>
        <cylinderGeometry args={[0.048, 0.062, 0.032, 20]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.45} />
      </mesh>

      {/* Trụ kim loại đứng */}
      <mesh position={[0, standHeight / 2 + 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.016, 0.016, standHeight, 16]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.82} />
      </mesh>

      {/* Vòng kẹp + núm vặn hãm màu đen */}
      <mesh position={[0, 0.16, 0]} castShadow>
        <cylinderGeometry args={[0.026, 0.026, 0.045, 16]} />
        <meshStandardMaterial color="#64748b" roughness={0.4} metalness={0.55} />
      </mesh>
      <group position={[0, 0.16, knobSide * 0.042]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.035, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, knobSide * 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.024, 16]} />
          <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.15} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Hiển thị đường phân bố biên độ sóng dừng / sóng chạy dọc theo hai thanh Lecher trong 3D.
 */
function StandingWaveEnvelope({
  active,
  effectiveMode,
  lambdaCm,
  railLengthCm,
  alpha,
  signalScale,
}) {
  const points = useMemo(() => {
    const segs = 56;
    const arr = [];
    for (let i = 0; i <= segs; i += 1) {
      const s = (i / segs) * railLengthCm;
      const xWorld = -1.15 + (s / railLengthCm) * 3.0;
      const xFromEnd = railLengthCm - s;
      const atten = Math.exp(-alpha * s);
      let env = 0;
      if (active && signalScale > 0.05) {
        if (effectiveMode === 'matched') {
          env = 0.68 * atten;
        } else if (effectiveMode === 'open') {
          env = atten * Math.abs(Math.sin((2 * Math.PI * xFromEnd) / lambdaCm));
        } else {
          env = atten * Math.abs(Math.cos((2 * Math.PI * xFromEnd) / lambdaCm));
        }
      }
      arr.push({ xWorld, h: env * signalScale * 0.14 });
    }
    return arr;
  }, [active, effectiveMode, lambdaCm, railLengthCm, alpha, signalScale]);

  if (!active || signalScale <= 0.05) return null;

  return (
    <group position={[0, 0.49, 0]}>
      {points.map((pt, idx) => (
        <mesh key={idx} position={[pt.xWorld, pt.h / 2 + 0.01, 0]}>
          <boxGeometry args={[0.024, Math.max(0.008, pt.h), 0.01]} />
          <meshBasicMaterial
            color={effectiveMode === 'matched' ? '#34d399' : '#38bdf8'}
            transparent
            opacity={0.42}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Mô phỏng 3D Lai + 2D HUD cho Bài 1: Sóng dừng trên dây Lecher (THVLDC2 - HUS).
 */
export default function Lab01({
  labMeta,
  labSpec,
  mobilePanel = '3d',
  onOpenStudy,
  onLabContextChange,
}) {
  const spec = labSpec || lab01SimFallback;
  const { constants } = spec.physicsModel;
  const railLengthCm = constants.railLengthCm || 88.2;
  const cameraPresets = spec.meta.cameraPresets || [];
  const terminals = useMemo(
    () =>
      (spec.apparatus.terminals || []).map((t) => ({
        ...t,
        position: [t.position[0], 0.48, t.position[2]],
      })),
    [spec.apparatus.terminals]
  );
  const faultCases = spec.wiring.faultCases || [];

  // Trạng thái thiết bị & điều khiển
  const [power220V, setPower220V] = useState(true);
  const [cwMode, setCwMode] = useState(true);
  const [powerWatt, setPowerWatt] = useState(2.4);
  const [freqMHz, setFreqMHz] = useState(constants.freqMHzDefault || 433.92);
  const [terminationMode, setTerminationMode] = useState('short'); // 'short' | 'open' | 'matched'
  const [activeProbe, setActiveProbe] = useState('current'); // 'current' | 'voltage'
  const [sCm, setSCm] = useState(7.0);

  // Thông số tư thế đầu dò
  const [coilAngleDeg, setCoilAngleDeg] = useState(90);
  const [coilGapMm, setCoilGapMm] = useState(6);
  const [contactQuality, setContactQuality] = useState(1.0);

  // Trạng thái dây nối & thao tác 3D
  const [wires, setWires] = useState(() => buildStandardWires(spec, 'short'));
  const [selectedTerminal, setSelectedTerminal] = useState(null);
  const [selectedWireId, setSelectedWireId] = useState(null);
  const [showTerminalLabels, setShowTerminalLabels] = useState(true);
  const [activePreset, setActivePreset] = useState(cameraPresets[0] || null);
  const [isDraggingControl, setIsDraggingControl] = useState(false);

  // Trạng thái nhiễu, sự cố & bảng số liệu HUD
  const [noiseEnabled, setNoiseEnabled] = useState(false);
  const [activeFaultId, setActiveFaultId] = useState(null);
  const [hudDataTab, setHudDataTab] = useState('locked'); // 'locked' | 'practice'
  const [lockedDatasetKey, setLockedDatasetKey] = useState('short'); // 'short' | 'open'
  const [practiceRows, setPracticeRows] = useState([]);

  const terminalMap = useMemo(() => {
    const map = {};
    terminals.forEach((t) => {
      map[t.terminalId] = t;
    });
    return map;
  }, [terminals]);

  const avoidZones = useMemo(() => buildAvoidZones(spec), [spec]);

  const activeFault = useMemo(
    () => faultCases.find((f) => f.id === activeFaultId) || null,
    [faultCases, activeFaultId]
  );

  // Kiểm tra trạng thái dây cắm và mạch đo
  const circuitCheck = useMemo(() => {
    const crossedPairs =
      hasWireBetween(wires, 'uhf_out_a', 'dipole_in_b') ||
      hasWireBetween(wires, 'uhf_out_b', 'dipole_in_a') ||
      hasWireBetween(wires, 'dipole_out_a', 'lecher_in_b') ||
      hasWireBetween(wires, 'dipole_out_b', 'lecher_in_a') ||
      hasWireBetween(wires, 'lecher_end_a', 'short_bridge_b') ||
      hasWireBetween(wires, 'lecher_end_b', 'short_bridge_a');

    const baseComplete = BASE_WIRE_PAIRS.every(([a, b]) => hasWireBetween(wires, a, b));
    const hasShortBridge =
      hasWireBetween(wires, 'lecher_end_a', 'short_bridge_a') &&
      hasWireBetween(wires, 'lecher_end_b', 'short_bridge_b');
    const hasMatchedLoad =
      hasWireBetween(wires, 'lecher_end_a', 'load_z0_a') &&
      hasWireBetween(wires, 'lecher_end_b', 'load_z0_b');

    if (!power220V) {
      return { code: 'no-signal', note: 'Nguồn 220 V của máy phát UHF đang tắt.', ready: false };
    }
    if (crossedPairs) {
      return {
        code: 'reversed',
        note: 'Phát hiện cắm chéo hai nhánh A/B ở chốt 4 mm hoặc đầu cuối!',
        ready: false,
      };
    }
    if (!baseComplete) {
      return {
        code: 'no-signal',
        note: 'Mạch ghép UHF -> Dipole -> dây Lecher đang hở dây.',
        ready: false,
      };
    }
    if (!cwMode) {
      return {
        code: 'fault',
        note: 'Máy phát UHF chưa chuyển sang chế độ sóng liên tục (CW).',
        ready: false,
      };
    }
    if (powerWatt <= 0.05) {
      return {
        code: 'no-signal',
        note: 'Công suất phát UHF đang ở mức 0 W.',
        ready: false,
      };
    }
    if (terminationMode === 'short' && !hasShortBridge) {
      return {
        code: 'fault',
        note: 'Đang chọn chế độ đoản mạch nhưng chưa cắm đủ 2 cầu nối chập đầu cuối.',
        ready: true,
        effectiveTerm: 'open',
      };
    }
    if (terminationMode === 'open' && hasShortBridge) {
      return {
        code: 'fault',
        note: 'Đang chọn hở mạch nhưng quên tháo cầu nối đoản mạch đầu cuối.',
        ready: true,
        effectiveTerm: 'short',
      };
    }
    if (terminationMode === 'matched' && !hasMatchedLoad && activeFaultId !== 'matched_load_connected') {
      return {
        code: 'fault',
        note: 'Đang chọn phối hợp trở kháng R = Z0 nhưng chưa nối đầu điện trở Z0.',
        ready: true,
        effectiveTerm: 'open',
      };
    }
    if (activeFault) {
      return {
        code: 'fault',
        note: activeFault.label,
        ready: true,
        effectiveTerm: activeFault.effect?.forceTermination || terminationMode,
      };
    }
    return {
      code: 'ok',
      note: 'Mạch chuẩn xác. Kéo đầu dò dọc thước 0–88,2 cm để tìm vùng tắt đèn.',
      ready: true,
      effectiveTerm: terminationMode,
    };
  }, [
    wires,
    power220V,
    cwMode,
    powerWatt,
    terminationMode,
    activeFault,
    activeFaultId,
  ]);

  // Tính toán mô hình vật lý sóng dừng tại tọa độ sCm
  const physics = useMemo(() => {
    const vWave = constants.c / Math.sqrt(constants.epsEffAirLab || 1.102);
    const lambdaCm = (vWave / (freqMHz * 1e6)) * 100;
    const lambdaTheoryCm = (constants.c / (freqMHz * 1e6)) * 100;

    if (!circuitCheck.ready && circuitCheck.code !== 'reversed') {
      return {
        lambdaCm,
        lambdaTheoryCm,
        rawAmp: 0,
        lampBrightness: 0,
        meterValue: 0,
        isDarkZone: true,
        effectiveMode: terminationMode,
      };
    }

    const effectiveMode = circuitCheck.effectiveTerm || terminationMode;
    const shift = activeFault?.effect?.zeroShiftCm || 0;
    const sEff = Math.min(railLengthCm, Math.max(0, sCm + shift));
    const xFromEndCm = railLengthCm - sEff;
    const atten = Math.exp(-(constants.attenuationAlphaPerCm || 0.0022) * sEff);
    const kTerm = (2 * Math.PI * xFromEndCm) / lambdaCm;

    let waveFactor = 0;
    if (effectiveMode === 'matched') {
      waveFactor = 0.68 * atten;
    } else if (effectiveMode === 'open') {
      waveFactor =
        activeProbe === 'current'
          ? atten * Math.abs(Math.sin(kTerm))
          : atten * Math.abs(Math.cos(kTerm));
    } else {
      waveFactor =
        activeProbe === 'current'
          ? atten * Math.abs(Math.cos(kTerm))
          : atten * Math.abs(Math.sin(kTerm));
    }

    const powerFactor = Math.min(1.15, Math.max(0, powerWatt / 2.4));
    const probeFactor =
      activeProbe === 'current'
        ? Math.abs(Math.sin((coilAngleDeg * Math.PI) / 180)) * Math.exp(-0.04 * coilGapMm)
        : contactQuality;

    const faultMult = activeFault?.effect?.signalMultiplier ?? 1;
    const reverseMult = circuitCheck.code === 'reversed' ? 0.35 : 1;

    const rawAmp = Math.min(1, Math.max(0, waveFactor * powerFactor * probeFactor * faultMult * reverseMult));
    const threshold = constants.lampThresholdNormalized || 0.32;
    const lampBrightness =
      rawAmp <= threshold ? 0 : Math.min(1, (rawAmp - threshold) / (1 - threshold));

    return {
      lambdaCm,
      lambdaTheoryCm,
      rawAmp,
      lampBrightness,
      meterValue: circuitCheck.code === 'reversed' ? -rawAmp * 4 : rawAmp * 10,
      isDarkZone: rawAmp <= threshold,
      effectiveMode,
    };
  }, [
    constants,
    freqMHz,
    circuitCheck,
    terminationMode,
    activeFault,
    railLengthCm,
    sCm,
    activeProbe,
    powerWatt,
    coilAngleDeg,
    coilGapMm,
    contactQuality,
  ]);

  // Đồng bộ ngữ cảnh sang OralExamTrainer khi người dùng mở hỏi đáp
  useEffect(() => {
    if (!onLabContextChange) return;
    onLabContextChange({
      terminationMode,
      activeProbe,
      sCm,
      freqMHz,
      activeFault: activeFault ? { id: activeFault.id, label: activeFault.label } : null,
      circuitStatus: circuitCheck,
      lampBrightness: physics.lampBrightness,
      isDarkZone: physics.isDarkZone,
    });
  }, [
    onLabContextChange,
    terminationMode,
    activeProbe,
    sCm,
    freqMHz,
    activeFault,
    circuitCheck,
    physics.lampBrightness,
    physics.isDarkZone,
  ]);

  const handleTerminationModeChange = (mode) => {
    setTerminationMode(mode);
    setLockedDatasetKey(mode === 'open' ? 'open' : 'short');
    setWires((prev) => {
      const baseOnly = prev.filter(
        (w) => !w.from.startsWith('lecher_end') && !w.to.startsWith('lecher_end')
      );
      if (mode === 'short') {
        return [
          ...baseOnly,
          ...buildStandardWires(spec, 'short').filter((w) => w.from.startsWith('lecher_end')),
        ];
      }
      if (mode === 'matched') {
        return [
          ...baseOnly,
          {
            id: 'w_load_a',
            from: 'lecher_end_a',
            to: 'load_z0_a',
            color: '#10b981',
            role: 'Nối đầu cuối thanh A vào điện trở phối hợp Z0',
          },
          {
            id: 'w_load_b',
            from: 'lecher_end_b',
            to: 'load_z0_b',
            color: '#10b981',
            role: 'Nối đầu cuối thanh B vào điện trở phối hợp Z0',
          },
        ];
      }
      return baseOnly;
    });
  };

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
          color: fromT?.color || '#38bdf8',
          role: `Dây nối ${fromT?.label || selectedTerminal} → ${toT?.label || tid}`,
        },
      ]);
    }
    setSelectedTerminal(null);
  };

  const handleRemoveWire = (wireId) => {
    setWires((prev) => prev.filter((w) => w.id !== wireId));
    if (selectedWireId === wireId) setSelectedWireId(null);
  };

  const handleConnectStandard = () => {
    setActiveFaultId(null);
    setPower220V(true);
    setCwMode(true);
    setPowerWatt(2.4);
    setCoilAngleDeg(90);
    setCoilGapMm(6);
    setContactQuality(1.0);
    if (terminationMode === 'matched') {
      handleTerminationModeChange('matched');
    } else {
      setWires(buildStandardWires(spec, terminationMode));
    }
  };

  const handleCycleFault = () => {
    if (!faultCases.length) return;
    if (!activeFaultId) {
      setActiveFaultId(faultCases[0].id);
      return;
    }
    const idx = faultCases.findIndex((f) => f.id === activeFaultId);
    if (idx === -1 || idx === faultCases.length - 1) {
      setActiveFaultId(null);
    } else {
      setActiveFaultId(faultCases[idx + 1].id);
    }
  };

  const handleSelectFault = (faultId) => {
    setActiveFaultId(faultId || null);
    if (faultId === 'coil_parallel_orientation') {
      setActiveProbe('current');
      setCoilAngleDeg(0);
    } else if (faultId === 'loose_4mm_connector') {
      setContactQuality(0.35);
    } else {
      setCoilAngleDeg(90);
      setContactQuality(1.0);
    }
  };

  const handleRecordPractice = () => {
    setPracticeRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        N: prev.length + 1,
        modeLabel:
          terminationMode === 'short'
            ? 'Đoản mạch'
            : terminationMode === 'open'
            ? 'Hở mạch'
            : 'Điện trở Z0',
        probeLabel: activeProbe === 'current' ? 'Đầu dò dòng' : 'Đầu dò áp',
        s_cm: Number(sCm.toFixed(2)),
        amp_norm: Number(physics.rawAmp.toFixed(3)),
        lampState: physics.isDarkZone ? 'Vùng tối (gần nút)' : 'Đèn sáng',
      },
    ]);
  };

  // Dữ liệu bảng gốc khóa cứng từ spec
  const lockedRows = useMemo(() => {
    const raw =
      lockedDatasetKey === 'open'
        ? spec.dataProcessing.lockedRawDatasets.openCircuitTable3
        : spec.dataProcessing.lockedRawDatasets.shortCircuitTable2;

    return raw.map((row) => ({
      ...row,
      halfDarkWidth_cm: Number((Math.abs(row.S2_cm - row.S1_cm) / 2).toFixed(2)),
    }));
  }, [spec, lockedDatasetKey]);

  const refResult =
    lockedDatasetKey === 'open'
      ? spec.dataProcessing.referenceResults.openCircuit6Pts
      : spec.dataProcessing.referenceResults.shortCircuit6Pts;

  const refResult5 =
    lockedDatasetKey === 'open'
      ? spec.dataProcessing.referenceResults.openCircuit5Pts
      : spec.dataProcessing.referenceResults.shortCircuit5Pts;

  const probeWorldX = -1.15 + (sCm / railLengthCm) * 3.0;
  const noiseMult = activeFault?.effect?.noiseMultiplier ?? 1;

  // Tọa độ dây nguồn tường -> adapter đen -> hộp máy phát trắng nhạt
  const wallToAdapterPoints = useMemo(
    () => [
      [-2.35, 0.72, -2.14],
      [-2.38, 0.62, -1.78],
      [-2.48, 0.16, -1.32],
      [-2.55, 0.085, -0.97],
    ],
    []
  );
  const adapterToGenPoints = useMemo(
    () => [
      [-2.52, 0.095, -0.73],
      [-2.48, 0.045, -0.52],
      [-2.44, 0.24, -0.35],
      [-2.4, 0.42, -0.25],
    ],
    []
  );

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12 lg:overflow-hidden">
      {/* Vùng 3D Procedural Lai */}
      <section
        className={`relative min-h-[440px] bg-slate-950 lg:col-span-7 lg:h-full ${
          mobilePanel === 'hud' ? 'hidden lg:block' : 'block'
        }`}
      >
        <Canvas shadows camera={{ position: [-0.85, 1.55, 3.35], fov: 44 }}>
          <LabBench
            width={8.6}
            depth={4.6}
            controlsEnabled={!isDraggingControl}
            activePreset={activePreset}
            onPresetSettled={() => {}}
          >
            {/* 0. Tường phòng lab phía sau & ổ cắm điện 220 V */}
            <group position={[0, 1.35, -2.28]}>
              <mesh receiveShadow>
                <boxGeometry args={[12, 3.4, 0.12]} />
                <meshStandardMaterial color="#1e293b" roughness={0.92} />
              </mesh>
              {/* Mặt ổ cắm âm tường màu trắng */}
              <group position={[-2.35, -0.63, 0.075]}>
                <mesh castShadow>
                  <boxGeometry args={[0.24, 0.24, 0.03]} />
                  <meshStandardMaterial color="#f1f5f9" roughness={0.45} />
                </mesh>
                <mesh position={[0, 0, 0.02]}>
                  <cylinderGeometry args={[0.042, 0.042, 0.02, 20]} rotation={[Math.PI / 2, 0, 0]} />
                  <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
                </mesh>
                {/* Đầu phích cắm đen vào ổ điện */}
                <mesh position={[0, 0, 0.045]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <cylinderGeometry args={[0.032, 0.035, 0.05, 16]} />
                  <meshStandardMaterial color="#18181b" roughness={0.5} />
                </mesh>
              </group>
            </group>

            {/* 1. Cục nguồn / Adapter màu đen trên mặt bàn + dây nguồn cắm ổ tường */}
            <group position={[-2.55, 0.075, -0.85]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.36, 0.15, 0.24]} />
                <meshStandardMaterial color="#18181b" roughness={0.48} metalness={0.18} />
              </mesh>
              {/* Đèn LED nhỏ trên adapter */}
              <mesh position={[0.11, 0.078, 0.06]}>
                <sphereGeometry args={[0.012, 12, 12]} />
                <meshStandardMaterial
                  color={power220V ? '#22c55e' : '#3f3f46'}
                  emissive={power220V ? '#22c55e' : '#000000'}
                  emissiveIntensity={power220V ? 1.2 : 0}
                />
              </mesh>
            </group>

            <PowerCord3D points={wallToAdapterPoints} radius={0.013} color="#18181b" />
            <PowerCord3D points={adapterToGenPoints} radius={0.011} color="#18181b" />

            {/* 2. Đế trụ tròn trắng/xám có núm vặn đen + Hộp máy phát UHF màu trắng nhạt */}
            <RoundStandBase position={[-2.35, 0, 0]} standHeight={0.32} baseRadius={0.21} knobSide={1} />
            <group position={[-2.35, 0.48, 0]}>
              {/* Thân hộp máy phát màu trắng nhạt */}
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.78, 0.36, 0.54]} />
                <meshStandardMaterial color="#eef2f6" roughness={0.38} metalness={0.08} />
              </mesh>
              {/* Khung mặt điều khiển trước */}
              <mesh position={[0, 0, 0.275]}>
                <boxGeometry args={[0.68, 0.28, 0.015]} />
                <meshStandardMaterial color="#cbd5e1" roughness={0.45} />
              </mesh>
              {/* Đèn báo nguồn 220V & chế độ CW */}
              <mesh position={[-0.24, 0.08, 0.286]}>
                <sphereGeometry args={[0.018, 14, 14]} />
                <meshStandardMaterial
                  color={power220V ? '#22c55e' : '#475569'}
                  emissive={power220V ? '#22c55e' : '#000000'}
                  emissiveIntensity={power220V ? 1.2 : 0}
                />
              </mesh>
              <mesh position={[-0.16, 0.08, 0.286]}>
                <sphereGeometry args={[0.018, 14, 14]} />
                <meshStandardMaterial
                  color={power220V && cwMode ? '#0ea5e9' : '#475569'}
                  emissive={power220V && cwMode ? '#0ea5e9' : '#000000'}
                  emissiveIntensity={power220V && cwMode ? 1.1 : 0}
                />
              </mesh>
              <Html
                position={[0, 0.28, 0]}
                center
                distanceFactor={5.8}
                zIndexRange={[20, 0]}
                style={{ pointerEvents: 'none' }}
              >
                <div className="whitespace-nowrap rounded border border-slate-700 bg-slate-950/90 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
                  Máy phát UHF {formatComma(freqMHz, 2)} MHz
                </div>
              </Html>
            </group>

            {/* Hai núm xoay chỉnh công suất & tần số trên nóc hộp máy phát */}
            <RotaryKnob3D
              position={[-2.5, 0.66, 0.06]}
              min={0}
              max={3}
              step={0.1}
              value={powerWatt}
              unit="W"
              label="Công suất phát"
              color="#1e293b"
              onChange={setPowerWatt}
              onDragStateChange={setIsDraggingControl}
            />
            <RotaryKnob3D
              position={[-2.18, 0.66, 0.06]}
              min={430}
              max={440}
              step={0.05}
              value={freqMHz}
              unit="MHz"
              label="Tần số UHF"
              color="#1e293b"
              onChange={(v) => setFreqMHz(Number(v.toFixed(2)))}
              onDragStateChange={setIsDraggingControl}
            />

            {/* 3. Vòng dipole phát đặt trên đế trụ tròn trắng/xám có vít vặn đen */}
            <RoundStandBase position={[-1.52, 0, 0]} standHeight={0.41} baseRadius={0.14} knobSide={1} />
            <group position={[-1.52, 0.48, 0]}>
              <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
                <torusGeometry args={[0.11, 0.014, 14, 28]} />
                <meshStandardMaterial color="#d97706" roughness={0.28} metalness={0.78} />
              </mesh>
            </group>

            {/* 4. Hai thanh dẫn song song sáng bóng + 3 giá đỡ xám gắn đế trụ tròn vít vặn đen */}
            <group>
              {/* Thanh A (z = -0.07) */}
              <mesh position={[0.36, 0.48, -0.07]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.012, 0.012, 3.06, 20]} />
                <meshStandardMaterial color="#f1f5f9" roughness={0.14} metalness={0.92} />
              </mesh>
              {/* Thanh B (z = +0.07) */}
              <mesh position={[0.36, 0.48, 0.07]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.012, 0.012, 3.06, 20]} />
                <meshStandardMaterial color="#f1f5f9" roughness={0.14} metalness={0.92} />
              </mesh>

              {/* 3 giá đỡ xám gắn đế trụ tròn có vít vặn đen */}
              {[-1.08, 0.35, 1.78].map((xStand, i) => (
                <group key={i}>
                  <RoundStandBase
                    position={[xStand, 0, 0]}
                    standHeight={0.43}
                    baseRadius={0.15}
                    knobSide={1}
                  />
                  {/* Thanh kẹp ngang màu xám giữ hai dây song song */}
                  <mesh position={[xStand, 0.46, 0]} castShadow>
                    <boxGeometry args={[0.065, 0.042, 0.24]} />
                    <meshStandardMaterial color="#94a3b8" roughness={0.42} metalness={0.35} />
                  </mesh>
                </group>
              ))}
            </group>

            {/* Hình ảnh phân bố biên độ sóng dừng dọc dây */}
            <StandingWaveEnvelope
              active={circuitCheck.ready || circuitCheck.code === 'reversed'}
              effectiveMode={physics.effectiveMode}
              lambdaCm={physics.lambdaCm}
              railLengthCm={railLengthCm}
              alpha={constants.attenuationAlphaPerCm || 0.0022}
              signalScale={Math.min(1, powerWatt / 2.4)}
            />

            {/* 5. Đầu cuối có chụp đầu bịt sẫm màu + cầu đoản mạch / điện trở Z0 */}
            <group position={[1.89, 0.48, 0]}>
              {/* Hai chụp đầu bịt sẫm màu bọc đầu thanh A và B */}
              <mesh position={[0, 0, -0.07]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.02, 0.02, 0.07, 16]} />
                <meshStandardMaterial color="#1f2937" roughness={0.55} metalness={0.2} />
              </mesh>
              <mesh position={[0, 0, 0.07]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.02, 0.02, 0.07, 16]} />
                <meshStandardMaterial color="#1f2937" roughness={0.55} metalness={0.2} />
              </mesh>
            </group>

            <RoundStandBase position={[2.0, 0, 0]} standHeight={0.42} baseRadius={0.14} knobSide={1} />
            <group position={[2.0, 0.48, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.16, 0.09, 0.24]} />
                <meshStandardMaterial color="#1e293b" roughness={0.55} />
              </mesh>
              {/* Cầu nối kim loại vàng khi đoản mạch */}
              {physics.effectiveMode === 'short' && (
                <mesh position={[-0.04, 0.055, 0]} castShadow>
                  <boxGeometry args={[0.032, 0.022, 0.18]} />
                  <meshStandardMaterial color="#eab308" roughness={0.25} metalness={0.85} />
                </mesh>
              )}
              {/* Điện trở phối hợp Z0 khi ở chế độ matched */}
              {physics.effectiveMode === 'matched' && (
                <mesh position={[0.04, 0.055, 0]} castShadow>
                  <boxGeometry args={[0.045, 0.032, 0.18]} />
                  <meshStandardMaterial color="#10b981" roughness={0.4} metalness={0.3} />
                </mesh>
              )}
            </group>

            {/* 6. Cụm gá trượt / đầu dò kim loại trên đế trụ tròn có núm vặn đen */}
            <group position={[probeWorldX, 0, 0]}>
              <RoundStandBase position={[0, 0, 0]} standHeight={0.44} baseRadius={0.145} knobSide={1} />

              <group position={[0, 0.49, 0]}>
                {activeProbe === 'current' ? (
                  /* Khung/vòng dò kim loại dạng cuộn cảm xoay theo coilAngleDeg & nâng theo coilGapMm */
                  <group
                    position={[0, 0.055 + coilGapMm * 0.004, 0]}
                    rotation={[0, ((90 - coilAngleDeg) * Math.PI) / 180, 0]}
                  >
                    <mesh castShadow>
                      <torusGeometry args={[0.054, 0.011, 14, 26]} />
                      <meshStandardMaterial color="#cbd5e1" roughness={0.22} metalness={0.85} />
                    </mesh>
                  </group>
                ) : (
                  /* Khung đầu dò áp: 2 chân kim loại tiếp xúc xuống 2 thanh Lecher */
                  <group>
                    <mesh position={[0, 0.01, -0.07]} castShadow>
                      <cylinderGeometry args={[0.008, 0.008, 0.085, 12]} />
                      <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.2} />
                    </mesh>
                    <mesh position={[0, 0.01, 0.07]} castShadow>
                      <cylinderGeometry args={[0.008, 0.008, 0.085, 12]} />
                      <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.2} />
                    </mesh>
                    <mesh position={[0, 0.055, 0]}>
                      <boxGeometry args={[0.038, 0.025, 0.17]} />
                      <meshStandardMaterial color="#94a3b8" roughness={0.35} metalness={0.55} />
                    </mesh>
                  </group>
                )}

                {/* Bóng đèn chỉ thị trên cụm đầu dò */}
                <mesh position={[0, 0.13, 0]}>
                  <sphereGeometry args={[0.036, 18, 18]} />
                  <meshStandardMaterial
                    color={physics.isDarkZone ? '#475569' : '#fef08a'}
                    emissive={physics.isDarkZone ? '#000000' : '#f59e0b'}
                    emissiveIntensity={physics.lampBrightness * 2.4}
                    roughness={0.2}
                  />
                </mesh>
                {!physics.isDarkZone && (
                  <pointLight
                    position={[0, 0.16, 0]}
                    color="#fbbf24"
                    intensity={physics.lampBrightness * 1.4}
                    distance={1.1}
                  />
                )}
              </group>
            </group>

            {/* Vật dẫn / tay người gây nhiễu điện dung khi bật sự cố hand_capacitance */}
            {activeFaultId === 'hand_capacitance' && (
              <group position={[probeWorldX + 0.24, 0.56, 0.24]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.085, 16, 16]} />
                  <meshStandardMaterial color="#fb923c" transparent opacity={0.78} />
                </mesh>
                <Html
                  position={[0, 0.14, 0]}
                  center
                  distanceFactor={5.2}
                  zIndexRange={[20, 0]}
                  style={{ pointerEvents: 'none' }}
                >
                  <div className="whitespace-nowrap rounded border border-orange-400 bg-orange-950/90 px-2 py-0.5 text-[10px] font-semibold text-orange-200">
                    Tay / vật dẫn gần dây (điện dung ký sinh)
                  </div>
                </Html>
              </group>
            )}

            {/* 7. Toàn bộ cọc/chốt cắm 4 mm */}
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

            {/* 8. Dây nối 3D cong rủ tự nhiên (không xuyên bàn/vật thể) */}
            {wires.map((w) => {
              const fromT = terminalMap[w.from];
              const toT = terminalMap[w.to];
              if (!fromT || !toT) return null;
              const isCrossed =
                (w.from.endsWith('_a') && toT.terminalId.endsWith('_b')) ||
                (w.from.endsWith('_b') && toT.terminalId.endsWith('_a'));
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
                  avoidZones={avoidZones}
                  isSelected={selectedWireId === w.id}
                  isFaulty={isCrossed}
                  onSelect={setSelectedWireId}
                  onRemove={handleRemoveWire}
                />
              );
            })}

            {/* 9. Thước dây / thanh trượt đo vị trí 0 – 88,2 cm */}
            <SliderRail3D
              position={[0.35, 0.08, 0.56]}
              length={3.0}
              minVal={0}
              maxVal={railLengthCm}
              value={sCm}
              step={0.05}
              tickStep={5}
              majorTickStep={20}
              label="Thước S"
              carriageColor={activeProbe === 'current' ? '#2563eb' : '#d97706'}
              onChange={setSCm}
              onDragStateChange={setIsDraggingControl}
            />
          </LabBench>
        </Canvas>

        {/* Nhóm 1: Camera Presets + bật/tắt nhãn chốt */}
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

        {/* Nhóm 2–4: Thanh nút thực nghiệm chuẩn */}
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
              <span className="font-mono tabular-nums">S = {formatComma(sCm, 2)} cm</span>
              <input
                type="range"
                min={0}
                max={railLengthCm}
                step={0.05}
                value={sCm}
                onChange={(e) => setSCm(Number(e.target.value))}
                aria-label="Kéo tọa độ đầu dò trên thước 0 đến 88,2 cm"
                className="w-28 cursor-pointer accent-sky-500"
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
                onClick={() => setCwMode((c) => !c)}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded px-2 py-1 font-semibold ${
                  cwMode
                    ? 'border border-sky-500/40 bg-sky-600/25 text-sky-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                <Radio className="h-3 w-3" aria-hidden="true" />
                {cwMode ? 'CW' : 'AM/Tắt'}
              </button>
            </div>

            <select
              value={terminationMode}
              onChange={(e) => handleTerminationModeChange(e.target.value)}
              aria-label="Chọn trạng thái đầu cuối dây Lecher"
              className="cursor-pointer rounded border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100"
            >
              <option value="short">Đầu cuối: Đoản mạch (Bảng 2)</option>
              <option value="open">Đầu cuối: Hở mạch (Bảng 3)</option>
              <option value="matched">Đầu cuối: Điện trở Z₀ (TH3)</option>
            </select>

            <select
              value={activeProbe}
              onChange={(e) => setActiveProbe(e.target.value)}
              aria-label="Chọn loại đầu dò"
              className="cursor-pointer rounded border border-slate-700 bg-slate-950 px-2 py-1 text-slate-100"
            >
              <option value="current">Đầu dò dòng (Cuộn cảm)</option>
              <option value="voltage">Đầu dò áp (2 chân)</option>
            </select>

            <select
              value={activeFaultId || ''}
              onChange={(e) => handleSelectFault(e.target.value)}
              aria-label="Chọn sự cố thực nghiệm"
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
                {labMeta.title} • λ_đo ≈ {formatComma(physics.lambdaCm, 1)} cm (λ_lt ={' '}
                {formatComma(physics.lambdaTheoryCm, 2)} cm)
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                {physics.isDarkZone
                  ? 'Đèn đang trong vùng tối (ngưỡng < 0,32) — ghi mép trái S₁ và mép phải S₂.'
                  : 'Đèn đang sáng mạnh (gần vùng bụng sóng).'}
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
                onClick={() =>
                  onOpenStudy?.('oral', {
                    type: activeFault ? 'fault' : 'question',
                    faultId: activeFault?.id || null,
                  })
                }
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-amber-500"
              >
                <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Vấn đáp HUS</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <AnalogMeterHUD
              label="Chỉ thị độ sáng đèn"
              unit="đv"
              value={physics.meterValue}
              min={0}
              max={10}
              noiseEnabled={noiseEnabled}
              noiseAmplitude={0.12 * noiseMult}
              status={circuitCheck.code}
              statusNote={circuitCheck.note}
            />
            <DigitalMeterHUD
              label="Biên độ đầu dò (chuẩn hóa)"
              value={physics.rawAmp}
              unit="p.u."
              precision={3}
              secondaryLabel="Tọa độ thước S"
              secondaryValue={formatComma(sCm, 2)}
              secondaryUnit="cm"
              noiseEnabled={noiseEnabled}
              noiseAmplitude={0.015 * noiseMult}
              status={circuitCheck.code}
              rangeText="0 – 1,00"
              statusNote={circuitCheck.note}
            />
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5 text-xs">
            {activeProbe === 'current' ? (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <label className="space-y-1">
                  <span className="flex justify-between text-[11px] text-slate-300">
                    <span>Góc cuộn cảm với mặt dây</span>
                    <span className="font-mono text-sky-300">{coilAngleDeg}°</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={90}
                    step={5}
                    value={coilAngleDeg}
                    onChange={(e) => setCoilAngleDeg(Number(e.target.value))}
                    className="w-full cursor-pointer accent-sky-500"
                  />
                </label>
                <label className="space-y-1">
                  <span className="flex justify-between text-[11px] text-slate-300">
                    <span>Khoảng cách tới thanh dây</span>
                    <span className="font-mono text-sky-300">{coilGapMm} mm</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={25}
                    step={1}
                    value={coilGapMm}
                    onChange={(e) => setCoilGapMm(Number(e.target.value))}
                    className="w-full cursor-pointer accent-sky-500"
                  />
                </label>
              </div>
            ) : (
              <label className="block space-y-1">
                <span className="flex justify-between text-[11px] text-slate-300">
                  <span>Độ bám tiếp xúc 2 chân đầu dò áp</span>
                  <span className="font-mono text-amber-300">{Math.round(contactQuality * 100)}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={contactQuality}
                  onChange={(e) => setContactQuality(Number(e.target.value))}
                  className="w-full cursor-pointer accent-amber-500"
                />
              </label>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900 p-1.5">
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setHudDataTab('locked')}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  hudDataTab === 'locked'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                Số liệu gốc khóa cứng (PDF)
              </button>
              <button
                type="button"
                onClick={() => setHudDataTab('practice')}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  hudDataTab === 'practice'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                Tự đo trên 3D ({practiceRows.length})
              </button>
            </div>

            {hudDataTab === 'locked' && (
              <div className="flex gap-1 text-[11px]">
                <button
                  type="button"
                  onClick={() => setLockedDatasetKey('short')}
                  className={`cursor-pointer rounded px-2 py-1 font-medium ${
                    lockedDatasetKey === 'short'
                      ? 'border border-amber-500/40 bg-amber-500/20 text-amber-300'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Bảng 2: Đoản mạch
                </button>
                <button
                  type="button"
                  onClick={() => setLockedDatasetKey('open')}
                  className={`cursor-pointer rounded px-2 py-1 font-medium ${
                    lockedDatasetKey === 'open'
                      ? 'border border-sky-500/40 bg-sky-500/20 text-sky-300'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Bảng 3: Hở mạch
                </button>
              </div>
            )}
          </div>

          {hudDataTab === 'locked' ? (
            <>
              <DataTable
                title={
                  lockedDatasetKey === 'open'
                    ? 'Bảng 3 — Hở mạch (Khóa cứng từ Bài 1_THVLDC2.pdf)'
                    : 'Bảng 2 — Đoản mạch (Khóa cứng từ Bài 1_THVLDC2.pdf)'
                }
                columns={spec.dataProcessing.tableColumns}
                rows={lockedRows}
                summaryText={`6 điểm: λ = (${formatComma(refResult.lambda_cm, 1)} ± ${formatComma(refResult.deltaLambda1Sigma_cm, 1)}) cm [1σ] | (${formatComma(refResult.lambda_cm, 1)} ± ${formatComma(refResult.deltaLambda95_cm, 1)}) cm [95%]; v = (${formatComma(refResult.v_1e8_ms, 2)} ± ${formatComma(refResult.deltaV1Sigma_1e8_ms, 2)})×10⁸ m/s (lệch ${formatComma(refResult.relativeDeviationPct, 2)}%) | 5 điểm đầu: λ = (${formatComma(refResult5.lambda_cm, 1)} ± ${formatComma(refResult5.deltaLambda1Sigma_cm, 1)}) cm`}
              />

              <ExperimentChart
                title={
                  lockedDatasetKey === 'open'
                    ? 'Đồ thị hồi quy S̄(N) — Đầu cuối hở mạch'
                    : 'Đồ thị hồi quy S̄(N) — Đầu cuối đoản mạch'
                }
                data={lockedRows}
                xKey={spec.dataProcessing.chartConfig.xKey}
                yKey={spec.dataProcessing.chartConfig.yKey}
                xLabel={spec.dataProcessing.chartConfig.xLabel}
                yLabel={spec.dataProcessing.chartConfig.yLabel}
                seriesName="Số liệu đo gốc S̄"
                trendlineLabel={`Hồi quy y = ${formatComma(refResult.slope_cm, 4)}N ${
                  refResult.intercept_cm >= 0 ? '+' : '-'
                } ${formatComma(Math.abs(refResult.intercept_cm), 4)}`}
                connectPoints={false}
                showTrendline={true}
                showLegend={true}
                yTicks={spec.dataProcessing.chartConfig.yTicksInteger}
                yDomain={[0, 100]}
                uncertaintyKey={spec.dataProcessing.chartConfig.uncertaintyKey}
                decimalComma={true}
              />
            </>
          ) : (
            <>
              <DataTable
                title="Bảng tự ghi điểm đo từ mô phỏng 3D"
                columns={[
                  { key: 'N', label: 'Lần đo', unit: '', raw: true },
                  { key: 'modeLabel', label: 'Đầu cuối', unit: '', raw: true },
                  { key: 'probeLabel', label: 'Đầu dò', unit: '', raw: true },
                  { key: 's_cm', label: 'Tọa độ S', unit: 'cm', raw: true },
                  { key: 'amp_norm', label: 'Biên độ', unit: 'p.u.', raw: true },
                  { key: 'lampState', label: 'Trạng thái đèn', unit: '', raw: false },
                ]}
                rows={practiceRows}
                recordButtonLabel="Ghi điểm đo 3D"
                onRecordRow={handleRecordPractice}
                onDeleteRow={(id) => setPracticeRows((prev) => prev.filter((r) => r.id !== id))}
                onClearRows={() => setPracticeRows([])}
              />

              <ExperimentChart
                title="Phân bố biên độ đã ghi theo tọa độ S"
                data={practiceRows}
                xKey="s_cm"
                yKey="amp_norm"
                xLabel="Tọa độ S (cm)"
                yLabel="Biên độ chuẩn hóa"
                seriesName="Điểm tự đo 3D"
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
            <span>Mở đủ 8 hạng mục chuẩn, Báo cáo TNR 16 &amp; Tải PDF</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
