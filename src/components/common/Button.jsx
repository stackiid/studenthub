import { cn } from "../../utils/helpers";
import Icon from "./Icon";

const VARIANTS = {
  primary:
    "bg-olive-800 text-cream hover:bg-olive-900 active:bg-olive-950 shadow-card",
  secondary:
    "bg-white text-olive-800 border border-olive-200 hover:bg-olive-50 active:bg-olive-100",
  ghost: "text-olive-700 hover:bg-olive-100 active:bg-olive-200",
  danger: "bg-clay-500 text-white hover:bg-clay-600 active:bg-clay-600",
  dangerGhost: "text-clay-600 hover:bg-clay-100 active:bg-clay-100",
};

const SIZES = {
  sm: "text-sm px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2.5 gap-2",
  lg: "text-base px-5 py-3 gap-2",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  className = "",
  type = "button",
  ...rest
}) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-150",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      {children}
      {iconRight && <Icon name={iconRight} />}
    </button>
  );
}
