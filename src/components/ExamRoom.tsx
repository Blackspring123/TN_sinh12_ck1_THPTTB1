import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  RotateCcw,
  Send,
  Shuffle,
  X,
  XCircle,
} from 'lucide-react';
import { QUESTION_MAP, QUESTIONS, TOPIC_MAP, TOPICS } from '../data/questions';
import {
  ActiveExamDraft,
  ExamAttempt,
  OptionLetter,
  Question,
  shuffleArray,
} from '../types';
import {
  formatDateTimeVi,
  formatDuration,
  loadActiveExamDraft,
  saveActiveExamDraft,
} from '../utils/storage';
import { playCelebrationSound, playTapSound } from '../utils/sound';
import { launchFireworks } from '../utils/fireworks';
import { QuestionDiagram } from './QuestionDiagram';
import { ConfirmDialog } from './ConfirmDialog';

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];
const COUNT_PRESETS = [10, 20, 30, 40, 50];

type ExamMode = 'setup' | 'taking' | 'review';
type NavFilter = 'all' | 'unanswered' | 'flagged';
type ReviewFilter = 'all' | 'wrong' | 'correct' | 'unanswered';

interface ExamRoomProps {
  initialTopicId?: string | null;
  reviewAttempt?: ExamAttempt | null;
  soundEnabled: boolean;
  onAttemptSaved: (attempt: ExamAttempt) => void;
  onExitReview: () => void;
  onGoToHistory: () => void;
  onExamActiveChange: (active: boolean) => void;
}

