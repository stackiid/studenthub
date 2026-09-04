import Icon from "../common/Icon";
import { NAV_SECTIONS, FOOTER_NAV } from "../../utils/constants";
import { cn } from "../../utils/helpers";

function NavItem({ item, isActive, onClick, forceLabel }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      title={!forceLabel ? item.label : undefined}
      className={cn(
        "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
        !forceLabel && "md:justify-center md:px-0 lg:justify-start lg:px-3",
        isActive
          ? "bg-olive-800 text-cream"
          : "text-sand-700 hover:bg-olive-100 hover:text-olive-900",
      )}
    >
      <Icon
        name={item.icon}
        className={cn(
          "shrink-0",
          isActive ? "text-cream" : "text-sand-500 group-hover:text-olive-700",
        )}
      />
      <span className={cn("truncate", !forceLabel && "md:hidden lg:inline")}>
        {item.label}
      </span>
    </button>
  );
}

export default function Sidebar({
  activeSection,
  onNavigate,
  mobileOpen,
  onMobileClose,
}) {
  const handleNavigate = (id) => {
    onNavigate(id);
    onMobileClose?.();
  };

  const railContent = (forceLabel) => (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          "flex items-center gap-2.5 px-4 pb-6 pt-1",
          !forceLabel && "md:justify-center md:px-0 lg:justify-start lg:px-4",
        )}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-olive-800 text-cream">
          <Icon name="logo" size={18} />
        </div>
        <div
          className={cn("leading-tight", !forceLabel && "md:hidden lg:block")}
        >
          <p className="font-display text-[15px] font-bold text-olive-950">
            StudentHub
          </p>
          <p className="text-[11px] text-sand-500">Academic Analytics</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto scrollbar-thin px-2">
        {NAV_SECTIONS.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            forceLabel={forceLabel}
            isActive={activeSection === item.id}
            onClick={() => handleNavigate(item.id)}
          />
        ))}
      </nav>

      <div className="flex flex-col gap-1 border-t border-olive-100 px-2 pt-3">
        {FOOTER_NAV.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            forceLabel={forceLabel}
            isActive={activeSection === item.id}
            onClick={() => handleNavigate(item.id)}
          />
        ))}
      </div>
    </div>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-[76px] shrink-0 border-r border-olive-100 bg-white py-4 md:flex lg:w-64">
        {railContent(false)}
      </aside>

      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          onClick={onMobileClose}
          className={cn(
            "absolute inset-0 bg-olive-950/50 transition-opacity duration-200",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <aside
          className={cn(
            "absolute left-0 top-0 h-full w-72 max-w-[80vw] bg-white py-4 shadow-modal transition-transform duration-300 ease-out",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          {railContent(true)}
        </aside>
      </div>
    </>
  );
}
