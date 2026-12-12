import React, { useEffect, useState } from 'react';
import { AlertTriangle, Activity } from 'lucide-react';

/**
 * Mặt đồng hồ kim 2D sắc nét bằng SVG.
 * Hỗ trợ trạng thái ok / no-signal / overload / reversed / fault và dao động nhiễu thực tế.
 */
export default function AnalogMeterHUD({
  label = 'Chỉ thị kim',
  unit = 'mA',
  value = 0,
  min = 0,
  max = 10,
  majorTicks = 5,
  minorPerMajor = 4,
  noiseEnabled = false,
  noiseAmplitude = 0.08,
  status = 'ok', // 'ok' | 'no-signal' | 'overload' | 'reversed' | 'fault'
  statusNote = '',
}) {
  const [jitter, setJitter] = useState(0);

  useEffect(() => {
    if (!noiseEnabled || status === 'no-signal') {
      setJitter(0);
      return undefined;
    }
    const timer = setInterval(() => {
      const delta = (Math.random() * 2 - 1) * noiseAmplitude;
      setJitter(delta);
    }, 240);
    return () => clearInterval(timer);
  }, [noiseEnabled, noiseAmplitude, status]);

  let effectiveValue = value;
  if (status === 'no-signal') effectiveValue = min;
  else if (status === 'overload') effectiveValue = max * 1.08;
  else if (status === 'reversed') effectiveValue = min - (max - min) * 0.08;
  else effectiveValue = value + jitter;

  const span = max - min || 1;
  const clampedNorm = Math.min(1.06, Math.max(-0.08, (effectiveValue - min) / span));
  // Góc quay kim từ -55 deg tới +55 deg
  const angleDeg = -55 + clampedNorm * 110;

  const totalMinor = majorTicks * minorPerMajor;
  const cx = 120;
  const cy = 114;
  const radius = 84;

  const ticks = [];
  for (let i = 0; i <= totalMinor; i += 1) {
    const t = i / totalMinor;
    const deg = -55 + t * 110;
    const rad = ((deg - 90) * Math.PI) / 180;
    const isMajor = i % minorPerMajor === 0;
    const rOuter = radius;
    const rInner = isMajor ? radius - 13 : radius - 7;
    const x1 = cx + Math.cos(rad) * rInner;
    const y1 = cy + Math.sin(rad) * rInner;
    const x2 = cx + Math.cos(rad) * rOuter;
    const y2 = cy + Math.sin(rad) * rOuter;

    let labelPos = null;
    if (isMajor) {
      const rText = radius - 24;
      labelPos = {
        x: cx + Math.cos(rad) * rText,
        y: cy + Math.sin(rad) * rText + 3,
        text: Number((min + t * span).toFixed(1)),
      };
    }

    ticks.push({ i, x1, y1, x2, y2, isMajor, labelPos, isDanger: t > 0.85 });
  }

  const badgeMap = {
    ok: { text: 'Ổn định', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40' },
    'no-signal': { text: 'Mất tín hiệu', cls: 'bg-slate-700/70 text-slate-300 border-slate-500/50' },
    overload: { text: 'Quá thang', cls: 'bg-red-500/20 text-red-300 border-red-500/50' },
    reversed: { text: 'Đảo cực', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/50' },
    fault: { text: 'Nhiễu / Sai chốt', cls: 'bg-orange-500/20 text-orange-300 border-orange-500/50' },
  };
  const badge = badgeMap[status] || badgeMap.ok;

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-900/95 p-3 shadow-lg">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
          <Activity className="h-3.5 w-3.5 text-sky-400" />
          <span>{label}</span>
        </div>
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${badge.cls}`}>
          {badge.text}
        </span>
      </div>

      <div className="mx-auto w-full max-w-[240px] rounded-lg border border-slate-700 bg-slate-100 p-2 shadow-inner">
        <svg viewBox="0 0 240 130" className="w-full overflow-visible" aria-label={label}>
          {/* Cung nền thang đo */}
          <path
            d="M 46 66 A 84 84 0 0 1 194 66"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="3"
          />
          {/* Cung cảnh báo quá thang */}
          <path
            d="M 173 46 A 84 84 0 0 1 194 66"
            fill="none"
            stroke="#dc2626"
            strokeWidth="4"
          />

          {/* Vạch chia */}
          {ticks.map((t) => (
            <g key={t.i}>
              <line
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.isDanger ? '#dc2626' : '#1e293b'}
                strokeWidth={t.isMajor ? 2 : 1.1}
              />
              {t.labelPos && (
                <text
                  x={t.labelPos.x}
                  y={t.labelPos.y}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="600"
                  fill="#0f172a"
                >
                  {t.labelPos.text}
                </text>
              )}
            </g>
          ))}

          {/* Đơn vị trên mặt số */}
          <text x={cx} y={82} textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
            {unit}
          </text>

          {/* Kim đo */}
          <g
            transform={`translate(${cx}, ${cy}) rotate(${angleDeg})`}
            style={{ transition: 'transform 160ms ease-out' }}
          >
            <line x1="0" y1="8" x2="0" y2={-radius + 8} stroke="#dc2626" strokeWidth="2.2" />
            <circle cx="0" cy="0" r="6" fill="#1e293b" />
            <circle cx="0" cy="0" r="2.5" fill="#94a3b8" />
          </g>
        </svg>
      </div>

      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="font-mono font-semibold tabular-nums text-slate-100">
          {status === 'no-signal'
            ? '---'
            : status === 'overload'
            ? 'OL'
            : `${effectiveValue.toFixed(2)} ${unit}`}
        </span>
        {statusNote && (
          <span className="flex items-center gap-1 text-[11px] text-amber-300">
            <AlertTriangle className="h-3 w-3 shrink-0" />
            {statusNote}
          </span>
        )}
      </div>
    </div>
  );
}
