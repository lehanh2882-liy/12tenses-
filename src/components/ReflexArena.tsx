import { useEffect, useMemo, useState } from "react";
import { Check, Lock, RotateCcw, Timer, Zap } from "lucide-react";
import {
  REFLEX_ERROR_BANK,
  REFLEX_QUIZ_BANK,
  TENSES,
} from "../data/tenseData";
import type {
  ErrorSpotQuestion,
  QuizQuestion,
  ReflexMode,
  TenseKey,
  TenseStat,
} from "../types/tenses";
import { HighlightText } from "./HighlightText";
import { QuizCard } from "./QuizCard";

interface ReflexArenaProps {
  tenseStats: Record<TenseKey, TenseStat>;
  bestStreak: number;
  unlockedRound: Record<ReflexMode, number>;
  completedRounds: Record<ReflexMode, number[]>;
  reflexAnswers: Record<string, string>;
  onRecordAnswer: (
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
  ) => void;
  onUnlockNextRound: (mode: ReflexMode, completedRound: number) => void;
  onResetModeRounds: (mode: ReflexMode) => void;
  onUpdateBestStreak: (streak: number) => void;
}

const QUIZ_ROUND_SIZE = 10;
const ERROR_ROUND_SIZE = 8;

function makeAnswerKey(mode: ReflexMode, round: number, qId: string) {
  return `${mode}_r${round}_${qId}`;
}

