import { useRef, useState } from "react";
import Icon from "../common/Icon";
import Avatar from "../common/Avatar";
import { useClickOutside } from "../../hooks/useClickOutside";

export default function ProfileMenu({ student, onLogout, onSettings }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false), open);

  if (!student) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-olive-200 bg-white py-1 pl-1 pr-2.5 hover:bg-olive-50"
      >
        <Avatar src={student.image} name={student.name} size={32} />
        <Icon name="chevronDown" size={11} className="text-sand-500" />
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-30 w-56 overflow-hidden rounded-2xl border border-olive-100 bg-white shadow-modal">
          <div className="flex items-center gap-3 border-b border-olive-100 px-4 py-3">
            <Avatar src={student.image} name={student.name} size={38} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-olive-950">
                {student.name}
              </p>
              <p className="truncate text-xs text-sand-500">{student.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onSettings();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-olive-800 hover:bg-olive-50"
          >
            <Icon name="settings" className="text-sand-500" />
            Settings
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-clay-600 hover:bg-clay-100"
          >
            <Icon name="logout" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
