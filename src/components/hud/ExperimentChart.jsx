import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Scatter,
  ErrorBar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { LineChart as LineChartIcon } from 'lucide-react';

/**
 * Tính hồi quy tuyến tính y = a*x + b và hệ số xác định R^2.
 */
function computeLinearFit(points, xKey, yKey) {
  const valid = points
    .map((p) => ({ x: Number(p[xKey]), y: Number(p[yKey]) }))
    .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));

  if (valid.length < 2) return null;

  const n = valid.length;
  const meanX = valid.reduce((acc, p) => acc + p.x, 0) / n;
  const meanY = valid.reduce((acc, p) => acc + p.y, 0) / n;

  let num = 0;
  let denX = 0;
  let denY = 0;
  for (let i = 0; i < n; i += 1) {
    const dx = valid[i].x - meanX;
    const dy = valid[i].y - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }

  if (denX === 0) return null;
  const slope = num / denX;
  const intercept = meanY - slope * meanX;
  const r2 = denY === 0 ? 1 : (num * num) / (denX * denY);

  return { slope, intercept, r2 };
}

function formatNum(value, decimals = 4, useComma = false) {
  const formatted = Number(value).toFixed(decimals);
  return useComma ? formatted.replace('.', ',') : formatted;
}

/**
 * Đồ thị tự động bằng Recharts hỗ trợ đường thực nghiệm, điểm đo rời rạc, thanh sai số và đường hồi quy + R^2.
 */
