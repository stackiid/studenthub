import {
  calculateAttendancePercent,
  calculateOverallPerformance,
} from "./calculations";
import { ATTENDANCE_THRESHOLDS, PERFORMANCE_THRESHOLDS } from "./constants";

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function searchStudents(students, term) {
  const query = term.trim().toLowerCase();
  if (!query) return students;

  return students.filter((student) => {
    const haystack = [
      student.name,
      student.email,
      student.program,
      student.studentId,
      `semester ${student.semester}`,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function filterStudents(students, filterId) {
  if (filterId === "all" || !filterId) return students;

  return students.filter((student) => {
    const performance = calculateOverallPerformance(student);
    const attendance = calculateAttendancePercent(student.attendance);

    switch (filterId) {
      case "high":
        return performance >= PERFORMANCE_THRESHOLDS.HIGH;
      case "low":
        return performance < PERFORMANCE_THRESHOLDS.LOW;
      case "good-attendance":
        return attendance >= ATTENDANCE_THRESHOLDS.GOOD;
      case "poor-attendance":
        return attendance < ATTENDANCE_THRESHOLDS.POOR;
      default:
        return true;
    }
  });
}

export function validateStudentForm(values) {
  const errors = {};

  if (!values.name?.trim()) errors.name = "Full name is required.";
  if (!values.email?.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.studentId?.trim()) errors.studentId = "Student ID is required.";
  if (!values.program?.trim()) errors.program = "Program is required.";
  if (!values.semester || values.semester < 1 || values.semester > 8) {
    errors.semester = "Semester must be between 1 and 8.";
  }
  if (
    values.marks === "" ||
    values.marks === undefined ||
    values.marks === null
  ) {
    errors.marks = "Overall marks are required.";
  } else if (values.marks < 0 || values.marks > 100) {
    errors.marks = "Marks must be between 0 and 100.";
  }
  if (
    values.attendancePercent === "" ||
    values.attendancePercent === undefined
  ) {
    errors.attendancePercent = "Attendance is required.";
  } else if (values.attendancePercent < 0 || values.attendancePercent > 100) {
    errors.attendancePercent = "Attendance must be between 0 and 100.";
  }

  return errors;
}
