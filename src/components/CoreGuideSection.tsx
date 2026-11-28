import { ArrowRight } from "lucide-react";
import { SpeakButton } from "./SpeakButton";

interface CoreGuideSectionProps {
  onGoToSandbox: () => void;
  onStartDayOne: () => void;
}

/**
 * Synchronized playful mini-timelines for Step 1 ("Lúc nào?")
 * so primary learners immediately see Past (left), Present (center), Future (right)
 * in one consistent visual language.
 */
function TimelinePastEmblem() {
  return (
    <svg viewBox="0 0 184 86" className="h-22 w-44" aria-hidden="true">
      <rect x="2" y="2" width="180" height="82" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
      {/* Base timeline */}
      <line x1="26" y1="54" x2="158" y2="54" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      <polygon points="158,50 166,54 158,58" fill="#94A3B8" />
      {/* Ticks */}
      <circle cx="42" cy="54" r="3.5" fill="#EB7B53" />
      <circle cx="92" cy="54" r="3" fill="#94A3B8" />
      <circle cx="142" cy="54" r="3" fill="#94A3B8" />
      {/* Rewind arc from Now -> Past */}
      <path
        d="M90 42 C78 24, 56 24, 46 36"
        fill="none"
        stroke="#EB7B53"
        strokeWidth="2.5"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
      <polygon points="42,35 47,42 52,35" fill="#EB7B53" />
      {/* Cute smiling Past character */}
      <circle cx="42" cy="30" r="14" fill="#EB7B53" />
      <circle cx="37.5" cy="28" r="1.8" fill="#FFFFFF" />
      <circle cx="46.5" cy="28" r="1.8" fill="#FFFFFF" />
      <path d="M37 33 Q42 37 47 33" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      {/* Labels */}
      <text x="42" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F233C">
        Hôm qua
      </text>
      <text x="92" y="72" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#94A3B8">
        Bây giờ
      </text>
      <text x="142" y="72" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#94A3B8">
        Ngày mai
      </text>
    </svg>
  );
}

function TimelinePresentEmblem() {
  return (
    <svg viewBox="0 0 184 86" className="h-22 w-44" aria-hidden="true">
      <rect x="2" y="2" width="180" height="82" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
      {/* Base timeline */}
      <line x1="26" y1="54" x2="158" y2="54" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      <polygon points="158,50 166,54 158,58" fill="#94A3B8" />
      {/* Ticks */}
      <circle cx="42" cy="54" r="3" fill="#94A3B8" />
      <circle cx="92" cy="54" r="3.5" fill="#0B4EA2" />
      <circle cx="142" cy="54" r="3" fill="#94A3B8" />
      {/* Gentle sun rays around Now */}
      <line x1="92" y1="9" x2="92" y2="14" stroke="#0B4EA2" strokeWidth="2" strokeLinecap="round" />
      <line x1="74" y1="18" x2="78" y2="21" stroke="#0B4EA2" strokeWidth="2" strokeLinecap="round" />
      <line x1="110" y1="18" x2="106" y2="21" stroke="#0B4EA2" strokeWidth="2" strokeLinecap="round" />
      {/* Cute smiling Present character */}
      <circle cx="92" cy="30" r="14" fill="#0B4EA2" />
      <circle cx="87.5" cy="28" r="1.8" fill="#FFFFFF" />
      <circle cx="96.5" cy="28" r="1.8" fill="#FFFFFF" />
      <path d="M87 33 Q92 37 97 33" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      {/* Labels */}
      <text x="42" y="72" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#94A3B8">
        Hôm qua
      </text>
      <text x="92" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0B4EA2">
        Bây giờ
      </text>
      <text x="142" y="72" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#94A3B8">
        Ngày mai
      </text>
    </svg>
  );
}

