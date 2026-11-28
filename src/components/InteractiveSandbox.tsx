import { useState } from "react";
import { TENSES } from "../data/tenseData";
import type {
  AspectKey,
  PolarityKey,
  TenseKey,
  TimeKey,
} from "../types/tenses";
import { HighlightText } from "./HighlightText";
import { SpeakButton } from "./SpeakButton";

type SubjectOption = "I" | "She" | "They";
type VerbOption = "eat" | "play" | "read";

interface SandboxState {
  subject: SubjectOption;
  time: TimeKey;
  aspect: AspectKey;
  polarity: PolarityKey;
  verb: VerbOption;
}

const SUBJECT_LABELS: Record<SubjectOption, { en: string; vi: string }> = {
  I: { en: "I", vi: "Em / Tôi" },
  She: { en: "She", vi: "Cô ấy" },
  They: { en: "They", vi: "Các bạn ấy" },
};

const VERB_BANK: Record<
  VerbOption,
  {
    vi: string;
    objEn: string;
    objVi: string;
    v0: string;
    vs: string;
    v2: string;
    v3: string;
    ving: string;
  }
> = {
  eat: {
    vi: "ăn",
    objEn: "an apple",
    objVi: "một quả táo",
    v0: "eat",
    vs: "eats",
    v2: "ate",
    v3: "eaten",
    ving: "eating",
  },
  play: {
    vi: "chơi",
    objEn: "football",
    objVi: "bóng đá",
    v0: "play",
    vs: "plays",
    v2: "played",
    v3: "played",
    ving: "playing",
  },
  read: {
    vi: "đọc",
    objEn: "a comic book",
    objVi: "truyện tranh",
    v0: "read",
    vs: "reads",
    v2: "read",
    v3: "read",
    ving: "reading",
  },
};

function resolveTenseKey(time: TimeKey, aspect: AspectKey): TenseKey {
  const map: Record<TimeKey, Record<AspectKey, TenseKey>> = {
    past: {
      simple: "ps",
      continuous: "pc",
      perfect: "pp",
      perfect_continuous: "ppc",
    },
    present: {
      simple: "prs",
      continuous: "prc",
      perfect: "prp",
      perfect_continuous: "prpc",
    },
    future: {
      simple: "fs",
      continuous: "fc",
      perfect: "fp",
      perfect_continuous: "fpc",
    },
  };
  return map[time][aspect];
}

