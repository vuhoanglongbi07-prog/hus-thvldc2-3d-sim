import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  FileCode2,
  KeyRound,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Wrench,
} from 'lucide-react';
import {
  HUS_EXAMINER_SYSTEM_PROMPT,
  LAB_01_FAULT_TO_ORAL_MAP,
  LAB_01_ORAL_EXAM_BANK,
} from '../../data/lab01StudyData.js';

const STORAGE_KEYS = {
  saveEnabled: 'hus_oral_byok_save_enabled',
  provider: 'hus_oral_byok_provider',
  geminiKey: 'hus_oral_byok_gemini_key',
  openaiKey: 'hus_oral_byok_openai_key',
  geminiModel: 'hus_oral_byok_gemini_model',
  openaiModel: 'hus_oral_byok_openai_model',
};

const LAYER_FILTERS = [
  { id: 'all', label: 'Tất cả (5 tầng)' },
  { id: 1, label: 'Tầng 1: Sơ đồ' },
  { id: 2, label: 'Tầng 2: Điều kiện' },
  { id: 3, label: 'Tầng 3: Đồ thị' },
  { id: 4, label: 'Tầng 4: Biến thể' },
  { id: 5, label: 'Tầng 5: Sai số & Sự cố' },
];

const MODE_LABELS = {
  short: 'Đoản mạch (Bảng 2)',
  open: 'Hở mạch (Bảng 3)',
  matched: 'Phối hợp trở kháng R = Z₀',
};

const PROBE_LABELS = {
  current: 'Đầu dò dòng (cuộn cảm)',
  voltage: 'Đầu dò áp (2 chân tiếp xúc)',
};

