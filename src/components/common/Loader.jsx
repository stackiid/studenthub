import Icon from "./Icon";

export function Spinner({ className = "" }) {
  return (
    <Icon
      name="spinner"
      className={`animate-spin text-olive-600 ${className}`}
    />
  );
}

export function Skeleton({ className = "" }) {
  return (
    <div className={`animate-pulse rounded-xl bg-olive-100 ${className}`} />
  );
}
