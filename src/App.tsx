import { useCallback, useEffect, useState } from "react";
import { CoreGuideSection } from "./components/CoreGuideSection";
import { InteractiveSandbox } from "./components/InteractiveSandbox";
import { ReflexArena } from "./components/ReflexArena";
import { SevenDayCourse } from "./components/SevenDayCourse";
import { WeaknessTracker } from "./components/WeaknessTracker";
import { TENSE_ORDER } from "./data/tenseData";
import type {
  ErrorSpotQuestion,
  FontScale,
  LearnerProgress,
  QuizQuestion,
  ReflexMode,
  StoryBlank,
  TenseKey,
  TenseStat,
} from "./types/tenses";

const STORAGE_KEY = "tenses12_kidfriendly_v1";

const FONT_PX_MAP: Record<FontScale, string> = {
  normal: "16px",
  large: "18px",
  xlarge: "20px",
};

function createInitialStats(): Record<TenseKey, TenseStat> {
  const stats = {} as Record<TenseKey, TenseStat>;
  for (const k of TENSE_ORDER) {
    stats[k] = { attempts: 0, correct: 0 };
  }
  return stats;
}

const DEFAULT_UNLOCKED_ROUND: Record<ReflexMode, number> = {
  all: 1,
  weak: 1,
  contrast: 1,
  errors: 1,
};

const DEFAULT_COMPLETED_ROUNDS: Record<ReflexMode, number[]> = {
  all: [],
  weak: [],
  contrast: [],
  errors: [],
};

const INITIAL_PROGRESS: LearnerProgress = {
  activeSection: "guide",
  activeDay: 1,
  fontScale: "normal",
  dayQuizzes: {},
  dayWriting: {},
  dayWritingOk: {},
  day6Errors: {},
  day6TransformsDone: {},
  day7Story: {},
  day7Para: "",
  day7ParaTenses: [],
  tenseStats: createInitialStats(),
  recentMistakes: [],
  reflexBestStreak: 0,
  reflexUnlockedRound: { ...DEFAULT_UNLOCKED_ROUND },
  reflexCompletedRounds: { ...DEFAULT_COMPLETED_ROUNDS },
  reflexAnswers: {},
};