function buildSentenceParts(s: SandboxState) {
  const v = VERB_BANK[s.verb];
  const subj = s.subject;
  const subVi = SUBJECT_LABELS[subj].vi;
  const isThird = subj === "She";
  const isPluralOrYou = subj === "They";

  const timeTail: Record<TimeKey, Record<AspectKey, { en: string; vi: string }>> = {
    past: {
      simple: { en: "yesterday", vi: "hôm qua" },
      continuous: { en: "at 8 PM yesterday", vi: "lúc 8 giờ tối qua" },
      perfect: { en: "before dinner yesterday", vi: "trước bữa tối hôm qua" },
      perfect_continuous: {
        en: "for 1 hour before dinner",
        vi: "suốt 1 tiếng trước bữa tối",
      },
    },
    present: {
      simple: { en: "every day", vi: "mỗi ngày" },
      continuous: { en: "right now", vi: "ngay lúc này" },
      perfect: { en: "already", vi: "xong rồi" },
      perfect_continuous: { en: "for 1 hour", vi: "suốt 1 tiếng rồi" },
    },
    future: {
      simple: { en: "tomorrow", vi: "ngày mai" },
      continuous: { en: "at 8 PM tomorrow", vi: "lúc 8 giờ tối mai" },
      perfect: { en: "by 8 PM tomorrow", vi: "trước 8 giờ tối mai" },
      perfect_continuous: {
        en: "for 1 hour by 8 PM",
        vi: "được 1 tiếng tính tới 8 giờ tối mai",
      },
    },
  };

  const tail = timeTail[s.time][s.aspect];
  let helper = "";
  let midVerb = "";

  if (s.aspect === "simple") {
    if (s.time === "past") {
      if (s.polarity === "positive") {
        helper = "";
        midVerb = v.v2;
      } else {
        helper = "did";
        midVerb = v.v0;
      }
    } else if (s.time === "present") {
      if (s.polarity === "positive") {
        helper = "";
        midVerb = isThird ? v.vs : v.v0;
      } else {
        helper = isThird ? "does" : "do";
        midVerb = v.v0;
      }
    } else {
      helper = "will";
      midVerb = v.v0;
    }
  } else if (s.aspect === "continuous") {
    if (s.time === "past") {
      helper = isPluralOrYou ? "were" : "was";
      midVerb = v.ving;
    } else if (s.time === "present") {
      helper = subj === "I" ? "am" : isThird ? "is" : "are";
      midVerb = v.ving;
    } else {
      helper = "will";
      midVerb = `be ${v.ving}`;
    }
  } else if (s.aspect === "perfect") {
    if (s.time === "past") {
      helper = "had";
      midVerb = v.v3;
    } else if (s.time === "present") {
      helper = isThird ? "has" : "have";
      midVerb = v.v3;
    } else {
      helper = "will";
      midVerb = `have ${v.v3}`;
    }
  } else {
    if (s.time === "past") {
      helper = "had";
      midVerb = `been ${v.ving}`;
    } else if (s.time === "present") {
      helper = isThird ? "has" : "have";
      midVerb = `been ${v.ving}`;
    } else {
      helper = "will";
      midVerb = `have been ${v.ving}`;
    }
  }

  let fullEn = "";
  if (s.polarity === "positive") {
    fullEn =
      [subj, helper, midVerb, v.objEn, tail.en].filter(Boolean).join(" ") + ".";
  } else if (s.polarity === "negative") {
    fullEn =
      [subj, helper, "not", midVerb, v.objEn, tail.en]
        .filter(Boolean)
        .join(" ") + ".";
  } else {
    const capHelper = helper.charAt(0).toUpperCase() + helper.slice(1);
    const lowSubj = subj === "I" ? "I" : subj.toLowerCase();
    fullEn =
      [capHelper, lowSubj, midVerb, v.objEn, tail.en]
        .filter(Boolean)
        .join(" ") + "?";
  }

  const aspectVerbVi: Record<TimeKey, Record<AspectKey, string>> = {
    past: {
      simple: `đã ${v.vi}`,
      continuous: `đang ${v.vi}`,
      perfect: `đã ${v.vi} xong`,
      perfect_continuous: `đã ngồi ${v.vi} liên tục`,
    },
    present: {
      simple: `thường ${v.vi}`,
      continuous: `đang ${v.vi}`,
      perfect: `đã ${v.vi} xong`,
      perfect_continuous: `đã ${v.vi} liên tục`,
    },
    future: {
      simple: `sẽ ${v.vi}`,
      continuous: `sẽ đang ${v.vi}`,
      perfect: `sẽ ${v.vi} xong`,
      perfect_continuous: `sẽ ${v.vi} liên tục`,
    },
  };

  const actionVi = aspectVerbVi[s.time][s.aspect];
  let fullVi = "";
  if (s.polarity === "positive") {
    fullVi = `${subVi} ${actionVi} ${v.objVi} ${tail.vi}.`;
  } else if (s.polarity === "negative") {
    fullVi = `${subVi} **không** ${actionVi} ${v.objVi} ${tail.vi}.`;
  } else {
    fullVi = `Có phải ${subVi.toLowerCase()} ${actionVi} ${v.objVi} ${tail.vi} **không**?`;
  }

  const whyHelperVi =
    !helper && s.polarity === "positive"
      ? "Câu kể ngắn gọn này chưa cần từ phụ."
      : s.polarity === "positive"
      ? `Từ phụ đầu tiên là "${helper}" giúp định rõ thời điểm.`
      : s.polarity === "negative"
      ? s.aspect === "simple" && s.time !== "future"
        ? `Mượn từ phụ "${helper}" đứng ra gắn "not", động từ "${v.v0}" giữ nguyên gốc.`
        : `Chỉ cần gắn "not" ngay sau từ phụ đầu tiên "${helper}".`
      : s.aspect === "simple" && s.time !== "future"
      ? `Mượn từ phụ "${helper}" đẩy lên đầu câu để hỏi, động từ "${v.v0}" giữ nguyên gốc.`
      : `Chỉ cần đẩy từ phụ đầu tiên "${helper}" lên đầu câu là thành câu hỏi.`;

  return { fullEn, fullVi, helper, midVerb, tail, objEn: v.objEn, whyHelperVi };
}

