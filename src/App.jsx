import React, { useCallback, useMemo, useState } from 'react';
import { Atom, BookOpenCheck } from 'lucide-react';
import LabStudyDrawer from './components/hud/LabStudyDrawer.jsx';
import {
  LAB_CATALOG,
  resolveLabModule,
  resolveLabSpec,
  BenchPreviewLab,
  DEFAULT_STUDY_CONTENT,
} from './labs/index.js';

export default function App() {
  const [activeLabId, setActiveLabId] = useState('lab_01');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState('3d'); // '3d' | 'hud'
  const [activeLabContext, setActiveLabContext] = useState(null);
  const [studyTab, setStudyTab] = useState('eight');
  const [studyIntent, setStudyIntent] = useState(null);

  const activeLabMeta = useMemo(
    () => LAB_CATALOG.find((item) => item.id === activeLabId) || LAB_CATALOG[0],
    [activeLabId]
  );

  const activeLabSpec = useMemo(() => resolveLabSpec(activeLabMeta.id), [activeLabMeta.id]);

  const CustomLabComponent = useMemo(
    () => resolveLabModule(activeLabMeta.key),
    [activeLabMeta.key]
  );

  const handleOpenStudy = useCallback((tab = 'eight', intent = null) => {
    setStudyTab(tab || 'eight');
    setStudyIntent(intent || null);
    setDrawerOpen(true);
  }, []);

  const handleLabChange = useCallback((e) => {
    setActiveLabId(e.target.value);
    setActiveLabContext(null);
    setStudyIntent(null);
  }, []);

  const studyContent = activeLabSpec?.studyContent || DEFAULT_STUDY_CONTENT;
  const displayTitle = activeLabSpec?.meta?.title || activeLabMeta.title;
  const statusLabel = CustomLabComponent
    ? 'Đã có mô phỏng 3D'
    : activeLabSpec
    ? 'Đã có Spec & Ôn thi (Chờ Khung 2)'
    : activeLabMeta.status;

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100 lg:h-screen lg:overflow-hidden">
      {/* Thanh đầu trang */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/95 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-blue-600/20 text-sky-400">
            <Atom className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-slate-100 sm:text-base">
              Mô phỏng 3D &amp; Ôn thi Vấn đáp Thực hành Vật lý 2
            </h1>
            <p className="text-[11px] text-slate-300">
              ĐHKHTN (ĐHQGHN - HUS) • Trạng thái bài: <span className="text-sky-300">{statusLabel}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="lab-selector" className="sr-only">
            Chọn bài thí nghiệm
          </label>
          <select
            id="lab-selector"
            value={activeLabId}
            onChange={handleLabChange}
            className="min-h-[38px] cursor-pointer rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {LAB_CATALOG.map((lab) => {
              const spec = resolveLabSpec(lab.id);
              const has3D = Boolean(resolveLabModule(lab.key));
              const name = spec?.meta?.title || lab.title;
              return (
                <option key={lab.id} value={lab.id}>
                  Bài {lab.number}: {name} {has3D ? '(3D)' : ''}
                </option>
              );
            })}
          </select>

          <button
            type="button"
            onClick={() => handleOpenStudy('eight', null)}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            <span>Ôn thi 8 mục &amp; Báo cáo</span>
          </button>
        </div>
      </header>

      {/* Thanh chuyển đổi 3D / HUD trên màn hình nhỏ */}
      <div className="flex border-b border-slate-800 bg-slate-900 px-4 py-1.5 lg:hidden">
        <div className="grid w-full grid-cols-2 gap-1.5 rounded-lg bg-slate-950 p-1">
          <button
            type="button"
            onClick={() => setMobilePanel('3d')}
            className={`min-h-[38px] cursor-pointer rounded-md py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              mobilePanel === '3d' ? 'bg-blue-600 text-white' : 'text-slate-200'
            }`}
          >
            Bàn thí nghiệm 3D
          </button>
          <button
            type="button"
            onClick={() => setMobilePanel('hud')}
            className={`min-h-[38px] cursor-pointer rounded-md py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              mobilePanel === 'hud' ? 'bg-blue-600 text-white' : 'text-slate-200'
            }`}
          >
            Đồng hồ &amp; Số liệu HUD
          </button>
        </div>
      </div>

      {/* Vùng làm việc chính */}
      <main className="flex-1 overflow-hidden">
        {CustomLabComponent ? (
          <CustomLabComponent
            labMeta={activeLabMeta}
            labSpec={activeLabSpec}
            mobilePanel={mobilePanel}
            onOpenStudy={handleOpenStudy}
            onLabContextChange={setActiveLabContext}
          />
        ) : (
          <BenchPreviewLab
            labMeta={{ ...activeLabMeta, title: displayTitle }}
            mobilePanel={mobilePanel}
          />
        )}
      </main>

      {/* Drawer ôn thi 8 mục, báo cáo TNR 16 & vấn đáp 5 tầng */}
      <LabStudyDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        labTitle={`Bài ${activeLabMeta.number}: ${displayTitle}`}
        studyContent={studyContent}
        activeLabId={activeLabMeta.id}
        labContext={activeLabContext}
        initialTab={studyTab}
        studyIntent={studyIntent}
      />
    </div>
  );
}
