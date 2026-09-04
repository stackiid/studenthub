import { useRef, useState } from "react";
import Icon from "./Icon";
import { useClickOutside } from "../../hooks/useClickOutside";
import { cn } from "../../utils/helpers";

/**
 * Custom-styled dropdown used in place of native <select> elements.
 * options: [{ value, label }]
 */
export default function Select({
  value,
  onChange,
  options,
  placeholder = "Select...",
  className = "",
  pill = false,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false), open);

  const selected = options.find((o) => String(o.value) === String(value));

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          "flex w-full items-center justify-between gap-2 border bg-white text-left text-sm font-medium text-olive-900",
          "transition-all duration-150 hover:border-olive-400",
          "focus:outline-none focus:ring-2 focus:ring-olive-200",
          open ? "border-olive-500 ring-2 ring-olive-100" : "border-olive-200",
          pill
            ? "rounded-full px-3.5 py-1.5 text-xs font-semibold"
            : "rounded-xl px-3.5 py-2.5",
        )}
      >
        <span
          className={cn("truncate", !selected && "text-sand-400 font-normal")}
        >
          {selected ? selected.label : placeholder}
        </span>
        <Icon
          name="chevronDown"
          size={11}
          className={cn(
            "shrink-0 text-sand-500 transition-transform duration-200",
            open && "rotate-180 text-olive-600",
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-[calc(100%+6px)] z-30 max-h-64 w-full min-w-[10rem] origin-top animate-dropdown-in overflow-y-auto scrollbar-thin rounded-2xl border border-olive-100 bg-white p-1.5 shadow-modal"
        >
          {options.map((option) => {
            const isSelected = String(option.value) === String(value);
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors",
                  isSelected
                    ? "bg-olive-100 font-semibold text-olive-900"
                    : "font-medium text-sand-600 hover:bg-olive-50 hover:text-olive-800",
                )}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && (
                  <Icon
                    name="check"
                    size={11}
                    className="shrink-0 text-olive-700"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
