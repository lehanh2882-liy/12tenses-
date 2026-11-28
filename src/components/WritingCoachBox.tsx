import { useState } from "react";
import { CheckCircle2, AlertCircle, Sparkles, Loader2 } from "lucide-react";
import { TENSES } from "../data/tenseData";
import type { AiFeedback, TenseKey } from "../types/tenses";
import {
  checkStudentSentence,
  detectAllTensesInText,
} from "../utils/tenseEngine";
import { SpeakButton } from "./SpeakButton";

interface SingleSentenceCoachProps {
  mode: "sentence";
  expectedTenseKey: TenseKey;
  labelVi: string;
  questionVi: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  onLocalResult: (ok: boolean) => void;
}

interface ParagraphCoachProps {
  mode: "paragraph";
  value: string;
  onChange: (val: string) => void;
  detectedTenses: TenseKey[];
  onLocalParagraphCheck: (tenses: TenseKey[]) => void;
}

type WritingCoachBoxProps = SingleSentenceCoachProps | ParagraphCoachProps;

export function WritingCoachBox(props: WritingCoachBoxProps) {
  const [localMsg, setLocalMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const [aiLoading, setAiLoading] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<AiFeedback | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleLocalCheck = () => {
    setAiError(null);
    if (props.mode === "sentence") {
      const res = checkStudentSentence(props.value, props.expectedTenseKey);
      setLocalMsg({ ok: res.ok, text: res.messageVi });
      props.onLocalResult(res.ok);
    } else {
      const found = detectAllTensesInText(props.value);
      props.onLocalParagraphCheck(found);
      if (found.length >= 6) {
        setLocalMsg({
          ok: true,
          text: `Đạt yêu cầu: máy nhận diện ${found.length} thì khác nhau (mục tiêu ít nhất 6 thì).`,
        });
      } else {
        setLocalMsg({
          ok: false,
          text: `Máy mới nhận diện ${found.length} / 6 thì. Em viết thêm câu kể chuyện hôm qua, hiện tại hoặc dự định ngày mai nhé.`,
        });
      }
    }
  };

  const handleAiCheck = async () => {
    if (!props.value.trim()) {
      setAiError(
        "Em hãy viết câu tiếng Anh vào ô trước rồi mới bấm nhờ AI chấm nhé."
      );
      return;
    }
    setAiLoading(true);
    setAiError(null);
    setAiFeedback(null);

    try {
      const payload =
        props.mode === "sentence"
          ? {
              mode: "sentence",
              text: props.value,
              promptVi: props.questionVi,
              expectedTenseKey: props.expectedTenseKey,
              expectedTenseName: TENSES[props.expectedTenseKey].nameVi,
            }
          : {
              mode: "paragraph",
              text: props.value,
            };

      const res = await fetch("/api/check-writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data?.error || "Không kết nối được trợ giảng AI lúc này.");
        return;
      }
      setAiFeedback(data as AiFeedback);
      if (props.mode === "sentence" && typeof data.isCorrect === "boolean") {
        props.onLocalResult(data.isCorrect);
      }
    } catch {
      setAiError(
        "Không kết nối được trợ giảng AI. Em dùng nút 'Máy tự kiểm tra' bên cạnh nhé."
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3.5">
      {props.mode === "sentence" ? (
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase text-[#0B4EA2]">
            {props.labelVi}
          </p>
          <p className="text-sm font-semibold text-[#0F233C]">
            {props.questionVi}
          </p>
          <input
            type="text"
            value={props.value}
            onChange={(e) => {
              props.onChange(e.target.value);
              setLocalMsg(null);
            }}
            placeholder={props.placeholder}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F233C] placeholder:text-slate-400 focus:border-[#0B4EA2] focus:outline-none"
          />
        </div>
      ) : (
        <div className="space-y-2">
          <label
            htmlFor="day7-paragraph"
            className="block text-sm font-semibold text-[#0F233C]"
          >
            Đoạn văn của em (viết 6–10 câu kể về bản thân, dùng ít nhất 6 thì khác nhau):
          </label>
          <textarea
            id="day7-paragraph"
            rows={6}
            value={props.value}
            onChange={(e) => {
              props.onChange(e.target.value);
              setLocalMsg(null);
            }}
            placeholder="Mỗi câu kết thúc bằng dấu chấm. Ví dụ: My name is An. Yesterday I played football. Right now I am studying English..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0F233C] placeholder:text-slate-400 focus:border-[#0B4EA2] focus:outline-none"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleLocalCheck}
          className="rounded-lg bg-[#0B4EA2] px-4 py-2 text-xs font-bold uppercase text-white transition-colors hover:bg-[#083D82] whitespace-nowrap shrink-0"
        >
          MÁY TỰ KIỂM TRA
        </button>
        <button
          type="button"
          onClick={handleAiCheck}
          disabled={aiLoading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase text-[#0F233C] transition-colors hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          {aiLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Sparkles className="h-3.5 w-3.5 text-[#EB7B53]" aria-hidden="true" />
          )}
          <span>{aiLoading ? "AI ĐANG ĐỌC BÀI..." : "NHỜ AI CHẤM KỸ"}</span>
        </button>
        {props.value.trim().split(/\s+/).length >= 2 && (
          <SpeakButton text={props.value.trim()} label="Nghe câu em viết" />
        )}
      </div>

      {localMsg && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F233C]"
        >
          {localMsg.ok ? (
            <CheckCircle2
              className="h-4 w-4 mt-0.5 shrink-0 text-[#059669]"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="h-4 w-4 mt-0.5 shrink-0 text-amber-600"
              aria-hidden="true"
            />
          )}
          <span>{localMsg.text}</span>
        </div>
      )}

      {aiError && (
        <div
          role="status"
          className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-amber-800"
        >
          {aiError}
        </div>
      )}

      {aiFeedback && (
        <div
          role="status"
          className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold uppercase text-xs text-[#0F233C]">
              NHẬN XÉT TỪ TRỢ GIẢNG AI ·{" "}
              <span
                className={
                  aiFeedback.isCorrect ? "text-[#059669]" : "text-amber-700"
                }
              >
                {aiFeedback.isCorrect ? "ĐẠT CHUẨN" : "CẦN CHỈNH NHẸ"}
              </span>
            </p>
            {aiFeedback.detectedTensesVi.length > 0 && (
              <p className="text-xs text-slate-600">
                Thì nhận diện: {aiFeedback.detectedTensesVi.join(" · ")}
              </p>
            )}
          </div>
          <p className="text-[#0F233C]">{aiFeedback.summaryVi}</p>
          {aiFeedback.tipsVi.length > 0 && (
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              {aiFeedback.tipsVi.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          )}
          {aiFeedback.improvedExample && (
            <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Câu gợi ý tự nhiên hơn:
                </p>
                <p className="font-semibold text-[#0F233C]">
                  {aiFeedback.improvedExample}
                </p>
              </div>
              <SpeakButton text={aiFeedback.improvedExample} label="Nghe câu mẫu" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
