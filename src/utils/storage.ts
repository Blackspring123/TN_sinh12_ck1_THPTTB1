import { ExamAttempt, ActiveExamDraft, OptionLetter, WrongPracticeRecord } from '../types';

const HISTORY_KEY = 'bio12_exam_history_v1';
const SOUND_KEY = 'bio12_sound_enabled_v1';
const DRAFT_KEY = 'bio12_active_exam_draft_v1';
const WRONG_PRACTICE_KEY = 'bio12_wrong_practice_v1';

export function loadExamHistory(): ExamAttempt[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveExamHistory(history: ExamAttempt[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Ignore storage quota errors
  }
}

export function addExamAttempt(attempt: ExamAttempt): ExamAttempt[] {
  const existing = loadExamHistory();
  const updated = [attempt, ...existing];
  saveExamHistory(updated);
  return updated;
}

export function deleteExamAttempt(attemptId: string): ExamAttempt[] {
  const existing = loadExamHistory();
  const updated = existing.filter((item) => item.id !== attemptId);
  saveExamHistory(updated);
  return updated;
}

export function clearExamHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadSoundPreference(): boolean {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export function saveSoundPreference(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_KEY, String(enabled));
  } catch {
    // Ignore storage errors
  }
}

export function loadActiveExamDraft(): ActiveExamDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ActiveExamDraft;
  } catch {
    return null;
  }
}

export function saveActiveExamDraft(draft: ActiveExamDraft | null): void {
  try {
    if (!draft) {
      localStorage.removeItem(DRAFT_KEY);
    } else {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadWrongPractice(): WrongPracticeRecord[] {
  try {
    const raw = localStorage.getItem(WRONG_PRACTICE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWrongPractice(records: WrongPracticeRecord[]): void {
  try {
    localStorage.setItem(WRONG_PRACTICE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordWrongPractice(
  questionId: string,
  picked: OptionLetter
): WrongPracticeRecord[] {
  const existing = loadWrongPractice();
  const found = existing.find((r) => r.questionId === questionId);
  const now = new Date().toISOString();

  let updated: WrongPracticeRecord[];
  if (found) {
    updated = [
      {
        questionId,
        wrongCount: found.wrongCount + 1,
        lastWrongAnswer: picked,
        lastWrongAt: now,
      },
      ...existing.filter((r) => r.questionId !== questionId),
    ];
  } else {
    updated = [
      {
        questionId,
        wrongCount: 1,
        lastWrongAnswer: picked,
        lastWrongAt: now,
      },
      ...existing,
    ];
  }

  saveWrongPractice(updated);
  return updated;
}

export function removeWrongPractice(questionId: string): WrongPracticeRecord[] {
  const existing = loadWrongPractice();
  const updated = existing.filter((r) => r.questionId !== questionId);
  saveWrongPractice(updated);
  return updated;
}

export function clearWrongPractice(): void {
  try {
    localStorage.removeItem(WRONG_PRACTICE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

export function formatDateTimeVi(isoString: string): string {
  try {
    const d = new Date(isoString);
    return new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(d);
  } catch {
    return isoString;
  }
}
