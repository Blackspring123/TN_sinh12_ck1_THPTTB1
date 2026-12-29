import { useState } from 'react';
import { Eye, Trash2, FileText } from 'lucide-react';
import { ExamAttempt } from '../types';
import { formatDateTimeVi, formatDuration } from '../utils/storage';
import { ConfirmDialog } from './ConfirmDialog';

interface HistoryViewProps {
  history: ExamAttempt[];
  onViewAttempt: (attempt: ExamAttempt) => void;
  onDeleteAttempt: (attemptId: string) => void;
  onClearAll: () => void;
  onStartExam: () => void;
}

export function HistoryView({
  history,
  onViewAttempt,
  onDeleteAttempt,
  onClearAll,
  onStartExam,
}: HistoryViewProps) {
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const totalAttempts = history.length;
  const totalCorrect = history.reduce((sum, h) => sum + h.correctCount, 0);
  const totalWrong = history.reduce((sum, h) => sum + h.wrongCount, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Lịch sử làm bài
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Xem lại mọi bài thi thử đã nộp, các câu làm đúng, làm sai và lời giải chi tiết.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearAll(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-rose-700 bg-white border border-slate-200 hover:border-rose-200 hover:bg-rose-50 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Xóa toàn bộ lịch sử
          </button>
        )}
      </div>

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
          {/* Aggregate summary bar */}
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

          {/* Attempt list */}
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

      <ConfirmDialog
        open={confirmClearAll}
        title="Xóa toàn bộ lịch sử?"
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
