import { useState } from "react";
import { getInitials } from "../../utils/calculations";
import { cn } from "../../utils/helpers";

const PALETTE = ["bg-olive-700", "bg-sand-700", "bg-olive-600", "bg-amber-600"];

function paletteFor(name) {
  const sum = name.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return PALETTE[sum % PALETTE.length];
}

export default function Avatar({ src, name, size = 44, className = "" }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-full font-semibold text-cream shrink-0",
          paletteFor(name || "S"),
          className,
        )}
        style={{ width: size, height: size, fontSize: size * 0.36 }}
        aria-label={name}
        role="img"
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={cn("rounded-full object-cover shrink-0", className)}
      style={{ width: size, height: size }}
    />
  );
}
