import { useMemo } from 'react';
import { ArrowRight, BookOpen, Clock, Zap } from 'lucide-react';
import { QUESTIONS, TOPICS } from '../data/questions';
import { ExamAttempt } from '../types';

interface OverviewPageProps {
  history: ExamAttempt[];
  onStartExam: (topicId?: string) => void;
  onStartPractice: (topicId?: string) => void;
  onOpenHistory: () => void;
}

export function OverviewPage({
  history,
  onStartExam,
  onStartPractice,
  onOpenHistory,
}: OverviewPageProps) {
  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    QUESTIONS.forEach((q) => {
      counts[q.topicId] = (counts[q.topicId] || 0) + 1;
    });
    return counts;
  }, []);

  const totalAnsweredHistory = history.reduce(
    (sum, item) => sum + item.correctCount + item.wrongCount,
    0
  );
  const totalCorrectHistory = history.reduce((sum, item) => sum + item.correctCount, 0);
  const avgAccuracy =
    totalAnsweredHistory > 0
      ? Math.round((totalCorrectHistory / totalAnsweredHistory) * 100)
      : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Hero header */}
      <section className="max-w-3xl">
        <p className="text-sm font-medium text-[#0F766E]">
          Ôn tập cuối kỳ 1 · 105 câu trắc nghiệm kèm giải thích
        </p>
        <h1
          className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]"
          style={{ textWrap: 'balance' }}
        >
          Chinh phục đề cương Sinh học 12 theo cách rõ ràng và dễ nhớ
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl">
          Toàn bộ câu hỏi từ file ôn tập được phân chia theo 16 chủ đề, bổ sung lời giải thích ngắn
          gọn và hai chế độ ôn luyện linh hoạt: thi thử chuẩn Azota/LMS và luyện tập nhanh có âm
          thanh, pháo hoa.
        </p>
      </section>

      {/* Primary 2-mode split cards */}
      <section className="mt-9 grid md:grid-cols-2 gap-5 items-stretch">
        <article className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between hover:border-[#0F766E]/50 transition-colors">
          <div>
            <div className="w-10 h-10 rounded-lg bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">Phòng thi thử trực tuyến</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Giao diện cuộn quen thuộc như Azota và LMS. Tự chọn số câu muốn làm, đồng hồ đếm
              ngược, bảng danh sách nhảy nhanh từng câu, đánh dấu xem lại và tự động lưu lịch sử.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartExam()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap"
            >
              Vào phòng thi thử
              <ArrowRight className="w-4 h-4" />
            </button>
            {history.length > 0 && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 underline-offset-4 hover:underline whitespace-nowrap"
              >
                Xem lịch sử ({history.length})
              </button>
            )}
          </div>
        </article>

        <article className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between hover:border-[#0F766E]/50 transition-colors">
          <div>
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">Phòng luyện tập nhanh</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Câu hỏi xuất hiện ngẫu nhiên từng câu một. Hiển thị ngay đáp án đúng và giải thích dễ
              hiểu ngay sau khi chọn, kết hợp âm thanh sinh động và pháo hoa chúc mừng.
            </p>
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => onStartPractice()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              Luyện tập ngay
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </section>

      {/* Clean 4-column summary strip below hero */}
      <section className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
          <p className="text-xs font-medium text-slate-500">Ngân hàng câu hỏi</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">{QUESTIONS.length}</p>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
          <p className="text-xs font-medium text-slate-500">Số chủ đề ôn tập</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">{TOPICS.length}</p>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
          <p className="text-xs font-medium text-slate-500">Bài thi đã lưu</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">{history.length}</p>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 px-5 py-4">
          <p className="text-xs font-medium text-slate-500">Độ chính xác trung bình</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
            {avgAccuracy !== null ? `${avgAccuracy}%` : '—'}
          </p>
        </div>
      </section>

      {/* Topic directory */}
      <section className="mt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#0F766E]" />
              Danh mục 16 chủ đề ôn tập
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Chọn một chủ đề bất kỳ để luyện tập nhanh hoặc tạo đề thi thử chuyên đề.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 divide-y divide-slate-100 overflow-hidden">
          {TOPICS.map((topic) => (
            <div
              key={topic.id}
              className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
            >
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="text-xs font-mono font-medium text-slate-400 tabular-nums shrink-0">
                  {String(topic.order).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-slate-900 truncate">{topic.title}</span>
                <span className="text-xs text-slate-400 tabular-nums shrink-0">
                  {topicCounts[topic.id] || 0} câu
                </span>
              </div>

              <div className="flex items-center gap-2 pl-7 sm:pl-0 shrink-0">
                <button
                  type="button"
                  onClick={() => onStartPractice(topic.id)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap"
                >
                  Luyện nhanh
                </button>
                <button
                  type="button"
                  onClick={() => onStartExam(topic.id)}
                  className="px-3 py-1.5 text-xs font-medium text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] rounded-md transition-colors whitespace-nowrap"
                >
                  Thi thử
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
