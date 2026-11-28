import type { TenseKey } from "../types/tenses";

export interface IrregularVerb {
  v1: string;
  v2: string;
  v3: string;
  vi: string;
}

export const IRREGULAR_VERBS: IrregularVerb[] = [
  { v1: "be", v2: "was/were", v3: "been", vi: "thì, là, ở" },
  { v1: "eat", v2: "ate", v3: "eaten", vi: "ăn" },
  { v1: "drink", v2: "drank", v3: "drunk", vi: "uống" },
  { v1: "go", v2: "went", v3: "gone", vi: "đi" },
  { v1: "come", v2: "came", v3: "come", vi: "đến" },
  { v1: "see", v2: "saw", v3: "seen", vi: "nhìn thấy" },
  { v1: "do", v2: "did", v3: "done", vi: "làm" },
  { v1: "have", v2: "had", v3: "had", vi: "có / ăn" },
  { v1: "make", v2: "made", v3: "made", vi: "làm / tạo ra" },
  { v1: "take", v2: "took", v3: "taken", vi: "lấy / chụp" },
  { v1: "get", v2: "got", v3: "got/gotten", vi: "nhận / đến" },
  { v1: "give", v2: "gave", v3: "given", vi: "tặng / cho" },
  { v1: "write", v2: "wrote", v3: "written", vi: "viết" },
  { v1: "read", v2: "read", v3: "read", vi: "đọc" },
  { v1: "run", v2: "ran", v3: "run", vi: "chạy" },
  { v1: "swim", v2: "swam", v3: "swum", vi: "bơi" },
  { v1: "sleep", v2: "slept", v3: "slept", vi: "ngủ" },
  { v1: "wake", v2: "woke", v3: "woken", vi: "thức dậy" },
  { v1: "buy", v2: "bought", v3: "bought", vi: "mua" },
  { v1: "bring", v2: "brought", v3: "brought", vi: "mang theo" },
  { v1: "meet", v2: "met", v3: "met", vi: "gặp" },
  { v1: "say", v2: "said", v3: "said", vi: "nói" },
  { v1: "tell", v2: "told", v3: "told", vi: "kể / bảo" },
  { v1: "know", v2: "knew", v3: "known", vi: "biết" },
  { v1: "think", v2: "thought", v3: "thought", vi: "nghĩ" },
  { v1: "feel", v2: "felt", v3: "felt", vi: "cảm thấy" },
  { v1: "find", v2: "found", v3: "found", vi: "tìm thấy" },
  { v1: "lose", v2: "lost", v3: "lost", vi: "làm mất / thua" },
  { v1: "win", v2: "won", v3: "won", vi: "chiến thắng" },
  { v1: "begin", v2: "began", v3: "begun", vi: "bắt đầu" },
  { v1: "break", v2: "broke", v3: "broken", vi: "làm vỡ" },
  { v1: "choose", v2: "chose", v3: "chosen", vi: "chọn" },
  { v1: "fly", v2: "flew", v3: "flown", vi: "bay" },
  { v1: "forget", v2: "forgot", v3: "forgotten", vi: "quên" },
  { v1: "hear", v2: "heard", v3: "heard", vi: "nghe thấy" },
  { v1: "keep", v2: "kept", v3: "kept", vi: "giữ" },
  { v1: "leave", v2: "left", v3: "left", vi: "rời đi" },
  { v1: "put", v2: "put", v3: "put", vi: "đặt / để" },
  { v1: "ride", v2: "rode", v3: "ridden", vi: "đạp xe / cưỡi" },
  { v1: "sing", v2: "sang", v3: "sung", vi: "hát" },
  { v1: "sit", v2: "sat", v3: "sat", vi: "ngồi" },
  { v1: "speak", v2: "spoke", v3: "spoken", vi: "nói chuyện" },
  { v1: "spend", v2: "spent", v3: "spent", vi: "dành thời gian / tiêu" },
  { v1: "stand", v2: "stood", v3: "stood", vi: "đứng" },
  { v1: "teach", v2: "taught", v3: "taught", vi: "dạy" },
  { v1: "understand", v2: "understood", v3: "understood", vi: "hiểu" },
  { v1: "wear", v2: "wore", v3: "worn", vi: "mặc / đội" },
  { v1: "draw", v2: "drew", v3: "drawn", vi: "vẽ" },
  { v1: "catch", v2: "caught", v3: "caught", vi: "bắt" },
  { v1: "build", v2: "built", v3: "built", vi: "xây dựng" },
  { v1: "send", v2: "sent", v3: "sent", vi: "gửi" },
  { v1: "sell", v2: "sold", v3: "sold", vi: "bán" },
  { v1: "pay", v2: "paid", v3: "paid", vi: "trả tiền" },
  { v1: "drive", v2: "drove", v3: "driven", vi: "lái xe" },
  { v1: "fall", v2: "fell", v3: "fallen", vi: "ngã / rơi" },
  { v1: "grow", v2: "grew", v3: "grown", vi: "lớn lên / trồng" },
  { v1: "hold", v2: "held", v3: "held", vi: "cầm / giữ" },
  { v1: "hurt", v2: "hurt", v3: "hurt", vi: "làm đau" },
  { v1: "learn", v2: "learned", v3: "learned", vi: "học" },
];