function normalizeViText(raw) {
  if (!raw) return '';
  return String(raw)
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/λ/g, 'lambda')
    .replace(/ε/g, 'eps')
    .replace(/γ/g, 'gamma')
    .replace(/ω/g, 'omega')
    .replace(/−/g, '-')
    .replace(/–/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesKeyword(normalizedAnswer, rawLowerAnswer, keyword) {
  const normKey = normalizeViText(keyword);
  if (!normKey) return false;
  if (normalizedAnswer.includes(normKey) || rawLowerAnswer.includes(keyword.toLowerCase())) {
    return true;
  }
  if (normKey.includes(',')) {
    const dotVariant = normKey.replace(/,/g, '.');
    if (normalizedAnswer.includes(dotVariant)) return true;
  }
  if (normKey.includes('.')) {
    const commaVariant = normKey.replace(/\./g, ',');
    if (normalizedAnswer.includes(commaVariant)) return true;
  }
  if (normKey.includes('lambda/4') && normalizedAnswer.includes('a = l/4')) return true;
  return false;
}

function evaluateOfflineRubric(answerText, question) {
  const rawLower = String(answerText || '').toLowerCase();
  const normalized = normalizeViText(answerText);

  const matchedPoints = [];
  const missingPoints = [];

  for (const point of question.requiredPoints || []) {
    const hit = (point.keywords || []).some((kw) => matchesKeyword(normalized, rawLower, kw));
    if (hit) {
      matchedPoints.push(point);
    } else {
      missingPoints.push(point);
    }
  }

  const triggeredTraps = [];
  const avoidedTraps = [];
  for (const trap of question.traps || []) {
    const hit = (trap.triggerKeywords || []).some((kw) => matchesKeyword(normalized, rawLower, kw));
    if (hit) {
      triggeredTraps.push(trap);
    } else {
      avoidedTraps.push(trap);
    }
  }

  const totalCount = (question.requiredPoints || []).length;
  const matchedCount = matchedPoints.length;
  const pct = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  return {
    matchedCount,
    totalCount,
    pct,
    matchedPoints,
    missingPoints,
    triggeredTraps,
    avoidedTraps,
  };
}

function buildLiveContextSummary(labContext, activeFaultInfo) {
  if (!labContext) return 'Chưa gắn trạng thái trực tiếp từ bàn thí nghiệm 3D.';
  const modeText = MODE_LABELS[labContext.mode] || labContext.mode || 'Chưa rõ';
  const probeText = PROBE_LABELS[labContext.probeType] || labContext.probeType || 'Chưa rõ';
  const sText = Number.isFinite(Number(labContext.sCm))
    ? `${Number(labContext.sCm).toFixed(2).replace('.', ',')} cm`
    : 'Chưa rõ';
  const wiringText = labContext.wiringValid ? 'Mạch chuẩn' : 'Mạch đang hở/lệch chuẩn';
  const faultsText =
    Array.isArray(labContext.activeFaults) && labContext.activeFaults.length > 0
      ? labContext.activeFaults.map((fid) => LAB_01_FAULT_TO_ORAL_MAP[fid]?.title || fid).join('; ')
      : 'Không có sự cố';
  const faultNote = activeFaultInfo
    ? ` | Câu gợi ý từ sự cố 3D: "${activeFaultInfo.drillPrompt}"`
    : '';
  return `Chế độ đầu cuối: ${modeText}; Đầu dò: ${probeText}; Tọa độ S = ${sText}; Trạng thái dây: ${wiringText}; Sự cố đang bật: ${faultsText}${faultNote}.`;
}

function safeReadStorage(key, fallback = '') {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export default function OralExamTrainer({
  labContext = null,
  studyIntent = null,
  fallbackQA = [],
}) {
  const questionBank = LAB_01_ORAL_EXAM_BANK.length > 0 ? LAB_01_ORAL_EXAM_BANK : fallbackQA;

  const [mode, setMode] = useState('offline'); // 'offline' | 'byok'
  const [layerFilter, setLayerFilter] = useState('all');
  const [selectedQuestionId, setSelectedQuestionId] = useState(questionBank[0]?.id || '');
  const [tierStep, setTierStep] = useState(1);
  const [answerText, setAnswerText] = useState('');
  const [rubricResult, setRubricResult] = useState(null);
  const [inputNotice, setInputNotice] = useState('');

  // BYOK state
  const [saveToStorage, setSaveToStorage] = useState(
    () => safeReadStorage(STORAGE_KEYS.saveEnabled, 'false') === 'true'
  );
  const [provider, setProvider] = useState(
    () => safeReadStorage(STORAGE_KEYS.provider, 'gemini') || 'gemini'
  );
  const [geminiModel, setGeminiModel] = useState(
    () => safeReadStorage(STORAGE_KEYS.geminiModel, 'gemini-2.5-flash') || 'gemini-2.5-flash'
  );
  const [openaiModel, setOpenaiModel] = useState(
    () => safeReadStorage(STORAGE_KEYS.openaiModel, 'gpt-4o-mini') || 'gpt-4o-mini'
  );
  const [geminiKey, setGeminiKey] = useState(() =>
    safeReadStorage(STORAGE_KEYS.saveEnabled, 'false') === 'true'
      ? safeReadStorage(STORAGE_KEYS.geminiKey, '')
      : ''
  );
  const [openaiKey, setOpenaiKey] = useState(() =>
    safeReadStorage(STORAGE_KEYS.saveEnabled, 'false') === 'true'
      ? safeReadStorage(STORAGE_KEYS.openaiKey, '')
      : ''
  );
  const [showApiKey, setShowApiKey] = useState(false);
  const [showPromptPanel, setShowPromptPanel] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [aiNotice, setAiNotice] = useState('');

  const primaryFaultId = useMemo(() => {
    if (!labContext?.activeFaults || labContext.activeFaults.length === 0) return null;
    return (
      labContext.activeFaults.find((fid) => Boolean(LAB_01_FAULT_TO_ORAL_MAP[fid])) ||
      labContext.activeFaults[0]
    );
  }, [labContext]);

  const activeFaultInfo = primaryFaultId ? LAB_01_FAULT_TO_ORAL_MAP[primaryFaultId] || null : null;

  const filteredQuestions = useMemo(() => {
    if (layerFilter === 'all') return questionBank;
    return questionBank.filter((q) => q.layer === layerFilter);
  }, [questionBank, layerFilter]);

  const activeQuestion = useMemo(
    () => questionBank.find((q) => q.id === selectedQuestionId) || questionBank[0] || null,
    [questionBank, selectedQuestionId]
  );

  const activeTierObj = useMemo(() => {
    if (!activeQuestion?.tiers) return null;
    return (
      activeQuestion.tiers.find((t) => t.tier === tierStep) || activeQuestion.tiers[0] || null
    );
  }, [activeQuestion, tierStep]);

  // Đồng bộ khi người dùng mở từ một nút sự cố 3D hoặc intent cụ thể
  useEffect(() => {
    if (!studyIntent) return;
    if (studyIntent.useActiveFault && activeFaultInfo) {
      setLayerFilter('all');
      setSelectedQuestionId(activeFaultInfo.recommendedQuestionId);
      setTierStep(activeFaultInfo.targetTier || 2);
      setRubricResult(null);
      setAiResponse('');
      setInputNotice('');
      setAiNotice('');
      return;
    }
    if (studyIntent.questionId) {
      const target = questionBank.find((q) => q.id === studyIntent.questionId);
      if (target) {
        setLayerFilter('all');
        setSelectedQuestionId(target.id);
        setTierStep(studyIntent.targetTier || 1);
        setRubricResult(null);
        setAiResponse('');
        setInputNotice('');
        setAiNotice('');
      }
    }
  }, [studyIntent, activeFaultInfo, questionBank]);

  // Lưu tùy chọn localStorage khi người dùng chủ động bật
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saveEnabled, String(saveToStorage));
      if (saveToStorage) {
        window.localStorage.setItem(STORAGE_KEYS.provider, provider);
        window.localStorage.setItem(STORAGE_KEYS.geminiModel, geminiModel);
        window.localStorage.setItem(STORAGE_KEYS.openaiModel, openaiModel);
        window.localStorage.setItem(STORAGE_KEYS.geminiKey, geminiKey);
        window.localStorage.setItem(STORAGE_KEYS.openaiKey, openaiKey);
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.geminiKey);
        window.localStorage.removeItem(STORAGE_KEYS.openaiKey);
      }
    } catch {
      // Bỏ qua nếu trình duyệt chặn lưu trữ cục bộ
    }
  }, [saveToStorage, provider, geminiModel, openaiModel, geminiKey, openaiKey]);

  const currentApiKey = provider === 'gemini' ? geminiKey : openaiKey;
  const setCurrentApiKey = provider === 'gemini' ? setGeminiKey : setOpenaiKey;
  const currentModel = provider === 'gemini' ? geminiModel : openaiModel;
  const setCurrentModel = provider === 'gemini' ? setGeminiModel : setOpenaiModel;

  const handleJumpToActiveFault = () => {
    if (activeFaultInfo) {
      setLayerFilter('all');
      setSelectedQuestionId(activeFaultInfo.recommendedQuestionId);
      setTierStep(activeFaultInfo.targetTier || 2);
      setRubricResult(null);
      setAiResponse('');
      setInputNotice('');
      setAiNotice('');
      return;
    }
    if (labContext?.recommendedQuestionId) {
      setLayerFilter('all');
      setSelectedQuestionId(labContext.recommendedQuestionId);
      setTierStep(2);
      setRubricResult(null);
      setAiResponse('');
      return;
    }
    setLayerFilter(5);
    setSelectedQuestionId('q_l5_errors_faults');
    setTierStep(2);
    setRubricResult(null);
  };

  const handleSelectQuestion = (qid) => {
    setSelectedQuestionId(qid);
    setTierStep(1);
    setRubricResult(null);
    setAiResponse('');
    setInputNotice('');
    setAiNotice('');
  };

  const handleGradeOffline = () => {
    if (!activeQuestion) return;
    if (!answerText.trim()) {
      setInputNotice('Hãy nhập câu trả lời của bạn trước khi bấm chấm theo rubric HUS.');
      return;
    }
    setInputNotice('');
    const result = evaluateOfflineRubric(answerText, activeQuestion);
    setRubricResult(result);
  };

  const handleClearApiKey = () => {
    setGeminiKey('');
    setOpenaiKey('');
    setSaveToStorage(false);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.geminiKey);
      window.localStorage.removeItem(STORAGE_KEYS.openaiKey);
      window.localStorage.setItem(STORAGE_KEYS.saveEnabled, 'false');
    } catch {
      // Bỏ qua nếu không truy cập được localStorage
    }
    setAiNotice('Đã xóa khóa API khỏi bộ nhớ trình duyệt.');
  };

  const handleCopyPrompt = async () => {
    try {
      const liveSummary = buildLiveContextSummary(labContext, activeFaultInfo);
      const fullPrompt = `${HUS_EXAMINER_SYSTEM_PROMPT}\n\n5. TRẠNG THÁI BÀN THÍ NGHIỆM 3D HIỆN TẠI:\n${liveSummary}`;
      await navigator.clipboard.writeText(fullPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      setCopiedPrompt(false);
    }
  };

  const handleSendToByokAi = async () => {
    if (!activeQuestion || !activeTierObj) return;
    if (!answerText.trim()) {
      setAiNotice('Hãy nhập câu trả lời của bạn để gửi cho giảng viên AI nhận xét.');
      return;
    }
    if (!currentApiKey.trim()) {
      setAiNotice(
        'Bạn chưa nhập khóa API. Hãy dán khóa Gemini/OpenAI ở phía trên hoặc chuyển sang chế độ Rubric nội bộ HUS để chấm ngay không cần khóa.'
      );
      return;
    }

    setAiLoading(true);
    setAiNotice('');
    setAiResponse('');

    const liveSummary = buildLiveContextSummary(labContext, activeFaultInfo);
    const userPayload = [
      `Câu hỏi đang ôn (${activeQuestion.layerName} — ${activeTierObj.label}):`,
      activeTierObj.prompt,
      activeFaultInfo ? `Tình huống 3D gắn kèm: ${activeFaultInfo.title} — ${activeFaultInfo.symptom}` : '',
      `Trạng thái bàn thí nghiệm 3D: ${liveSummary}`,
      `Câu trả lời của sinh viên:\n"${answerText.trim()}"`,
      'Hãy chấm thẳng theo rubric Bài 1 HUS (đúng 4 mục, dùng đúng từ "sai số", chỉ ra ý thiếu, bẫy và cách nói miệng tự nhiên).',
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      let replyText = '';
      if (provider === 'gemini') {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          currentModel.trim() || 'gemini-2.5-flash'
        )}:generateContent?key=${encodeURIComponent(currentApiKey.trim())}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: HUS_EXAMINER_SYSTEM_PROMPT }],
            },
            contents: [
              {
                role: 'user',
                parts: [{ text: userPayload }],
              },
            ],
            generationConfig: {
              temperature: 0.35,
              maxOutputTokens: 900,
            },
          }),
        });
        if (!res.ok) {
          throw new Error(`HTTP_${res.status}`);
        }
        const json = await res.json();
        replyText =
          json?.candidates?.[0]?.content?.parts
            ?.map((part) => part.text || '')
            .join('\n')
            .trim() || '';
      } else {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${currentApiKey.trim()}`,
          },
          body: JSON.stringify({
            model: currentModel.trim() || 'gpt-4o-mini',
            temperature: 0.35,
            messages: [
              { role: 'system', content: HUS_EXAMINER_SYSTEM_PROMPT },
              { role: 'user', content: userPayload },
            ],
          }),
        });
        if (!res.ok) {
          throw new Error(`HTTP_${res.status}`);
        }
        const json = await res.json();
        replyText = json?.choices?.[0]?.message?.content?.trim() || '';
      }

      if (!replyText) {
        setAiNotice(
          'Máy chủ AI không trả về nội dung phản hồi. Bạn có thể bấm nút chấm bằng Rubric nội bộ HUS ngay bên dưới.'
        );
      } else {
        setAiResponse(replyText);
      }
    } catch (err) {
      const codeHint = err?.message ? ` (${err.message})` : '';
      setAiNotice(
        `Không kết nối được tới dịch vụ AI hoặc khóa API chưa hợp lệ${codeHint}. Bạn có thể bấm nút chuyển sang chế độ Rubric nội bộ HUS để chấm ngay lập tức.`
      );
    } finally {
      setAiLoading(false);
    }
  };

  if (!activeQuestion) {
    return (
      <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-6 text-center text-sm text-slate-300">
        Chưa có dữ liệu câu hỏi vấn đáp cho bài thí nghiệm này.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Banner trạng thái bàn 3D & nút luyện ngay theo sự cố 3D */}
      {labContext && (
        <section
          aria-label="Trạng thái bàn thí nghiệm 3D"
          className={`rounded-xl border p-3.5 ${
            activeFaultInfo || !labContext.wiringValid
              ? 'border-amber-500/50 bg-amber-950/25'
              : 'border-sky-500/35 bg-slate-950/80'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-100">
                <Wrench className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Đồng bộ trạng thái bàn thí nghiệm 3D hiện tại</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                <span className="font-semibold text-sky-300">
                  {MODE_LABELS[labContext.mode] || labContext.mode}
                </span>{' '}
                • {PROBE_LABELS[labContext.probeType] || labContext.probeType} •{' '}
                <span className="font-mono tabular-nums text-emerald-300">
                  S = {Number(labContext.sCm ?? 0).toFixed(2).replace('.', ',')} cm
                </span>{' '}
                •{' '}
                <span className={labContext.wiringValid ? 'text-emerald-300' : 'text-amber-300'}>
                  {labContext.wiringValid ? 'Mạch chuẩn' : 'Cần kiểm tra lại dây nối'}
                </span>
              </p>
              {activeFaultInfo ? (
                <div className="rounded-lg border border-amber-500/30 bg-slate-950/75 p-2 text-xs text-amber-100">
                  <p className="font-semibold text-amber-300">
                    Sự cố 3D đang bật: {activeFaultInfo.title}
                  </p>
                  <p className="mt-0.5 text-slate-200">{activeFaultInfo.symptom}</p>
                </div>
              ) : (
                labContext.faultSummary && (
                  <p className="text-xs text-slate-300">{labContext.faultSummary}</p>
                )
              )}
            </div>

            <button
              type="button"
              onClick={handleJumpToActiveFault}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-2 text-xs font-semibold text-white shadow transition hover:bg-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Luyện theo sự cố 3D hiện tại</span>
            </button>
          </div>
        </section>
      )}

      {/* Bộ chuyển 2 chế độ: Rubric nội bộ vs BYOK AI */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setMode('offline')}
          className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
            mode === 'offline'
              ? 'border-emerald-500/70 bg-emerald-950/40 text-emerald-200'
              : 'border-slate-700 bg-slate-950/70 text-slate-200 hover:bg-slate-800'
          }`}
        >
          <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>Rubric nội bộ HUS (Không cần API key)</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('byok')}
          className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
            mode === 'byok'
              ? 'border-sky-500/70 bg-sky-950/45 text-sky-200'
              : 'border-slate-700 bg-slate-950/70 text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Sparkles className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <span>Hỏi đáp AI trực tiếp (Gemini / OpenAI)</span>
        </button>
      </div>

      {/* Bộ lọc 5 tầng & danh sách câu hỏi */}
      <div className="space-y-2 rounded-xl border border-slate-700/80 bg-slate-950/80 p-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lọc câu hỏi theo 5 tầng HUS">
          {LAYER_FILTERS.map((lf) => (
            <button
              key={String(lf.id)}
              type="button"
              onClick={() => {
                setLayerFilter(lf.id);
                const firstInLayer =
                  lf.id === 'all'
                    ? questionBank[0]
                    : questionBank.find((q) => q.layer === lf.id);
                if (firstInLayer) {
                  handleSelectQuestion(firstInLayer.id);
                }
              }}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                layerFilter === lf.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {lf.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center">
          <label htmlFor="oral-question-select" className="text-xs font-semibold text-slate-200 shrink-0">
            Chọn tình huống ({filteredQuestions.length}):
          </label>
          <select
            id="oral-question-select"
            value={activeQuestion.id}
            onChange={(e) => handleSelectQuestion(e.target.value)}
            className="w-full cursor-pointer rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {filteredQuestions.map((q) => (
              <option key={q.id} value={q.id}>
                [{q.layerName}] {q.shortTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Khung hỏi xoáy 3 tầng */}
      <section className="space-y-3 rounded-xl border border-slate-700 bg-slate-950/90 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded bg-amber-500/20 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
            {activeQuestion.layerName}
          </span>
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Chuỗi hỏi xoáy 3 tầng">
            {(activeQuestion.tiers || []).map((t) => (
              <button
                key={t.tier}
                type="button"
                role="tab"
                aria-selected={tierStep === t.tier}
                onClick={() => setTierStep(t.tier)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  tierStep === t.tier
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                <span>Tầng {t.tier}</span>
                {t.tier < 3 && <ChevronRight className="h-3 w-3 opacity-75" aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">
            {activeTierObj?.label || `Tầng ${tierStep}`}
          </p>
          <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-100">
            {activeTierObj?.prompt}
          </p>
          {activeFaultInfo && activeFaultInfo.recommendedQuestionId === activeQuestion.id && (
            <p className="mt-2 rounded border border-amber-500/30 bg-amber-950/30 px-2.5 py-1.5 text-xs text-amber-200">
              <strong className="text-amber-300">Câu hỏi xoáy theo sự cố 3D:</strong>{' '}
              {activeFaultInfo.drillPrompt}
            </p>
          )}
        </div>

        {/* Cấu hình BYOK khi ở chế độ AI */}
        {mode === 'byok' && (
          <div className="space-y-2.5 rounded-xl border border-sky-500/35 bg-slate-900/80 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-200">
                <KeyRound className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>Cấu hình API cá nhân trên trình duyệt (BYOK)</span>
              </div>
              <button
                type="button"
                onClick={() => setShowPromptPanel((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-100 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <FileCode2 className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span>{showPromptPanel ? 'Ẩn System Prompt HUS' : 'Xem & Sao chép System Prompt'}</span>
              </button>
            </div>

            {showPromptPanel && (
              <div className="space-y-2 rounded-lg border border-slate-700 bg-slate-950 p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-amber-300">
                    Prompt hệ thống Giảng viên HUS (kèm số liệu Bài 1 khóa cứng)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-100 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {copiedPrompt ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedPrompt ? 'Đã chép Prompt' : 'Sao chép System Prompt'}</span>
                  </button>
                </div>
                <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded border border-slate-800 bg-slate-900 p-2 font-mono text-[11px] leading-relaxed text-slate-200">
                  {HUS_EXAMINER_SYSTEM_PROMPT}
                </pre>
              </div>
            )}

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <label htmlFor="byok-provider" className="mb-1 block text-xs font-medium text-slate-200">
                  Nhà cung cấp AI
                </label>
                <select
                  id="byok-provider"
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full cursor-pointer rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <option value="gemini">Google Gemini (gemini-2.5-flash)</option>
                  <option value="openai">OpenAI (gpt-4o-mini)</option>
                </select>
              </div>
              <div>
                <label htmlFor="byok-model" className="mb-1 block text-xs font-medium text-slate-200">
                  Tên mô hình (Model)
                </label>
                <input
                  id="byok-model"
                  type="text"
                  value={currentModel}
                  onChange={(e) => setCurrentModel(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="byok-api-key" className="block text-xs font-medium text-slate-200">
                Khóa API ({provider === 'gemini' ? 'Gemini API Key' : 'OpenAI API Key'})
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 min-w-[200px]">
                  <input
                    id="byok-api-key"
                    type={showApiKey ? 'text' : 'password'}
                    value={currentApiKey}
                    onChange={(e) => setCurrentApiKey(e.target.value)}
                    placeholder={
                      provider === 'gemini' ? 'Dán khóa AIza... của bạn' : 'Dán khóa sk-... của bạn'
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-3 pr-10 text-xs text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey((prev) => !prev)}
                    aria-label={showApiKey ? 'Ẩn khóa API' : 'Hiện khóa API'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {showApiKey ? (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleClearApiKey}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Trash2 className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
                  <span>Xóa khóa</span>
                </button>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-200">
                <input
                  type="checkbox"
                  checked={saveToStorage}
                  onChange={(e) => setSaveToStorage(e.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded border-slate-600 bg-slate-950 text-sky-500 focus-visible:ring-2 focus-visible:ring-sky-400"
                />
                <span>Lưu khóa tạm trên trình duyệt này (localStorage; mặc định tắt)</span>
              </label>
            </div>
          </div>
        )}

        {/* Ô nhập câu trả lời của sinh viên */}
        <div className="space-y-2">
          <label htmlFor="oral-student-answer" className="block text-xs font-semibold text-slate-200">
            Câu trả lời thử của bạn (gõ như lúc trả lời miệng với thầy/cô):
          </label>
          <textarea
            id="oral-student-answer"
            rows={4}
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            placeholder="Ví dụ: Dây Lecher gồm hai thanh song song dài 88,2 cm nối máy phát UHF 433,92 MHz chế độ CW qua vòng dipole..."
            className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm leading-relaxed text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {mode === 'offline' ? (
                <button
                  type="button"
                  onClick={handleGradeOffline}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow transition hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Chấm theo Rubric HUS</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={handleSendToByokAi}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{aiLoading ? 'Đang hỏi giảng viên AI...' : 'Gửi giảng viên AI chấm'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setAnswerText('');
                  setRubricResult(null);
                  setAiResponse('');
                  setInputNotice('');
                  setAiNotice('');
                }}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Làm lại</span>
              </button>
            </div>

            {tierStep < 3 && (
              <button
                type="button"
                onClick={() => setTierStep((prev) => Math.min(3, prev + 1))}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-lg border border-sky-500/50 bg-sky-950/50 px-3 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Sang tầng tiếp theo (Tầng {tierStep + 1})</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {inputNotice && (
          <p className="rounded-lg border border-amber-500/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-200">
            {inputNotice}
          </p>
        )}

        {aiNotice && (
          <div className="space-y-2 rounded-lg border border-amber-500/40 bg-amber-950/30 px-3 py-2.5 text-xs text-amber-100">
            <p>{aiNotice}</p>
            {answerText.trim() && (
              <button
                type="button"
                onClick={() => {
                  setMode('offline');
                  handleGradeOffline();
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chấm ngay bằng Rubric nội bộ HUS</span>
              </button>
            )}
          </div>
        )}
      </section>

      {/* Kết quả chấm Rubric nội bộ */}
      {rubricResult && (
        <section
          aria-label="Kết quả chấm theo rubric HUS"
          className="space-y-3 rounded-xl border border-emerald-500/40 bg-slate-950/90 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-100">
              Nhận xét theo Rubric chuẩn HUS
            </h3>
            <span className="rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3 py-0.5 font-mono text-xs font-bold text-emerald-300">
              Đạt {rubricResult.matchedCount}/{rubricResult.totalCount} ý bắt buộc ({rubricResult.pct}%)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3">
              <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ý đã nêu đúng ({rubricResult.matchedPoints.length})</span>
              </p>
              {rubricResult.matchedPoints.length === 0 ? (
                <p className="mt-1.5 text-xs text-slate-300">
                  Chưa khớp từ khóa trọng tâm nào. Hãy xem mục ý còn thiếu bên cạnh.
                </p>
              ) : (
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-200">
                  {rubricResult.matchedPoints.map((pt) => (
                    <li key={pt.id}>{pt.label}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-lg border border-amber-500/35 bg-amber-950/25 p-3">
              <p className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ý bắt buộc còn thiếu ({rubricResult.missingPoints.length})</span>
              </p>
              {rubricResult.missingPoints.length === 0 ? (
                <p className="mt-1.5 text-xs text-emerald-200">
                  Bạn đã nêu đủ các ý cốt lõi của câu hỏi này.
                </p>
              ) : (
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-100">
                  {rubricResult.missingPoints.map((pt) => (
                    <li key={pt.id}>{pt.label}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Bẫy thường gặp */}
          <div className="rounded-lg border border-orange-500/35 bg-orange-950/25 p-3">
            <p className="text-xs font-bold text-orange-300">Bẫy thường gặp &amp; điểm dễ bị vặn</p>
            {rubricResult.triggeredTraps.length > 0 && (
              <div className="mt-1.5 space-y-1 rounded border border-rose-500/40 bg-rose-950/40 p-2 text-xs text-rose-100">
                <p className="font-semibold text-rose-300">Cảnh báo — Câu trả lời đang chạm bẫy:</p>
                {rubricResult.triggeredTraps.map((trap) => (
                  <p key={trap.id}>
                    • <strong>{trap.label}:</strong> {trap.warning}
                  </p>
                ))}
              </div>
            )}
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-200">
              {(activeQuestion.traps || []).map((trap) => (
                <li key={trap.id}>
                  <strong className="text-orange-200">{trap.label}:</strong> {trap.warning}
                </li>
              ))}
            </ul>
          </div>

          {/* Gợi ý trả lời miệng tự nhiên */}
          <div className="rounded-lg border border-sky-500/35 bg-sky-950/25 p-3">
            <p className="text-xs font-bold text-sky-300">
              Gợi ý trả lời miệng tự nhiên (giọng sinh viên thực hành thật)
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
              {activeQuestion.sampleStudentAnswer}
            </p>
          </div>
        </section>
      )}

      {/* Phản hồi từ BYOK AI */}
      {aiResponse && (
        <section
          aria-label="Phản hồi từ giảng viên AI"
          className="space-y-2 rounded-xl border border-sky-500/45 bg-slate-950/95 p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wide text-sky-300">
              Nhận xét của Giảng viên AI (Chuẩn HUS)
            </p>
            {tierStep < 3 && (
              <button
                type="button"
                onClick={() => setTierStep((prev) => Math.min(3, prev + 1))}
                className="inline-flex cursor-pointer items-center gap-1 rounded bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Trả lời tiếp Tầng {tierStep + 1}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>
          <div className="whitespace-pre-line text-sm leading-relaxed text-slate-100">
            {aiResponse}
          </div>
        </section>
      )}

      {/* Khung xem nhanh đáp án mẫu & bẫy ngay cả khi chưa nhập câu trả lời */}
      {!rubricResult && (
        <details className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs text-slate-200">
          <summary className="cursor-pointer font-semibold text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
            Xem trước sườn ý bắt buộc, bẫy và gợi ý trả lời miệng cho câu này
          </summary>
          <div className="mt-3 space-y-2.5">
            <div>
              <p className="font-semibold text-emerald-300">Ý bắt buộc cần có:</p>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-200">
                {(activeQuestion.requiredPoints || []).map((pt) => (
                  <li key={pt.id}>{pt.label}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-orange-300">Bẫy hay bị vặn:</p>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-200">
                {(activeQuestion.traps || []).map((trap) => (
                  <li key={trap.id}>
                    <strong>{trap.label}:</strong> {trap.warning}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-sky-500/30 bg-sky-950/25 p-2.5">
              <p className="font-semibold text-sky-300">Cách nói miệng mẫu:</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-100">
                {activeQuestion.sampleStudentAnswer}
              </p>
            </div>
          </div>
        </details>
      )}
    </div>
  );
}
