import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Flame,
  RotateCcw,
  Shuffle,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import { QUESTIONS, TOPIC_MAP, TOPICS } from '../data/questions';
import { OptionLetter, Question, shuffleArray } from '../types';
import { launchFireworks } from '../utils/fireworks';
import {
  playCelebrationSound,
  playCorrectSound,
  playWrongSound,
} from '../utils/sound';
import { QuestionDiagram } from './QuestionDiagram';

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];

interface QuickPracticeProps {
  initialTopicId?: string | null;
  customQuestions?: Question[] | null;
  customTitle?: string | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onRecordWrong: (questionId: string, picked: OptionLetter) => void;
  onExitCustom?: () => void;
}

export function QuickPractice({
  initialTopicId,
  customQuestions,
  customTitle,
  soundEnabled,
  onToggleSound,
  onRecordWrong,
  onExitCustom,
}: QuickPracticeProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopicId || 'all');
  const [deck, setDeck] = useState<Question[]>(() =>
    customQuestions && customQuestions.length > 0
      ? shuffleArray(customQuestions)
      : buildDeck(initialTopicId || 'all')
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<OptionLetter | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [wrongCount, setWrongCount] = useState<number>(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);
  const [shakeKey, setShakeKey] = useState<number>(0);

  function buildDeck(topicId: string): Question[] {
    const pool = topicId === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.topicId === topicId);
    return shuffleArray(pool);
  }

  const resetDeck = useCallback((topicId: string, customList?: Question[]) => {
    const nextDeck = customList ? shuffleArray(customList) : buildDeck(topicId);
    setDeck(nextDeck);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
    setWrongCount(0);
    setWrongIds([]);
    setStreak(0);
    setFinished(false);
  }, []);

  // Respond if user clicked a specific topic or custom wrong-questions deck
  useEffect(() => {
    if (customQuestions && customQuestions.length > 0) {
      resetDeck('all', customQuestions);
      return;
    }
    if (initialTopicId) {
      setSelectedTopicId(initialTopicId);
      resetDeck(initialTopicId);
    }
  }, [initialTopicId, customQuestions, resetDeck]);

  const currentQuestion = deck[currentIndex] ?? null;

  const topicQuestionCounts = useMemo(() => {
    const map: Record<string, number> = {};
    QUESTIONS.forEach((q) => {
      map[q.topicId] = (map[q.topicId] || 0) + 1;
    });
    return map;
  }, []);

  const handleChoose = useCallback(
    (letter: OptionLetter) => {
      if (!currentQuestion || selectedAnswer !== null || finished) return;
      setSelectedAnswer(letter);

      const isCorrect = letter === currentQuestion.correctAnswer;
      if (isCorrect) {
        const nextStreak = streak + 1;
        setCorrectCount((c) => c + 1);
        setStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));

        const isMilestone = nextStreak >= 3 && (nextStreak === 3 || nextStreak % 5 === 0);
        if (soundEnabled) {
          if (isMilestone) {
            playCelebrationSound();
          } else {
            playCorrectSound(nextStreak);
          }
        }
        launchFireworks(isMilestone ? 'streak' : 'normal');
      } else {
        setWrongCount((w) => w + 1);
        setWrongIds((prev) => (prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]));
        setStreak(0);
        setShakeKey((k) => k + 1);
        onRecordWrong(currentQuestion.id, letter);
        if (soundEnabled) {
          playWrongSound();
        }
      }
    },
    [currentQuestion, selectedAnswer, finished, streak, soundEnabled, onRecordWrong]
  );

  const handleNext = useCallback(() => {
    if (selectedAnswer === null) return;
    if (currentIndex + 1 >= deck.length) {
      setFinished(true);
      launchFireworks('grand');
      if (soundEnabled) playCelebrationSound();
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
    }
  }, [selectedAnswer, currentIndex, deck.length, soundEnabled]);

  // Keyboard shortcuts: A-D / 1-4 to pick, Enter/Space for next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (finished) return;

      const key = e.key.toUpperCase();
      if (selectedAnswer === null) {
        if (['A', 'B', 'C', 'D'].includes(key)) {
          e.preventDefault();
          handleChoose(key as OptionLetter);
        } else if (['1', '2', '3', '4'].includes(key)) {
          e.preventDefault();
          handleChoose(OPTION_LETTERS[Number(key) - 1]);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAnswer, finished, handleChoose, handleNext]);

  const progressPct =
    deck.length > 0 ? Math.round(((currentIndex + (selectedAnswer ? 1 : 0)) / deck.length) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Phòng luyện tập nhanh
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Câu hỏi xáo trộn ngẫu nhiên, xem ngay đáp án và giải thích kèm âm thanh và pháo hoa.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors self-start sm:self-auto whitespace-nowrap ${
            soundEnabled
              ? 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
              : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-700'
          }`}
          aria-pressed={soundEnabled}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-[#0F766E]" /> : <VolumeX className="w-4 h-4" />}
          {soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}
        </button>
      </div>

      {/* Topic filter & live session stats */}
      <div className="rounded-xl bg-white border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0">
          {customQuestions && customQuestions.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="text-sm font-semibold text-slate-900 truncate">
                {customTitle || `Ôn lại ${customQuestions.length} câu đã sai`}
              </span>
              {onExitCustom && (
                <button
                  type="button"
                  onClick={onExitCustom}
                  className="text-xs font-medium text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
                >
                  Đổi sang tất cả chủ đề
                </button>
              )}
            </div>
          ) : (
            <>
              <label htmlFor="practice-topic" className="text-xs font-medium text-slate-500 shrink-0">
                Chủ đề:
              </label>
              <select
                id="practice-topic"
                value={selectedTopicId}
                onChange={(e) => {
                  const next = e.target.value;
                  setSelectedTopicId(next);
                  resetDeck(next);
                }}
                className="w-full sm:w-auto max-w-[260px] text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
              >
                <option value="all">Tất cả 16 chủ đề ({QUESTIONS.length} câu)</option>
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {String(t.order).padStart(2, '0')}. {t.shortTitle} ({topicQuestionCounts[t.id] || 0})
                  </option>
                ))}
              </select>
            </>
          )}

          <button
            type="button"
            onClick={() =>
              resetDeck(
                selectedTopicId,
                customQuestions && customQuestions.length > 0 ? customQuestions : undefined
              )
            }
            className="p-2 text-slate-500 hover:text-[#0F766E] hover:bg-slate-100 rounded-lg transition-colors shrink-0"
            title="Xáo trộn lại bộ câu hỏi"
            aria-label="Xáo trộn lại bộ câu hỏi"
          >
            <Shuffle className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-4 text-sm tabular-nums shrink-0">
          <span className="font-semibold whitespace-nowrap">
            <span className="text-emerald-700">{correctCount} đúng</span>
            <span className="mx-1.5 text-slate-300 font-normal">/</span>
            <span className="text-rose-600">{wrongCount} sai</span>
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span
            className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
              streak >= 3 ? 'text-amber-600' : 'text-slate-700'
            }`}
          >
            <Flame className={`w-4 h-4 ${streak >= 3 ? 'fill-amber-500 text-amber-600' : 'text-slate-400'}`} />
            Chuỗi {streak}
          </span>
        </div>
      </div>

      {/* Progress hairline bar */}
      {!finished && deck.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5 tabular-nums">
            <span>
              Câu {currentIndex + 1} / {deck.length}
            </span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-[#0F766E] transition-[width] duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {/* Finished celebration card */}
      {finished ? (
        <section className="rounded-xl bg-white border border-slate-200 p-8 sm:p-10 text-center reveal-up">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Hoàn thành vòng luyện tập!
          </h2>
          <p className="mt-3 text-lg font-bold tabular-nums">
            <span className="text-emerald-700">{correctCount} đúng</span>
            <span className="mx-2 text-slate-300 font-normal">/</span>
            <span className="text-rose-600">{wrongCount} sai</span>
          </p>
          <p className="mt-2 text-sm text-slate-600 tabular-nums">
            Độ chính xác{' '}
            {deck.length > 0 ? Math.round((correctCount / deck.length) * 100) : 0}% · Chuỗi đúng
            dài nhất: {bestStreak} câu liên tiếp.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {wrongIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const wrongList = QUESTIONS.filter((q) => wrongIds.includes(q.id));
                  resetDeck(selectedTopicId, wrongList);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Luyện lại {wrongIds.length} câu chưa đúng
              </button>
            )}
            <button
              type="button"
              onClick={() => resetDeck(selectedTopicId)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <Shuffle className="w-4 h-4" />
              Luyện lại từ đầu
            </button>
            <button
              type="button"
              onClick={() => {
                launchFireworks('grand');
                if (soundEnabled) playCelebrationSound();
              }}
              className="px-4 py-2.5 text-sm font-medium text-[#0F766E] hover:bg-[#F0FDFA] rounded-lg transition-colors"
            >
              Bắn pháo hoa
            </button>
          </div>
        </section>
      ) : currentQuestion ? (
        <article
          key={`${currentQuestion.id}-${selectedAnswer && selectedAnswer !== currentQuestion.correctAnswer ? shakeKey : 'ok'}`}
          className={`rounded-xl bg-white border border-slate-200 p-5 sm:p-7 ${
            selectedAnswer && selectedAnswer !== currentQuestion.correctAnswer ? 'soft-shake' : ''
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className="font-semibold text-[#0F766E]">
              {TOPIC_MAP[currentQuestion.topicId]?.title}
            </span>
            {currentQuestion.level && (
              <>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.level === 'NB' ? 'Nhận biết' : 'Thông hiểu'}</span>
              </>
            )}
          </div>

          <h2 className="mt-3 text-base sm:text-lg font-semibold leading-relaxed text-slate-900 whitespace-pre-line">
            {currentQuestion.question}
          </h2>

          {currentQuestion.diagram && <QuestionDiagram type={currentQuestion.diagram} />}

          <div className="mt-5 grid gap-2.5">
            {OPTION_LETTERS.map((letter) => {
              const isPicked = selectedAnswer === letter;
              const isCorrect = letter === currentQuestion.correctAnswer;
              const answered = selectedAnswer !== null;

              let buttonStyle =
                'bg-white border-slate-200 text-slate-800 hover:border-[#0F766E]/50 hover:bg-[#F0FDFA]/50';
              let badgeStyle = 'bg-slate-100 text-slate-600';

              if (answered) {
                if (isCorrect) {
                  buttonStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  badgeStyle = 'bg-emerald-600 text-white';
                } else if (isPicked && !isCorrect) {
                  buttonStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                  badgeStyle = 'bg-rose-600 text-white';
                } else {
                  buttonStyle = 'bg-white border-slate-200 text-slate-400';
                  badgeStyle = 'bg-slate-100 text-slate-400';
                }
              }

              return (
                <button
                  key={letter}
                  type="button"
                  disabled={answered}
                  onClick={() => handleChoose(letter)}
                  className={`w-full min-h-[50px] flex items-start justify-between gap-3 px-4 py-3 text-left rounded-lg border transition-colors ${buttonStyle} ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 w-6 h-6 rounded-md text-xs font-mono font-semibold flex items-center justify-center shrink-0 ${badgeStyle}`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-[15px] leading-relaxed">
                      {currentQuestion.options[letter]}
                    </span>
                  </div>

                  {answered && isCorrect && (
                    <Check className="w-4 h-4 mt-1 text-emerald-600 shrink-0" />
                  )}
                  {answered && isPicked && !isCorrect && (
                    <X className="w-4 h-4 mt-1 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Concise Explanation */}
          {selectedAnswer !== null && (
            <div className="mt-5 pt-5 border-t border-slate-100 reveal-up">
              <div className="flex items-center gap-2 mb-2">
                {selectedAnswer === currentQuestion.correctAnswer ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    {streak >= 3
                      ? `Xuất sắc! Đúng liên tiếp ${streak} câu`
                      : 'Chính xác! Làm tốt lắm'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-600">
                    <XCircle className="w-4 h-4" />
                    Chưa đúng — Đáp án đúng là {currentQuestion.correctAnswer}
                  </span>
                )}
              </div>

              <p className="rounded-lg bg-slate-50 border border-slate-200/80 p-3.5 text-sm leading-relaxed text-slate-700">
                <span className="font-semibold text-slate-900">Giải thích: </span>
                {currentQuestion.explanation}
              </p>

              {selectedAnswer !== currentQuestion.correctAnswer && (
                <p className="mt-2 text-xs text-slate-500">
                  Đã tự động lưu câu này vào mục Lịch sử → Câu luyện tập sai để bạn ôn lại.
                </p>
              )}

              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="hidden sm:inline text-xs text-slate-400">
                  Mẹo: Nhấn Enter hoặc Space để qua câu tiếp
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap"
                >
                  {currentIndex + 1 >= deck.length ? 'Xem tổng kết' : 'Câu tiếp theo'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {selectedAnswer === null && (
            <p className="mt-5 text-xs text-slate-400">
              Chọn đáp án hoặc bấm phím A, B, C, D (hoặc 1–4) để kiểm tra ngay.
            </p>
          )}
        </article>
      ) : null}
    </div>
  );
}
