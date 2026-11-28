import { Fragment } from "react";

/**
 * Renders inline **bold** segments safely as <strong> elements
 * so emphasis inside lowercase Vietnamese sentences uses bold weight
 * instead of mixed ALL-CAPS words.
 */
export function HighlightText({
  text,
  boldClassName = "font-bold text-[#0F233C]",
}: {
  text: string;
  boldClassName?: string;
}) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={idx} className={boldClassName}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
