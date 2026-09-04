export const INSTITUTE_NAME = "Al-Sadiq Institute of Technology";

export const PERFORMANCE_THRESHOLDS = {
  HIGH: 80,
  LOW: 60,
};

export const ATTENDANCE_THRESHOLDS = {
  GOOD: 80,
  POOR: 70,
};

export const GRADE_SCALE = [
  { min: 90, letter: "A+", point: 4.0 },
  { min: 85, letter: "A", point: 3.7 },
  { min: 80, letter: "A-", point: 3.4 },
  { min: 75, letter: "B+", point: 3.1 },
  { min: 70, letter: "B", point: 2.8 },
  { min: 65, letter: "B-", point: 2.5 },
  { min: 60, letter: "C+", point: 2.2 },
  { min: 55, letter: "C", point: 1.9 },
  { min: 50, letter: "D", point: 1.5 },
  { min: 0, letter: "F", point: 0 },
];

export const STUDENT_FILTERS = [
  { id: "all", label: "All Students" },
  { id: "high", label: "High Performers" },
  { id: "low", label: "Low Performers" },
  { id: "good-attendance", label: "Good Attendance" },
  { id: "poor-attendance", label: "Poor Attendance" },
];

export const NAV_SECTIONS = [
  { id: "overview", label: "Overview", icon: "grid" },
  { id: "students", label: "Students", icon: "users" },
  { id: "performance", label: "Academic Performance", icon: "chart" },
  { id: "attendance", label: "Attendance", icon: "calendar" },
  { id: "assignments", label: "Assignments", icon: "file" },
  { id: "quizzes", label: "Quizzes", icon: "quiz" },
  { id: "presentations", label: "Presentations", icon: "presentation" },
  { id: "courses", label: "Courses", icon: "book" },
  { id: "activity", label: "Activity", icon: "activity" },
];

export const FOOTER_NAV = [
  { id: "settings", label: "Settings", icon: "settings" },
  { id: "help", label: "Help", icon: "help" },
];

// Shared chart palette pulled from the olive design tokens so every
// chart on the dashboard reads as part of the same visual system.
export const CHART_COLORS = {
  primary: "#586437",
  primarySoft: "#B3BD91",
  secondary: "#9C6A16",
  tertiary: "#A6461F",
  quaternary: "#454E2C",
  track: "#E8ECDC",
  grid: "#E4E1D6",
  text: "#5C5847",
};

export const CHART_PALETTE = [
  "#586437",
  "#B3BD91",
  "#9C6A16",
  "#A6461F",
  "#343B22",
];
