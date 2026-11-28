import { useState } from "react";
import { Volume2, Square } from "lucide-react";
import { speakEnglish, stopSpeaking } from "../utils/tenseEngine";

interface SpeakButtonProps {
  text: string;
  label?: string;
  size?: "sm" | "md";
  dark?: boolean;
}

export function SpeakButton({
  text,
  label = "Nghe",
  size = "sm",
  dark = false,
}: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  const handleToggle = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    speakEnglish(
      text,
      () => setSpeaking(true),
      () => setSpeaking(false)
    );
  };

  const baseStyle = dark
    ? speaking
      ? "border-white bg-white text-[#0F233C]"
      : "border-white/25 bg-white/10 text-white hover:bg-white/20"
    : speaking
    ? "border-[#0B4EA2] bg-[#0B4EA2] text-white"
    : "border-slate-200 bg-white text-[#0B4EA2] hover:border-[#0B4EA2]/40 hover:bg-slate-50";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={speaking ? `Dừng đọc ${text}` : `Nghe đọc ${text}`}
      className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4EA2] ${
        size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
      } ${baseStyle}`}
    >
      {speaking ? (
        <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
      ) : (
        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{speaking ? "Dừng" : label}</span>
    </button>
  );
}
