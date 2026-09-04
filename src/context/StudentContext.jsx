import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useStudents } from "../hooks/useStudents";
import { useLocalStorage } from "../hooks/useLocalStorage";

const StudentContext = createContext(null);

let toastId = 0;

export function StudentProvider({ children }) {
  const studentApi = useStudents();
  const [selectedStudentId, setSelectedStudentId] = useLocalStorage(
    "studenthub:selected",
    null,
  );
  const [toasts, setToasts] = useState([]);

  const pushToast = useCallback((message, tone = "success") => {
    toastId += 1;
    const id = toastId;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const selectStudent = useCallback(
    (id) => setSelectedStudentId(id),
    [setSelectedStudentId],
  );

  const logout = useCallback(
    () => setSelectedStudentId(null),
    [setSelectedStudentId],
  );

  const selectedStudent = useMemo(
    () =>
      selectedStudentId ? studentApi.getStudentById(selectedStudentId) : null,
    [selectedStudentId, studentApi],
  );

  const addStudent = useCallback(
    (values) => {
      const created = studentApi.addStudent(values);
      pushToast("Student added successfully.");
      return created;
    },
    [studentApi, pushToast],
  );

  const updateStudent = useCallback(
    (id, updates) => {
      studentApi.updateStudent(id, updates);
      pushToast("Student information updated.");
    },
    [studentApi, pushToast],
  );

  const deleteStudent = useCallback(
    (id) => {
      studentApi.deleteStudent(id);
      if (id === selectedStudentId) setSelectedStudentId(null);
      pushToast("Student deleted successfully.", "danger");
    },
    [studentApi, selectedStudentId, setSelectedStudentId, pushToast],
  );

  const value = useMemo(
    () => ({
      ...studentApi,
      addStudent,
      updateStudent,
      deleteStudent,
      selectedStudentId,
      selectedStudent,
      selectStudent,
      logout,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      studentApi,
      addStudent,
      updateStudent,
      deleteStudent,
      selectedStudentId,
      selectedStudent,
      selectStudent,
      logout,
      toasts,
      pushToast,
      dismissToast,
    ],
  );

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  );
}

export function useStudentContext() {
  const ctx = useContext(StudentContext);
  if (!ctx)
    throw new Error("useStudentContext must be used within StudentProvider");
  return ctx;
}