function loadProgress(): LearnerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      fontScale: parsed.fontScale || "normal",
      tenseStats: {
        ...createInitialStats(),
        ...(parsed.tenseStats || {}),
      },
      reflexUnlockedRound: {
        ...DEFAULT_UNLOCKED_ROUND,
        ...(parsed.reflexUnlockedRound || {}),
      },
      reflexCompletedRounds: {
        ...DEFAULT_COMPLETED_ROUNDS,
        ...(parsed.reflexCompletedRounds || {}),
      },
      reflexAnswers: parsed.reflexAnswers || {},
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<LearnerProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    document.documentElement.style.fontSize =
      FONT_PX_MAP[progress.fontScale] || "16px";
  }, [progress.fontScale]);

  const recordTenseStat = useCallback(
    (
      tenseKey: TenseKey,
      ok: boolean,
      mistakeDetail?: {
        id: string;
        questionText: string;
        chosen: string;
        correctAnswer: string;
        explainVi: string;
      }
    ) => {
      setProgress((prev) => {
        const curr = prev.tenseStats[tenseKey] || { attempts: 0, correct: 0 };
        const updatedStats = {
          ...prev.tenseStats,
          [tenseKey]: {
            attempts: curr.attempts + 1,
            correct: curr.correct + (ok ? 1 : 0),
          },
        };
        const updatedMistakes =
          !ok && mistakeDetail
            ? [
                {
                  ...mistakeDetail,
                  tenseKey,
                  timestamp: Date.now(),
                },
                ...prev.recentMistakes.filter((m) => m.id !== mistakeDetail.id),
              ].slice(0, 20)
            : prev.recentMistakes;

        return {
          ...prev,
          tenseStats: updatedStats,
          recentMistakes: updatedMistakes,
        };
      });
    },
    []
  );

  const handleDayQuizAnswer = (q: QuizQuestion, chosen: string) => {
    if (progress.dayQuizzes[q.id] != null) return;
    const ok = chosen === q.answer;
    setProgress((prev) => ({
      ...prev,
      dayQuizzes: { ...prev.dayQuizzes, [q.id]: chosen },
    }));
    recordTenseStat(q.tenseKey, ok, {
      id: q.id,
      questionText: q.prompt,
      chosen,
      correctAnswer: q.answer,
      explainVi: q.explainVi,
    });
  };

  const handleWritingChange = (day: number, idx: number, text: string) => {
    setProgress((prev) => {
      const existing = prev.dayWriting[day] || ["", "", ""];
      const next = [...existing];
      next[idx] = text;
      return {
        ...prev,
        dayWriting: { ...prev.dayWriting, [day]: next },
      };
    });
  };

  const handleWritingResult = (day: number, idx: number, ok: boolean) => {
    setProgress((prev) => {
      const existing = prev.dayWritingOk[day] || [false, false, false];
      const next = [...existing];
      next[idx] = ok;
      return {
        ...prev,
        dayWritingOk: { ...prev.dayWritingOk, [day]: next },
      };
    });
  };

  const handleDay6TransformDone = (drillId: string) => {
    setProgress((prev) => ({
      ...prev,
      day6TransformsDone: { ...prev.day6TransformsDone, [drillId]: true },
    }));
  };

  const handleDay6ErrorAnswer = (
    q: ErrorSpotQuestion,
    chosenCorrection: string,
    wordIdx: number
  ) => {
    if (progress.day6Errors[q.id] != null) return;
    const ok =
      wordIdx === q.wrongIndex && chosenCorrection === q.rightCorrection;
    setProgress((prev) => ({
      ...prev,
      day6Errors: { ...prev.day6Errors, [q.id]: chosenCorrection },
    }));
    recordTenseStat(q.tenseKey, ok, {
      id: q.id,
      questionText: q.words.join(" "),
      chosen: `${q.words[wordIdx]} -> ${chosenCorrection}`,
      correctAnswer: `${q.words[q.wrongIndex]} -> ${q.rightCorrection}`,
      explainVi: q.explainVi,
    });
  };

  const handleDay7StoryAnswer = (blank: StoryBlank, opt: string) => {
    if (progress.day7Story[blank.id] != null) return;
    const ok = opt === blank.answer;
    setProgress((prev) => ({
      ...prev,
      day7Story: { ...prev.day7Story, [blank.id]: opt },
    }));
    recordTenseStat(blank.tenseKey, ok, {
      id: blank.id,
      questionText: `${blank.before}___${blank.after}`,
      chosen: opt,
      correctAnswer: blank.answer,
      explainVi: blank.explainVi,
    });
  };

  const handleReflexRecordAnswer = useCallback(
    (
      answerKey: string,
      chosenValue: string,
      tenseKey: TenseKey,
      ok: boolean,
      detail: {
        id: string;
        questionText: string;
        chosen: string;
        correctAnswer: string;
        explainVi: string;
      }
    ) => {
      setProgress((prev) => {
        if (prev.reflexAnswers[answerKey] != null) return prev;
        const curr = prev.tenseStats[tenseKey] || { attempts: 0, correct: 0 };
        const updatedStats = {
          ...prev.tenseStats,
          [tenseKey]: {
            attempts: curr.attempts + 1,
            correct: curr.correct + (ok ? 1 : 0),
          },
        };
        const updatedMistakes = !ok
          ? [
              {
                ...detail,
                tenseKey,
                timestamp: Date.now(),
              },
              ...prev.recentMistakes.filter((m) => m.id !== detail.id),
            ].slice(0, 20)
          : prev.recentMistakes;

        return {
          ...prev,
          reflexAnswers: {
            ...prev.reflexAnswers,
            [answerKey]: chosenValue,
          },
          tenseStats: updatedStats,
          recentMistakes: updatedMistakes,
        };
      });
    },
    []
  );

  const handleUnlockNextRound = useCallback(
    (mode: ReflexMode, completedRound: number) => {
      setProgress((prev) => {
        const doneList = prev.reflexCompletedRounds[mode] || [];
        const nextCompleted = doneList.includes(completedRound)
          ? doneList
          : [...doneList, completedRound];
        const currUnlocked = prev.reflexUnlockedRound[mode] || 1;
        const nextUnlocked = Math.max(currUnlocked, completedRound + 1);
        return {
          ...prev,
          reflexCompletedRounds: {
            ...prev.reflexCompletedRounds,
            [mode]: nextCompleted,
          },
          reflexUnlockedRound: {
            ...prev.reflexUnlockedRound,
            [mode]: nextUnlocked,
          },
        };
      });
    },
    []
  );

  const handleResetModeRounds = useCallback((mode: ReflexMode) => {
    setProgress((prev) => {
      const prefix = `${mode}_r`;
      const filteredAnswers: Record<string, string> = {};
      for (const [k, v] of Object.entries(prev.reflexAnswers)) {
        if (!k.startsWith(prefix)) {
          filteredAnswers[k] = v;
        }
      }
      return {
        ...prev,
        reflexAnswers: filteredAnswers,
        reflexUnlockedRound: {
          ...prev.reflexUnlockedRound,
          [mode]: 1,
        },
        reflexCompletedRounds: {
          ...prev.reflexCompletedRounds,
          [mode]: [],
        },
      };
    });
  }, []);

  const navItems: Array<{
    key: LearnerProgress["activeSection"];
    label: string;
  }> = [
    { key: "guide", label: "CÁCH HIỂU NHANH" },
    { key: "sandbox", label: "BẢNG GHÉP THỬ" },
    { key: "days", label: "LỘ TRÌNH 7 NGÀY" },
    { key: "reflex", label: "LUYỆN PHẢN XẠ" },
    { key: "weakness", label: "ĐIỂM HAY NHẦM" },
  ];

  const setSection = (sec: LearnerProgress["activeSection"]) => {
    setProgress((prev) => ({ ...prev, activeSection: sec }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const fontOptions: Array<{ scale: FontScale; label: string; title: string }> = [
    { scale: "normal", label: "A", title: "Cỡ chữ chuẩn" },
    { scale: "large", label: "A+", title: "Cỡ chữ lớn" },
    { scale: "xlarge", label: "A++", title: "Cỡ chữ rất lớn" },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0F233C] flex flex-col">
      {/* Top Bar: 3 clean zones with Font Scale selector */}
      <header className="md:sticky md:top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 sm:gap-6 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Main Web Title — unified single color + solid highlight background, largest uppercase text on site */}
          <button
            type="button"
            onClick={() => setSection("guide")}
            className="rounded-lg bg-[#0B4EA2] px-3.5 py-1.5 text-xl sm:text-[26px] leading-none font-bold tracking-tight uppercase text-white transition-colors hover:bg-[#083D82] whitespace-nowrap shrink-0"
          >
            12 THÌ TIẾNG ANH
          </button>

          {/* Zone 2: Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-5 text-xs font-bold uppercase text-slate-600"
          >
            {navItems.map((item) => {
              const active = progress.activeSection === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSection(item.key)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "text-[#0B4EA2] underline decoration-2 underline-offset-8"
                      : "hover:text-[#0F233C] hover:underline hover:underline-offset-8"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Font Scale Switcher + Primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Chọn cỡ chữ"
              className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
            >
              <span className="hidden sm:inline px-2 text-[11px] font-bold uppercase text-slate-500 whitespace-nowrap">
                CỠ CHỮ
              </span>
              {fontOptions.map((opt) => {
                const isSelected = progress.fontScale === opt.scale;
                return (
                  <button
                    key={opt.scale}
                    type="button"
                    title={opt.title}
                    aria-pressed={isSelected}
                    onClick={() =>
                      setProgress((prev) => ({ ...prev, fontScale: opt.scale }))
                    }
                    className={`rounded-md px-2 py-1 text-xs font-bold transition-colors whitespace-nowrap ${
                      isSelected
                        ? "bg-[#0B4EA2] text-white"
                        : "text-slate-600 hover:text-[#0F233C]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSection("reflex")}
              className="hidden sm:inline-flex rounded-lg bg-[#0B4EA2] px-4 py-2 text-xs font-bold uppercase text-white transition-colors hover:bg-[#083D82] whitespace-nowrap shrink-0"
            >
              LUYỆN PHẢN XẠ
            </button>
          </div>
        </div>

        {/* Mobile / Tablet sub-nav */}
        <nav
          aria-label="Điều hướng trên điện thoại"
          className="flex lg:hidden items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-bold uppercase text-slate-600"
        >
          {navItems.map((item) => {
            const active = progress.activeSection === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setSection(item.key)}
                className={`py-1 whitespace-nowrap shrink-0 ${
                  active ? "text-[#0B4EA2]" : "text-slate-600"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {progress.activeSection === "guide" && (
          <CoreGuideSection
            onGoToSandbox={() => setSection("sandbox")}
            onStartDayOne={() =>
              setProgress((prev) => ({
                ...prev,
                activeSection: "days",
                activeDay: 1,
              }))
            }
          />
        )}

        {progress.activeSection === "sandbox" && <InteractiveSandbox />}

        {progress.activeSection === "days" && (
          <SevenDayCourse
            progress={progress}
            onSelectDay={(d) =>
              setProgress((prev) => ({ ...prev, activeDay: d }))
            }
            onQuizAnswer={handleDayQuizAnswer}
            onWritingChange={handleWritingChange}
            onWritingResult={handleWritingResult}
            onDay6TransformDone={handleDay6TransformDone}
            onDay6ErrorAnswer={handleDay6ErrorAnswer}
            onDay7StoryAnswer={handleDay7StoryAnswer}
            onDay7ParaChange={(text) =>
              setProgress((prev) => ({ ...prev, day7Para: text }))
            }
            onDay7ParaTenses={(tenses) =>
              setProgress((prev) => ({ ...prev, day7ParaTenses: tenses }))
            }
          />
        )}

        {progress.activeSection === "reflex" && (
          <ReflexArena
            tenseStats={progress.tenseStats}
            bestStreak={progress.reflexBestStreak}
            unlockedRound={progress.reflexUnlockedRound}
            completedRounds={progress.reflexCompletedRounds}
            reflexAnswers={progress.reflexAnswers}
            onRecordAnswer={handleReflexRecordAnswer}
            onUnlockNextRound={handleUnlockNextRound}
            onResetModeRounds={handleResetModeRounds}
            onUpdateBestStreak={(s) =>
              setProgress((prev) => ({ ...prev, reflexBestStreak: s }))
            }
          />
        )}

        {progress.activeSection === "weakness" && (
          <WeaknessTracker
            tenseStats={progress.tenseStats}
            recentMistakes={progress.recentMistakes}
            onResetAllProgress={() => {
              localStorage.removeItem(STORAGE_KEY);
              setProgress(INITIAL_PROGRESS);
            }}
            onPracticeWeakInReflex={() => setSection("reflex")}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs font-semibold text-slate-500">
        Created by LIT SHEFT &nbsp;|&nbsp; 0938786893
      </footer>
    </div>
  );
}