function TimelineFutureEmblem() {
  return (
    <svg viewBox="0 0 184 86" className="h-22 w-44" aria-hidden="true">
      <rect x="2" y="2" width="180" height="82" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
      {/* Base timeline */}
      <line x1="26" y1="54" x2="158" y2="54" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      <polygon points="158,50 166,54 158,58" fill="#0F233C" />
      {/* Ticks */}
      <circle cx="42" cy="54" r="3" fill="#94A3B8" />
      <circle cx="92" cy="54" r="3" fill="#94A3B8" />
      <circle cx="142" cy="54" r="3.5" fill="#0F233C" />
      {/* Forward hop arc from Now -> Future */}
      <path
        d="M94 42 C106 24, 128 24, 138 36"
        fill="none"
        stroke="#0F233C"
        strokeWidth="2.5"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
      <polygon points="142,35 137,42 132,35" fill="#0F233C" />
      {/* Cute smiling Future character */}
      <circle cx="142" cy="30" r="14" fill="#0F233C" />
      <circle cx="137.5" cy="28" r="1.8" fill="#FFFFFF" />
      <circle cx="146.5" cy="28" r="1.8" fill="#FFFFFF" />
      <path d="M137 33 Q142 37 147 33" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      {/* Tiny sparkle above Future */}
      <circle cx="160" cy="18" r="2.5" fill="#EB7B53" />
      {/* Labels */}
      <text x="42" y="72" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#94A3B8">
        Hôm qua
      </text>
      <text x="92" y="72" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#94A3B8">
        Bây giờ
      </text>
      <text x="142" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F233C">
        Ngày mai
      </text>
    </svg>
  );
}

function AspectOrbSimple() {
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
      <circle cx="40" cy="40" r="38" fill="#F1F5F9" />
      <circle cx="40" cy="40" r="24" fill="#0B4EA2" opacity="0.14" />
      <circle cx="40" cy="40" r="12" fill="#0B4EA2" />
    </svg>
  );
}

function AspectOrbContinuous() {
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
      <circle cx="40" cy="40" r="38" fill="#F1F5F9" />
      <circle
        cx="40"
        cy="40"
        r="26"
        fill="none"
        stroke="#0B4EA2"
        strokeWidth="5"
        strokeDasharray="34 14"
      />
      <circle cx="40" cy="40" r="12" fill="#EB7B53" />
    </svg>
  );
}

function AspectOrbPerfect() {
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
      <circle cx="40" cy="40" r="38" fill="#F1F5F9" />
      <circle cx="40" cy="40" r="24" fill="#0F233C" />
      <path
        d="M29 41 L37 49 L52 32"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AspectOrbPerfectCont() {
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
      <circle cx="40" cy="40" r="38" fill="#F1F5F9" />
      <rect x="16" y="34" width="38" height="12" rx="6" fill="#0B4EA2" />
      <circle cx="58" cy="40" r="9" fill="#EB7B53" />
    </svg>
  );
}

