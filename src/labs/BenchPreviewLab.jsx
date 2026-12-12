import React, { useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  Cable,
  Camera,
  Sliders,
  AlertOctagon,
  Activity,
  RotateCcw,
} from 'lucide-react';
import LabBench from '../components/shared3d/LabBench.jsx';
import TerminalNode from '../components/shared3d/TerminalNode.jsx';
import Wire3D from '../components/shared3d/Wire3D.jsx';
import SliderRail3D from '../components/shared3d/SliderRail3D.jsx';
import RotaryKnob3D from '../components/shared3d/RotaryKnob3D.jsx';
import AnalogMeterHUD from '../components/hud/AnalogMeterHUD.jsx';
import DigitalMeterHUD from '../components/hud/DigitalMeterHUD.jsx';
import DataTable from '../components/hud/DataTable.jsx';
import ExperimentChart from '../components/hud/ExperimentChart.jsx';

const PREVIEW_TERMINALS = [
  { terminalId: 'src_pos', label: 'Nguồn +', polarity: '+', color: '#dc2626', position: [-2.0, 0.34, -0.25] },
  { terminalId: 'src_com', label: 'COM', polarity: '-', color: '#1e293b', position: [-2.0, 0.34, 0.25] },
  { terminalId: 'load_a', label: 'Đầu A', polarity: 'A', color: '#dc2626', position: [1.9, 0.24, -0.25] },
  { terminalId: 'load_b', label: 'Đầu B', polarity: 'B', color: '#2563eb', position: [1.9, 0.24, 0.25] },
];

const PREVIEW_AVOID_ZONES = [
  { min: [-2.75, 0, -0.58], max: [-1.85, 0.65, 0.58] },
  { min: [1.75, 0, -0.5], max: [2.6, 0.48, 0.5] },
];

export const STANDARD_PREVIEW_WIRES = [
  { id: 'std_1', from: 'src_pos', to: 'load_a', color: '#dc2626', role: 'Dây tín hiệu nhánh A' },
  { id: 'std_2', from: 'src_com', to: 'load_b', color: '#2563eb', role: 'Dây hồi tiếp nhánh B' },
];

const CAMERA_PRESETS = [
  { id: 'overview', label: 'Toàn cảnh bàn', position: [0, 3.4, 5.1], target: [0, 0.3, 0] },
  { id: 'left', label: 'Khối nguồn & Chốt', position: [-2.4, 1.5, 2.3], target: [-2.1, 0.35, 0] },
  { id: 'rail', label: 'Thanh trượt & Thước', position: [0, 1.25, 2.6], target: [0, 0.2, 0.35] },
];

/**
 * Thành phần bàn thí nghiệm mẫu mặc định cho các bài chưa dựng Khung 2.
 * Tự quản lý trọn vẹn giao diện 3D + 2D HUD chuẩn để tránh gọi hook có điều kiện ở App.jsx.
 */
