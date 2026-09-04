import { cn } from "../../utils/helpers";

const TONES = {
  success: "bg-olive-100 text-olive-800",
  warning: "bg-amber-100 text-amber-600",
  danger: "bg-clay-100 text-clay-600",
  info: "bg-sand-100 text-sand-700",
  neutral: "bg-stone-100 text-sand-700",
};

export default function Badge({ children, tone = "neutral", className = "" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        TONES[tone] || TONES.neutral,
        className,
      )}
    >
      {children}
    </span>
  );
}
