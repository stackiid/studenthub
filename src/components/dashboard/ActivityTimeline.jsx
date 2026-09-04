import { useEffect, useRef } from "react";
import gsap from "gsap";
import Icon from "../common/Icon";
import EmptyState from "../common/EmptyState";
import { formatDate } from "../../utils/calculations";

const TYPE_ICON = {
  assignment: "file",
  quiz: "quiz",
  attendance: "calendar",
  presentation: "presentation",
  result: "chart",
  course: "book",
};

export default function ActivityTimeline({ activity }) {
  const listRef = useRef(null);

  useEffect(() => {
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll(".timeline-item");
    gsap.fromTo(
      items,
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.4, ease: "power2.out", stagger: 0.07 },
    );
  }, [activity]);

  if (activity.length === 0) {
    return (
      <EmptyState
        icon="activity"
        title="No recent activity"
        description="Actions like submissions and grades will show up here."
      />
    );
  }

  const sorted = [...activity].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  return (
    <div
      ref={listRef}
      className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card sm:p-6"
    >
      <ol className="flex flex-col">
        {sorted.map((item, index) => (
          <li
            key={item.id}
            className="timeline-item relative flex gap-4 pb-6 last:pb-0"
          >
            {index !== sorted.length - 1 && (
              <span
                className="absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-px bg-olive-100"
                aria-hidden="true"
              />
            )}
            <div className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-olive-100 text-olive-700">
              <Icon name={TYPE_ICON[item.type] || "activity"} size={13} />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-sm font-semibold text-olive-950">
                {item.title}
              </p>
              <p className="text-xs text-sand-500">{item.description}</p>
              <p className="mt-1 text-[11px] text-sand-400">
                {formatDate(item.date)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
