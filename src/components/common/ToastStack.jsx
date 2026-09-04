import { createPortal } from "react-dom";
import Icon from "./Icon";
import { useStudentContext } from "../../context/StudentContext";
import { cn } from "../../utils/helpers";

const TONES = {
  success: { icon: "success", classes: "bg-olive-800 text-cream" },
  danger: { icon: "warning", classes: "bg-clay-600 text-white" },
};

export default function ToastStack() {
  const { toasts, dismissToast } = useStudentContext();

  return createPortal(
    <div className="fixed bottom-5 right-5 z-[60] flex w-[min(320px,90vw)] flex-col gap-2">
      {toasts.map((toast) => {
        const tone = TONES[toast.tone] || TONES.success;
        return (
          <div
            key={toast.id}
            role="status"
            className={cn(
              "flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium shadow-modal animate-toast-in",
              tone.classes,
            )}
          >
            <Icon name={tone.icon} />
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-cream/70 hover:text-cream"
            >
              <Icon name="close" size={12} />
            </button>
          </div>
        );
      })}
    </div>,
    document.body,
  );
}
