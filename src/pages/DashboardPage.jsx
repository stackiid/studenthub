import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import DashboardLayout from "../components/layout/DashboardLayout";
import Overview from "../components/dashboard/Overview";
import AcademicProfile from "../components/dashboard/AcademicProfile";
import AttendanceCard from "../components/dashboard/AttendanceCard";
import PerformanceCard from "../components/dashboard/PerformanceCard";
import CoursePerformance from "../components/dashboard/CoursePerformance";
import QuizAnalytics from "../components/dashboard/QuizAnalytics";
import AssignmentAnalytics from "../components/dashboard/AssignmentAnalytics";
import PresentationAnalytics from "../components/dashboard/PresentationAnalytics";
import ActivityTimeline from "../components/dashboard/ActivityTimeline";
import SettingsPanel from "../components/dashboard/SettingsPanel";
import HelpPanel from "../components/dashboard/HelpPanel";
import StudentManagement from "../components/students/StudentManagement";
import { useStudentContext } from "../context/StudentContext";
import { NAV_SECTIONS, FOOTER_NAV } from "../utils/constants";

const SECTION_META = Object.fromEntries(
  [...NAV_SECTIONS, ...FOOTER_NAV].map((s) => [s.id, s]),
);

export default function DashboardPage() {
  const {
    students,
    selectedStudent,
    selectStudent,
    logout,
    markNotificationRead,
  } = useStudentContext();
  const [activeSection, setActiveSection] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const contentRef = useRef(null);

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
    );
  }, [activeSection]);

  if (!selectedStudent) return null;

  const student = selectedStudent;

  const renderSection = () => {
    switch (activeSection) {
      case "students":
        return <StudentManagement />;
      case "performance":
        return <PerformanceCard student={student} />;
      case "attendance":
        return <AttendanceCard student={student} />;
      case "assignments":
        return <AssignmentAnalytics assignments={student.assignments} />;
      case "quizzes":
        return <QuizAnalytics quizzes={student.quizzes} />;
      case "presentations":
        return <PresentationAnalytics presentations={student.presentations} />;
      case "courses":
        return (
          <div className="flex flex-col gap-5">
            <AcademicProfile student={student} />
            <CoursePerformance courses={student.courses} />
          </div>
        );
      case "activity":
        return <ActivityTimeline activity={student.activity} />;
      case "settings":
        return <SettingsPanel />;
      case "help":
        return <HelpPanel />;
      case "overview":
      default:
        return (
          <div className="flex flex-col gap-6">
            <AcademicProfile student={student} />
            <Overview student={student} onNavigate={setActiveSection} />
          </div>
        );
    }
  };

  return (
    <DashboardLayout
      student={student}
      students={students}
      activeSection={activeSection}
      onNavigate={setActiveSection}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      onSwitchStudent={selectStudent}
      onMarkRead={(notificationId) =>
        markNotificationRead(student.id, notificationId)
      }
      onLogout={logout}
      onSettings={() => setActiveSection("settings")}
    >
      <div className="mb-5">
        <h2 className="font-display text-xl font-bold text-olive-950">
          {SECTION_META[activeSection]?.label}
        </h2>
      </div>
      <div ref={contentRef}>{renderSection()}</div>
    </DashboardLayout>
  );
}
