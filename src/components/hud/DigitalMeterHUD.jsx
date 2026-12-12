import React, { useEffect, useState } from 'react';
import { Gauge, AlertCircle } from 'lucide-react';

/**
 * Mặt đồng hồ đo số 2D (Digital Multimeter / Detector HUD).
 * Hiển thị số liệu monospace căn cột, hỗ trợ nhiễu thực tế, mất tín hiệu (---) và quá thang (OL).
 */
export default function DigitalMeterHUD({
  label = 'Đồng hồ đo số',
  value = 0,
  unit = 'V',
  precision = 3,
  secondaryLabel = '',
  secondaryValue = null,
  secondaryUnit = '',
  noiseEnabled = false,
  noiseAmplitude = 0.005,
  status = 'ok', // 'ok' | 'no-signal' | 'overload' | 'fault'
  rangeText = '',
  statusNote = '',
}) {
  const [jitter, setJitter] = useState(0);

  useEffect(() => {
    if (!noiseEnabled || status === 'no-signal') {
      setJitter(0);
      return undefined;
    }
    const timer = setInterval(() => {
      setJitter((Math.random() * 2 - 1) * noiseAmplitude);
    }, 300);
    return () => clearInterval(timer);
  }, [noiseEnabled, noiseAmplitude, status]);

  const numericValue = Number.isFinite(value) ? value + jitter : 0;

  let displayText = numericValue.toFixed(precision);
  if (status === 'no-signal') displayText = '---';
  else if (status === 'overload') displayText = 'OL';

  const statusColor =
    status === 'ok'
      ? 'text-emerald-400'
      : status === 'no-signal'
      ? 'text-slate-500'
      : status === 'overload'
      ? 'text-red-400'
      : 'text-amber-400';

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-900/95 p-3 shadow-lg">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
          <Gauge className="h-3.5 w-3.5 text-amber-400" />
          <span>{label}</span>
        </div>
        {rangeText && (
          <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
            Thang: {rangeText}
          </span>
        )}
      </div>

      <div className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 shadow-inner">
        <div className="flex items-baseline justify-between gap-2">
          <span className={`font-mono text-2xl font-bold tracking-tight tabular-nums ${statusColor}`}>
            {displayText}
          </span>
          <span className="font-mono text-sm font-semibold text-slate-300">{unit}</span>
        </div>

        {secondaryLabel && secondaryValue !== null && (
          <div className="mt-1.5 flex items-center justify-between border-t border-slate-800 pt-1.5 text-[11px] text-slate-300">
            <span>{secondaryLabel}</span>
            <span className="font-mono tabular-nums text-sky-300">
              {status === 'no-signal' ? '---' : `${secondaryValue} ${secondaryUnit}`}
            </span>
          </div>
        )}
      </div>

      {statusNote && (
        <div className="mt-2 flex items-start gap-1.5 text-[11px] text-amber-300">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{statusNote}</span>
        </div>
      )}
    </div>
  );
}