export function ReflexArena({
  tenseStats,
  bestStreak,
  unlockedRound,
  completedRounds,
  reflexAnswers,
  onRecordAnswer,
  onUnlockNextRound,
  onResetModeRounds,
  onUpdateBestStreak,
}: ReflexArenaProps) {
  const [mode, setMode] = useState<ReflexMode>("all");
  const [activeRound, setActiveRound] = useState<number>(
    () => unlockedRound.all || 1
  );
  const [index, setIndex] = useState(0);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [streak, setStreak] = useState(0);
  const [pickedWordIdx, setPickedWordIdx] = useState<number | null>(null);
  const [needAnswerWarn, setNeedAnswerWarn] = useState(false);

  const weakTenses = useMemo(
    () =>
      Object.entries(tenseStats)
        .filter(([, st]) => st.attempts > 0 && st.correct / st.attempts < 0.75)
        .map(([k]) => k as TenseKey),
    [tenseStats]
  );

  // Build deterministic non-overlapping rounds for each mode so Bài 1, Bài 2, ... always stay distinct
  const roundsForMode = useMemo(() => {
    if (mode === "errors") {
      const rounds: ErrorSpotQuestion[][] = [];
      for (let i = 0; i < REFLEX_ERROR_BANK.length; i += ERROR_ROUND_SIZE) {
        rounds.push(REFLEX_ERROR_BANK.slice(i, i + ERROR_ROUND_SIZE));
      }
      return { kind: "errors" as const, rounds };
    }

    let pool: QuizQuestion[] = [];
    if (mode === "contrast") {
      pool = REFLEX_QUIZ_BANK.filter((q) => q.type === "contrast");
    } else if (mode === "weak") {
      const weakFirst = REFLEX_QUIZ_BANK.filter((q) =>
        weakTenses.includes(q.tenseKey)
      );
      const rest = REFLEX_QUIZ_BANK.filter(
        (q) => !weakTenses.includes(q.tenseKey)
      );
      pool = [...weakFirst, ...rest].slice(0, 50);
    } else {
      pool = REFLEX_QUIZ_BANK;
    }

    const rounds: QuizQuestion[][] = [];
    for (let i = 0; i < pool.length; i += QUIZ_ROUND_SIZE) {
      const slice = pool.slice(i, i + QUIZ_ROUND_SIZE);
      if (slice.length >= 6) rounds.push(slice);
    }
    return { kind: "quiz" as const, rounds };
  }, [mode, weakTenses]);

  const totalRounds = roundsForMode.rounds.length;
  const maxUnlocked = Math.min(unlockedRound[mode] || 1, totalRounds);
  const safeRound = Math.min(activeRound, maxUnlocked);
  const currentRoundItems = roundsForMode.rounds[safeRound - 1] || [];
  const safeIndex = Math.min(index, Math.max(0, currentRoundItems.length - 1));

  // Count how many items in the active round have been answered
  const answeredCountInRound = currentRoundItems.filter((item) => {
    const key = makeAnswerKey(mode, safeRound, item.id);
    return reflexAnswers[key] != null;
  }).length;

  const isRoundComplete =
    currentRoundItems.length > 0 &&
    answeredCountInRound === currentRoundItems.length;

  const rightCountInRound = currentRoundItems.filter((item) => {
    const key = makeAnswerKey(mode, safeRound, item.id);
    const saved = reflexAnswers[key];
    if (!saved) return false;
    if (roundsForMode.kind === "errors") {
      const errItem = item as ErrorSpotQuestion;
      return saved === `OK:${errItem.rightCorrection}`;
    }
    return saved === (item as QuizQuestion).answer;
  }).length;

  // Automatically unlock next round once all questions in current round are completed
  useEffect(() => {
    if (isRoundComplete) {
      const doneList = completedRounds[mode] || [];
      if (!doneList.includes(safeRound)) {
        onUnlockNextRound(mode, safeRound);
      }
    }
  }, [isRoundComplete, mode, safeRound, completedRounds, onUnlockNextRound]);

  const currentItem = currentRoundItems[safeIndex];
  const currentKey = currentItem
    ? makeAnswerKey(mode, safeRound, currentItem.id)
    : "";
  const currentSavedAnswer = currentKey ? reflexAnswers[currentKey] : undefined;

  useEffect(() => {
    if (!timerEnabled || currentSavedAnswer !== undefined) return;
    if (secondsLeft <= 0) return;

    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerEnabled, secondsLeft, currentSavedAnswer]);

  const handleModeChange = (nextMode: ReflexMode) => {
    setMode(nextMode);
    const targetRound = unlockedRound[nextMode] || 1;
    setActiveRound(targetRound);
    setIndex(0);
    setPickedWordIdx(null);
    setNeedAnswerWarn(false);
    setSecondsLeft(15);
  };

  const handleSelectRound = (roundNum: number) => {
    if (roundNum > maxUnlocked) return;
    setActiveRound(roundNum);
    setIndex(0);
    setPickedWordIdx(null);
    setNeedAnswerWarn(false);
    setSecondsLeft(15);
  };

  const handleQuizAnswer = (q: QuizQuestion, opt: string) => {
    const key = makeAnswerKey(mode, safeRound, q.id);
    if (reflexAnswers[key] != null) return;
    setNeedAnswerWarn(false);
    const ok = opt === q.answer;
    if (ok) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak > bestStreak) onUpdateBestStreak(nextStreak);
    } else {
      setStreak(0);
    }
    onRecordAnswer(key, opt, q.tenseKey, ok, {
      id: q.id,
      questionText: q.prompt,
      chosen: opt,
      correctAnswer: q.answer,
      explainVi: q.explainVi,
    });
  };

  const handleErrorCorrection = (
    errItem: ErrorSpotQuestion,
    corr: string
  ) => {
    const key = makeAnswerKey(mode, safeRound, errItem.id);
    if (reflexAnswers[key] != null || pickedWordIdx === null) return;
    setNeedAnswerWarn(false);
    const ok =
      pickedWordIdx === errItem.wrongIndex && corr === errItem.rightCorrection;
    if (ok) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak > bestStreak) onUpdateBestStreak(nextStreak);
    } else {
      setStreak(0);
    }
    const storedVal = ok ? `OK:${corr}` : `ERR:${pickedWordIdx}:${corr}`;
    onRecordAnswer(key, storedVal, errItem.tenseKey, ok, {
      id: errItem.id,
      questionText: errItem.words.join(" "),
      chosen: `${errItem.words[pickedWordIdx]} -> ${corr}`,
      correctAnswer: `${errItem.words[errItem.wrongIndex]} -> ${errItem.rightCorrection}`,
      explainVi: errItem.explainVi,
    });
  };

  const handleNextQuestion = () => {
    if (currentSavedAnswer === undefined) {
      setNeedAnswerWarn(true);
      return;
    }
    setNeedAnswerWarn(false);
    setPickedWordIdx(null);
    setSecondsLeft(15);

    if (safeIndex + 1 < currentRoundItems.length) {
      setIndex(safeIndex + 1);
      return;
    }
    // If at end, jump to first unanswered question in the round
    const firstUnanswered = currentRoundItems.findIndex(
      (item) => reflexAnswers[makeAnswerKey(mode, safeRound, item.id)] == null
    );
    if (firstUnanswered >= 0) {
      setIndex(firstUnanswered);
    }
  };

  const completedInMode = completedRounds[mode] || [];
  const totalQuestionsInMode = roundsForMode.rounds.reduce(
    (sum, r) => sum + r.length,
    0
  );

  return (
    <section className="oxford-card rounded-2xl p-6 sm:p-10 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase text-[#0B4EA2]">
            {totalQuestionsInMode} CÂU HỎI · CHIA THÀNH {totalRounds} BÀI RIÊNG BIỆT
          </p>
          <h2 className="text-lg sm:text-xl font-bold uppercase text-[#0F233C]">
            LUYỆN PHẢN XẠ <span className="text-[#0B4EA2]">THEO TỪNG BÀI</span>
          </h2>
          <p className="text-sm text-slate-600">
            Mỗi bài gồm bộ câu hỏi mới hoàn toàn. Hoàn thành đủ tất cả câu ở bài hiện tại để mở khóa bài tiếp theo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm">
          <div className="text-right tabular-nums">
            <p className="text-xs font-bold uppercase text-slate-500">
              BÀI {safeRound} ĐÃ LÀM
            </p>
            <p className="text-base font-bold text-[#0F233C]">
              {answeredCountInRound} / {currentRoundItems.length} câu
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
          <div className="text-right tabular-nums">
            <p className="text-xs font-bold uppercase text-slate-500">
              CHUỖI ĐÚNG
            </p>
            <p className="text-base font-bold text-[#0B4EA2]">
              {streak}{" "}
              <span className="font-normal text-xs text-slate-500">
                (Kỷ lục: {bestStreak})
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Mode & Timer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
          {(
            [
              { k: "all", label: "TRỘN 12 THÌ (8 BÀI)" },
              {
                k: "weak",
                label:
                  weakTenses.length > 0
                    ? `ÔN THÌ HAY NHẦM (${weakTenses.length})`
                    : "ÔN THÌ HAY NHẦM",
              },
              { k: "contrast", label: "ĐỌ NGHĨA DỄ NHẦM (3 BÀI)" },
              { k: "errors", label: "SĂN LỖI SAI (3 BÀI)" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.k}
              type="button"
              onClick={() => handleModeChange(tab.k)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-bold uppercase transition-colors whitespace-nowrap shrink-0 ${
                mode === tab.k
                  ? "bg-white text-[#0B4EA2] shadow-xs"
                  : "text-slate-600 hover:text-[#0F233C]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setTimerEnabled((v) => !v);
            setSecondsLeft(15);
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-bold uppercase transition-colors whitespace-nowrap shrink-0 ${
            timerEnabled
              ? "border-[#EB7B53] bg-orange-50 text-[#C2410C]"
              : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
          }`}
        >
          <Timer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {timerEnabled
              ? `ĐẾM NGƯỢC: ${secondsLeft}S`
              : "BẬT THỬ THÁCH 15 GIÂY"}
          </span>
        </button>
      </div>

      {/* Round Progression Selector with Lock Gate */}
      <div className="space-y-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase text-[#0F233C]">
            CHỌN BÀI LUYỆN TẬP (HOÀN THÀNH BÀI TRƯỚC ĐỂ MỞ BÀI SAU):
          </p>
          <p className="text-xs font-semibold text-[#0B4EA2] tabular-nums">
            Đã mở {maxUnlocked} / {totalRounds} bài
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {roundsForMode.rounds.map((rItems, rIdx) => {
            const roundNum = rIdx + 1;
            const isLocked = roundNum > maxUnlocked;
            const isDone = completedInMode.includes(roundNum);
            const isActive = safeRound === roundNum;
            const rAnswered = rItems.filter(
              (item) =>
                reflexAnswers[makeAnswerKey(mode, roundNum, item.id)] != null
            ).length;

            return (
              <button
                key={roundNum}
                type="button"
                disabled={isLocked}
                onClick={() => handleSelectRound(roundNum)}
                title={
                  isLocked
                    ? `Hãy làm hết ${rItems.length} câu ở Bài ${roundNum - 1} để mở khóa`
                    : `Bài ${roundNum} (${rAnswered}/${rItems.length} câu)`
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold uppercase transition-colors whitespace-nowrap ${
                  isLocked
                    ? "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed"
                    : isActive
                    ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
                    : isDone
                    ? "border-[#059669]/40 bg-emerald-50 text-[#065F46] hover:bg-emerald-100/70"
                    : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                }`}
              >
                {isLocked ? (
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                ) : isDone ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : null}
                <span>BÀI {roundNum}</span>
                {!isLocked && (
                  <span
                    className={`text-[11px] font-semibold ${
                      isActive ? "text-sky-100" : "text-slate-500"
                    }`}
                  >
                    ({rAnswered}/{rItems.length})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {mode === "weak" && weakTenses.length === 0 && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Hiện tại chưa có thì nào bị sai nhiều — hệ thống đang sắp xếp đủ các thì để em luyện thêm.
        </p>
      )}

      {/* Question Index Strip within Current Round */}
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase text-[#0B4EA2] tabular-nums">
            BÀI {safeRound} · CÂU {safeIndex + 1} / {currentRoundItems.length}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {currentRoundItems.map((item, qIdx) => {
              const key = makeAnswerKey(mode, safeRound, item.id);
              const ans = reflexAnswers[key];
              const isCurr = qIdx === safeIndex;
              const isRight =
                ans != null &&
                (roundsForMode.kind === "errors"
                  ? ans === `OK:${(item as ErrorSpotQuestion).rightCorrection}`
                  : ans === (item as QuizQuestion).answer);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setIndex(qIdx);
                    setPickedWordIdx(null);
                    setNeedAnswerWarn(false);
                    setSecondsLeft(15);
                  }}
                  className={`h-7 w-7 rounded-md border text-xs font-bold tabular-nums transition-colors ${
                    isCurr
                      ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
                      : ans != null
                      ? isRight
                        ? "border-[#059669]/40 bg-emerald-50 text-[#065F46]"
                        : "border-rose-300 bg-rose-50 text-rose-800"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {qIdx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {timerEnabled && secondsLeft === 0 && currentSavedAnswer === undefined && (
          <div
            role="status"
            className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-amber-800"
          >
            Hết 15 giây. Em vẫn hãy chọn đáp án để hoàn tất câu này nhé.
          </div>
        )}

        {currentItem && roundsForMode.kind === "quiz" && (
          <QuizCard
            index={safeIndex}
            question={currentItem as QuizQuestion}
            chosen={currentSavedAnswer}
            onAnswer={handleQuizAnswer}
          />
        )}

        {currentItem && roundsForMode.kind === "errors" && (() => {
          const errItem = currentItem as ErrorSpotQuestion;
          const answered = currentSavedAnswer != null;
          const isRight =
            answered &&
            currentSavedAnswer === `OK:${errItem.rightCorrection}`;
          let chosenWordIdx = pickedWordIdx;
          let chosenCorrText = "";
          if (answered && currentSavedAnswer) {
            if (currentSavedAnswer.startsWith("OK:")) {
              chosenWordIdx = errItem.wrongIndex;
              chosenCorrText = currentSavedAnswer.slice(3);
            } else if (currentSavedAnswer.startsWith("ERR:")) {
              const parts = currentSavedAnswer.split(":");
              chosenWordIdx = Number(parts[1]);
              chosenCorrText = parts.slice(2).join(":");
            }
          }

          return (
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <p className="text-xs font-bold uppercase text-[#0B4EA2] tabular-nums">
                CÂU SĂN LỖI {safeIndex + 1} · {TENSES[errItem.tenseKey].nameVi.toUpperCase()}
              </p>
              <p className="text-base font-medium text-[#0F233C]">
                <HighlightText text={errItem.instructionVi} />
              </p>

              <div className="flex flex-wrap gap-2">
                {errItem.words.map((word, wIdx) => {
                  const isPicked = chosenWordIdx === wIdx;
                  const isTrueWrong = answered && wIdx === errItem.wrongIndex;
                  return (
                    <button
                      key={`${word}-${wIdx}`}
                      type="button"
                      disabled={answered}
                      onClick={() => setPickedWordIdx(wIdx)}
                      className={`rounded-lg border px-4 py-2 text-base font-semibold transition-colors ${
                        isTrueWrong
                          ? "border-[#059669] bg-emerald-50 text-[#065F46]"
                          : isPicked
                          ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
                          : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {chosenWordIdx !== null && !answered && (
                <div className="space-y-2 border-t border-slate-100 pt-3">
                  <p className="text-sm font-medium text-slate-600">
                    Sửa từ{" "}
                    <strong className="text-[#0B4EA2]">
                      "{errItem.words[chosenWordIdx]}"
                    </strong>{" "}
                    thành:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {errItem.corrections.map((corr) => (
                      <button
                        key={corr}
                        type="button"
                        onClick={() => handleErrorCorrection(errItem, corr)}
                        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0F233C] hover:border-[#0B4EA2] hover:bg-slate-50"
                      >
                        {corr}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {answered && (
                <div
                  role="status"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                >
                  <p
                    className={`font-semibold ${
                      isRight ? "text-[#059669]" : "text-amber-700"
                    }`}
                  >
                    {isRight
                      ? `✓ Bắt lỗi chuẩn xác (${errItem.rightCorrection}).`
                      : `✗ Em chọn "${chosenCorrText}" — chỗ sai là "${errItem.words[errItem.wrongIndex]}" -> sửa thành "${errItem.rightCorrection}".`}
                  </p>
                  <p className="mt-1 text-slate-600">
                    <HighlightText text={errItem.explainVi} />
                  </p>
                </div>
              )}
            </div>
          );
        })()}

        {needAnswerWarn && currentSavedAnswer === undefined && (
          <p role="status" className="text-xs font-semibold text-amber-700">
            Em hãy chọn đáp án cho câu này trước khi chuyển sang câu tiếp theo nhé.
          </p>
        )}

        {/* Round Completion Banner */}
        {isRoundComplete && (
          <div className="rounded-xl border border-[#059669]/40 bg-emerald-50/70 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-bold uppercase text-[#065F46]">
                CHÚC MỪNG EM ĐÃ HOÀN THÀNH BÀI {safeRound}!
              </p>
              <p className="text-sm text-[#065F46]">
                Kết quả: đúng{" "}
                <strong className="font-bold">
                  {rightCountInRound} / {currentRoundItems.length}
                </strong>{" "}
                câu.{" "}
                {safeRound < totalRounds
                  ? `Bài ${safeRound + 1} với bộ câu hỏi mới đã được mở khóa!`
                  : "Em đã hoàn thành hết tất cả các bài trong mục này!"}
              </p>
            </div>
            {safeRound < totalRounds ? (
              <button
                type="button"
                onClick={() => handleSelectRound(safeRound + 1)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#059669] px-5 py-2.5 text-xs font-bold uppercase text-white transition-colors hover:bg-[#047857] whitespace-nowrap"
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                <span>LÀM TIẾP BÀI {safeRound + 1}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onResetModeRounds(mode);
                  setActiveRound(1);
                  setIndex(0);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B4EA2] px-5 py-2.5 text-xs font-bold uppercase text-white transition-colors hover:bg-[#083D82] whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>ÔN LẠI TỪ BÀI 1</span>
              </button>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onResetModeRounds(mode);
              setActiveRound(1);
              setIndex(0);
              setStreak(0);
              setPickedWordIdx(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold uppercase text-slate-600 hover:bg-slate-50 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LÀM LẠI MỤC NÀY TỪ BÀI 1</span>
          </button>

          {!isRoundComplete && (
            <button
              type="button"
              onClick={handleNextQuestion}
              disabled={currentSavedAnswer === undefined}
              className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold uppercase transition-colors whitespace-nowrap ${
                currentSavedAnswer !== undefined
                  ? "bg-[#0B4EA2] text-white hover:bg-[#083D82]"
                  : "bg-slate-200 text-slate-500 cursor-not-allowed"
              }`}
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              <span>
                {safeIndex + 1 < currentRoundItems.length
                  ? "CÂU TIẾP THEO"
                  : "ĐẾN CÂU CHƯA LÀM"}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
