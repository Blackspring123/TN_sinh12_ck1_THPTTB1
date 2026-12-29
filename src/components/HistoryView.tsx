import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Eye,
  FileText,
  RotateCcw,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { QUESTION_MAP, TOPIC_MAP, TOPICS } from '../data/questions';
import { ExamAttempt, Question, WrongPracticeRecord } from '../types';
import { formatDateTimeVi, formatDuration } from '../utils/storage';
import { QuestionDiagram } from './QuestionDiagram';
import { ConfirmDialog } from './ConfirmDialog';

type HistoryTab = 'exams' | 'wrong_practice';

interface HistoryViewProps {
  history: ExamAttempt[];
  wrongPractice: WrongPracticeRecord[];
  onViewAttempt: (attempt: ExamAttempt) => void;
  onDeleteAttempt: (attemptId: string) => void;
  onClearAll: () => void;
  onStartExam: () => void;
  onRemoveWrongPractice: (questionId: string) => void;
  onClearWrongPractice: () => void;
  onPracticeWrongQuestions: (questions: Question[], title: string) => void;
  onStartPractice: () => void;
}

export function HistoryView({
  history,
  wrongPractice,
  onViewAttempt,
  onDeleteAttempt,
  onClearAll,
  onStartExam,
  onRemoveWrongPractice,
  onClearWrongPractice,
  onPracticeWrongQuestions,
  onStartPractice,
}: HistoryViewProps) {
  const [activeTab, setActiveTab] = useState<HistoryTab>('exams');
  const [wrongTopicFilter, setWrongTopicFilter] = useState<string>('all');
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [confirmClearWrong, setConfirmClearWrong] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const totalAttempts = history.length;
  const totalCorrect = history.reduce((sum, h) => sum + h.correctCount, 0);
  const totalWrong = history.reduce((sum, h) => sum + h.wrongCount, 0);

  // Hydrate saved wrong-practice records with full question data
  const hydratedWrong = useMemo(() => {
    return wrongPractice
      .map((record) => {
        const question = QUESTION_MAP[record.questionId];
        if (!question) return null;
        return { record, question };
      })
      .filter((item): item is { record: WrongPracticeRecord; question: Question } => item !== null);
  }, [wrongPractice]);

  const wrongTopicOptions = useMemo(() => {
    const counts: Record<string, number> = {};
    hydratedWrong.forEach(({ question }) => {
      counts[question.topicId] = (counts[question.topicId] || 0) + 1;
    });
    return TOPICS.filter((t) => counts[t.id] > 0).map((t) => ({
      ...t,
      count: counts[t.id],
    }));
  }, [hydratedWrong]);

  const filteredWrong = useMemo(() => {
    if (wrongTopicFilter === 'all') return hydratedWrong;
    return hydratedWrong.filter(({ question }) => question.topicId === wrongTopicFilter);
  }, [hydratedWrong, wrongTopicFilter]);

  const totalWrongHits = hydratedWrong.reduce((sum, item) => sum + item.record.wrongCount, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Lịch sử ôn tập
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Xem lại các đề thi thử đã nộp và toàn bộ câu bạn từng làm sai khi luyện tập nhanh.
          </p>
        </div>

        {activeTab === 'exams' && history.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearAll(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-rose-700 bg-white border border-slate-200 hover:border-rose-200 hover:bg-rose-50 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Xóa toàn bộ lịch sử thi
          </button>
        )}

        {activeTab === 'wrong_practice' && hydratedWrong.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearWrong(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-rose-700 bg-white border border-slate-200 hover:border-rose-200 hover:bg-rose-50 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Xóa tất cả câu sai
          </button>
        )}
      </div>

      {/* Segmented switcher */}
      <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-6">
        <button
          type="button"
          onClick={() => setActiveTab('exams')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors tabular-nums whitespace-nowrap ${
            activeTab === 'exams'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Bài thi thử ({history.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('wrong_practice')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors tabular-nums whitespace-nowrap ${
            activeTab === 'wrong_practice'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Câu luyện tập sai ({hydratedWrong.length})
        </button>
      </div>

      {/* === TAB 1: EXAM ATTEMPTS === */}
      {activeTab === 'exams' && (
        <>
          {history.length === 0 ? (
            <div className="rounded-xl bg-white border border-slate-200 px-6 py-16 text-center">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-slate-900">Chưa có bài thi nào</h2>
              <p className="mt-1.5 text-sm text-slate-500 max-w-sm mx-auto">
                Hoàn thành một đề thi thử trực tuyến để kết quả và phần giải thích được lưu lại tại đây.
              </p>
              <button
                type="button"
                onClick={onStartExam}
                className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors"
              >
                Bắt đầu thi thử đầu tiên
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
                  <p className="text-xs font-medium text-slate-500">Tổng số lần thi</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">{totalAttempts}</p>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
                  <p className="text-xs font-medium text-slate-500">Tổng số câu đúng / sai</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">
                    <span className="text-emerald-700">{totalCorrect}</span>
                    <span className="mx-1.5 text-slate-300 font-normal">/</span>
                    <span className="text-rose-600">{totalWrong}</span>
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
                  <p className="text-xs font-medium text-slate-500">Tỉ lệ trả lời đúng</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                    {totalCorrect + totalWrong > 0
                      ? `${Math.round((totalCorrect / (totalCorrect + totalWrong)) * 100)}%`
                      : '0%'}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 divide-y divide-slate-100 overflow-hidden">
                {history.map((attempt) => {
                  const pct =
                    attempt.totalQuestions > 0
                      ? Math.round((attempt.correctCount / attempt.totalQuestions) * 100)
                      : 0;
                  return (
                    <div
                      key={attempt.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                    >
                      <div className="min-w-0">
                        <h2 className="text-base font-semibold text-slate-900 truncate">
                          {attempt.title}
                        </h2>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                          <span>{formatDateTimeVi(attempt.createdAt)}</span>
                          <span aria-hidden="true">·</span>
                          <span>Thời gian {formatDuration(attempt.durationSeconds)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{attempt.totalQuestions} câu</span>
                          {attempt.unansweredCount > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{attempt.unansweredCount} bỏ trống</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-left sm:text-right">
                          <p className="text-sm font-bold tabular-nums whitespace-nowrap">
                            <span className="text-emerald-700">{attempt.correctCount} đúng</span>
                            <span className="mx-1.5 text-slate-300 font-normal">/</span>
                            <span className="text-rose-600">{attempt.wrongCount} sai</span>
                          </p>
                          <p className="text-xs text-slate-500 tabular-nums">{pct}% chính xác</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onViewAttempt(attempt)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Xem lại
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(attempt.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            aria-label="Xóa lần thi này"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </>
      )}

      {/* === TAB 2: WRONG PRACTICE QUESTIONS === */}
      {activeTab === 'wrong_practice' && (
        <>
          {hydratedWrong.length === 0 ? (
            <div className="rounded-xl bg-white border border-slate-200 px-6 py-16 text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-slate-900">
                Chưa có câu luyện tập sai nào
              </h2>
              <p className="mt-1.5 text-sm text-slate-500 max-w-sm mx-auto">
                Khi bạn chọn sai trong Phòng luyện tập nhanh, câu hỏi sẽ tự động được lưu tại đây
                cùng đáp án đúng và giải thích.
              </p>
              <button
                type="button"
                onClick={onStartPractice}
                className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors"
              >
                Vào phòng luyện tập nhanh
              </button>
            </div>
          ) : (
            <>
              {/* Filter & Retry bar */}
              <div className="rounded-xl bg-white border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="flex items-center gap-2">
                    <label htmlFor="wrong-topic-filter" className="text-xs font-medium text-slate-500">
                      Chủ đề:
                    </label>
                    <select
                      id="wrong-topic-filter"
                      value={wrongTopicFilter}
                      onChange={(e) => setWrongTopicFilter(e.target.value)}
                      className="text-sm font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
                    >
                      <option value="all">Tất cả ({hydratedWrong.length} câu)</option>
                      {wrongTopicOptions.map((t) => (
                        <option key={t.id} value={t.id}>
                          {String(t.order).padStart(2, '0')}. {t.shortTitle} ({t.count})
                        </option>
                      ))}
                    </select>
                  </div>
                  <span className="text-xs text-slate-500 tabular-nums">
                    Tổng cộng {totalWrongHits} lượt trả lời sai
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onPracticeWrongQuestions(
                      filteredWrong.map((item) => item.question),
                      wrongTopicFilter === 'all'
                        ? `Ôn lại ${filteredWrong.length} câu luyện tập sai`
                        : `Ôn lại ${filteredWrong.length} câu sai (${TOPIC_MAP[wrongTopicFilter]?.shortTitle})`
                    )
                  }
                  disabled={filteredWrong.length === 0}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] disabled:bg-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  Luyện lại {filteredWrong.length} câu sai
                </button>
              </div>

              {/* Saved wrong question cards */}
              <div className="space-y-4">
                {filteredWrong.map(({ record, question }) => {
                  const topic = TOPIC_MAP[question.topicId];
                  return (
                    <article
                      key={question.id}
                      className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                          <span className="font-semibold text-[#0F766E]">
                            {topic?.title ?? 'Sinh học 12'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-medium text-rose-600">
                            <XCircle className="w-3.5 h-3.5" />
                            Sai {record.wrongCount} lần
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{formatDateTimeVi(record.lastWrongAt)}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveWrongPractice(question.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                          title="Đánh dấu đã thuộc và xóa khỏi danh sách câu sai"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Đã thuộc
                        </button>
                      </div>

                      <p className="mt-3 text-[15px] sm:text-base font-medium leading-relaxed text-slate-900 whitespace-pre-line">
                        {question.question}
                      </p>

                      {question.diagram && <QuestionDiagram type={question.diagram} />}

                      <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
                        <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg bg-rose-50/70 border border-rose-300 text-rose-950">
                          <X className="w-4 h-4 mt-0.5 text-rose-600 shrink-0" />
                          <div className="text-sm leading-relaxed min-w-0">
                            <span className="text-xs font-semibold text-rose-700 block">
                              Lần gần nhất bạn chọn ({record.lastWrongAnswer})
                            </span>
                            <span>{question.options[record.lastWrongAnswer]}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg bg-emerald-50/70 border border-emerald-400 text-emerald-950">
                          <Check className="w-4 h-4 mt-0.5 text-emerald-600 shrink-0" />
                          <div className="text-sm leading-relaxed min-w-0">
                            <span className="text-xs font-semibold text-emerald-700 block">
                              Đáp án đúng ({question.correctAnswer})
                            </span>
                            <span>{question.options[question.correctAnswer]}</span>
                          </div>
                        </div>
                      </div>

                      <p className="mt-3.5 rounded-lg bg-slate-50 border border-slate-200/80 p-3.5 text-sm leading-relaxed text-slate-700">
                        <span className="font-semibold text-slate-900">Giải thích: </span>
                        {question.explanation}
                      </p>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </>
      )}

      <ConfirmDialog
        open={confirmClearAll}
        title="Xóa toàn bộ lịch sử thi?"
        description="Mọi kết quả thi thử đã lưu trên trình duyệt này sẽ bị xóa vĩnh viễn."
        confirmLabel="Xóa tất cả"
        cancelLabel="Hủy"
        tone="danger"
        onConfirm={() => {
          onClearAll();
          setConfirmClearAll(false);
        }}
        onCancel={() => setConfirmClearAll(false)}
      />

      <ConfirmDialog
        open={confirmClearWrong}
        title="Xóa tất cả câu luyện tập sai?"
        description="Danh sách các câu đã làm sai trong Phòng luyện tập nhanh sẽ được xóa sạch."
        confirmLabel="Xóa tất cả"
        cancelLabel="Hủy"
        tone="danger"
        onConfirm={() => {
          onClearWrongPractice();
          setWrongTopicFilter('all');
          setConfirmClearWrong(false);
        }}
        onCancel={() => setConfirmClearWrong(false)}
      />

      <ConfirmDialog
        open={pendingDeleteId !== null}
        title="Xóa bài thi này?"
        description="Bản ghi này sẽ bị xóa khỏi lịch sử làm bài của bạn."
        confirmLabel="Xóa"
        cancelLabel="Hủy"
        tone="danger"
        onConfirm={() => {
          if (pendingDeleteId) onDeleteAttempt(pendingDeleteId);
          setPendingDeleteId(null);
        }}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  );
}
