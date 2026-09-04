import {
  ATTENDANCE_THRESHOLDS,
  GRADE_SCALE,
  PERFORMANCE_THRESHOLDS,
} from "./constants";

export function getGrade(percent) {
  const tier = GRADE_SCALE.find((row) => percent >= row.min);
  return tier ? tier.letter : "F";
}

export function getGradePoint(percent) {
  const tier = GRADE_SCALE.find((row) => percent >= row.min);
  return tier ? tier.point : 0;
}

export function calculateAttendancePercent(attendance) {
  if (!attendance) return 0;
  const { present = 0, absent = 0, late = 0, excused = 0 } = attendance;
  const total = present + absent + late + excused;
  if (total === 0) return 0;
  return Math.round((present / total) * 1000) / 10;
}

export function getAttendanceStatus(percent) {
  if (percent >= ATTENDANCE_THRESHOLDS.GOOD) return "Good";
  if (percent >= ATTENDANCE_THRESHOLDS.POOR) return "Fair";
  return "Needs Attention";
}

export function calculateCourseAverage(courses = []) {
  const totalCredits = courses.reduce((sum, c) => sum + c.creditHours, 0);
  if (totalCredits === 0) return 0;
  const weighted = courses.reduce((sum, c) => sum + c.marks * c.creditHours, 0);
  return Math.round((weighted / totalCredits) * 10) / 10;
}

export function calculateGPA(courses = []) {
  const totalCredits = courses.reduce((sum, c) => sum + c.creditHours, 0);
  if (totalCredits === 0) return 0;
  const weighted = courses.reduce(
    (sum, c) => sum + getGradePoint(c.marks) * c.creditHours,
    0,
  );
  return Math.round((weighted / totalCredits) * 100) / 100;
}

export function calculateQuizAverage(quizzes = []) {
  if (quizzes.length === 0) return 0;
  const percentages = quizzes.map((q) => (q.score / q.maxScore) * 100);
  return (
    Math.round((percentages.reduce((a, b) => a + b, 0) / quizzes.length) * 10) /
    10
  );
}

export function calculateAssignmentAverage(assignments = []) {
  const graded = assignments.filter(
    (a) => a.marks !== null && a.marks !== undefined,
  );
  if (graded.length === 0) return 0;
  const percentages = graded.map((a) => (a.marks / a.maxMarks) * 100);
  return (
    Math.round((percentages.reduce((a, b) => a + b, 0) / graded.length) * 10) /
    10
  );
}

export function calculatePresentationAverage(presentations = []) {
  if (presentations.length === 0) return 0;
  const scores = presentations.map(
    (p) => (p.communicationScore + p.technicalScore + p.presentationScore) / 3,
  );
  return (
    Math.round(
      (scores.reduce((a, b) => a + b, 0) / presentations.length) * 10,
    ) / 10
  );
}

export function calculateOverallPerformance(student) {
  const courseAvg = calculateCourseAverage(student.courses);
  const quizAvg = calculateQuizAverage(student.quizzes);
  const assignmentAvg = calculateAssignmentAverage(student.assignments);
  const presentationAvg = calculatePresentationAverage(student.presentations);

  const weighted =
    courseAvg * 0.55 +
    quizAvg * 0.15 +
    assignmentAvg * 0.2 +
    presentationAvg * 0.1;
  return Math.round(weighted * 10) / 10;
}

export function getPerformanceTier(percent) {
  if (percent >= PERFORMANCE_THRESHOLDS.HIGH) return "High Performer";
  if (percent < PERFORMANCE_THRESHOLDS.LOW) return "Needs Improvement";
  return "Average Performer";
}

export function getPendingWork(student) {
  const pendingAssignments = student.assignments.filter(
    (a) => a.status === "Pending" || a.status === "Late",
  ).length;
  return pendingAssignments;
}

export function getBestAndWeakestCourse(courses = []) {
  if (courses.length === 0) return { best: null, weakest: null };
  const sorted = [...courses].sort((a, b) => b.marks - a.marks);
  return { best: sorted[0], weakest: sorted[sorted.length - 1] };
}

export function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function formatDate(dateStr, options) {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString(
    "en-US",
    options || { month: "short", day: "numeric", year: "numeric" },
  );
}

export function timeAgo(dateStr) {
  const date = new Date(dateStr);
  const diffMs = Date.now() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks < 5) return `${diffWeeks} week${diffWeeks > 1 ? "s" : ""} ago`;
  return formatDate(dateStr);
}
