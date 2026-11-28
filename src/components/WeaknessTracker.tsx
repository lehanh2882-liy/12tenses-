import { useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import { TENSE_ORDER, TENSES } from "../data/tenseData";
import type { MistakeRecord, TenseKey, TenseStat } from "../types/tenses";
import { IRREGULAR_VERBS } from "../utils/tenseEngine";
import { HighlightText } from "./HighlightText";

interface WeaknessTrackerProps {
  tenseStats: Record<TenseKey, TenseStat>;
  recentMistakes: MistakeRecord[];
  onResetAllProgress: () => void;
  onPracticeWeakInReflex: () => void;
}

export function WeaknessTracker({
  tenseStats,
  recentMistakes,
  onResetAllProgress,
  onPracticeWeakInReflex,
}: WeaknessTrackerProps) {
  const [verbQuery, setVerbQuery] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const filteredVerbs = IRREGULAR_VERBS.filter((v) => {
    const q = verbQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      v.v1.includes(q) ||
      v.v2.includes(q) ||
      v.v3.includes(q) ||
      v.vi.toLowerCase().includes(q)
    );
  });

  const totalAttempts = TENSE_ORDER.reduce(
    (sum, k) => sum + (tenseStats[k]?.attempts || 0),
    0
  );
  const totalCorrect = TENSE_ORDER.reduce(
    (sum, k) => sum + (tenseStats[k]?.correct || 0),
    0
  );

  return (
    <div className="space-y-8">
      <section className="oxford-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase text-[#0B4EA2]">
              THEO DÕI CÁ NHÂN
            </p>
            <h2 className="text-lg sm:text-xl font-bold uppercase text-[#0F233C]">
              BẢNG ĐỘ CHẮC <span className="text-[#0B4EA2]">12 THÌ</span>
            </h2>
            <p className="text-sm text-slate-600">
              Hệ thống tự ghi nhớ kết quả luyện tập trên thiết bị này để gợi ý ôn lại phần hay nhầm.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-right tabular-nums">
              <p className="text-xs font-bold uppercase text-slate-500">
                TỔNG ĐÃ LUYỆN
              </p>
              <p className="text-sm font-bold text-[#0F233C]">
                {totalCorrect} / {totalAttempts} câu đúng
              </p>
            </div>
            <button
              type="button"
              onClick={onPracticeWeakInReflex}
              className="rounded-lg bg-[#0B4EA2] px-4 py-2 text-xs font-bold uppercase text-white hover:bg-[#083D82] whitespace-nowrap"
            >
              LUYỆN LẠI THÌ HAY NHẦM
            </button>
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {TENSE_ORDER.map((k) => {
            const meta = TENSES[k];
            const stat = tenseStats[k] || { attempts: 0, correct: 0 };
            const pct =
              stat.attempts > 0
                ? Math.round((stat.correct / stat.attempts) * 100)
                : null;
            const statusText =
              pct === null
                ? "CHƯA LUYỆN"
                : pct >= 80
                ? "CHẮC TAY"
                : pct >= 50
                ? "CẦN LÀM THÊM"
                : "HAY NHẦM";

            return (
              <div
                key={k}
                className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold uppercase text-[#0F233C]">
                      {meta.nameVi}
                    </p>
                    <p className="text-xs font-semibold text-[#0B4EA2]">
                      {meta.formula}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-bold uppercase tabular-nums ${
                      pct === null
                        ? "text-slate-400"
                        : pct >= 80
                        ? "text-[#059669]"
                        : pct >= 50
                        ? "text-amber-700"
                        : "text-rose-700"
                    }`}
                  >
                    {statusText}
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full transition-all ${
                      pct === null
                        ? "bg-slate-200"
                        : pct >= 80
                        ? "bg-[#059669]"
                        : pct >= 50
                        ? "bg-amber-500"
                        : "bg-rose-600"
                    }`}
                    style={{ width: `${pct ?? 0}%` }}
                  />
                </div>

                <p className="text-xs text-slate-500 tabular-nums">
                  {stat.attempts > 0
                    ? `Đúng ${stat.correct} / ${stat.attempts} câu (${pct}%)`
                    : "Chưa có lượt luyện tập."}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="oxford-card rounded-2xl p-6 sm:p-8 space-y-4">
        <h3 className="text-lg font-bold uppercase text-[#0F233C]">
          CÁC CÂU TỪNG CHỌN NHẦM GẦN ĐÂY
        </h3>
        {recentMistakes.length === 0 ? (
          <p className="text-sm text-slate-600">
            Chưa có câu nhầm nào được ghi lại.
          </p>
        ) : (
          <div className="space-y-3">
            {recentMistakes.slice(0, 8).map((m) => (
              <div
                key={`${m.id}-${m.timestamp}`}
                className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5 text-sm"
              >
                <p className="text-xs font-bold uppercase text-[#0B4EA2]">
                  {TENSES[m.tenseKey].nameVi}
                </p>
                <p className="font-semibold text-[#0F233C]">
                  <HighlightText text={m.questionText} />
                </p>
                <p className="text-slate-600">
                  Đã chọn:{" "}
                  <span className="font-semibold text-rose-700 line-through">
                    {m.chosen}
                  </span>{" "}
                  · Đáp án đúng:{" "}
                  <span className="font-semibold text-[#059669]">
                    {m.correctAnswer}
                  </span>
                </p>
                <p className="text-slate-600">
                  <HighlightText text={m.explainVi} />
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="oxford-card rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold uppercase text-[#0F233C]">
              BẢNG TRA NHANH ĐỘNG TỪ BẤT QUY TẮC (V1 · V2 · V3)
            </h3>
            <p className="text-sm text-slate-600">
              Quá khứ đơn dùng cột 2 (V2). Các thì Hoàn thành (have/has/had) dùng cột 3 (V3).
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={verbQuery}
              onChange={(e) => setVerbQuery(e.target.value)}
              placeholder="Tìm từ (ví dụ: eat, ăn...)"
              className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm text-[#0F233C] focus:border-[#0B4EA2] focus:outline-none"
            />
          </div>
        </div>

        <div className="max-h-80 overflow-y-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm bg-white">
            <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-[#0F233C]">
              <tr>
                <th className="px-4 py-2.5">GỐC (V1)</th>
                <th className="px-4 py-2.5">ĐÃ QUA (V2)</th>
                <th className="px-4 py-2.5">ĐÃ XONG (V3)</th>
                <th className="px-4 py-2.5">NGHĨA TIẾNG VIỆT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVerbs.map((v) => (
                <tr key={v.v1} className="hover:bg-slate-50/70">
                  <td className="px-4 py-2 font-semibold text-[#0F233C]">
                    {v.v1}
                  </td>
                  <td className="px-4 py-2 text-[#0B4EA2] font-medium">
                    {v.v2}
                  </td>
                  <td className="px-4 py-2 font-semibold text-[#0F233C]">
                    {v.v3}
                  </td>
                  <td className="px-4 py-2 text-slate-600">{v.vi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex justify-end">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold uppercase text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>XÓA TIẾN ĐỘ ĐỂ HỌC LẠI TỪ ĐẦU</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-xs">
            <span className="font-semibold text-rose-900">
              Xác nhận xóa hết kết quả đã làm?
            </span>
            <button
              type="button"
              onClick={() => {
                onResetAllProgress();
                setConfirmReset(false);
              }}
              className="rounded-md bg-rose-600 px-3 py-1.5 font-bold uppercase text-white hover:bg-rose-700"
            >
              ĐỒNG Ý XÓA
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 font-bold uppercase text-[#0F233C]"
            >
              HỦY
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
