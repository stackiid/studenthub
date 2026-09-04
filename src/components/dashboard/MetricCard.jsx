import Icon from "../common/Icon";
import { cn } from "../../utils/helpers";

export default function MetricCard({
  icon,
  label,
  value,
  support,
  trend,
  className = "",
}) {
  return (
    <div
      className={cn(
        "metric-card group rounded-2xl border border-olive-100 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-olive-100 text-olive-700 transition-colors group-hover:bg-olive-800 group-hover:text-cream">
          <Icon name={icon} size={16} />
        </div>
        {trend && (
          <span
            className={cn(
              "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
              trend.direction === "up"
                ? "bg-olive-100 text-olive-700"
                : "bg-clay-100 text-clay-600",
            )}
          >
            <Icon name={trend.direction === "up" ? "up" : "down"} size={10} />
            {trend.value}
          </span>
        )}
      </div>
      <p className="mt-4 text-sm font-medium text-sand-500">{label}</p>
      <p className="tabular mt-1 font-display text-2xl font-bold text-olive-950">
        {value}
      </p>
      {support && <p className="mt-1 text-xs text-sand-400">{support}</p>}
    </div>
  );
}
