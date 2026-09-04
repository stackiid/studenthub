import { useRef } from "react";
import Icon from "../common/Icon";
import SearchBar from "../common/SearchBar";
import Avatar from "../common/Avatar";
import NotificationsMenu from "./NotificationsMenu";
import ProfileMenu from "./ProfileMenu";
import { useClickOutside } from "../../hooks/useClickOutside";
import { searchStudents } from "../../utils/helpers";

export default function Header({
  student,
  onMobileMenuClick,
  searchTerm,
  onSearchChange,
  onMarkRead,
  onLogout,
  onSettings,
  students,
  onSwitchStudent,
}) {
  const searchRef = useRef(null);
  useClickOutside(searchRef, () => onSearchChange(""), Boolean(searchTerm));

  const matches = searchTerm
    ? searchStudents(students, searchTerm).filter((s) => s.id !== student.id)
    : [];

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-olive-100 bg-cream/90 px-4 py-3.5 backdrop-blur md:px-8">
      <button
        type="button"
        onClick={onMobileMenuClick}
        aria-label="Open navigation menu"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-olive-200 bg-white text-olive-800 md:hidden"
      >
        <Icon name="menu" />
      </button>

      <div className="hidden min-w-0 flex-1 sm:block">
        <h1 className="truncate font-display text-lg font-bold text-olive-950 sm:text-xl">
          Hello, {student.name.split(" ")[0]}
        </h1>
        <p className="truncate text-xs text-sand-500 sm:text-sm">
          Semester {student.semester} &middot; {student.program}
        </p>
      </div>

      <div ref={searchRef} className="relative hidden max-w-xs flex-1 md:block">
        <SearchBar
          value={searchTerm}
          onChange={onSearchChange}
          placeholder="Switch to another student..."
        />
        {matches.length > 0 && (
          <div className="absolute left-0 right-0 top-12 z-30 overflow-hidden rounded-2xl border border-olive-100 bg-white shadow-modal">
            {matches.slice(0, 5).map((match) => (
              <button
                key={match.id}
                type="button"
                onClick={() => {
                  onSwitchStudent(match.id);
                  onSearchChange("");
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left hover:bg-olive-50"
              >
                <Avatar src={match.image} name={match.name} size={28} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-olive-900">
                    {match.name}
                  </p>
                  <p className="truncate text-xs text-sand-500">
                    Semester {match.semester} &middot; {match.program}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2.5 sm:ml-0">
        <NotificationsMenu student={student} onMarkRead={onMarkRead} />
        <ProfileMenu
          student={student}
          onLogout={onLogout}
          onSettings={onSettings}
        />
      </div>
    </header>
  );
}
