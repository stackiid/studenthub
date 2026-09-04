import Icon from "./Icon";

export default function EmptyState({
  icon = "file",
  title,
  description,
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-olive-200 bg-olive-50/50 px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-olive-500 shadow-card">
        <Icon name={icon} size={20} />
      </div>
      <div>
        <p className="font-display text-sm font-semibold text-olive-900">
          {title}
        </p>
        {description && (
          <p className="mt-1 max-w-sm text-sm text-sand-500">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
