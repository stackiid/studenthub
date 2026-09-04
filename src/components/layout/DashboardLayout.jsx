import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout({
  student,
  students,
  activeSection,
  onNavigate,
  searchTerm,
  onSearchChange,
  onMarkRead,
  onLogout,
  onSettings,
  onSwitchStudent,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-cream">
      <Sidebar
        activeSection={activeSection}
        onNavigate={onNavigate}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          student={student}
          students={students}
          onSwitchStudent={onSwitchStudent}
          onMobileMenuClick={() => setMobileOpen(true)}
          searchTerm={searchTerm}
          onSearchChange={onSearchChange}
          onMarkRead={onMarkRead}
          onLogout={onLogout}
          onSettings={onSettings}
        />
        <main className="flex-1 px-4 py-6 sm:px-6 md:px-8 md:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
