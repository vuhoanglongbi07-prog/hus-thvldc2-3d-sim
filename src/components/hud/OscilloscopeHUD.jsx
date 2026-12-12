import React, { useEffect, useMemo, useState } from 'react';
import { Activity, AlertTriangle } from 'lucide-react';

const VOLTS_DIV_STEPS = [0.2, 0.5, 1, 2, 5, 10];
const TIME_DIV_STEPS = [0.1, 0.2, 0.5, 1, 2, 5, 10]; // ms/div

/**
 * Dao động ký 2D (2 kênh CH1/CH2) hỗ trợ chế độ Y-T và X-Y (Lissajous).
 * Cho phép chỉnh Volts/Div, Time/Div và đọc trực tiếp U0, T, f, độ lệch pha theo chuẩn vấn đáp HUS.
 */
export default function OscilloscopeHUD({
  title = 'Dao động ký 2 kênh (CRO / DSO)',
  ch1 = { label: 'CH1', amplitude: 3.2, freqHz: 250, phaseRad: 0, enabled: true },
  ch2 = { label: 'CH2', amplitude: 2.0, freqHz: 250, phaseRad: Math.PI / 3, enabled: false },
  initialVoltsPerDiv = 1,
  initialTimePerDivMs = 1,
  noiseEnabled = false,
  noiseAmplitude = 0.08,
  status = 'ok', // 'ok' | 'no-signal' | 'fault'
  statusNote = '',
}) {
  const [mode, setMode] = useState('YT'); // 'YT' | 'XY'
  const [voltsPerDiv, setVoltsPerDiv] = useState(initialVoltsPerDiv);
  const [timePerDivMs, setTimePerDivMs] = useState(initialTimePerDivMs);
  const [tickPhase, setTickPhase] = useState(0);

  useEffect(() => {
    if (!noiseEnabled || status === 'no-signal') {
      setTickPhase(0);
      return undefined;
    }
    const id = setInterval(() => {
      setTickPhase((p) => (p + 0.37) % (Math.PI * 2));
    }, 180);
    return () => clearInterval(id);
  }, [noiseEnabled, status]);

  const width = 320;
  const height = 200;
  const cols = 10;
  const rows = 8;
  const pxPerDivX = width / cols; // 32px
  const pxPerDivY = height / rows; // 25px

  const { pathCh1, pathCh2, pathXY } = useMemo(() => {
    if (status === 'no-signal') {
      const flat = `M 0 ${height / 2} L ${width} ${height / 2}`;
      return { pathCh1: flat, pathCh2: '', pathXY: '' };
    }

    const totalTimeSec = (cols * timePerDivMs) / 1000;
    const samples = 180;
    const f1 = Math.max(1e-3, ch1?.freqHz || 100);
    const f2 = Math.max(1e-3, ch2?.freqHz || f1);
    const amp1 = ch1?.amplitude ?? 0;
    const amp2 = ch2?.amplitude ?? 0;
    const ph1 = ch1?.phaseRad ?? 0;
    const ph2 = ch2?.phaseRad ?? 0;

    const buildYT = (amp, freq, phase, offsetSeed) => {
      let d = '';
      for (let i = 0; i <= samples; i += 1) {
        const t = (i / samples) * totalTimeSec;
        const n = noiseEnabled
          ? Math.sin(i * 1.9 + tickPhase * 5 + offsetSeed) * noiseAmplitude
          : 0;
        const v = amp * Math.sin(2 * Math.PI * freq * t + phase) + n;
        const x = (i / samples) * width;
        const y = height / 2 - (v / voltsPerDiv) * pxPerDivY;
        const clampedY = Math.min(height - 2, Math.max(2, y));
        d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${clampedY.toFixed(1)} `;
      }
      return d.trim();
    };

    const d1 = ch1?.enabled !== false ? buildYT(amp1, f1, ph1, 0) : '';
    const d2 = ch2?.enabled ? buildYT(amp2, f2, ph2, 2.1) : '';

    let dXY = '';
    if (mode === 'XY' && ch1?.enabled !== false && ch2?.enabled) {
      const xySamples = 220;
      const periodSpan = 2 / Math.min(f1, f2);
      for (let i = 0; i <= xySamples; i += 1) {
        const t = (i / xySamples) * periodSpan;
        const n1 = noiseEnabled ? Math.sin(i * 2.3 + tickPhase * 4) * noiseAmplitude * 0.6 : 0;
        const n2 = noiseEnabled ? Math.cos(i * 1.7 + tickPhase * 4) * noiseAmplitude * 0.6 : 0;
        const vx = amp1 * Math.sin(2 * Math.PI * f1 * t + ph1) + n1;
        const vy = amp2 * Math.sin(2 * Math.PI * f2 * t + ph2) + n2;
        const x = Math.min(width - 2, Math.max(2, width / 2 + (vx / voltsPerDiv) * pxPerDivX));
        const y = Math.min(height - 2, Math.max(2, height / 2 - (vy / voltsPerDiv) * pxPerDivY));
        dXY += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `;
      }
    }

    return { pathCh1: d1, pathCh2: d2, pathXY: dXY.trim() };
  }, [ch1, ch2, mode, voltsPerDiv, timePerDivMs, noiseEnabled, noiseAmplitude, status, tickPhase]);

  const periodMs = ch1?.freqHz ? 1000 / ch1.freqHz : 0;
  const deltaPhiDeg = (((((ch2?.phaseRad ?? 0) - (ch1?.phaseRad ?? 0)) * 180) / Math.PI) % 360 + 360) % 360;

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-900/95 p-3 shadow-lg">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-100">
          <Activity className="h-3.5 w-3.5 text-emerald-400" />
          <span>{title}</span>
        </div>

        <div className="flex items-center gap-1 rounded-md bg-slate-950 p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setMode('YT')}
            className={`cursor-pointer rounded px-2 py-0.5 font-semibold transition ${
              mode === 'YT' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Y-T
          </button>
          <button
            type="button"
            onClick={() => setMode('XY')}
            disabled={!ch2?.enabled}
            className={`cursor-pointer rounded px-2 py-0.5 font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
              mode === 'XY' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            X-Y (Lissajous)
          </button>
        </div>
      </div>

      {/* Màn hình lưới huỳnh quang */}
      <div className="overflow-hidden rounded-lg border border-slate-700 bg-[#041410] p-1.5 shadow-inner">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full" aria-label={title}>
          {Array.from({ length: cols + 1 }).map((_, idx) => (
            <line
              key={`vx_${idx}`}
              x1={idx * pxPerDivX}
              y1={0}
              x2={idx * pxPerDivX}
              y2={height}
              stroke={idx === cols / 2 ? '#1e4d3e' : '#0d2b23'}
              strokeWidth={idx === cols / 2 ? 1.3 : 0.8}
            />
          ))}
          {Array.from({ length: rows + 1 }).map((_, idx) => (
            <line
              key={`hy_${idx}`}
              x1={0}
              y1={idx * pxPerDivY}
              x2={width}
              y2={idx * pxPerDivY}
              stroke={idx === rows / 2 ? '#1e4d3e' : '#0d2b23'}
              strokeWidth={idx === rows / 2 ? 1.3 : 0.8}
            />
          ))}

          {mode === 'YT' ? (
            <>
              {pathCh1 && (
                <path d={pathCh1} fill="none" stroke="#facc15" strokeWidth="2" strokeLinejoin="round" />
              )}
              {pathCh2 && (
                <path d={pathCh2} fill="none" stroke="#34d399" strokeWidth="2" strokeLinejoin="round" />
              )}
            </>
          ) : (
            pathXY && (
              <path d={pathXY} fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinejoin="round" />
            )
          )}
        </svg>
      </div>

      {/* Núm chọn thang đo */}
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
        <label className="flex items-center justify-between gap-1.5 rounded-md border border-slate-800 bg-slate-950/70 px-2 py-1">
          <span className="text-[11px] text-slate-300">Volts/Div</span>
          <select
            value={voltsPerDiv}
            onChange={(e) => setVoltsPerDiv(Number(e.target.value))}
            className="cursor-pointer bg-transparent font-mono text-[11px] font-semibold text-amber-300 focus:outline-none"
          >
            {VOLTS_DIV_STEPS.map((v) => (
              <option key={v} value={v} className="bg-slate-900">
                {v} V
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center justify-between gap-1.5 rounded-md border border-slate-800 bg-slate-950/70 px-2 py-1">
          <span className="text-[11px] text-slate-300">Time/Div</span>
          <select
            value={timePerDivMs}
            onChange={(e) => setTimePerDivMs(Number(e.target.value))}
            className="cursor-pointer bg-transparent font-mono text-[11px] font-semibold text-emerald-300 focus:outline-none"
          >
            {TIME_DIV_STEPS.map((t) => (
              <option key={t} value={t} className="bg-slate-900">
                {t} ms
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Bảng đọc nhanh thông số */}
      <div className="mt-2 grid grid-cols-3 gap-1.5 rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1.5 font-mono text-[11px]">
        <div>
          <span className="text-slate-400">U₀(1): </span>
          <span className="text-amber-300">
            {status === 'no-signal' ? '---' : `${(ch1?.amplitude ?? 0).toFixed(2)} V`}
          </span>
        </div>
        <div>
          <span className="text-slate-400">T: </span>
          <span className="text-emerald-300">
            {status === 'no-signal' || !periodMs ? '---' : `${periodMs.toFixed(2)} ms`}
          </span>
        </div>
        <div>
          <span className="text-slate-400">{ch2?.enabled ? 'Δφ: ' : 'f: '}</span>
          <span className="text-sky-300">
            {status === 'no-signal'
              ? '---'
              : ch2?.enabled
              ? `${deltaPhiDeg.toFixed(0)}°`
              : `${(ch1?.freqHz ?? 0).toFixed(1)} Hz`}
          </span>
        </div>
      </div>

      {statusNote && (
        <div className="mt-1.5 flex items-center gap-1 text-[11px] text-amber-300">
          <AlertTriangle className="h-3 w-3 shrink-0" />
          <span>{statusNote}</span>
        </div>
      )}
    </div>
  );
}
