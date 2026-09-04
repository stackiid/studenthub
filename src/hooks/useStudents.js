import { useCallback, useMemo } from "react";
import { initialStudents } from "../data/students";
import { useLocalStorage } from "./useLocalStorage";
import { INSTITUTE_NAME } from "../utils/constants";

function isValidRoster(data) {
  return (
    Array.isArray(data) &&
    data.every(
      (s) => s && typeof s.id === "string" && typeof s.name === "string",
    )
  );
}

function buildAttendanceFromPercent(percent) {
  const total = 60;
  const present = Math.max(
    0,
    Math.min(total, Math.round((percent / 100) * total)),
  );
  return { present, absent: total - present, late: 0, excused: 0 };
}

function buildStudentFromForm(values) {
  const today = new Date().toISOString().slice(0, 10);
  const marks = Number(values.marks);
  const quiz =
    values.quiz === "" || values.quiz === undefined
      ? marks
      : Number(values.quiz);
  const assignment =
    values.assignment === "" || values.assignment === undefined
      ? marks
      : Number(values.assignment);
  const presentation =
    values.presentation === "" || values.presentation === undefined
      ? marks
      : Number(values.presentation);

  return {
    id: `stu-${Date.now()}`,
    studentId: values.studentId.trim(),
    name: values.name.trim(),
    email: values.email.trim(),
    gender: values.gender || "Not specified",
    image: "",
    institute: INSTITUTE_NAME,
    department: values.department?.trim() || "Computer Science",
    program: values.program.trim(),
    semester: Number(values.semester),
    section: values.section?.trim() || "A",
    enrollmentDate: today,
    academicStatus: "Active",
    completedCredits: 0,
    totalCreditsRequired: 130,
    attendance: buildAttendanceFromPercent(Number(values.attendancePercent)),
    courses: [
      {
        id: "c1",
        name: values.course?.trim() || "General Studies",
        code: "GEN-101",
        instructor: "Staff",
        creditHours: 3,
        marks,
        attendance: Number(values.attendancePercent),
      },
    ],
    quizzes: [
      {
        id: "q1",
        title: "Quiz 01",
        course: values.course?.trim() || "General Studies",
        score: quiz,
        maxScore: 100,
        date: today,
      },
    ],
    assignments: [
      {
        id: "a1",
        title: "Assignment 01",
        course: values.course?.trim() || "General Studies",
        dueDate: today,
        status: "Graded",
        marks: assignment,
        maxMarks: 100,
        grade: null,
      },
    ],
    presentations: [
      {
        id: "p1",
        title: "Presentation 01",
        course: values.course?.trim() || "General Studies",
        date: today,
        communicationScore: presentation,
        technicalScore: presentation,
        presentationScore: presentation,
        feedback: "No feedback recorded yet.",
      },
    ],
    activity: [
      {
        id: "ac1",
        type: "course",
        title: "Profile created",
        description: "Added to StudentHub",
        date: today,
      },
    ],
    notifications: [],
  };
}

export function useStudents() {
  const [students, setStudents] = useLocalStorage(
    "studenthub:students",
    isValidRoster(initialStudents) ? initialStudents : [],
  );

  const roster = isValidRoster(students) ? students : initialStudents;

  const addStudent = useCallback(
    (formValues) => {
      const newStudent = buildStudentFromForm(formValues);
      setStudents((prev) => [
        ...(isValidRoster(prev) ? prev : initialStudents),
        newStudent,
      ]);
      return newStudent;
    },
    [setStudents],
  );

  const updateStudent = useCallback(
    (id, updates) => {
      setStudents((prev) =>
        (isValidRoster(prev) ? prev : initialStudents).map((student) =>
          student.id === id ? { ...student, ...updates } : student,
        ),
      );
    },
    [setStudents],
  );

  const deleteStudent = useCallback(
    (id) => {
      setStudents((prev) =>
        (isValidRoster(prev) ? prev : initialStudents).filter(
          (student) => student.id !== id,
        ),
      );
    },
    [setStudents],
  );

  const markNotificationRead = useCallback(
    (studentId, notificationId) => {
      setStudents((prev) =>
        (isValidRoster(prev) ? prev : initialStudents).map((student) => {
          if (student.id !== studentId) return student;
          return {
            ...student,
            notifications: student.notifications.map((n) =>
              n.id === notificationId ? { ...n, read: true } : n,
            ),
          };
        }),
      );
    },
    [setStudents],
  );

  const getStudentById = useCallback(
    (id) => roster.find((s) => s.id === id) || null,
    [roster],
  );

  return useMemo(
    () => ({
      students: roster,
      addStudent,
      updateStudent,
      deleteStudent,
      markNotificationRead,
      getStudentById,
    }),
    [
      roster,
      addStudent,
      updateStudent,
      deleteStudent,
      markNotificationRead,
      getStudentById,
    ],
  );
}
