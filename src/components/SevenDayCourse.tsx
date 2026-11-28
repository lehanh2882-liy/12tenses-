import { useState } from "react";
import { Check, X } from "lucide-react";
import {
  DAY5_CONTRAST_CARDS,
  DAY5_QUIZ,
  DAY6_ERROR_CLINIC,
  DAY6_TRANSFORMS,
  DAY7_SAMPLE_PARAGRAPH,
  DAY7_STORY_BLANKS,
  FRAME_DAYS,
  TENSE_ORDER,
  TENSES,
} from "../data/tenseData";
import type {
  ErrorSpotQuestion,
  LearnerProgress,
  QuizQuestion,
  StoryBlank,
  TenseKey,
  TimeKey,
} from "../types/tenses";
import { HighlightText } from "./HighlightText";
import { QuizCard } from "./QuizCard";
import { SpeakButton } from "./SpeakButton";
import { WritingCoachBox } from "./WritingCoachBox";

interface SevenDayCourseProps {
  progress: LearnerProgress;
  onSelectDay: (day: number) => void;
  onQuizAnswer: (q: QuizQuestion, chosen: string) => void;
  onWritingChange: (day: number, idx: number, text: string) => void;
  onWritingResult: (day: number, idx: number, ok: boolean) => void;
  onDay6TransformDone: (drillId: string) => void;
  onDay6ErrorAnswer: (
    q: ErrorSpotQuestion,
    chosenCorrection: string,
    wordIdx: number
  ) => void;
  onDay7StoryAnswer: (blank: StoryBlank, opt: string) => void;
  onDay7ParaChange: (text: string) => void;
  onDay7ParaTenses: (tenses: TenseKey[]) => void;
}

const DAY_TABS = [
  { day: 1, title: "NGÀY 1", sub: "Nói chung" },
  { day: 2, title: "NGÀY 2", sub: "Đang làm dở" },
  { day: 3, title: "NGÀY 3", sub: "Đã xong rồi" },
  { day: 4, title: "NGÀY 4", sub: "Làm suốt" },
  { day: 5, title: "NGÀY 5", sub: "Cặp dễ nhầm" },
  { day: 6, title: "NGÀY 6", sub: "Không & hỏi" },
  { day: 7, title: "NGÀY 7", sub: "Kể chuyện" },
];

export function isDayCompleted(p: LearnerProgress, day: number): boolean {
  if (day <= 4) {
    const dayObj = FRAME_DAYS[day - 1];
    const quizDone = dayObj.miniQuiz.every((q) => p.dayQuizzes[q.id] != null);
    const writeOk = p.dayWritingOk[day] || [];
    const writeDone = writeOk.length === 3 && writeOk.every(Boolean);
    return quizDone && writeDone;
  }
  if (day === 5) {
    return DAY5_QUIZ.every((q) => p.dayQuizzes[q.id] != null);
  }
  if (day === 6) {
    const trDone = DAY6_TRANSFORMS.every((t) => p.day6TransformsDone[t.id]);
    const errDone = DAY6_ERROR_CLINIC.every((e) => p.day6Errors[e.id] != null);
    return trDone && errDone;
  }
  const storyDone = DAY7_STORY_BLANKS.every((b) => p.day7Story[b.id] != null);
  return storyDone && p.day7ParaTenses.length >= 6;
}