export function CoreGuideSection({
  onGoToSandbox,
  onStartDayOne,
}: CoreGuideSectionProps) {
  return (
    <div className="space-y-16">
      {/* Editorial Hero with 1 Large Real-Person Photo of Two Primary Students + Clear Organic Backdrop */}
      <section className="rounded-2xl border border-slate-200 bg-white px-6 py-10 sm:px-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-5 relative z-10">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0B4EA2]">
              HỆ THỐNG NẮM VỮNG 12 THÌ TIẾNG ANH TRONG 7 NGÀY
            </p>
            <h1 className="text-lg sm:text-2xl font-bold tracking-tight uppercase text-[#0F233C] leading-[1.3] [text-wrap:balance]">
              TRẢ LỜI ĐÚNG{" "}
              <span className="text-[#0B4EA2]">2 CÂU</span> LÀ DÙNG CHUẨN{" "}
              <span className="text-[#0B4EA2]">MỌI THÌ</span>.
            </h1>
            <p className="text-base leading-relaxed text-slate-600 max-w-xl">
              Mỗi câu tiếng Anh đều được quyết định bởi hai yếu tố rất tự nhiên:{" "}
              <strong className="font-bold text-[#0F233C]">
                chuyện xảy ra lúc nào
              </strong>{" "}
              và{" "}
              <strong className="font-bold text-[#0F233C]">
                tại lúc đó việc đang diễn ra kiểu gì
              </strong>
              .
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartDayOne}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B4EA2] px-5 py-2.5 text-xs sm:text-sm font-bold uppercase text-white transition-colors hover:bg-[#083D82] whitespace-nowrap shrink-0"
              >
                <span>BẮT ĐẦU HỌC NGÀY 1</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onGoToSandbox}
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold uppercase text-[#0F233C] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                THỬ GHÉP CÂU TRỰC QUAN
              </button>
            </div>
          </div>

          {/* Dominant Cover Photograph framed clearly over an intentional decorative backdrop */}
          <div className="lg:col-span-7 relative">
            <div className="relative mx-auto w-full pt-8 pl-8 pr-2 pb-6 sm:pt-10 sm:pl-12 sm:pb-8">
              <svg
                viewBox="0 0 560 440"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  d="M44,126 C26,64 84,12 162,18 C240,24 274,88 338,118 C412,152 468,202 440,288 C412,374 304,424 198,412 C96,400 22,334 18,248 C15,184 56,164 44,126 Z"
                  fill="#F1825C"
                />
                <circle
                  cx="488"
                  cy="74"
                  r="34"
                  fill="none"
                  stroke="#0B4EA2"
                  strokeWidth="2.5"
                  opacity="0.22"
                />
                <circle cx="488" cy="74" r="10" fill="#0B4EA2" opacity="0.16" />
                <pattern
                  id="heroDotMatrix"
                  x="0"
                  y="0"
                  width="14"
                  height="14"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1.5" fill="#0B4EA2" opacity="0.25" />
                </pattern>
                <rect
                  x="20"
                  y="326"
                  width="112"
                  height="84"
                  fill="url(#heroDotMatrix)"
                />
              </svg>

              <div className="relative z-10 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                <img
                  src="/src/assets/images/hero_smart_students_1795877005032.jpg"
                  alt="Hai bạn học sinh cấp 1 mặc trang phục chỉn chu lịch sự đang mỉm cười tự tin ngồi học tiếng Anh cùng nhau"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 1: Uniform White Cards with Synchronized Playful Mini-Timelines */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0B4EA2]">
            BƯỚC 1
          </p>
          <h2 className="text-base sm:text-xl font-bold uppercase text-[#0F233C]">
            CÂU HỎI 1: CHUYỆN NÀY XẢY RA{" "}
            <span className="text-[#0B4EA2]">LÚC NÀO</span>?
          </h2>
          <p className="text-sm text-slate-600">
            Mọi câu nói đều nằm trên một trong ba mốc thời gian rất quen thuộc dưới đây.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 items-stretch">
          {/* Card 1: Past */}
          <article className="oxford-card rounded-xl p-6 flex flex-col items-center text-center justify-between space-y-5">
            <div className="space-y-4 flex flex-col items-center">
              <TimelinePastEmblem />
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold uppercase text-[#0F233C]">
                  1. <span className="text-[#0B4EA2]">ĐÃ QUA</span> (HÔM QUA)
                </h3>
                <p className="text-sm text-slate-600">
                  Chuyện xảy ra trước lúc bây giờ và kết thúc rồi.
                </p>
              </div>
            </div>
            <div className="w-full border-t border-slate-100 pt-4 space-y-2">
              <p className="text-sm font-semibold text-[#0F233C]">
                Hôm qua em ăn phở.
              </p>
              <p className="text-sm text-[#0B4EA2] font-medium">
                I ate pho yesterday.
              </p>
              <div className="pt-1">
                <SpeakButton text="I ate pho yesterday." />
              </div>
            </div>
          </article>

          {/* Card 2: Present */}
          <article className="oxford-card rounded-xl p-6 flex flex-col items-center text-center justify-between space-y-5">
            <div className="space-y-4 flex flex-col items-center">
              <TimelinePresentEmblem />
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold uppercase text-[#0F233C]">
                  2. <span className="text-[#0B4EA2]">BÂY GIỜ</span> (HÔM NAY)
                </h3>
                <p className="text-sm text-slate-600">
                  Chuyện lặp đi lặp lại hằng ngày hoặc ngay lúc đang nói.
                </p>
              </div>
            </div>
            <div className="w-full border-t border-slate-100 pt-4 space-y-2">
              <p className="text-sm font-semibold text-[#0F233C]">
                Hôm nay em ăn cơm.
              </p>
              <p className="text-sm text-[#0B4EA2] font-medium">
                I eat rice today.
              </p>
              <div className="pt-1">
                <SpeakButton text="I eat rice today." />
              </div>
            </div>
          </article>

          {/* Card 3: Future */}
          <article className="oxford-card rounded-xl p-6 flex flex-col items-center text-center justify-between space-y-5">
            <div className="space-y-4 flex flex-col items-center">
              <TimelineFutureEmblem />
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold uppercase text-[#0F233C]">
                  3. <span className="text-[#0B4EA2]">SẮP TỚI</span> (NGÀY MAI)
                </h3>
                <p className="text-sm text-slate-600">
                  Chuyện chưa diễn ra, lát nữa hoặc ngày mai mới làm.
                </p>
              </div>
            </div>
            <div className="w-full border-t border-slate-100 pt-4 space-y-2">
              <p className="text-sm font-semibold text-[#0F233C]">
                Ngày mai em sẽ ăn bánh.
              </p>
              <p className="text-sm text-[#0B4EA2] font-medium">
                I will eat cake tomorrow.
              </p>
              <div className="pt-1">
                <SpeakButton text="I will eat cake tomorrow." />
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Step 2: 4 Uniform White Cards with Distinct Geometric Circular Emblems */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0B4EA2]">
            BƯỚC 2
          </p>
          <h2 className="text-base sm:text-xl font-bold uppercase text-[#0F233C]">
            CÂU HỎI 2: Ở LÚC ĐÓ, VIỆC ĐANG DIỄN RA{" "}
            <span className="text-[#0B4EA2]">KIỂU GÌ</span>?
          </h2>
          <p className="text-sm text-slate-600">
            Bốn kiểu diễn đạt khác nhau, mỗi kiểu chỉ có một cấu trúc nhận diện duy nhất.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          <article className="oxford-card rounded-xl p-6 flex flex-col items-center text-center justify-between space-y-4">
            <div className="space-y-3 flex flex-col items-center">
              <AspectOrbSimple />
              <h3 className="text-sm font-bold uppercase text-[#0F233C]">
                1. <span className="text-[#0B4EA2]">NÓI CHUNG</span> (THÌ ĐƠN)
              </h3>
              <p className="text-sm text-slate-600">
                Kể thói quen hoặc sự việc bình thường.
              </p>
            </div>
            <div className="w-full border-t border-slate-100 pt-3 text-sm">
              <p className="font-semibold text-[#0F233C]">Ngày nào em cũng đi học.</p>
              <p className="text-xs text-[#0B4EA2] mt-1">I go to school every day.</p>
            </div>
          </article>

          <article className="oxford-card rounded-xl p-6 flex flex-col items-center text-center justify-between space-y-4">
            <div className="space-y-3 flex flex-col items-center">
              <AspectOrbContinuous />
              <h3 className="text-sm font-bold uppercase text-[#0F233C]">
                2. <span className="text-[#0B4EA2]">ĐANG LÀM DỞ</span> (BE + V-ING)
              </h3>
              <p className="text-sm text-slate-600">
                Đúng ngay lúc đó việc đang chạy trước mắt.
              </p>
            </div>
            <div className="w-full border-t border-slate-100 pt-3 text-sm">
              <p className="font-semibold text-[#0F233C]">Lúc này em đang làm bài.</p>
              <p className="text-xs text-[#0B4EA2] mt-1">I am doing homework.</p>
            </div>
          </article>

          <article className="oxford-card rounded-xl p-6 flex flex-col items-center text-center justify-between space-y-4">
            <div className="space-y-3 flex flex-col items-center">
              <AspectOrbPerfect />
              <h3 className="text-sm font-bold uppercase text-[#0F233C]">
                3. <span className="text-[#0B4EA2]">ĐÃ XONG RỒI</span> (HAVE + V3)
              </h3>
              <p className="text-sm text-slate-600">
                Xong trước lúc đó và kết quả vẫn còn.
              </p>
            </div>
            <div className="w-full border-t border-slate-100 pt-3 text-sm">
              <p className="font-semibold text-[#0F233C]">Em ăn xong rồi, giờ no lắm.</p>
              <p className="text-xs text-[#0B4EA2] mt-1">I have eaten dinner.</p>
            </div>
          </article>

          <article className="oxford-card rounded-xl p-6 flex flex-col items-center text-center justify-between space-y-4">
            <div className="space-y-3 flex flex-col items-center">
              <AspectOrbPerfectCont />
              <h3 className="text-sm font-bold uppercase text-[#0F233C]">
                4. <span className="text-[#0B4EA2]">LÀM SUỐT</span> (HAVE BEEN + V-ING)
              </h3>
              <p className="text-sm text-slate-600">
                Nhấn mạnh làm liên tục được bao lâu.
              </p>
            </div>
            <div className="w-full border-t border-slate-100 pt-3 text-sm">
              <p className="font-semibold text-[#0F233C]">Em học suốt 1 tiếng rồi.</p>
              <p className="text-xs text-[#0B4EA2] mt-1">I have been studying for 1 hour.</p>
            </div>
          </article>
        </div>
      </section>

      {/* Step 3: Negative & Question with Subtle Decorative Backdrop Motif */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
        <svg
          viewBox="0 0 320 320"
          className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 opacity-25"
          aria-hidden="true"
        >
          <circle cx="160" cy="160" r="140" fill="none" stroke="#EB7B53" strokeWidth="28" />
          <circle cx="160" cy="160" r="80" fill="none" stroke="#0B4EA2" strokeWidth="16" />
        </svg>

        <div className="relative z-10 space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0B4EA2]">
              QUY TẮC ĐỔI CÂU
            </p>
            <h2 className="text-base sm:text-xl font-bold uppercase text-[#0F233C]">
              ĐỔI SANG CÂU <span className="text-[#0B4EA2]">KHÔNG</span> VÀ CÂU{" "}
              <span className="text-[#0B4EA2]">HỎI</span>: TỪ PHỤ ĐẦU TIÊN GÁNH VIỆC
            </h2>
            <p className="text-sm text-slate-600">
              Không cần thuộc 12 bảng riêng lẻ. Chỉ xem câu đã có sẵn từ phụ hay chưa:
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="text-sm font-bold uppercase text-[#0F233C]">
                1. CÂU ĐÃ CÓ SẴN TỪ PHỤ (AM, IS, ARE, WAS, WERE, HAVE, HAS, HAD, WILL)
              </h3>
              <p className="text-sm text-slate-600">
                Muốn nói <strong className="font-bold text-[#0F233C]">không</strong>: thêm{" "}
                <strong className="font-bold text-[#0B4EA2]">not</strong> ngay sau từ phụ đầu tiên. Muốn{" "}
                <strong className="font-bold text-[#0F233C]">hỏi</strong>: đưa từ đó lên đầu câu.
              </p>
              <div className="border-t border-slate-100 pt-3 space-y-1 text-sm text-[#0F233C]">
                <p>Câu kể: She <strong className="text-[#0B4EA2]">is</strong> eating.</p>
                <p>
                  Nói <strong className="font-bold">không</strong>: She{" "}
                  <strong className="text-[#0B4EA2]">is not</strong> eating.
                </p>
                <p>
                  Câu <strong className="font-bold">hỏi</strong>:{" "}
                  <strong className="text-[#0B4EA2]">Is</strong> she eating?
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="text-sm font-bold uppercase text-[#0F233C]">
                2. CÂU NGẮN CHƯA CÓ TỪ PHỤ (CHỈ Ở HIỆN TẠI ĐƠN & QUÁ KHỨ ĐƠN)
              </h3>
              <p className="text-sm text-slate-600">
                Mượn <strong className="font-bold text-[#0B4EA2]">do / does / did</strong> ra gánh thay, rồi trả động từ chính về dạng gốc.
              </p>
              <div className="border-t border-slate-100 pt-3 space-y-1 text-sm text-[#0F233C]">
                <p>Câu kể: He <strong>plays</strong> football.</p>
                <p>
                  Nói <strong className="font-bold">không</strong>: He{" "}
                  <strong className="text-[#0B4EA2]">does not</strong> <u>play</u> football.
                </p>
                <p>
                  Câu <strong className="font-bold">hỏi</strong>:{" "}
                  <strong className="text-[#0B4EA2]">Did</strong> he <u>play</u> yesterday?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