export default function BenchPreviewLab({ labMeta, mobilePanel = '3d' }) {
  const [wires, setWires] = useState(STANDARD_PREVIEW_WIRES);
  const [sliderPos, setSliderPos] = useState(35);
  const [gainScale, setGainScale] = useState(7.6);
  const [noiseEnabled, setNoiseEnabled] = useState(false);
  const [faultMode, setFaultMode] = useState(false);
  const [rows, setRows] = useState([]);
  const [activePreset, setActivePreset] = useState(CAMERA_PRESETS[0]);

  const [selectedTerminal, setSelectedTerminal] = useState(null);
  const [selectedWireId, setSelectedWireId] = useState(null);
  const [isDraggingControl, setIsDraggingControl] = useState(false);

  const terminalMap = useMemo(() => {
    const m = {};
    PREVIEW_TERMINALS.forEach((t) => {
      m[t.terminalId] = t;
    });
    return m;
  }, []);

  const circuitStatus = useMemo(() => {
    const hasA = wires.some(
      (w) =>
        (w.from === 'src_pos' && w.to === 'load_a') ||
        (w.from === 'load_a' && w.to === 'src_pos')
    );
    const hasB = wires.some(
      (w) =>
        (w.from === 'src_com' && w.to === 'load_b') ||
        (w.from === 'load_b' && w.to === 'src_com')
    );
    const reversed = wires.some(
      (w) =>
        (w.from === 'src_pos' && w.to === 'load_b') ||
        (w.from === 'src_com' && w.to === 'load_a')
    );

    if (reversed) return { code: 'reversed', note: 'Phát hiện cắm chéo chốt tín hiệu!' };
    if (!hasA || !hasB) return { code: 'no-signal', note: 'Mạch đang hở, hãy nối đủ 2 dây.' };
    if (faultMode) return { code: 'fault', note: 'Đang mô phỏng nhiễu điện dung / tiếp xúc kém.' };
    return { code: 'ok', note: '' };
  }, [wires, faultMode]);

  const signalReading = useMemo(() => {
    if (circuitStatus.code === 'no-signal') return 0;
    const base =
      gainScale * Math.exp(-0.004 * sliderPos) * Math.abs(Math.sin((Math.PI * sliderPos) / 30));
    if (circuitStatus.code === 'reversed') return -Math.max(0.4, base * 0.4);
    if (circuitStatus.code === 'fault') return base * 0.58 + 0.65;
    return base;
  }, [sliderPos, gainScale, circuitStatus]);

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
    const exists = wires.some(
      (w) =>
        (w.from === selectedTerminal && w.to === tid) ||
        (w.from === tid && w.to === selectedTerminal)
    );
    if (!exists) {
      const fromTerm = terminalMap[selectedTerminal];
      setWires((prev) => [
        ...prev,
        {
          id: `w_${Date.now()}`,
          from: selectedTerminal,
          to: tid,
          color: fromTerm?.color || '#38bdf8',
          role: `Dây nối ${fromTerm?.label || selectedTerminal} -> ${terminalMap[tid]?.label || tid}`,
        },
      ]);
    }
    setSelectedTerminal(null);
  };

  const handleRemoveWire = (wireId) => {
    setWires((prev) => prev.filter((w) => w.id !== wireId));
    if (selectedWireId === wireId) setSelectedWireId(null);
  };

  const handleRecordRow = () => {
    const val = circuitStatus.code === 'no-signal' ? 0 : Number(signalReading.toFixed(2));
    setRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        x_cm: sliderPos,
        current_mA: val,
        ratio: Number((val / Math.max(0.1, gainScale)).toFixed(3)),
      },
    ]);
  };

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-12 lg:overflow-hidden">
      {/* Vùng 3D bên trái */}
      <section
        className={`relative min-h-[420px] bg-slate-950 lg:col-span-7 lg:h-full ${
          mobilePanel === 'hud' ? 'hidden lg:block' : 'block'
        }`}
      >
        <Canvas shadows camera={{ position: [0, 3.4, 5.1], fov: 45 }}>
          <LabBench
            controlsEnabled={!isDraggingControl}
            activePreset={activePreset}
            onPresetSettled={() => {}}
          >
            {/* Khối nguồn / máy phát mẫu bên trái */}
            <group position={[-2.3, 0.28, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.85, 0.56, 0.96]} />
                <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.35} />
              </mesh>
              <mesh position={[0.43, 0.08, 0]}>
                <boxGeometry args={[0.02, 0.24, 0.64]} />
                <meshStandardMaterial color="#0f172a" roughness={0.6} />
              </mesh>
            </group>

            {/* Núm chỉnh biên độ nguồn mẫu */}
            <RotaryKnob3D
              position={[-2.3, 0.56, 0.12]}
              min={2}
              max={10}
              step={0.2}
              value={gainScale}
              unit="mA"
              label="Biên độ phát"
              onChange={setGainScale}
              onDragStateChange={setIsDraggingControl}
            />

            {/* Khối tải / đầu cuối bên phải */}
            <group position={[2.15, 0.2, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.72, 0.4, 0.86]} />
                <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.4} />
              </mesh>
            </group>

            {/* Các chốt kết nối 3D */}
            {PREVIEW_TERMINALS.map((term) => {
              const isConnected = wires.some(
                (w) => w.from === term.terminalId || w.to === term.terminalId
              );
              return (
                <TerminalNode
                  key={term.terminalId}
                  {...term}
                  isSelected={selectedTerminal === term.terminalId}
                  isConnected={isConnected}
                  isHighlighted={Boolean(selectedTerminal && selectedTerminal !== term.terminalId)}
                  onSelect={handleTerminalSelect}
                />
              );
            })}

            {/* Dây nối 3D tự nhiên */}
            {wires.map((w) => {
              const fromT = terminalMap[w.from];
              const toT = terminalMap[w.to];
              if (!fromT || !toT) return null;
              const isCrossed =
                (w.from === 'src_pos' && w.to === 'load_b') ||
                (w.from === 'src_com' && w.to === 'load_a');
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
                  avoidZones={PREVIEW_AVOID_ZONES}
                  isSelected={selectedWireId === w.id}
                  isFaulty={isCrossed}
                  onSelect={setSelectedWireId}
                  onRemove={handleRemoveWire}
                />
              );
            })}

            {/* Thanh trượt 3D tương tác trực tiếp */}
            <SliderRail3D
              position={[0, 0.09, 0.68]}
              length={3.2}
              minVal={0}
              maxVal={120}
              value={sliderPos}
              step={1}
              tickStep={5}
              majorTickStep={20}
              label="Vị trí x"
              onChange={setSliderPos}
              onDragStateChange={setIsDraggingControl}
            />
          </LabBench>
        </Canvas>

        {/* Thanh Camera Presets nổi góc trên trái */}
        <div className="pointer-events-auto absolute left-3 top-3 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/90 p-1.5 backdrop-blur">
          <span className="flex items-center gap-1 px-1.5 text-[11px] font-semibold text-slate-300">
            <Camera className="h-3.5 w-3.5 text-sky-400" />
            Góc nhìn:
          </span>
          {CAMERA_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setActivePreset({ ...preset })}
              className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                activePreset?.id === preset.id
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Thanh nút thực nghiệm chuẩn nổi góc dưới */}
        <div className="pointer-events-auto absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 p-2 backdrop-blur">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setWires(STANDARD_PREVIEW_WIRES);
                setFaultMode(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
            >
              <Cable className="h-3.5 w-3.5" />
              <span>Nối chuẩn mẫu</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setWires([]);
                setFaultMode(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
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
              <Activity className="h-3.5 w-3.5" />
              <span>Nhiễu &amp; sai số thực tế</span>
            </button>
            <button
              type="button"
              onClick={() => setFaultMode((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                faultMode
                  ? 'border-orange-400 bg-orange-600/30 text-orange-200'
                  : 'border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <AlertOctagon className="h-3.5 w-3.5" />
              <span>Tạo sự cố trên lab</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-200">
            <Sliders className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-mono">x = {sliderPos} cm</span>
            <input
              type="range"
              min={0}
              max={120}
              step={1}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Điều chỉnh vị trí con chạy"
              className="w-28 cursor-pointer accent-sky-500"
            />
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
          <div className="rounded-lg border border-sky-500/30 bg-sky-950/30 px-3 py-2 text-xs text-sky-200">
            <strong>{labMeta.title}:</strong> Bàn mẫu Khung 0 kiểm tra chốt cắm, dây 3D, thanh trượt và đồng hồ HUD. Nội dung 8 mục, báo cáo TNR 16 và Q&amp;A vấn đáp đã nạp sẵn trong nút &ldquo;Ôn thi 8 mục &amp; Báo cáo&rdquo; nếu bài đã có <code>specs/lab_XX_sim.json</code>.
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <AnalogMeterHUD
              label="Bộ chỉ thị kim"
              unit="mA"
              value={signalReading}
              min={0}
              max={10}
              noiseEnabled={noiseEnabled}
              noiseAmplitude={faultMode ? 0.35 : 0.08}
              status={circuitStatus.code}
              statusNote={circuitStatus.note}
            />
            <DigitalMeterHUD
              label="Đồng hồ đọc số"
              value={signalReading}
              unit="mA"
              precision={2}
              secondaryLabel="Tọa độ con chạy"
              secondaryValue={sliderPos}
              secondaryUnit="cm"
              noiseEnabled={noiseEnabled}
              noiseAmplitude={faultMode ? 0.25 : 0.04}
              status={circuitStatus.code}
              rangeText="0 - 10 mA"
              statusNote={circuitStatus.note}
            />
          </div>

          <DataTable
            title="Bảng ghi số liệu kiểm thử"
            columns={[
              { key: 'x_cm', label: 'Vị trí x', unit: 'cm', raw: true },
              { key: 'current_mA', label: 'Dòng dò I', unit: 'mA', raw: true },
              { key: 'ratio', label: 'I / I₀', unit: '', raw: false },
            ]}
            rows={rows}
            onRecordRow={handleRecordRow}
            onDeleteRow={(id) => setRows((prev) => prev.filter((r) => r.id !== id))}
            onClearRows={() => setRows([])}
            summaryText={
              rows.length >= 2
                ? `Đã ghi ${rows.length} điểm đo. Số liệu gốc được khóa nguyên vẹn khi xử lý.`
                : ''
            }
          />

          <ExperimentChart
            title="Đồ thị I theo tọa độ x"
            data={rows}
            xKey="x_cm"
            yKey="current_mA"
            xLabel="Vị trí x (cm)"
            yLabel="I (mA)"
            seriesName="Dòng dò I(x)"
          />
        </div>
      </aside>
    </div>
  );
}