function TimelineGraphic({
  time,
  aspect,
}: {
  time: TimeKey;
  aspect: AspectKey;
}) {
  const anchorX = time === "past" ? 110 : time === "present" ? 260 : 410;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span className="font-bold uppercase text-[#0F233C]">TRỤC THỜI GIAN</span>
        <span>
          {aspect === "simple" && "Chấm tròn: sự việc xảy ra tại mốc"}
          {aspect === "continuous" && "Đoạn kéo dài: đang diễn ra qua mốc"}
          {aspect === "perfect" && "Dấu ✓: xong trước mốc, kết quả còn tại mốc"}
          {aspect === "perfect_continuous" && "Mũi tên: làm liên tục kéo tới mốc"}
        </span>
      </div>
      <svg
        viewBox="0 0 520 96"
        className="w-full h-24"
        aria-label="Trục thời gian quá khứ, hiện tại, tương lai"
      >
        <line
          x1="28"
          y1="56"
          x2="492"
          y2="56"
          stroke="#CBD5E1"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <polygon points="492,50 504,56 492,62" fill="#94A3B8" />

        {[
          { x: 110, label: "Đã qua (Hôm qua)" },
          { x: 260, label: "Bây giờ (Hôm nay)" },
          { x: 410, label: "Sắp tới (Ngày mai)" },
        ].map((tick) => {
          const isCurrent = tick.x === anchorX;
          return (
            <g key={tick.x}>
              <line
                x1={tick.x}
                y1="48"
                x2={tick.x}
                y2="64"
                stroke={isCurrent ? "#0B4EA2" : "#94A3B8"}
                strokeWidth={isCurrent ? "3" : "2"}
              />
              <text
                x={tick.x}
                y="84"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight={isCurrent ? "700" : "500"}
                fill={isCurrent ? "#0F233C" : "#64748B"}
              >
                {tick.label}
              </text>
            </g>
          );
        })}

        {aspect === "simple" && (
          <g>
            <circle cx={anchorX} cy="34" r="8" fill="#0B4EA2" />
            <line
              x1={anchorX}
              y1="42"
              x2={anchorX}
              y2="56"
              stroke="#0B4EA2"
              strokeWidth="2"
              strokeDasharray="3 2"
            />
          </g>
        )}

        {aspect === "continuous" && (
          <g>
            <rect
              x={anchorX - 38}
              y="26"
              width="76"
              height="16"
              rx="8"
              fill="#DBEAFE"
              stroke="#0B4EA2"
              strokeWidth="2"
            />
            <circle cx={anchorX} cy="34" r="4.5" fill="#D97757" />
          </g>
        )}

        {aspect === "perfect" && (
          <g>
            <circle cx={anchorX - 42} cy="34" r="11" fill="#0B4EA2" />
            <path
              d={`M ${anchorX - 47} 34 L ${anchorX - 43} 38 L ${anchorX - 36} 30`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1={anchorX - 28}
              y1="34"
              x2={anchorX - 4}
              y2="34"
              stroke="#0B4EA2"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <circle cx={anchorX} cy="34" r="5" fill="#D97757" />
          </g>
        )}

        {aspect === "perfect_continuous" && (
          <g>
            <line
              x1={anchorX - 80}
              y1="34"
              x2={anchorX - 6}
              y2="34"
              stroke="#0B4EA2"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <polygon
              points={`${anchorX - 8},27 ${anchorX + 4},34 ${anchorX - 8},41`}
              fill="#D97757"
            />
            <text
              x={anchorX - 42}
              y="20"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="#0F233C"
            >
              liên tục suốt...
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export function InteractiveSandbox() {
  const [state, setState] = useState<SandboxState>({
    subject: "She",
    time: "present",
    aspect: "continuous",
    polarity: "positive",
    verb: "eat",
  });

  const tenseKey = resolveTenseKey(state.time, state.aspect);
  const meta = TENSES[tenseKey];
  const built = buildSentenceParts(state);

  return (
    <section className="oxford-card rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-bold uppercase text-[#0B4EA2]">
            THỰC HÀNH TƯƠNG TÁC
          </p>
          <h2 className="text-lg sm:text-xl font-bold uppercase text-[#0F233C]">
            BẢNG GHÉP THỬ <span className="text-[#0B4EA2]">12 THÌ</span>
          </h2>
          <p className="text-sm text-slate-600">
            Chọn các yếu tố bên phải để quan sát cách câu tiếng Anh thay đổi cấu trúc.
          </p>
        </div>
        <div className="text-right">
          <p className="text-base font-bold uppercase text-[#0F233C]">
            {meta.nameVi}
          </p>
          <p className="text-xs text-slate-500">
            {meta.nameEn} ·{" "}
            <span className="font-semibold text-[#0B4EA2]">{meta.formula}</span>
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-stretch">
        {/* Left: Calm, low-strain Soft Oxford Paper Board */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-[#F4F7FB] p-6 text-[#0F233C]">
          <TimelineGraphic time={state.time} aspect={state.aspect} />

          <div className="space-y-4 py-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                CÂU TIẾNG ANH GHÉP ĐƯỢC
              </span>
              <SpeakButton text={built.fullEn} label="Nghe đọc mẫu" size="md" />
            </div>

            <p className="text-2xl font-bold tracking-tight text-[#0F233C] sm:text-3xl leading-snug">
              {state.polarity === "question" ? (
                <>
                  <span className="underline decoration-[#0B4EA2] decoration-2 underline-offset-4 text-[#0B4EA2]">
                    {built.helper.charAt(0).toUpperCase() + built.helper.slice(1)}
                  </span>{" "}
                  <span>
                    {state.subject === "I" ? "I" : state.subject.toLowerCase()}
                  </span>{" "}
                  <span className="text-[#1D4ED8]">{built.midVerb}</span>{" "}
                  <span>{built.objEn}</span>{" "}
                  <span className="text-slate-600">{built.tail.en}?</span>
                </>
              ) : (
                <>
                  <span>{state.subject}</span>{" "}
                  {built.helper && (
                    <>
                      <span className="underline decoration-[#0B4EA2] decoration-2 underline-offset-4 text-[#0B4EA2]">
                        {built.helper}
                      </span>{" "}
                    </>
                  )}
                  {state.polarity === "negative" && (
                    <>
                      <span className="text-rose-700">not</span>{" "}
                    </>
                  )}
                  <span className="text-[#1D4ED8]">{built.midVerb}</span>{" "}
                  <span>{built.objEn}</span>{" "}
                  <span className="text-slate-600">{built.tail.en}.</span>
                </>
              )}
            </p>

            <div className="space-y-1 border-t border-slate-200 pt-3.5">
              <p className="text-base text-[#0F233C]">
                <span className="font-semibold">Nghĩa tiếng Việt:</span>{" "}
                <HighlightText text={built.fullVi} />
              </p>
              <p className="text-sm text-slate-600">{built.whyHelperVi}</p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-bold uppercase text-[#0F233C] mb-2">
              TỪ KHÓA THƯỜNG ĐI CÙNG {meta.nameVi.toUpperCase()}:
            </p>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {meta.keywords.map((kw) => (
                <div key={kw.en} className="text-xs sm:text-sm text-slate-700">
                  <span className="font-semibold text-[#0B4EA2]">{kw.en}</span>{" "}
                  <span className="text-slate-500">({kw.vi})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Clean White Control Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase text-[#0F233C]">CHỦ NGỮ</p>
            <div className="grid grid-cols-3 gap-2">
              {(["I", "She", "They"] as SubjectOption[]).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, subject: sub }))}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    state.subject === sub
                      ? "border-[#0B4EA2] bg-[#EFF4FA] text-[#0B4EA2]"
                      : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                  }`}
                >
                  {sub} ({SUBJECT_LABELS[sub].vi})
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase text-[#0F233C]">
              1. CHUYỆN XẢY RA <span className="text-[#0B4EA2]">LÚC NÀO</span>?
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { k: "past", label: "Đã qua", sub: "Hôm qua" },
                  { k: "present", label: "Bây giờ", sub: "Hôm nay" },
                  { k: "future", label: "Sắp tới", sub: "Ngày mai" },
                ] as const
              ).map((item) => (
                <button
                  key={item.k}
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, time: item.k }))}
                  className={`rounded-lg border px-2.5 py-2 text-center transition-colors ${
                    state.time === item.k
                      ? "border-[#0B4EA2] bg-[#EFF4FA] text-[#0B4EA2]"
                      : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                  }`}
                >
                  <span className="block text-xs font-semibold whitespace-nowrap">
                    {item.label}
                  </span>
                  <span className="block text-[11px] text-slate-500">
                    {item.sub}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase text-[#0F233C]">
              2. VIỆC DIỄN RA <span className="text-[#0B4EA2]">KIỂU GÌ</span>?
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { k: "simple", label: "Nói chung", sub: "Thì Đơn" },
                  { k: "continuous", label: "Đang làm dở", sub: "Tiếp diễn" },
                  { k: "perfect", label: "Đã xong rồi", sub: "Hoàn thành" },
                  {
                    k: "perfect_continuous",
                    label: "Làm suốt",
                    sub: "HT tiếp diễn",
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.k}
                  type="button"
                  onClick={() =>
                    setState((prev) => ({ ...prev, aspect: item.k }))
                  }
                  className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                    state.aspect === item.k
                      ? "border-[#0B4EA2] bg-[#EFF4FA] text-[#0B4EA2]"
                      : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                  }`}
                >
                  <span className="block text-xs font-semibold">
                    {item.label}
                  </span>
                  <span className="block text-[11px] text-slate-500">
                    {item.sub}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase text-[#0F233C]">
              3. LOẠI CÂU
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({ ...prev, polarity: "positive" }))
                }
                className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  state.polarity === "positive"
                    ? "border-[#0B4EA2] bg-[#EFF4FA] text-[#0B4EA2]"
                    : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                }`}
              >
                Câu kể
              </button>
              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({ ...prev, polarity: "negative" }))
                }
                className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  state.polarity === "negative"
                    ? "border-[#0B4EA2] bg-[#EFF4FA] text-[#0B4EA2]"
                    : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                }`}
              >
                Nói <strong className="font-bold">không</strong>
              </button>
              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({ ...prev, polarity: "question" }))
                }
                className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  state.polarity === "question"
                    ? "border-[#0B4EA2] bg-[#EFF4FA] text-[#0B4EA2]"
                    : "border-slate-200 bg-white text-[#0F233C] hover:bg-slate-50"
                }`}
              >
                Câu <strong className="font-bold">hỏi</strong>
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase text-[#0F233C]">
              HÀNH ĐỘNG MẪU
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { k: "eat", label: "Ăn táo" },
                  { k: "play", label: "Đá bóng" },
                  { k: "read", label: "Đọc truyện" },
                ] as const
              ).map((item) => (
                <button
                  key={item.k}
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, verb: item.k }))}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    state.verb === item.k
                      ? "border-[#0B4EA2] bg-[#EFF4FA] text-[#0B4EA2]"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