const V2_TO_V1 = new Map<string, string>();
const V3_SET = new Set<string>(["been"]);
const V2_ONLY_SET = new Set<string>();
const V1_TO_V3 = new Map<string, string>();

for (const item of IRREGULAR_VERBS) {
  if (item.v1 === "be" || item.v1 === "read" || item.v1 === "put" || item.v1 === "hurt") {
    if (item.v1 === "be") {
      V2_TO_V1.set("was", "be");
      V2_TO_V1.set("were", "be");
    }
    continue;
  }
  const v3List = item.v3.split("/");
  v3List.forEach((v) => V3_SET.add(v));
  V1_TO_V3.set(item.v1, v3List[0]);

  const v2List = item.v2.split("/");
  for (const v2 of v2List) {
    V2_TO_V1.set(v2, item.v1);
    if (!v3List.includes(v2)) {
      V2_ONLY_SET.add(v2);
    }
  }
}

const STATIVE_ING_WORDS = new Set([
  "knowing",
  "liking",
  "wanting",
  "needing",
  "loving",
  "hating",
  "believing",
  "understanding",
  "remembering",
  "owning",
  "belonging",
]);

const NOT_ED_WORDS = new Set([
  "need",
  "needs",
  "feed",
  "speed",
  "seed",
  "bleed",
  "breed",
  "indeed",
  "proceed",
  "succeed",
  "exceed",
  "red",
  "bed",
  "shed",
  "wed",
]);

const NOT_ING_NOUNS = new Set([
  "nothing",
  "something",
  "anything",
  "everything",
  "morning",
  "evening",
  "thing",
  "things",
  "king",
  "ring",
  "spring",
  "wedding",
  "building",
  "meeting",
  "ceiling",
  "drawing",
  "painting",
]);

const ADV = "(?: (?:not|never|already|just|ever|still|always|also|really|recently|usually|often))* ";
const NI = "(?!(?:nothing|something|anything|everything|morning|evening|thing|things|king|ring|spring|wedding|building|meeting|ceiling)\\b)";
const NV3 = "(?!(?:a|an|the|my|your|his|her|its|our|their|some|any|no|to|been|lunch|dinner|breakfast|fun|time|this|that|many|much|one|two|three|class|classes|homework)\\b)";
const rx = (p: string) => new RegExp("\\b" + p + "\\b");

