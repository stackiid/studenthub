import { useRef, useState } from "react";
import Icon from "../common/Icon";
import EmptyState from "../common/EmptyState";
import { useClickOutside } from "../../hooks/useClickOutside";
import { timeAgo } from "../../utils/calculations";
import { cn } from "../../utils/helpers";

const TYPE_ICONS = {
  assignment: "file",
  attendance: "calendar",
  quiz: "quiz",
  presentation: "presentation",
};

export default function NotificationsMenu({ student, onMarkRead }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false), open);

  const notifications = student?.notifications || [];
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-olive-200 bg-white text-sand-600 hover:bg-olive-50"
      >
        <Icon name="bell" />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-clay-500 text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-30 w-80 max-w-[85vw] overflow-hidden rounded-2xl border border-olive-100 bg-white shadow-modal">
          <div className="border-b border-olive-100 px-4 py-3">
            <p className="font-display text-sm font-semibold text-olive-950">
              Notifications
            </p>
          </div>
          <div className="max-h-80 overflow-y-auto scrollbar-thin">
            {notifications.length === 0 ? (
              <div className="p-4">
                <EmptyState
                  icon="bell"
                  title="No notifications"
                  description="You're all caught up for now."
                />
              </div>
            ) : (
              notifications
                .slice()
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => onMarkRead(n.id)}
                    className={cn(
                      "flex w-full items-start gap-3 border-b border-olive-50 px-4 py-3 text-left last:border-0 hover:bg-olive-50",
                      !n.read && "bg-olive-50/60",
                    )}
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-olive-100 text-olive-700">
                      <Icon name={TYPE_ICONS[n.type] || "bell"} size={13} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "text-sm",
                          n.read
                            ? "font-medium text-olive-800"
                            : "font-semibold text-olive-950",
                        )}
                      >
                        {n.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-sand-500">
                        {n.message}
                      </p>
                      <p className="mt-1 text-[11px] text-sand-400">
                        {timeAgo(n.date)}
                      </p>
                    </div>
                    {!n.read && (
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-olive-600" />
                    )}
                  </button>
                ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
