/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { AppView, ExamAttempt, OptionLetter, Question, WrongPracticeRecord } from './types';
import {
  addExamAttempt,
  clearExamHistory,
  clearWrongPractice,
  deleteExamAttempt,
  loadExamHistory,
  loadSoundPreference,
  loadWrongPractice,
  recordWrongPractice,
  removeWrongPractice,
  saveSoundPreference,
} from './utils/storage';
import { OverviewPage } from './components/OverviewPage';
import { ExamRoom } from './components/ExamRoom';
import { QuickPractice } from './components/QuickPractice';
import { HistoryView } from './components/HistoryView';

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'overview', label: 'Tổng quan' },
  { id: 'exam', label: 'Phòng thi thử' },
  { id: 'practice', label: 'Luyện tập nhanh' },
  { id: 'history', label: 'Lịch sử' },
];

export default function App() {
  const [view, setView] = useState<AppView>('overview');
  const [history, setHistory] = useState<ExamAttempt[]>(() => loadExamHistory());
  const [wrongPractice, setWrongPractice] = useState<WrongPracticeRecord[]>(() =>
    loadWrongPractice()
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundPreference());
  const [examTopicId, setExamTopicId] = useState<string | null>(null);
  const [practiceTopicId, setPracticeTopicId] = useState<string | null>(null);
  const [customPractice, setCustomPractice] = useState<{
    questions: Question[];
    title: string;
  } | null>(null);
  const [reviewAttempt, setReviewAttempt] = useState<ExamAttempt | null>(null);
  const [examActive, setExamActive] = useState<boolean>(false);

  const navigateTo = (nextView: AppView) => {
    setView(nextView);
    if (nextView !== 'exam') {
      setReviewAttempt(null);
      setExamTopicId(null);
    }
    if (nextView !== 'practice') {
      setPracticeTopicId(null);
      setCustomPractice(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartExam = (topicId?: string) => {
    setReviewAttempt(null);
    setExamTopicId(topicId ?? null);
    setView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPractice = (topicId?: string) => {
    setCustomPractice(null);
    setPracticeTopicId(topicId ?? null);
    setView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeWrongQuestions = (questions: Question[], title: string) => {
    if (questions.length === 0) return;
    setPracticeTopicId(null);
    setCustomPractice({ questions, title });
    setView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundPreference(next);
      return next;
    });
  }, []);

  const handleAttemptSaved = useCallback((attempt: ExamAttempt) => {
    const updated = addExamAttempt(attempt);
    setHistory(updated);
  }, []);

  const handleDeleteAttempt = useCallback((attemptId: string) => {
    const updated = deleteExamAttempt(attemptId);
    setHistory(updated);
  }, []);

  const handleClearHistory = useCallback(() => {
    clearExamHistory();
    setHistory([]);
  }, []);

  const handleRecordWrongPractice = useCallback((questionId: string, picked: OptionLetter) => {
    const updated = recordWrongPractice(questionId, picked);
    setWrongPractice(updated);
  }, []);

  const handleRemoveWrongPractice = useCallback((questionId: string) => {
    const updated = removeWrongPractice(questionId);
    setWrongPractice(updated);
  }, []);

  const handleClearWrongPractice = useCallback(() => {
    clearWrongPractice();
    setWrongPractice([]);
  }, []);

  const handleViewAttempt = (attempt: ExamAttempt) => {
    setReviewAttempt(attempt);
    setExamTopicId(null);
    setView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      {!examActive && (
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single text element wordmark */}
            <button
              type="button"
              onClick={() => navigateTo('overview')}
              className="text-lg font-bold tracking-tight text-slate-900 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
            >
              Sinh Học 12
            </button>

            {/* Zone 2: Clean single-line navigation links */}
            <nav
              aria-label="Điều hướng chính"
              className="hidden md:flex items-center gap-7 text-sm font-medium"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                      isActive ? 'text-[#0F766E]' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#0F766E]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single primary action */}
            <button
              type="button"
              onClick={() => handleStartExam()}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Bắt đầu thi
            </button>
          </div>

          {/* Compact mobile navigation row */}
          <nav
            aria-label="Điều hướng di động"
            className="md:hidden border-t border-slate-100 px-3 flex items-center justify-between gap-1 overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`py-2.5 px-2 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#0F766E] text-[#0F766E]'
                      : 'border-transparent text-slate-600'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </header>
      )}

      <div className="flex-1">
        {view === 'overview' && (
          <OverviewPage
            history={history}
            onStartExam={handleStartExam}
            onStartPractice={handleStartPractice}
            onOpenHistory={() => navigateTo('history')}
          />
        )}

        {view === 'exam' && (
          <ExamRoom
            initialTopicId={examTopicId}
            reviewAttempt={reviewAttempt}
            soundEnabled={soundEnabled}
            onAttemptSaved={handleAttemptSaved}
            onExitReview={() => {
              setReviewAttempt(null);
              setView('history');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToHistory={() => navigateTo('history')}
            onExamActiveChange={setExamActive}
          />
        )}

        {view === 'practice' && (
          <QuickPractice
            initialTopicId={practiceTopicId}
            customQuestions={customPractice?.questions ?? null}
            customTitle={customPractice?.title ?? null}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onRecordWrong={handleRecordWrongPractice}
            onExitCustom={() => {
              setCustomPractice(null);
              setPracticeTopicId('all');
            }}
          />
        )}

        {view === 'history' && (
          <HistoryView
            history={history}
            wrongPractice={wrongPractice}
            onViewAttempt={handleViewAttempt}
            onDeleteAttempt={handleDeleteAttempt}
            onClearAll={handleClearHistory}
            onStartExam={() => handleStartExam()}
            onRemoveWrongPractice={handleRemoveWrongPractice}
            onClearWrongPractice={handleClearWrongPractice}
            onPracticeWrongQuestions={handlePracticeWrongQuestions}
            onStartPractice={() => handleStartPractice()}
          />
        )}
      </div>

      {!examActive && (
        <footer className="mt-12 border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>Sinh Học 12 — Ôn tập cuối kỳ 1 (105 câu hỏi, 16 chủ đề)</span>
            <span>Dữ liệu lịch sử được lưu cục bộ trên trình duyệt của bạn</span>
          </div>
        </footer>
      )}
    </div>
  );
}