const TENSE_PATTERNS: Array<[TenseKey, RegExp]> = [
  ["fpc", rx("will" + ADV + "have" + ADV + "been" + ADV + NI + "[a-z]+ing")],
  ["ppc", rx("had" + ADV + "been" + ADV + NI + "[a-z]+ing")],
  ["prpc", rx("(?:have|has)" + ADV + "been" + ADV + NI + "[a-z]+ing")],
  ["fp", rx("will" + ADV + "have" + ADV + NV3 + "[a-z]{2,}")],
  ["pp", rx("had" + ADV + NV3 + "[a-z]{2,}")],
  ["prp", rx("(?:have|has)" + ADV + NV3 + "[a-z]{2,}")],
  ["fc", rx("will" + ADV + "be" + ADV + NI + "[a-z]+ing")],
  ["pc", rx("(?:was|were)" + ADV + NI + "[a-z]+ing")],
  ["prc", rx("(?:am|is|are)" + ADV + NI + "[a-z]+ing")],
  ["fs", rx("will" + ADV + "[a-z]+")],
];

export function normalizeEnglish(s: string): string {
  return (
    " " +
    s
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/won't/g, "will not")
      .replace(/can't/g, "can not")
      .replace(/n't\b/g, " not")
      .replace(/'m\b/g, " am")
      .replace(/'re\b/g, " are")
      .replace(/'ve\b/g, " have")
      .replace(/'ll\b/g, " will")
      .replace(/'d\s+been/g, " had been")
      .replace(/'s\s+been/g, " has been")
      .replace(/'s\s+(?=[a-z]+ing\b)/g, " is ")
      .replace(/[^a-z\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim() +
    " "
  );
}

export function classifyClause(clause: string): TenseKey {
  const t = normalizeEnglish(clause);
  for (const [key, pattern] of TENSE_PATTERNS) {
    if (pattern.test(t)) return key;
  }
  const words = t.trim().split(" ").filter(Boolean);
  if (/\bdid\b/.test(t)) return "ps";
  if (/\b(?:am|is|are)\b/.test(t)) return "prs";
  if (/\b(?:was|were)\b/.test(t)) return "ps";
  if (
    words.some(
      (w) =>
        V2_TO_V1.has(w) ||
        (/^[a-z]{2,}ed$/.test(w) && !NOT_ED_WORDS.has(w))
    )
  ) {
    return "ps";
  }
  return "prs";
}

export function splitClauses(text: string): string[] {
  const rawSentences = text
    .split(/[.!?\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.split(/\s+/).filter(Boolean).length >= 2);

  const clauses: string[] = [];
  const conjRegex = /\b(?:when|while|because|before|after|although|though|so|and|but|then)\b/i;
  for (const s of rawSentences) {
    const parts = s
      .split(conjRegex)
      .map((p) => p.trim())
      .filter((p) => p.split(/\s+/).filter(Boolean).length >= 2);
    if (parts.length > 0) {
      clauses.push(...parts);
    } else {
      clauses.push(s);
    }
  }
  return clauses;
}

export function detectAllTensesInText(text: string): TenseKey[] {
  const found = new Set<TenseKey>();
  for (const clause of splitClauses(text)) {
    found.add(classifyClause(clause));
  }
  return Array.from(found);
}

export interface LocalCheckResult {
  ok: boolean;
  detected: TenseKey;
  messageVi: string;
}

const TENSE_NAME_MAP: Record<TenseKey, string> = {
  ps: "Quá khứ đơn",
  prs: "Hiện tại đơn",
  fs: "Tương lai đơn",
  pc: "Quá khứ tiếp diễn",
  prc: "Hiện tại tiếp diễn",
  fc: "Tương lai tiếp diễn",
  pp: "Quá khứ hoàn thành",
  prp: "Hiện tại hoàn thành",
  fp: "Tương lai hoàn thành",
  ppc: "Quá khứ hoàn thành tiếp diễn",
  prpc: "Hiện tại hoàn thành tiếp diễn",
  fpc: "Tương lai hoàn thành tiếp diễn",
};

export function checkStudentSentence(
  input: string,
  expected: TenseKey
): LocalCheckResult {
  const trimmed = input.trim();
  const wordList = trimmed.split(/\s+/).filter(Boolean);
  if (wordList.length < 3) {
    return {
      ok: false,
      detected: "prs",
      messageVi: "Câu hơi ngắn, em viết ít nhất 3 từ đầy đủ chủ ngữ và hành động nhé.",
    };
  }

  const t = normalizeEnglish(trimmed);
  const words = t.trim().split(" ");

  // 1. Check stative verb used in -ing
  const stativeHit = words.find((w) => STATIVE_ING_WORDS.has(w));
  if (stativeHit) {
    return {
      ok: false,
      detected: classifyClause(trimmed),
      messageVi: `Lưu ý: từ "${stativeHit}" là động từ chỉ suy nghĩ/cảm xúc nên mình không thêm -ing, hãy dùng thì Đơn nhé!`,
    };
  }

  // 2. Check missing "be" before V-ing (e.g., "I watching TV")
  const ingWord = words.find((w) => /^[a-z]{3,}ing$/.test(w) && !NOT_ING_NOUNS.has(w));
  if (
    ingWord &&
    !/\b(?:am|is|are|was|were|be|been)\b/.test(t) &&
    (expected === "pc" || expected === "prc" || expected === "fc" || expected.endsWith("pc"))
  ) {
    return {
      ok: false,
      detected: "prs",
      messageVi: `Em có từ "${ingWord}" nhưng thiếu từ phụ "be" (am / is / are / was / were / will be) đứng trước nó rồi!`,
    };
  }

  // 3. Check "have/has/had + V1/V2" mistake (e.g. "I have ate" or "I have eat")
  const perfMatch = t.match(/\b(?:have|has|had)\s+(?:not\s+|already\s+|just\s+|never\s+)?([a-z]+)\b/);
  if (perfMatch && (expected === "pp" || expected === "prp" || expected === "fp")) {
    const afterHave = perfMatch[1];
    if (V2_ONLY_SET.has(afterHave)) {
      const base = V2_TO_V1.get(afterHave) || "";
      const v3 = V1_TO_V3.get(base) || "";
      return {
        ok: false,
        detected: expected,
        messageVi: `Cẩn thận nhé! Sau have/has/had phải dùng cột 3 (${v3}), không dùng cột 2 ("${afterHave}").`,
      };
    }
    if (V1_TO_V3.has(afterHave) && !V3_SET.has(afterHave) && afterHave !== "read") {
      const v3 = V1_TO_V3.get(afterHave);
      return {
        ok: false,
        detected: expected,
        messageVi: `Cẩn thận nhé! Sau have/has/had phải đổi "${afterHave}" thành cột 3 là "${v3}".`,
      };
    }
  }

  // 4. Check "did/does + V2"
  const didV2 = t.match(/\b(?:did|does|do)\s+(?:not\s+)?([a-z]+)\b/);
  if (didV2 && V2_TO_V1.has(didV2[1])) {
    return {
      ok: false,
      detected: "ps",
      messageVi: `Đã mượn trợ động từ phía trước rồi thì "${didV2[1]}" phải trả về dạng gốc là "${V2_TO_V1.get(didV2[1])}" nhé!`,
    };
  }

  // 5. Check he/she/it missing -s in Present Simple
  if (expected === "prs") {
    const thirdPersonMatch = t.match(/\b(?:he|she|it)\s+([a-z]+)\b/);
    if (thirdPersonMatch) {
      const verb = thirdPersonMatch[1];
      if (
        verb !== "is" &&
        verb !== "has" &&
        verb !== "does" &&
        verb !== "can" &&
        verb !== "will" &&
        verb !== "always" &&
        verb !== "usually" &&
        verb !== "often" &&
        verb !== "never" &&
        !verb.endsWith("s")
      ) {
        return {
          ok: false,
          detected: "prs",
          messageVi: `Chủ ngữ là he / she / it ở Hiện tại đơn thì động từ "${verb}" nhớ thêm -s hoặc -es nhé!`,
        };
      }
    }
  }

  // 6. Check Past Simple missing past verb when user uses yesterday/last
  if (expected === "ps" && /\b(?:yesterday|last|ago)\b/.test(t)) {
    const detected = classifyClause(trimmed);
    if (detected !== "ps") {
      return {
        ok: false,
        detected,
        messageVi: `Trong câu có chữ chỉ thời gian đã qua nhưng động từ chưa chia quá khứ (V2 hoặc thêm -ed). Em kiểm tra lại nhé!`,
      };
    }
  }

  // 7. Check clause tenses (supports compound sentences too)
  const clauses = splitClauses(trimmed);
  const detectedAll = clauses.map((c) => classifyClause(c));
  const primary = detectedAll[0] || classifyClause(trimmed);

  if (detectedAll.includes(expected)) {
    return {
      ok: true,
      detected: expected,
      messageVi: `Chuẩn rồi! Em đã dùng đúng thì ${TENSE_NAME_MAP[expected]}.`,
    };
  }

  return {
    ok: false,
    detected: primary,
    messageVi: `Máy nhận ra thì ${TENSE_NAME_MAP[primary]}, nhưng câu này mình đang luyện ${TENSE_NAME_MAP[expected]}. Em chỉnh lại động từ hoặc từ phụ nhé!`,
  };
}

let activeUtteranceBtn: HTMLElement | null = null;

let cachedVoices: SpeechSynthesisVoice[] = [];

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }
  const list = window.speechSynthesis.getVoices() || [];
  if (list.length > 0) cachedVoices = list;
  return cachedVoices;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.("voiceschanged", refreshVoices);
}

function pickMicrosoftAriaVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | undefined {
  return (
    voices.find(
      (v) => /microsoft/i.test(v.name) && /\baria\b/i.test(v.name)
    ) ||
    voices.find((v) => /\baria\b/i.test(v.name) && /^en/i.test(v.lang)) ||
    voices.find(
      (v) =>
        /microsoft/i.test(v.name) &&
        /natural/i.test(v.name) &&
        /^en[-_]US/i.test(v.lang)
    ) ||
    voices.find(
      (v) => /microsoft/i.test(v.name) && /^en[-_]US/i.test(v.lang)
    ) ||
    voices.find(
      (v) =>
        /^en[-_]US/i.test(v.lang) && /natural|google|jenny|guy/i.test(v.name)
    ) ||
    voices.find((v) => /^en[-_]US/i.test(v.lang)) ||
    voices.find((v) => /^en/i.test(v.lang))
  );
}

export function speakEnglish(
  text: string,
  onStart?: () => void,
  onEnd?: () => void
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }
  const synth = window.speechSynthesis;
  synth.cancel();

  const runSpeak = (voices: SpeechSynthesisVoice[]) => {
    const utter = new SpeechSynthesisUtterance(text);
    const preferred = pickMicrosoftAriaVoice(voices);
    utter.lang = preferred?.lang || "en-US";
    utter.rate = 0.9;
    if (preferred) utter.voice = preferred;
    utter.onstart = () => onStart?.();
    utter.onend = () => {
      activeUtteranceBtn = null;
      onEnd?.();
    };
    utter.onerror = () => {
      activeUtteranceBtn = null;
      onEnd?.();
    };
    synth.speak(utter);
  };

  const initialVoices = refreshVoices();
  if (initialVoices.length > 0) {
    runSpeak(initialVoices);
    return;
  }

  let spoken = false;
  const onLoaded = () => {
    if (spoken) return;
    const loaded = refreshVoices();
    if (loaded.length > 0) {
      spoken = true;
      synth.removeEventListener?.("voiceschanged", onLoaded);
      runSpeak(loaded);
    }
  };
  synth.addEventListener?.("voiceschanged", onLoaded);
  window.setTimeout(() => {
    if (spoken) return;
    spoken = true;
    synth.removeEventListener?.("voiceschanged", onLoaded);
    runSpeak(refreshVoices());
  }, 220);
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  activeUtteranceBtn = null;
}

export { activeUtteranceBtn };