function TimeMiniEmblem({ time }: { time: TimeKey }) {
  if (time === "past") {
    return (
      <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0" aria-hidden="true">
        <circle cx="28" cy="28" r="26" fill="#F1F5F9" />
        <circle cx="19" cy="28" r="9" fill="#EB7B53" />
        <path
          d="M28 16 A14 14 0 0 1 40 36"
          fill="none"
          stroke="#0F233C"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (time === "present") {
    return (
      <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0" aria-hidden="true">
        <circle cx="28" cy="28" r="26" fill="#F1F5F9" />
        <circle cx="28" cy="28" r="14" fill="none" stroke="#0B4EA2" strokeWidth="3" />
        <circle cx="28" cy="28" r="6" fill="#0B4EA2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0" aria-hidden="true">
      <circle cx="28" cy="28" r="26" fill="#F1F5F9" />
      <path d="M16 36 L28 18 L40 36 Z" fill="#0F233C" />
      <circle cx="38" cy="18" r="5" fill="#EB7B53" />
    </svg>
  );
}

export function SevenDayCourse({
  progress,
  onSelectDay,
  onQuizAnswer,
  onWritingChange,
  onWritingResult,
  onDay6TransformDone,
  onDay6ErrorAnswer,
  onDay7StoryAnswer,
  onDay7ParaChange,
  onDay7ParaTenses,
}: SevenDayCourseProps) {
  const activeDay = progress.activeDay;
  const completedCount = DAY_TABS.filter((t) =>
    isDayCompleted(progress, t.day)
  ).length;

  return (
    <div className="space-y-8">
      <section className="oxford-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold uppercase text-[#0F233C]">
              LỘ TRÌNH <span className="text-[#0B4EA2]">7 NGÀY</span> LÀM CHỦ 12 THÌ
            </h2>
            <p className="text-sm text-slate-600">
              Mỗi ngày nắm vững một nhóm cấu trúc theo đúng trình tự tư duy.
            </p>
          </div>
          <p className="text-sm font-bold text-[#0B4EA2] tabular-nums">
            Hoàn thành {completedCount} / 7 ngày
          </p>
        </div>

        <nav
          aria-label="Chọn ngày học"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7"
        >
          {DAY_TABS.map((tab) => {
            const isActive = activeDay === tab.day;
            const done = isDayCompleted(progress, tab.day);
            return (
              <button
                key={tab.day}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onSelectDay(tab.day)}
                className={`rounded-lg border px-3 py-2.5 text-center transition-colors ${
                  isActive
                    ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
                    : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                }`}
              >
                <span className="flex items-center justify-center gap-1 text-xs font-bold uppercase whitespace-nowrap">
                  <span>{tab.title}</span>
                  {done && (
                    <Check
                      className={`h-3.5 w-3.5 ${
                        isActive ? "text-white" : "text-[#059669]"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span
                  className={`block text-xs mt-0.5 ${
                    isActive ? "text-sky-100" : "text-slate-500"
                  }`}
                >
                  {tab.sub}
                </span>
              </button>
            );
          })}
        </nav>
      </section>

      {activeDay <= 4 && (
        <FrameDayView
          dayNumber={activeDay as 1 | 2 | 3 | 4}
          progress={progress}
          onQuizAnswer={onQuizAnswer}
          onWritingChange={onWritingChange}
          onWritingResult={onWritingResult}
        />
      )}

      {activeDay === 5 && (
        <Day5View progress={progress} onQuizAnswer={onQuizAnswer} />
      )}

      {activeDay === 6 && (
        <Day6View
          progress={progress}
          onDay6TransformDone={onDay6TransformDone}
          onDay6ErrorAnswer={onDay6ErrorAnswer}
        />
      )}

      {activeDay === 7 && (
        <Day7View
          progress={progress}
          onDay7StoryAnswer={onDay7StoryAnswer}
          onDay7ParaChange={onDay7ParaChange}
          onDay7ParaTenses={onDay7ParaTenses}
        />
      )}
    </div>
  );
}

function FrameDayView({
  dayNumber,
  progress,
  onQuizAnswer,
  onWritingChange,
  onWritingResult,
}: {
  dayNumber: 1 | 2 | 3 | 4;
  progress: LearnerProgress;
  onQuizAnswer: (q: QuizQuestion, chosen: string) => void;
  onWritingChange: (day: number, idx: number, text: string) => void;
  onWritingResult: (day: number, idx: number, ok: boolean) => void;
}) {
  const data = FRAME_DAYS[dayNumber - 1];
  const writingArr = progress.dayWriting[dayNumber] || ["", "", ""];

  return (
    <section className="oxford-card rounded-2xl p-6 sm:p-10 space-y-10">
      {/* Lesson Intro */}
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <h3 className="text-base sm:text-xl font-bold uppercase text-[#0F233C]">
          {data.titleVi}
        </h3>
        <p className="text-base text-slate-600">
          <HighlightText text={data.subtitleVi} />
        </p>
        <p className="text-sm font-medium text-[#0B4EA2]">
          <HighlightText text={data.kidAnalogyVi} boldClassName="font-bold text-[#0F233C]" />
        </p>
      </div>

      {/* Uniform Pure-White 3-Tense Cards differentiated by Geometric Emblem */}
      <div className="space-y-4">
        <h4 className="text-sm font-bold uppercase text-[#0F233C]">
          3 THÌ CÙNG KIỂU NÀY (MỖI THÌ CÓ TỪ KHÓA NHẬN DIỆN RIÊNG BIỆT):
        </h4>
        <div className="grid gap-5 lg:grid-cols-3 items-stretch">
          {data.tenses.map((tKey) => {
            const meta = TENSES[tKey];
            const timeTitle =
              meta.time === "past"
                ? "ĐÃ QUA (QUÁ KHỨ)"
                : meta.time === "present"
                ? "BÂY GIỜ (HIỆN TẠI)"
                : "SẮP TỚI (TƯƠNG LAI)";

            return (
              <div
                key={tKey}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <TimeMiniEmblem time={meta.time} />
                    <div className="text-right">
                      <p className="text-xs font-bold uppercase text-slate-500">
                        {timeTitle}
                      </p>
                      <p className="text-sm font-bold text-[#0B4EA2]">
                        {meta.formula}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-base font-bold uppercase text-[#0F233C]">
                      {meta.nameVi}
                    </h5>
                    <p className="text-xs text-slate-500">{meta.nameEn}</p>
                  </div>

                  <p className="text-sm text-slate-600">{meta.kidMeaningVi}</p>
                </div>

                <div className="border-t border-slate-100 pt-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#0F233C]">
                        {meta.kidExampleEn}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {meta.kidExampleVi}
                      </p>
                    </div>
                    <SpeakButton text={meta.kidExampleEn} />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3 space-y-1.5">
                  <p className="text-xs font-bold uppercase text-[#0F233C]">
                    TỪ KHÓA CỦA RIÊNG {meta.nameVi.toUpperCase()}:
                  </p>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {meta.keywords.map((kw) => (
                      <li key={kw.en}>
                        <span className="font-semibold text-[#0B4EA2]">
                          {kw.en}
                        </span>{" "}
                        <span className="text-slate-500">({kw.vi})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Common Mistakes */}
      <div
        className={`grid gap-5 ${
          data.extraTip ? "lg:grid-cols-2" : "grid-cols-1"
        }`}
      >
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-2">
          <p className="text-sm font-bold uppercase text-[#0F233C]">
            LƯU Ý LỖI THƯỜNG GẶP
          </p>
          <p className="text-sm">
            <span className="font-semibold text-rose-700">
              ✗ {data.commonMistake.wrong}
            </span>{" "}
            →{" "}
            <span className="font-semibold text-[#059669]">
              ✓ {data.commonMistake.right}
            </span>
          </p>
          <p className="text-sm text-slate-600">
            <HighlightText text={data.commonMistake.reasonVi} />
          </p>
        </div>

        {data.extraTip && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-2">
            <p className="text-sm font-bold uppercase text-[#0F233C]">
              {data.extraTip.titleVi}
            </p>
            <p className="text-sm text-slate-600">
              <HighlightText text={data.extraTip.bodyVi} />
            </p>
            <p className="text-sm">
              <span className="font-semibold text-rose-700">
                ✗ {data.extraTip.badExample}
              </span>{" "}
              →{" "}
              <span className="font-semibold text-[#059669]">
                ✓ {data.extraTip.goodExample}
              </span>
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 pt-1">
              {data.extraTip.words.map((w) => (
                <span key={w.en}>
                  <strong className="text-[#0B4EA2]">{w.en}</strong> ({w.vi})
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Practice 1 */}
      <div className="border-t border-slate-200 pt-8 space-y-4">
        <div>
          <h4 className="text-base sm:text-lg font-bold uppercase text-[#0F233C]">
            BÀI TẬP 1 · CHỌN NHANH ĐÚNG THÌ THEO TÌNH HUỐNG
          </h4>
          <p className="text-sm text-slate-600">
            Đọc kỹ ngữ cảnh xem chuyện xảy ra lúc nào để chọn đáp án phù hợp.
          </p>
        </div>
        <div className="space-y-4">
          {data.miniQuiz.map((q, idx) => (
            <QuizCard
              key={q.id}
              index={idx}
              question={q}
              chosen={progress.dayQuizzes[q.id]}
              onAnswer={onQuizAnswer}
            />
          ))}
        </div>
      </div>

      {/* Practice 2 */}
      <div className="border-t border-slate-200 pt-8 space-y-4">
        <div>
          <h4 className="text-base sm:text-lg font-bold uppercase text-[#0F233C]">
            BÀI TẬP 2 · VIẾT 3 CÂU VỀ CHÍNH EM
          </h4>
          <p className="text-sm text-slate-600">
            Tự viết câu tiếng Anh rồi dùng nút "Máy tự kiểm tra" hoặc "Nhờ AI chấm kỹ".
          </p>
        </div>
        <div className="space-y-4">
          {data.writingPrompts.map((wp, idx) => (
            <WritingCoachBox
              key={wp.tenseKey}
              mode="sentence"
              expectedTenseKey={wp.tenseKey}
              labelVi={wp.labelVi}
              questionVi={wp.questionVi}
              placeholder={wp.placeholder}
              value={writingArr[idx] || ""}
              onChange={(val) => onWritingChange(dayNumber, idx, val)}
              onLocalResult={(ok) => onWritingResult(dayNumber, idx, ok)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Day5View({
  progress,
  onQuizAnswer,
}: {
  progress: LearnerProgress;
  onQuizAnswer: (q: QuizQuestion, chosen: string) => void;
}) {
  const doneCount = DAY5_QUIZ.filter(
    (q) => progress.dayQuizzes[q.id] != null
  ).length;
  const rightCount = DAY5_QUIZ.filter(
    (q) => progress.dayQuizzes[q.id] === q.answer
  ).length;

  return (
    <section className="oxford-card rounded-2xl p-6 sm:p-10 space-y-10">
      <div className="space-y-5">
        <div className="space-y-1 border-b border-slate-200 pb-5">
          <h3 className="text-base sm:text-xl font-bold uppercase text-[#0F233C]">
            NGÀY 5 · PHÂN BIỆT CÁC CẶP DỄ NHẦM NHẤT
          </h3>
          <p className="text-sm text-slate-600">
            Đối chiếu trực tiếp các cặp câu gần giống nhau để nắm rõ khác biệt về nghĩa.
          </p>
        </div>

        <div className="space-y-5">
          {DAY5_CONTRAST_CARDS.map((card) => (
            <div
              key={card.titleVi}
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-3"
            >
              <h4 className="text-sm font-bold uppercase text-[#0F233C]">
                {card.titleVi}
              </h4>
              <div className="grid gap-3 md:grid-cols-2">
                {card.pair.map((item) => (
                  <div
                    key={item.sentence}
                    className="rounded-lg border border-slate-200 bg-white p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold uppercase text-[#0B4EA2]">
                          {item.tense}
                        </p>
                        <p className="text-base font-bold text-[#0F233C] mt-0.5">
                          {item.sentence}
                        </p>
                      </div>
                      <SpeakButton text={item.sentence} />
                    </div>
                    <p className="text-sm text-slate-600">
                      <HighlightText text={item.meaning} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-200 pt-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-lg font-bold uppercase text-[#0F233C]">
              BÀI TẬP THỰC CHIẾN · 12 CÂU TÌNH HUỐNG KHÔNG LỘ TỪ KHÓA
            </h4>
            <p className="text-sm text-slate-600">
              Dựa vào ngữ cảnh để tự quyết định mốc thời gian và kiểu hành động.
            </p>
          </div>
          <p className="text-sm font-bold text-[#0B4EA2] tabular-nums">
            Điểm: {rightCount} / {DAY5_QUIZ.length} (đã làm {doneCount})
          </p>
        </div>

        <div className="space-y-4">
          {DAY5_QUIZ.map((q, idx) => (
            <QuizCard
              key={q.id}
              index={idx}
              question={q}
              chosen={progress.dayQuizzes[q.id]}
              onAnswer={onQuizAnswer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Day6View({
  progress,
  onDay6TransformDone,
  onDay6ErrorAnswer,
}: {
  progress: LearnerProgress;
  onDay6TransformDone: (id: string) => void;
  onDay6ErrorAnswer: (
    q: ErrorSpotQuestion,
    corr: string,
    wordIdx: number
  ) => void;
}) {
  const [selectedDrillIdx, setSelectedDrillIdx] = useState(0);
  const [drillStep, setDrillStep] = useState<
    "statement" | "negative" | "question"
  >("statement");
  const [errorPickedWord, setErrorPickedWord] = useState<
    Record<string, number>
  >({});

  const drill = DAY6_TRANSFORMS[selectedDrillIdx];

  return (
    <section className="oxford-card rounded-2xl p-6 sm:p-10 space-y-10">
      <div className="space-y-5">
        <div className="space-y-1 border-b border-slate-200 pb-5">
          <h3 className="text-base sm:text-xl font-bold uppercase text-[#0F233C]">
            NGÀY 6 · ĐỔI SANG CÂU <span className="text-[#0B4EA2]">KHÔNG</span> VÀ CÂU{" "}
            <span className="text-[#0B4EA2]">HỎI</span>
          </h3>
          <p className="text-sm text-slate-600">
            Áp dụng quy tắc duy nhất:{" "}
            <strong className="font-bold text-[#0F233C]">
              từ phụ đầu tiên gánh việc
            </strong>{" "}
            (chưa có từ phụ thì mượn{" "}
            <strong className="font-bold text-[#0B4EA2]">do / does / did</strong>).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {DAY6_TRANSFORMS.map((d, idx) => {
            const done = Boolean(progress.day6TransformsDone[d.id]);
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setSelectedDrillIdx(idx);
                  setDrillStep("statement");
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedDrillIdx === idx
                    ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
                    : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                }`}
              >
                <span>
                  Câu {idx + 1} · {TENSES[d.tenseKey].nameVi}
                </span>
                {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {/* Soft eye-friendly Oxford light board matching InteractiveSandbox */}
        <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-6 text-[#0F233C] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#0B4EA2]">
                {drill.hasBuiltInHelper
                  ? `Câu này đã có sẵn từ phụ "${drill.helperWord}"`
                  : `Câu này chưa có từ phụ -> mượn "${drill.helperWord}"`}
              </p>
              <p className="text-2xl font-bold text-[#0F233C] mt-1">
                {drillStep === "statement" && drill.statement}
                {drillStep === "negative" && drill.negativeSentence}
                {drillStep === "question" && drill.questionSentence}
              </p>
              <p className="text-sm text-slate-600 mt-1">{drill.meaningVi}</p>
            </div>
            <SpeakButton
              text={
                drillStep === "statement"
                  ? drill.statement
                  : drillStep === "negative"
                  ? drill.negativeSentence
                  : drill.questionSentence
              }
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setDrillStep("statement")}
              className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                drillStep === "statement"
                  ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
                  : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
              }`}
            >
              1. Câu kể gốc
            </button>
            <button
              type="button"
              onClick={() => {
                setDrillStep("negative");
                onDay6TransformDone(drill.id);
              }}
              className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                drillStep === "negative"
                  ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
                  : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
              }`}
            >
              2. Đổi sang nói <strong className="font-bold">không</strong>
            </button>
            <button
              type="button"
              onClick={() => {
                setDrillStep("question");
                onDay6TransformDone(drill.id);
              }}
              className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                drillStep === "question"
                  ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
                  : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
              }`}
            >
              3. Đổi sang câu <strong className="font-bold">hỏi</strong>
            </button>
          </div>

          {drillStep !== "statement" && (
            <p className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
              <strong className="text-[#0B4EA2]">Cách đổi:</strong>{" "}
              <HighlightText text={drill.explainVi} />
            </p>
          )}
        </div>
      </div>

      {/* Error Clinic */}
      <div className="border-t border-slate-200 pt-8 space-y-4">
        <div>
          <h4 className="text-lg font-bold uppercase text-[#0F233C]">
            PHÒNG KHÁM SỬA LỖI · BẤM VÀO TỪ VIẾT <span className="text-[#0B4EA2]">SAI</span> TRONG CÂU
          </h4>
          <p className="text-sm text-slate-600">
            5 lỗi phổ biến nhất khi đặt câu phủ định và câu hỏi.
          </p>
        </div>

        <div className="space-y-4">
          {DAY6_ERROR_CLINIC.map((q, idx) => {
            const answeredCorr = progress.day6Errors[q.id];
            const pickedWord =
              errorPickedWord[q.id] ?? (answeredCorr ? q.wrongIndex : null);
            const isRight = answeredCorr === q.rightCorrection;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <p className="text-xs font-bold uppercase text-[#0B4EA2] tabular-nums">
                  LỖI {idx + 1} · {TENSES[q.tenseKey].nameVi.toUpperCase()}
                </p>
                <p className="text-sm font-medium text-[#0F233C]">
                  <HighlightText text={q.instructionVi} />
                </p>

                <div className="flex flex-wrap gap-2">
                  {q.words.map((word, wIdx) => {
                    const isSelected = pickedWord === wIdx;
                    const showWrongHighlight =
                      answeredCorr != null && wIdx === q.wrongIndex;
                    return (
                      <button
                        key={`${word}-${wIdx}`}
                        type="button"
                        disabled={answeredCorr != null}
                        onClick={() =>
                          setErrorPickedWord((prev) => ({
                            ...prev,
                            [q.id]: wIdx,
                          }))
                        }
                        className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${
                          showWrongHighlight
                            ? "border-[#059669] bg-emerald-50 text-[#065F46]"
                            : isSelected
                            ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
                            : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                        }`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>

                {pickedWord !== null && answeredCorr == null && (
                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-medium text-slate-600">
                      Sửa từ "<strong>{q.words[pickedWord]}</strong>" thành:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {q.corrections.map((corr) => (
                        <button
                          key={corr}
                          type="button"
                          onClick={() => onDay6ErrorAnswer(q, corr, pickedWord)}
                          className="rounded-lg border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-[#0F233C] hover:border-[#0B4EA2] hover:bg-slate-50"
                        >
                          {corr}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {answeredCorr != null && (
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
                        ? `✓ Chuẩn xác. Đổi thành "${q.rightCorrection}".`
                        : `✗ Chỗ sai là "${q.words[q.wrongIndex]}" -> sửa đúng thành "${q.rightCorrection}".`}
                    </p>
                    <p className="mt-1 text-slate-600">
                      <HighlightText text={q.explainVi} />
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Day7View({
  progress,
  onDay7StoryAnswer,
  onDay7ParaChange,
  onDay7ParaTenses,
}: {
  progress: LearnerProgress;
  onDay7StoryAnswer: (blank: StoryBlank, opt: string) => void;
  onDay7ParaChange: (text: string) => void;
  onDay7ParaTenses: (tenses: TenseKey[]) => void;
}) {
  const fullCompletedStory = DAY7_STORY_BLANKS.map(
    (b) => `${b.before}${progress.day7Story[b.id] || b.answer}${b.after}`
  ).join(" ");

  return (
    <section className="oxford-card rounded-2xl p-6 sm:p-10 space-y-10">
      <div className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <h3 className="text-base sm:text-xl font-bold uppercase text-[#0F233C]">
              NGÀY 7 · KỂ CHUYỆN NỐI TIẾP & TỰ VIẾT VỀ BẢN THÂN
            </h3>
            <p className="text-sm text-slate-600">
              Phần 1: Hoàn thành 6 chỗ trống trong một câu chuyện liền mạch từ quá khứ đến tương lai.
            </p>
          </div>
          <SpeakButton
            text={fullCompletedStory}
            label="Nghe cả câu chuyện"
            size="md"
          />
        </div>

        <div className="space-y-4">
          {DAY7_STORY_BLANKS.map((blank, idx) => {
            const chosen = progress.day7Story[blank.id];
            const answered = chosen != null;
            const isCorrect = chosen === blank.answer;

            return (
              <div
                key={blank.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <p className="text-base font-medium text-[#0F233C] leading-relaxed">
                  <span className="font-bold text-[#0B4EA2] mr-2">
                    ({idx + 1})
                  </span>
                  {blank.before}
                  <span className="inline-block rounded border border-[#0B4EA2] bg-slate-50 px-2.5 py-0.5 font-semibold text-[#0B4EA2]">
                    {chosen || "___"}
                  </span>
                  {blank.after}
                </p>

                <div className="flex flex-wrap gap-2">
                  {blank.options.map((opt) => {
                    const isChosen = chosen === opt;
                    const isRight = opt === blank.answer;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => onDay7StoryAnswer(blank, opt)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-1.5 text-xs font-semibold transition-colors ${
                          !answered
                            ? "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                            : isRight
                            ? "border-[#059669] bg-emerald-50 text-[#065F46]"
                            : isChosen
                            ? "border-rose-400 bg-rose-50 text-rose-900"
                            : "border-slate-200 bg-slate-50 text-slate-400"
                        }`}
                      >
                        <span>{opt}</span>
                        {answered && isRight && (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {answered && isChosen && !isRight && (
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    role="status"
                    className={`text-xs font-medium ${
                      isCorrect ? "text-[#059669]" : "text-amber-700"
                    }`}
                  >
                    {isCorrect
                      ? "✓ Đúng rồi: "
                      : `✗ Đáp án đúng là "${blank.answer}": `}
                    <HighlightText text={blank.explainVi} />
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Part 2 */}
      <div className="border-t border-slate-200 pt-8 space-y-5">
        <div className="space-y-1">
          <h4 className="text-lg font-bold uppercase text-[#0F233C]">
            PHẦN 2 · VIẾT ĐOẠN VĂN NGẮN CỦA CHÍNH EM (DÙNG ÍT NHẤT 6 THÌ)
          </h4>
          <p className="text-sm text-slate-600">
            Viết xong em đọc to thành tiếng 2 lần để miệng quen phản xạ.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase text-[#0F233C]">
              ĐOẠN VĂN MẪU THAM KHẢO:
            </p>
            <SpeakButton text={DAY7_SAMPLE_PARAGRAPH} label="Nghe bài mẫu" />
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            {DAY7_SAMPLE_PARAGRAPH}
          </p>
        </div>

        <WritingCoachBox
          mode="paragraph"
          value={progress.day7Para}
          onChange={onDay7ParaChange}
          detectedTenses={progress.day7ParaTenses}
          onLocalParagraphCheck={onDay7ParaTenses}
        />

        <div className="space-y-2 pt-1">
          <p className="text-xs font-bold uppercase text-[#0F233C] tabular-nums">
            CÁC THÌ MÁY NHẬN DIỆN TRONG BÀI CỦA EM ({progress.day7ParaTenses.length} / 6 THÌ MỤC TIÊU):
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {TENSE_ORDER.map((k) => {
              const used = progress.day7ParaTenses.includes(k);
              return (
                <div
                  key={k}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
                    used
                      ? "border-[#059669]/40 bg-emerald-50/70 text-[#065F46]"
                      : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  {used ? (
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="h-3.5 w-3.5 shrink-0 text-center">·</span>
                  )}
                  <span className="truncate">{TENSES[k].nameVi}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
