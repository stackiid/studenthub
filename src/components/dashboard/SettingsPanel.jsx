import { useState } from "react";
import Icon from "../common/Icon";
import Button from "../common/Button";
import ConfirmDialog from "../common/ConfirmDialog";
import { useModal } from "../../hooks/useModal";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useStudentContext } from "../../context/StudentContext";
import { cn } from "../../utils/helpers";

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-7 w-[52px] shrink-0 items-center rounded-full transition-colors duration-300 ease-out",
        "shadow-[inset_0_1px_3px_rgba(29,33,22,0.18)]",
        checked
          ? "bg-gradient-to-r from-olive-600 to-olive-800"
          : "bg-olive-100",
      )}
    >
      <span
        className={cn(
          "absolute left-1 h-5 w-5 rounded-full bg-white ring-1 ring-olive-950/10 transition-transform duration-300 ease-out",
          "shadow-[0_1px_2px_rgba(29,33,22,0.3),0_2px_6px_rgba(29,33,22,0.22)]",
          checked ? "translate-x-[24px]" : "translate-x-0",
        )}
      />
    </button>
  );
}

export default function SettingsPanel() {
  const { logout, pushToast } = useStudentContext();
  const [emailAlerts, setEmailAlerts] = useLocalStorage(
    "studenthub:pref-email",
    true,
  );
  const [compactCards, setCompactCards] = useLocalStorage(
    "studenthub:pref-compact",
    false,
  );
  const [resetting, setResetting] = useState(false);
  const resetModal = useModal();

  const handleReset = () => {
    setResetting(true);
    window.localStorage.removeItem("studenthub:students");
    setResetting(false);
    pushToast("Changes saved.");
    window.location.reload();
  };

  return (
    <div className="flex max-w-2xl flex-col gap-5">
      <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card">
        <h3 className="font-display text-base font-bold text-olive-950">
          Preferences
        </h3>
        <div className="mt-4 flex flex-col divide-y divide-olive-50">
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-olive-900">
                Email notification alerts
              </p>
              <p className="text-xs text-sand-500">
                Receive a summary of new grades and deadlines.
              </p>
            </div>
            <Toggle
              checked={emailAlerts}
              onChange={setEmailAlerts}
              label="Email notification alerts"
            />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-olive-900">
                Compact metric cards
              </p>
              <p className="text-xs text-sand-500">
                Reduce padding on the overview dashboard.
              </p>
            </div>
            <Toggle
              checked={compactCards}
              onChange={setCompactCards}
              label="Compact metric cards"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card">
        <h3 className="font-display text-base font-bold text-olive-950">
          Session
        </h3>
        <p className="mt-1 text-xs text-sand-500">
          Return to the profile selector without losing any data.
        </p>
        <Button
          variant="secondary"
          icon="logout"
          className="mt-4"
          onClick={logout}
        >
          Log out
        </Button>
      </div>

      <div className="rounded-2xl border border-clay-100 bg-white p-5 shadow-card">
        <h3 className="flex items-center gap-2 font-display text-base font-bold text-clay-600">
          <Icon name="warning" size={14} />
          Danger Zone
        </h3>
        <p className="mt-1 text-xs text-sand-500">
          Reset all locally stored student data back to the original demo
          dataset.
        </p>
        <Button
          variant="dangerGhost"
          className="mt-4"
          onClick={() => resetModal.open()}
          disabled={resetting}
        >
          Reset demo data
        </Button>
      </div>

      <ConfirmDialog
        isOpen={resetModal.isOpen}
        onClose={resetModal.close}
        title="Reset all data?"
        description="This clears locally saved changes and restores the original 7 student profiles."
        confirmLabel="Reset"
        onConfirm={handleReset}
      />
    </div>
  );
}
