import React from 'react';
import { Plus, Trash2, Download, Table2 } from 'lucide-react';

/**
 * Bảng ghi số liệu thí nghiệm 2D HUD.
 * Phân biệt cột số liệu đo gốc (raw) và cột tính toán phái sinh; hỗ trợ xuất CSV và tóm tắt sai số.
 */
export default function DataTable({
  title = 'Bảng ghi số liệu thực nghiệm',
  columns = [],
  rows = [],
  summaryText = '',
  onRecordRow,
  onDeleteRow,
  onClearRows,
  recordButtonLabel = 'Ghi điểm đo hiện tại',
}) {
  const handleExportCsv = () => {
    if (!rows.length || !columns.length) return;
    const header = columns
      .map((col) => `"${col.label}${col.unit ? ` (${col.unit})` : ''}"`)
      .join(',');
    const body = rows.map((row) =>
      columns.map((col) => `"${row[col.key] ?? ''}"`).join(',')
    );
    const csvContent = `\uFEFF${[header, ...body].join('\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'so-lieu-thuc-hanh-vl2.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-xl border border-slate-700/80 bg-slate-900/95 p-3 shadow-lg">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-100">
          <Table2 className="h-3.5 w-3.5 text-sky-400" />
          <span>{title}</span>
          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
            {rows.length} dòng
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {onRecordRow && (
            <button
              type="button"
              onClick={onRecordRow}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{recordButtonLabel}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={rows.length === 0}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-600 bg-slate-800 px-2 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            title="Xuất bảng số liệu CSV"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CSV</span>
          </button>
          {onClearRows && (
            <button
              type="button"
              onClick={onClearRows}
              disabled={rows.length === 0}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-red-500/40 bg-red-950/50 px-2 py-1.5 text-xs font-medium text-red-200 transition hover:bg-red-900/60 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              title="Xóa toàn bộ bảng"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="max-h-56 overflow-auto rounded-lg border border-slate-700/80 bg-slate-950/80">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="sticky top-0 bg-slate-800/95 text-slate-200">
            <tr>
              <th className="border-b border-slate-700 px-2 py-1.5 font-semibold">#</th>
              {columns.map((col) => (
                <th key={col.key} className="border-b border-slate-700 px-2 py-1.5 font-semibold">
                  <div className="flex items-center gap-1">
                    <span>{col.label}</span>
                    {col.unit && <span className="text-[10px] text-slate-400">({col.unit})</span>}
                  </div>
                </th>
              ))}
              {onDeleteRow && <th className="border-b border-slate-700 px-2 py-1.5" />}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (onDeleteRow ? 2 : 1)}
                  className="px-3 py-5 text-center text-xs text-slate-400"
                >
                  Chưa có điểm đo nào. Điều chỉnh vị trí/thông số rồi bấm "{recordButtonLabel}".
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr key={row.id ?? idx} className="hover:bg-slate-900/80">
                  <td className="px-2 py-1.5 font-mono text-[11px] text-slate-400">{idx + 1}</td>
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-2 py-1.5 font-mono tabular-nums ${
                        col.raw === false ? 'text-amber-300' : 'text-slate-100'
                      }`}
                    >
                      {row[col.key] ?? '—'}
                    </td>
                  ))}
                  {onDeleteRow && (
                    <td className="px-2 py-1.5 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteRow(row.id ?? idx)}
                        className="cursor-pointer rounded p-1 text-slate-400 transition hover:bg-slate-800 hover:text-red-300"
                        aria-label={`Xóa dòng ${idx + 1}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {summaryText && (
        <div className="mt-2 rounded-md border border-slate-700/70 bg-slate-800/60 px-2.5 py-1.5 font-mono text-[11px] text-emerald-300">
          {summaryText}
        </div>
      )}
    </div>
  );
}