export default function ExperimentChart({
  title = 'Đồ thị thực nghiệm',
  data = [],
  xKey = 'x',
  yKey = 'y',
  xLabel = 'x',
  yLabel = 'y',
  seriesName = 'Số liệu đo',
  showTrendline = false,
  height = 220,
  connectPoints = true,
  xTicks = null,
  xDomain = null,
  xAllowDecimals = null,
  xTickDecimals = null,
  yTicks = null,
  yDomain = ['auto', 'auto'],
  yTickDecimals = null,
  trendlineLabel = '',
  scatterShape = 'circle',
  color = '#38bdf8',
  showLegend = false,
  uncertaintyKey = null,
  decimalComma = false,
}) {
  const { sortedData, fit } = useMemo(() => {
    const clean = [...data]
      .filter((d) => Number.isFinite(Number(d[xKey])) && Number.isFinite(Number(d[yKey])))
      .map((d) => {
        const nextRow = {
          ...d,
          [xKey]: Number(d[xKey]),
          [yKey]: Number(d[yKey]),
        };
        if (uncertaintyKey && Number.isFinite(Number(d[uncertaintyKey]))) {
          nextRow[uncertaintyKey] = Number(d[uncertaintyKey]);
        }
        return nextRow;
      })
      .sort((a, b) => a[xKey] - b[xKey]);

    const linearFit = showTrendline ? computeLinearFit(clean, xKey, yKey) : null;
    const withFit = linearFit
      ? clean.map((d) => ({
          ...d,
          __fitY: Number((linearFit.slope * d[xKey] + linearFit.intercept).toFixed(4)),
        }))
      : clean;

    return { sortedData: withFit, fit: linearFit };
  }, [data, xKey, yKey, showTrendline, uncertaintyKey]);

  const badgeEquation = useMemo(() => {
    if (trendlineLabel) return trendlineLabel;
    if (!fit) return '';
    const slopeStr = formatNum(fit.slope, 4, decimalComma);
    const interceptStr = formatNum(Math.abs(fit.intercept), 4, decimalComma);
    const r2Str = formatNum(fit.r2, 4, decimalComma);
    const sign = fit.intercept >= 0 ? '+' : '−';
    return `y = ${slopeStr}x ${sign} ${interceptStr} | R² = ${r2Str}`;
  }, [fit, trendlineLabel, decimalComma]);

  const legendTrendLabel = trendlineLabel || 'Đường hồi quy tuyến tính';
  const hasCustomXTicks = Array.isArray(xTicks) && xTicks.length > 0;
  const hasCustomYTicks = Array.isArray(yTicks) && yTicks.length > 0;

  const hasDecimalX = useMemo(
    () => sortedData.some((d) => !Number.isInteger(d[xKey])),
    [sortedData, xKey]
  );

  const resolvedXAllowDecimals = xAllowDecimals !== null ? xAllowDecimals : hasDecimalX;

  const resolvedXDomain = useMemo(() => {
    if (Array.isArray(xDomain) && xDomain.length === 2) return xDomain;
    if (sortedData.length === 0) return ['auto', 'auto'];
    if (!hasDecimalX) return ['auto', 'auto'];
    const xs = sortedData.map((d) => d[xKey]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const span = maxX - minX || Math.abs(maxX) || 1;
    const pad = span * 0.2;
    const low = minX >= 0 ? Math.max(0, Number((minX - pad).toFixed(6))) : Number((minX - pad).toFixed(6));
    const high = Number((maxX + pad).toFixed(6));
    return [low, high];
  }, [xDomain, sortedData, hasDecimalX, xKey]);

  const formatAxisTick = (val, fixedDecimals) => {
    const str =
      fixedDecimals !== null && Number.isFinite(Number(val))
        ? Number(val).toFixed(fixedDecimals)
        : String(val);
    return decimalComma ? str.replace('.', ',') : str;
  };

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-900/95 p-3 shadow-lg">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-100">
          <LineChartIcon className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>{title}</span>
        </div>
        {badgeEquation && (
          <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-amber-300">
            {badgeEquation}
          </span>
        )}
      </div>

      {sortedData.length === 0 ? (
        <div
          style={{ height }}
          className="flex items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-950/60 px-4 text-center text-xs text-slate-300"
        >
          Chưa đủ điểm đo để dựng đồ thị. Hãy ghi ít nhất 2 điểm đo ở bảng số liệu.
        </div>
      ) : (
        <div style={{ width: '100%', height }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={sortedData}
              margin={{ top: 10, right: 16, bottom: showLegend ? 28 : 22, left: 12 }}
            >
              <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
              <XAxis
                dataKey={xKey}
                type="number"
                domain={resolvedXDomain}
                {...(hasCustomXTicks ? { ticks: xTicks } : {})}
                allowDecimals={resolvedXAllowDecimals}
                tickFormatter={(val) => formatAxisTick(val, xTickDecimals)}
                tick={{ fill: '#cbd5e1', fontSize: 11 }}
                stroke="#475569"
                label={{
                  value: xLabel,
                  position: 'insideBottom',
                  offset: -12,
                  fill: '#cbd5e1',
                  fontSize: 11,
                }}
              />
              <YAxis
                type="number"
                width={54}
                domain={yDomain}
                {...(hasCustomYTicks ? { ticks: yTicks } : {})}
                tickFormatter={(val) => formatAxisTick(val, yTickDecimals)}
                tick={{ fill: '#cbd5e1', fontSize: 11 }}
                stroke="#475569"
                label={{
                  value: yLabel,
                  angle: -90,
                  position: 'insideLeft',
                  dx: -4,
                  style: { textAnchor: 'middle', fill: '#cbd5e1', fontSize: 11 },
                }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#f8fafc',
                }}
                labelFormatter={(labelVal) =>
                  `${xLabel}: ${decimalComma ? String(labelVal).replace('.', ',') : labelVal}`
                }
                formatter={(val, name) => {
                  const displayVal =
                    decimalComma && typeof val === 'number'
                      ? String(val).replace('.', ',')
                      : val;
                  return [displayVal, name];
                }}
              />
              {showLegend && (
                <Legend
                  verticalAlign="bottom"
                  wrapperStyle={{ fontSize: '11px', paddingTop: '12px', color: '#cbd5e1' }}
                />
              )}
              {connectPoints && (
                <Line
                  type="monotone"
                  dataKey={yKey}
                  name={seriesName}
                  stroke={color}
                  strokeWidth={2}
                  dot={{ r: 3.5, fill: color, strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                  isAnimationActive={false}
                />
              )}
              {showTrendline && fit && (
                <Line
                  type="linear"
                  dataKey="__fitY"
                  name={legendTrendLabel}
                  stroke="#f59e0b"
                  strokeWidth={1.75}
                  strokeDasharray="5 4"
                  dot={false}
                  isAnimationActive={false}
                />
              )}
              <Scatter
                name={seriesName}
                dataKey={yKey}
                fill={color}
                shape={scatterShape}
                isAnimationActive={false}
              >
                {uncertaintyKey && (
                  <ErrorBar
                    dataKey={uncertaintyKey}
                    width={4}
                    strokeWidth={1.4}
                    stroke="#94a3b8"
                    direction="y"
                  />
                )}
              </Scatter>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