export function ExamRoom({
  initialTopicId,
  reviewAttempt,
  soundEnabled,
  onAttemptSaved,
  onExitReview,
  onGoToHistory,
  onExamActiveChange,
}: ExamRoomProps) {
  // Setup state
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>(
    initialTopicId ? [initialTopicId] : []
  );
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(true);
  const [timePreset, setTimePreset] = useState<number | 'auto' | 'none'>('auto');

  // Exam mode state
  const [mode, setMode] = useState<ExamMode>(reviewAttempt ? 'review' : 'setup');
  const [draft, setDraft] = useState<ActiveExamDraft | null>(null);
  const [savedDraftToResume, setSavedDraftToResume] = useState<ActiveExamDraft | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [activeReview, setActiveReview] = useState<ExamAttempt | null>(reviewAttempt ?? null);

  // Navigation & UI state
  const [navFilter, setNavFilter] = useState<NavFilter>('all');
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(null);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState<boolean>(false);
  const [submitDialogOpen, setSubmitDialogOpen] = useState<boolean>(false);
  const [exitDialogOpen, setExitDialogOpen] = useState<boolean>(false);

  const questionRefs = useRef<Record<string, HTMLElement | null>>({});

  // Sync external initialTopicId when navigating from overview topic list
  useEffect(() => {
    if (reviewAttempt) {
      setActiveReview(reviewAttempt);
      setMode('review');
      setReviewFilter('all');
      return;
    }
    if (initialTopicId) {
      setSelectedTopicIds([initialTopicId]);
      const poolLen = QUESTIONS.filter((q) => q.topicId === initialTopicId).length;
      setQuestionCount(poolLen);
      setMode('setup');
    }
  }, [initialTopicId, reviewAttempt]);

  // Load any unfinished draft when entering setup
  useEffect(() => {
    if (mode === 'setup') {
      setSavedDraftToResume(loadActiveExamDraft());
    }
  }, [mode]);

  // Tell App shell whether full exam workspace is active (to hide main header and maximize screen space like Azota)
  useEffect(() => {
    onExamActiveChange(mode === 'taking');
    return () => onExamActiveChange(false);
  }, [mode, onExamActiveChange]);

  // Available question pool based on selected topics
  const availableQuestions = useMemo(() => {
    if (selectedTopicIds.length === 0) return QUESTIONS;
    const set = new Set(selectedTopicIds);
    return QUESTIONS.filter((q) => set.has(q.topicId));
  }, [selectedTopicIds]);

  const effectiveCount = Math.max(1, Math.min(questionCount, availableQuestions.length));

  // Keep slider value bounded if user shrinks topic selection
  useEffect(() => {
    if (questionCount > availableQuestions.length && availableQuestions.length > 0) {
      setQuestionCount(availableQuestions.length);
    }
  }, [availableQuestions.length, questionCount]);

  // Live timer while taking exam
  useEffect(() => {
    if (mode !== 'taking' || !draft) return;
    const startMs = new Date(draft.startedAt).getTime();

    const updateTimer = () => {
      const elapsed = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
      setElapsedSeconds(elapsed);

      if (draft.timeLimitSeconds !== null && elapsed >= draft.timeLimitSeconds) {
        finalizeExam(draft, elapsed);
      }
    };

    updateTimer();
    const timer = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, draft?.id]);

  // Persist draft automatically while taking exam
  useEffect(() => {
    if (mode === 'taking' && draft) {
      saveActiveExamDraft(draft);
    }
  }, [mode, draft]);

  const takingQuestions: Question[] = useMemo(() => {
    const source = mode === 'taking' ? draft?.questionIds : activeReview?.questionIds;
    if (!source) return [];
    return source.map((id) => QUESTION_MAP[id]).filter(Boolean);
  }, [mode, draft?.questionIds, activeReview?.questionIds]);

  const topicQuestionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    QUESTIONS.forEach((q) => {
      counts[q.topicId] = (counts[q.topicId] || 0) + 1;
    });
    return counts;
  }, []);

  const toggleTopic = (topicId: string) => {
    setSelectedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const computeTimeLimit = (count: number): number | null => {
    if (timePreset === 'none') return null;
    if (timePreset === 'auto') return count * 60;
    return timePreset * 60;
  };

  const startNewExam = (customQuestionList?: Question[], customTitle?: string) => {
    const pool = customQuestionList ?? availableQuestions;
    if (pool.length === 0) return;

    const chosenCount = customQuestionList
      ? customQuestionList.length
      : Math.min(questionCount, pool.length);

    const ordered = shuffleQuestions ? shuffleArray(pool) : pool;
    const selected = ordered.slice(0, chosenCount);

    const title =
      customTitle ??
      (selectedTopicIds.length === 0
        ? `Đề tổng hợp ${selected.length} câu`
        : selectedTopicIds.length === 1
          ? `Đề ${TOPIC_MAP[selectedTopicIds[0]]?.shortTitle ?? 'chuyên đề'} (${selected.length} câu)`
          : `Đề ${selectedTopicIds.length} chủ đề (${selected.length} câu)`);

    const newDraft: ActiveExamDraft = {
      id: `exam-${Date.now()}`,
      title,
      topicIds: customQuestionList ? [] : selectedTopicIds,
      questionIds: selected.map((q) => q.id),
      answers: {},
      flaggedIds: [],
      startedAt: new Date().toISOString(),
      timeLimitSeconds: computeTimeLimit(selected.length),
    };

    setDraft(newDraft);
    setElapsedSeconds(0);
    setNavFilter('all');
    setMobilePaletteOpen(false);
    setMode('taking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resumeSavedExam = () => {
    if (!savedDraftToResume) return;
    setDraft(savedDraftToResume);
    setNavFilter('all');
    setMode('taking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const discardSavedExam = () => {
    saveActiveExamDraft(null);
    setSavedDraftToResume(null);
  };

  const handleSelectAnswer = (questionId: string, letter: OptionLetter) => {
    if (mode !== 'taking' || !draft) return;
    if (soundEnabled) playTapSound();
    setDraft({
      ...draft,
      answers: {
        ...draft.answers,
        [questionId]: letter,
      },
    });
  };

  const handleToggleFlag = (questionId: string) => {
    if (mode !== 'taking' || !draft) return;
    const exists = draft.flaggedIds.includes(questionId);
    setDraft({
      ...draft,
      flaggedIds: exists
        ? draft.flaggedIds.filter((id) => id !== questionId)
        : [...draft.flaggedIds, questionId],
    });
  };

  const finalizeExam = (currentDraft: ActiveExamDraft, durationSec: number) => {
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    currentDraft.questionIds.forEach((qid) => {
      const q = QUESTION_MAP[qid];
      if (!q) return;
      const picked = currentDraft.answers[qid];
      if (!picked) {
        unansweredCount += 1;
      } else if (picked === q.correctAnswer) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    });

    const attempt: ExamAttempt = {
      id: currentDraft.id,
      createdAt: new Date().toISOString(),
      title: currentDraft.title,
      topicIds: currentDraft.topicIds,
      questionIds: currentDraft.questionIds,
      answers: currentDraft.answers,
      flaggedIds: currentDraft.flaggedIds,
      correctCount,
      wrongCount,
      unansweredCount,
      totalQuestions: currentDraft.questionIds.length,
      durationSeconds: Math.max(1, durationSec),
      timeLimitSeconds: currentDraft.timeLimitSeconds,
    };

    saveActiveExamDraft(null);
    setDraft(null);
    setSubmitDialogOpen(false);
    setMobilePaletteOpen(false);
    setActiveReview(attempt);
    setReviewFilter('all');
    setMode('review');
    onAttemptSaved(attempt);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const accuracy = attempt.totalQuestions > 0 ? correctCount / attempt.totalQuestions : 0;
    if (accuracy >= 0.7) {
      launchFireworks(accuracy >= 0.9 ? 'grand' : 'streak');
      if (soundEnabled) playCelebrationSound();
    }
  };

  const scrollToQuestion = (questionId: string) => {
    setMobilePaletteOpen(false);
    const el = questionRefs.current[questionId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setFocusedQuestionId(questionId);
      window.setTimeout(() => {
        setFocusedQuestionId((prev) => (prev === questionId ? null : prev));
      }, 950);
    }
  };

  // === RENDER: SETUP VIEW ===
  if (mode === 'setup') {
    const presetMinutes: { value: number | 'auto' | 'none'; label: string }[] = [
      { value: 'auto', label: `Tự động (${effectiveCount} phút)` },
      { value: 15, label: '15 phút' },
      { value: 30, label: '30 phút' },
      { value: 45, label: '45 phút' },
      { value: 60, label: '60 phút' },
      { value: 'none', label: 'Không giới hạn' },
    ];

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Phòng thi thử trực tuyến
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Thiết lập số câu hỏi, chọn phạm vi kiến thức và làm bài theo giao diện cuộn kèm bảng
            danh sách câu hỏi như Azota và LMS.
          </p>
        </div>

        {/* Unfinished exam draft banner */}
        {savedDraftToResume && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-amber-900">
                Bạn có một bài thi đang làm dở: {savedDraftToResume.title}
              </p>
              <p className="mt-0.5 text-xs text-amber-800 tabular-nums">
                Đã trả lời {Object.keys(savedDraftToResume.answers).length}/
                {savedDraftToResume.questionIds.length} câu · Bắt đầu lúc{' '}
                {formatDateTimeVi(savedDraftToResume.startedAt)}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={discardSavedExam}
                className="px-3 py-2 text-xs font-medium text-amber-900 bg-white border border-amber-300 rounded-lg hover:bg-amber-100 transition-colors whitespace-nowrap"
              >
                Bỏ qua
              </button>
              <button
                type="button"
                onClick={resumeSavedExam}
                className="px-4 py-2 text-xs font-medium text-white bg-amber-700 rounded-lg hover:bg-amber-800 transition-colors whitespace-nowrap"
              >
                Tiếp tục làm bài
              </button>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {/* Configuration Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Question Count */}
            <section className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-base font-semibold text-slate-900">1. Số lượng câu hỏi</h2>
                <span className="text-sm font-mono font-medium text-[#0F766E] tabular-nums">
                  {effectiveCount} / {availableQuestions.length} câu
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {COUNT_PRESETS.filter((n) => n < availableQuestions.length).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setQuestionCount(n)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors tabular-nums whitespace-nowrap ${
                      effectiveCount === n
                        ? 'bg-[#0F766E] text-white border-[#0F766E]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {n} câu
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setQuestionCount(availableQuestions.length)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors tabular-nums whitespace-nowrap ${
                    effectiveCount === availableQuestions.length
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  Tất cả ({availableQuestions.length})
                </button>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <label htmlFor="question-count-slider" className="sr-only">
                  Chọn số câu hỏi tùy chỉnh
                </label>
                <input
                  id="question-count-slider"
                  type="range"
                  min={Math.min(1, availableQuestions.length)}
                  max={availableQuestions.length}
                  value={effectiveCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full accent-[#0F766E] cursor-pointer"
                />
                <input
                  type="number"
                  min={1}
                  max={availableQuestions.length}
                  value={effectiveCount}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (!Number.isNaN(val)) {
                      setQuestionCount(Math.max(1, Math.min(availableQuestions.length, val)));
                    }
                  }}
                  aria-label="Nhập số câu hỏi"
                  className="w-20 px-2.5 py-1.5 text-sm font-mono text-center border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E] tabular-nums"
                />
              </div>
            </section>

            {/* Step 2: Time & Shuffle */}
            <section className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
              <h2 className="text-base font-semibold text-slate-900">2. Thời gian làm bài & tùy chọn</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {presetMinutes.map((item) => (
                  <button
                    key={String(item.value)}
                    type="button"
                    onClick={() => setTimePreset(item.value)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      timePreset === item.value
                        ? 'bg-[#0F766E] text-white border-[#0F766E]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <label className="mt-5 flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={shuffleQuestions}
                  onChange={(e) => setShuffleQuestions(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#0F766E] cursor-pointer"
                />
                <span className="text-sm text-slate-700">
                  Xáo trộn ngẫu nhiên thứ tự câu hỏi trong đề
                </span>
              </label>
            </section>

            {/* Step 3: Topic Selection */}
            <section className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-900">3. Phạm vi chủ đề</h2>
                <button
                  type="button"
                  onClick={() => setSelectedTopicIds([])}
                  className="text-xs font-medium text-[#0F766E] hover:underline whitespace-nowrap"
                >
                  {selectedTopicIds.length === 0
                    ? 'Đang chọn tất cả 16 chủ đề'
                    : 'Chọn lại tất cả chủ đề'}
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Bỏ trống để lấy đề tổng hợp từ toàn bộ 16 chủ đề, hoặc bấm chọn một hoặc nhiều chủ đề
                bên dưới.
              </p>

              <div className="mt-4 grid sm:grid-cols-2 gap-2">
                {TOPICS.map((topic) => {
                  const active = selectedTopicIds.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => toggleTopic(topic.id)}
                      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-left rounded-lg border transition-colors ${
                        active
                          ? 'bg-[#F0FDFA] border-[#0F766E] text-[#0F766E]'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-sm font-medium truncate">
                        {String(topic.order).padStart(2, '0')}. {topic.shortTitle}
                      </span>
                      <span
                        className={`text-xs font-mono tabular-nums shrink-0 ${
                          active ? 'text-[#0F766E]' : 'text-slate-400'
                        }`}
                      >
                        {topicQuestionCounts[topic.id] || 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sticky Summary Card */}
          <aside className="lg:sticky lg:top-24 rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900">Thông tin đề thi</h2>

            <dl className="mt-4 space-y-3 text-sm divide-y divide-slate-100">
              <div className="flex items-center justify-between pt-1">
                <dt className="text-slate-500">Số câu hỏi</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                  {effectiveCount} câu
                </dd>
              </div>
              <div className="flex items-center justify-between pt-3">
                <dt className="text-slate-500">Phạm vi</dt>
                <dd className="font-medium text-slate-900 text-right">
                  {selectedTopicIds.length === 0
                    ? 'Tất cả 16 chủ đề'
                    : `${selectedTopicIds.length} chủ đề đã chọn`}
                </dd>
              </div>
              <div className="flex items-center justify-between pt-3">
                <dt className="text-slate-500">Thời gian</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {timePreset === 'none'
                    ? 'Không giới hạn'
                    : `${timePreset === 'auto' ? effectiveCount : timePreset} phút`}
                </dd>
              </div>
              <div className="flex items-center justify-between pt-3">
                <dt className="text-slate-500">Thứ tự câu</dt>
                <dd className="font-medium text-slate-900">
                  {shuffleQuestions ? 'Ngẫu nhiên' : 'Theo chủ đề'}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => startNewExam()}
              disabled={availableQuestions.length === 0}
              className="mt-6 w-full py-3 px-4 rounded-lg bg-[#0F766E] hover:bg-[#115E59] disabled:bg-slate-300 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4" />
              Bắt đầu làm bài
            </button>

            <p className="mt-3 text-xs text-slate-500 leading-relaxed">
              Tiến độ được tự động lưu. Sau khi nộp bài bạn sẽ thấy ngay kết quả đúng/sai và giải
              thích chi tiết cho từng câu.
            </p>
          </aside>
        </div>
      </div>
    );
  }

  // === RENDER: ACTIVE TAKING VIEW (AZOTA / LMS STYLE) ===
  if (mode === 'taking' && draft) {
    const answeredCount = Object.keys(draft.answers).length;
    const total = takingQuestions.length;
    const remainingSec =
      draft.timeLimitSeconds !== null ? Math.max(0, draft.timeLimitSeconds - elapsedSeconds) : null;
    const isUrgent = remainingSec !== null && remainingSec <= 60;

    const paletteItems = takingQuestions
      .map((q, idx) => ({
        q,
        idx,
        answered: Boolean(draft.answers[q.id]),
        flagged: draft.flaggedIds.includes(q.id),
      }))
      .filter((item) => {
        if (navFilter === 'unanswered') return !item.answered;
        if (navFilter === 'flagged') return item.flagged;
        return true;
      });

    return (
      <div className="min-h-screen bg-[#F6F8FA]">
        {/* Slim sticky exam header bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setExitDialogOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0"
              aria-label="Thoát phòng thi"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Thoát</span>
            </button>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <h1 className="text-sm font-semibold text-slate-900 truncate">{draft.title}</h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              className={`inline-flex items-center gap-1.5 text-sm font-mono font-semibold tabular-nums whitespace-nowrap ${
                isUrgent ? 'text-rose-600' : 'text-slate-900'
              }`}
              aria-live="polite"
            >
              <Clock className="w-4 h-4 shrink-0" />
              {remainingSec !== null ? formatDuration(remainingSec) : formatDuration(elapsedSeconds)}
            </div>

            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {answeredCount}/{total}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSubmitDialogOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              Nộp bài
            </button>
          </div>
        </header>

        {/* Main 2-column Azota/LMS workspace */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid lg:grid-cols-[minmax(0,1fr)_310px] gap-6 items-start">
          {/* Scrolling question list */}
          <main className="space-y-4 min-w-0 pb-16">
            {takingQuestions.map((q, index) => {
              const selected = draft.answers[q.id];
              const isFlagged = draft.flaggedIds.includes(q.id);
              const isFlashing = focusedQuestionId === q.id;
              const topic = TOPIC_MAP[q.topicId];

              return (
                <article
                  key={q.id}
                  ref={(el) => {
                    questionRefs.current[q.id] = el;
                  }}
                  className={`rounded-xl bg-white border p-5 sm:p-6 transition-colors ${
                    isFlashing ? 'question-focus-flash border-[#0F766E]' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="text-sm font-bold text-slate-900 tabular-nums">
                        Câu {index + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{topic?.shortTitle}</span>
                      {q.level && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{q.level === 'NB' ? 'Nhận biết' : 'Thông hiểu'}</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleFlag(q.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        isFlagged
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'text-slate-500 hover:text-amber-700 hover:bg-slate-50 border border-transparent'
                      }`}
                    >
                      <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
                      {isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}
                    </button>
                  </div>

                  <p className="mt-3 text-[15px] sm:text-base font-medium leading-relaxed text-slate-900 whitespace-pre-line">
                    {q.question}
                  </p>

                  {q.diagram && <QuestionDiagram type={q.diagram} />}

                  <div className="mt-4 grid gap-2.5">
                    {OPTION_LETTERS.map((letter) => {
                      const isSelected = selected === letter;
                      return (
                        <button
                          key={letter}
                          type="button"
                          onClick={() => handleSelectAnswer(q.id, letter)}
                          className={`w-full min-h-[46px] flex items-start gap-3 px-4 py-3 text-left rounded-lg border transition-colors ${
                            isSelected
                              ? 'bg-[#F0FDFA] border-[#0F766E] text-slate-900'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-6 h-6 rounded-md text-xs font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-[#0F766E] text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm sm:text-[15px] leading-relaxed">
                            {q.options[letter]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}

            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setSubmitDialogOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
                Nộp bài và xem giải thích
              </button>
            </div>
          </main>

          {/* Desktop sticky navigator sidebar */}
          <aside className="hidden lg:block sticky top-20 rounded-xl bg-white border border-slate-200 p-5">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">Danh sách câu hỏi</h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {answeredCount}/{total} đã làm
              </span>
            </div>

            {/* Filter tabs */}
            <div className="mt-3 flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'unanswered', label: 'Chưa làm' },
                  { id: 'flagged', label: 'Đánh dấu' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setNavFilter(tab.id)}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    navFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Question number grid */}
            <div className="mt-4 max-h-[55vh] overflow-y-auto pr-1">
              {paletteItems.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  Không có câu nào trong mục này.
                </p>
              ) : (
                <div className="grid grid-cols-5 gap-2">
                  {paletteItems.map(({ q, idx, answered, flagged }) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => scrollToQuestion(q.id)}
                      className={`relative h-10 rounded-lg text-xs font-mono font-semibold tabular-nums border transition-colors ${
                        answered
                          ? 'bg-[#0F766E] border-[#0F766E] text-white hover:bg-[#115E59]'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                      } ${flagged ? 'ring-2 ring-amber-400 ring-offset-1' : ''}`}
                      aria-label={`Câu ${idx + 1}${answered ? ' đã trả lời' : ' chưa trả lời'}${flagged ? ' đã đánh dấu' : ''}`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quiet legend */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#0F766E]" aria-hidden="true" />
                Đã làm
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-white border border-slate-300" aria-hidden="true" />
                Chưa làm
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-white ring-2 ring-amber-400" aria-hidden="true" />
                Đánh dấu
              </span>
            </div>

            <button
              type="button"
              onClick={() => setSubmitDialogOpen(true)}
              className="mt-4 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors"
            >
              Nộp bài
            </button>
          </aside>
        </div>

        {/* Mobile question palette drawer */}
        {mobilePaletteOpen && (
          <div
            className="lg:hidden fixed inset-0 z-50 flex items-end bg-slate-900/45 backdrop-blur-[2px]"
            onClick={() => setMobilePaletteOpen(false)}
          >
            <div
              className="w-full max-h-[75vh] overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">Danh sách câu hỏi</h2>
                  <p className="text-xs text-slate-500 tabular-nums">
                    Đã làm {answeredCount}/{total} câu
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobilePaletteOpen(false)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                  aria-label="Đóng"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-6 gap-2">
                {takingQuestions.map((q, idx) => {
                  const answered = Boolean(draft.answers[q.id]);
                  const flagged = draft.flaggedIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => scrollToQuestion(q.id)}
                      className={`h-11 rounded-lg text-xs font-mono font-semibold tabular-nums border ${
                        answered
                          ? 'bg-[#0F766E] border-[#0F766E] text-white'
                          : 'bg-white border-slate-200 text-slate-700'
                      } ${flagged ? 'ring-2 ring-amber-400 ring-offset-1' : ''}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobilePaletteOpen(false);
                  setSubmitDialogOpen(true);
                }}
                className="mt-5 w-full py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        )}

        <ConfirmDialog
          open={submitDialogOpen}
          title="Xác nhận nộp bài"
          description={
            total - answeredCount > 0
              ? `Bạn còn ${total - answeredCount} câu chưa trả lời. Bạn có chắc muốn nộp bài ngay để xem kết quả và lời giải không?`
              : `Bạn đã trả lời đủ ${total}/${total} câu. Nộp bài ngay để xem điểm và lời giải chi tiết nhé?`
          }
          confirmLabel="Nộp bài"
          cancelLabel="Làm tiếp"
          onConfirm={() => finalizeExam(draft, elapsedSeconds)}
          onCancel={() => setSubmitDialogOpen(false)}
        />

        <ConfirmDialog
          open={exitDialogOpen}
          title="Tạm rời phòng thi?"
          description="Bài làm hiện tại đã được tự động lưu. Bạn có thể quay lại tiếp tục bất cứ lúc nào."
          confirmLabel="Rời phòng thi"
          cancelLabel="Ở lại làm bài"
          onConfirm={() => {
            setExitDialogOpen(false);
            setMode('setup');
          }}
          onCancel={() => setExitDialogOpen(false)}
        />
      </div>
    );
  }

  // === RENDER: REVIEW / RESULT VIEW ===
  if (mode === 'review' && activeReview) {
    const accuracy =
      activeReview.totalQuestions > 0
        ? Math.round((activeReview.correctCount / activeReview.totalQuestions) * 100)
        : 0;

    const wrongQuestionsList = takingQuestions.filter(
      (q) => activeReview.answers[q.id] !== q.correctAnswer
    );

    const visibleQuestions = takingQuestions
      .map((q, idx) => {
        const picked = activeReview.answers[q.id];
        const status: 'correct' | 'wrong' | 'unanswered' = !picked
          ? 'unanswered'
          : picked === q.correctAnswer
            ? 'correct'
            : 'wrong';
        return { q, idx, picked, status };
      })
      .filter((item) => {
        if (reviewFilter === 'all') return true;
        return item.status === reviewFilter;
      });

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          type="button"
          onClick={() => {
            if (reviewAttempt) {
              onExitReview();
            } else {
              setMode('setup');
              setActiveReview(null);
            }
          }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          {reviewAttempt ? 'Quay lại lịch sử làm bài' : 'Tạo đề thi mới'}
        </button>

        {/* Prominent Result Summary Banner */}
        <section className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {activeReview.title} · {formatDateTimeVi(activeReview.createdAt)} · Thời gian làm:{' '}
                {formatDuration(activeReview.durationSeconds)}
              </p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                Kết quả: <span className="text-emerald-700">{activeReview.correctCount} đúng</span>
                <span className="mx-2 text-slate-300">/</span>
                <span className="text-rose-600">{activeReview.wrongCount} sai</span>
                {activeReview.unansweredCount > 0 && (
                  <span className="ml-2 text-base font-medium text-slate-500">
                    ({activeReview.unansweredCount} bỏ trống)
                  </span>
                )}
              </h1>
              <p className="mt-2 text-sm text-slate-600 tabular-nums">
                Tỉ lệ chính xác {accuracy}% ({activeReview.correctCount}/{activeReview.totalQuestions}{' '}
                câu). Xem lại từng câu và giải thích ngắn gọn bên dưới.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {wrongQuestionsList.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    startNewExam(
                      wrongQuestionsList,
                      `Ôn lại ${wrongQuestionsList.length} câu chưa đúng`
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  Làm lại {wrongQuestionsList.length} câu chưa đúng
                </button>
              )}
              <button
                type="button"
                onClick={onGoToHistory}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Xem lịch sử
              </button>
            </div>
          </div>
        </section>

        {/* Review 2-column layout */}
        <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-6 items-start">
          <div className="space-y-4 min-w-0">
            {/* Filter segmented bar */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg w-fit">
              {(
                [
                  { id: 'all', label: `Tất cả (${activeReview.totalQuestions})` },
                  { id: 'wrong', label: `Câu sai (${activeReview.wrongCount})` },
                  { id: 'correct', label: `Câu đúng (${activeReview.correctCount})` },
                  ...(activeReview.unansweredCount > 0
                    ? [{ id: 'unanswered', label: `Bỏ trống (${activeReview.unansweredCount})` }]
                    : []),
                ] as { id: ReviewFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors tabular-nums whitespace-nowrap ${
                    reviewFilter === tab.id
                      ? 'bg-[#0F766E] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {visibleQuestions.length === 0 ? (
              <div className="rounded-xl bg-white border border-slate-200 p-10 text-center text-sm text-slate-500">
                Không có câu hỏi nào trong bộ lọc này.
              </div>
            ) : (
              visibleQuestions.map(({ q, idx, picked, status }) => {
                const topic = TOPIC_MAP[q.topicId];
                const isFlashing = focusedQuestionId === q.id;
                return (
                  <article
                    key={q.id}
                    ref={(el) => {
                      questionRefs.current[q.id] = el;
                    }}
                    className={`rounded-xl bg-white border p-5 sm:p-6 ${
                      isFlashing ? 'question-focus-flash border-[#0F766E]' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                        <span className="text-sm font-bold text-slate-900 tabular-nums">
                          Câu {idx + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{topic?.shortTitle}</span>
                      </div>

                      {status === 'correct' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          Chính xác
                        </span>
                      ) : status === 'wrong' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
                          <XCircle className="w-4 h-4" />
                          Chưa đúng
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-slate-500">Chưa trả lời</span>
                      )}
                    </div>

                    <p className="mt-3 text-[15px] sm:text-base font-medium leading-relaxed text-slate-900 whitespace-pre-line">
                      {q.question}
                    </p>

                    {q.diagram && <QuestionDiagram type={q.diagram} />}

                    <div className="mt-4 grid gap-2">
                      {OPTION_LETTERS.map((letter) => {
                        const isCorrect = q.correctAnswer === letter;
                        const isPicked = picked === letter;

                        let cardStyle = 'bg-white border-slate-200 text-slate-700';
                        let keyStyle = 'bg-slate-100 text-slate-600';

                        if (isCorrect) {
                          cardStyle = 'bg-emerald-50/70 border-emerald-500 text-emerald-950';
                          keyStyle = 'bg-emerald-600 text-white';
                        } else if (isPicked && !isCorrect) {
                          cardStyle = 'bg-rose-50/70 border-rose-400 text-rose-950';
                          keyStyle = 'bg-rose-600 text-white';
                        }

                        return (
                          <div
                            key={letter}
                            className={`flex items-start justify-between gap-3 px-4 py-2.5 rounded-lg border ${cardStyle}`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`mt-0.5 w-6 h-6 rounded-md text-xs font-mono font-semibold flex items-center justify-center shrink-0 ${keyStyle}`}
                              >
                                {letter}
                              </span>
                              <span className="text-sm leading-relaxed">{q.options[letter]}</span>
                            </div>

                            {isCorrect && (
                              <Check className="w-4 h-4 mt-1 text-emerald-600 shrink-0" aria-label="Đáp án đúng" />
                            )}
                            {isPicked && !isCorrect && (
                              <X className="w-4 h-4 mt-1 text-rose-600 shrink-0" aria-label="Lựa chọn của bạn" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Short easy explanation */}
                    <div className="mt-4 rounded-lg bg-slate-50 border border-slate-200/80 p-3.5 text-sm leading-relaxed text-slate-700">
                      <span className="font-semibold text-slate-900">
                        Giải thích (Đáp án {q.correctAnswer}):{' '}
                      </span>
                      {q.explanation}
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {/* Right review navigator */}
          <aside className="hidden lg:block sticky top-24 rounded-xl bg-white border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900">Bản đồ kết quả</h2>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {activeReview.correctCount} đúng / {activeReview.wrongCount} sai
              {activeReview.unansweredCount > 0 ? ` / ${activeReview.unansweredCount} trống` : ''}
            </p>

            <div className="mt-4 max-h-[60vh] overflow-y-auto pr-1 grid grid-cols-5 gap-2">
              {takingQuestions.map((q, idx) => {
                const picked = activeReview.answers[q.id];
                const isCorrect = picked === q.correctAnswer;
                const isUnanswered = !picked;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setReviewFilter('all');
                      window.setTimeout(() => scrollToQuestion(q.id), 40);
                    }}
                    className={`h-10 rounded-lg text-xs font-mono font-semibold tabular-nums border transition-colors ${
                      isUnanswered
                        ? 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-400'
                        : isCorrect
                          ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-rose-600 border-rose-600 text-white hover:bg-rose-700'
                    }`}
                    aria-label={`Câu ${idx + 1}: ${
                      isUnanswered ? 'bỏ trống' : isCorrect ? 'đúng' : 'sai'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-600" aria-hidden="true" />
                Đúng
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-600" aria-hidden="true" />
                Sai
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300" aria-hidden="true" />
                Bỏ trống
              </span>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  return null;
}
