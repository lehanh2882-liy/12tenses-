import { Check, X } from "lucide-react";
import type { QuizQuestion } from "../types/tenses";
import { HighlightText } from "./HighlightText";
import { SpeakButton } from "./SpeakButton";

interface QuizCardProps {
  index: number;
  question: QuizQuestion;
  chosen?: string;
  onAnswer: (question: QuizQuestion, chosenOption: string) => void;
}

export function QuizCard({
  index,
  question,
  chosen,
  onAnswer,
}: QuizCardProps) {
  const answered = chosen != null;
  const isCorrect = chosen === question.answer;

  const fullSentenceToSpeak = question.prompt.includes("___")
    ? question.prompt
        .replace(/^[^:]+:\s*/, "")
        .replace("___", question.answer)
    : question.answer;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase text-[#0B4EA2] tabular-nums">
          CÂU {index + 1} ·{" "}
          <span className="font-semibold text-slate-500">
            {question.type === "contrast"
              ? "PHÂN BIỆT NGHĨA"
              : question.type === "negative_question"
              ? "CÂU PHỦ ĐỊNH / HỎI"
              : "CHỌN THEO TÌNH HUỐNG"}
          </span>
        </p>
        {answered && <SpeakButton text={fullSentenceToSpeak} label="Nghe câu đúng" />}
      </div>

      <p className="text-base font-medium text-[#0F233C] leading-relaxed">
        <HighlightText text={question.prompt} />
      </p>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {question.options.map((opt) => {
          const isThisChosen = chosen === opt;
          const isRightOption = opt === question.answer;

          let btnStyle =
            "border-slate-200 bg-white text-[#0F233C] hover:border-[#0B4EA2] hover:bg-slate-50";
          if (answered) {
            if (isRightOption) {
              btnStyle =
                "border-[#059669] bg-emerald-50/70 text-[#065F46] font-semibold";
            } else if (isThisChosen) {
              btnStyle = "border-rose-400 bg-rose-50/70 text-rose-900";
            } else {
              btnStyle = "border-slate-200 bg-slate-50 text-slate-400";
            }
          }

          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => onAnswer(question, opt)}
              className={`flex items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors disabled:cursor-default ${btnStyle}`}
            >
              <span>{opt}</span>
              {answered && isRightOption && (
                <Check className="h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
              )}
              {answered && isThisChosen && !isRightOption && (
                <X className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          role="status"
          className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
        >
          <p
            className={`font-semibold ${
              isCorrect ? "text-[#059669]" : "text-amber-700"
            }`}
          >
            {isCorrect
              ? "✓ Chính xác."
              : `✗ Chưa đúng (đáp án đúng: ${question.answer}).`}
          </p>
          <p className="mt-1 text-slate-600">
            <HighlightText text={question.explainVi} />
          </p>
        </div>
      )}
    </div>
  );
}
