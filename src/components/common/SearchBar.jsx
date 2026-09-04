import Icon from "./Icon";
import { cn } from "../../utils/helpers";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search anything...",
  className = "",
}) {
  return (
    <label
      className={cn(
        "flex items-center gap-2.5 rounded-full border border-olive-200 bg-white px-4 py-2.5",
        "transition-colors focus-within:border-olive-500 focus-within:ring-2 focus-within:ring-olive-100",
        className,
      )}
    >
      <Icon name="search" className="text-sand-500" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full bg-transparent text-sm text-olive-900 placeholder:text-sand-500 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="text-sand-400 hover:text-olive-700"
        >
          <Icon name="close" size={13} />
        </button>
      )}
    </label>
  );
}
