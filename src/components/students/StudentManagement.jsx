import { useMemo, useState } from "react";
import StudentTable from "./StudentTable";
import StudentForm from "./StudentForm";
import StudentDetails from "./StudentDetails";
import SearchBar from "../common/SearchBar";
import Select from "../common/Select";
import Button from "../common/Button";
import Modal from "../common/Modal";
import ConfirmDialog from "../common/ConfirmDialog";
import { useModal } from "../../hooks/useModal";
import { useDebounce } from "../../hooks/useDebounce";
import { searchStudents, filterStudents, cn } from "../../utils/helpers";
import { STUDENT_FILTERS } from "../../utils/constants";
import { useStudentContext } from "../../context/StudentContext";

export default function StudentManagement() {
  const { students, addStudent, updateStudent, deleteStudent } =
    useStudentContext();
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [semesterFilter, setSemesterFilter] = useState("all");
  const debouncedQuery = useDebounce(query, 200);

  const viewModal = useModal();
  const editModal = useModal();
  const addModal = useModal();
  const deleteModal = useModal();

  const filtered = useMemo(() => {
    let result = searchStudents(students, debouncedQuery);
    result = filterStudents(result, activeFilter);
    if (semesterFilter !== "all") {
      result = result.filter((s) => String(s.semester) === semesterFilter);
    }
    return result;
  }, [students, debouncedQuery, activeFilter, semesterFilter]);

  const semesters = useMemo(
    () => [...new Set(students.map((s) => s.semester))].sort((a, b) => a - b),
    [students],
  );

  const semesterOptions = useMemo(
    () => [
      { value: "all", label: "All Semesters" },
      ...semesters.map((sem) => ({
        value: String(sem),
        label: `Semester ${sem}`,
      })),
    ],
    [semesters],
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search students..."
          className="sm:max-w-xs"
        />
        <Button icon="add" onClick={() => addModal.open()}>
          Add Student
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {STUDENT_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => setActiveFilter(filter.id)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
              activeFilter === filter.id
                ? "border-olive-800 bg-olive-800 text-cream"
                : "border-olive-200 bg-white text-sand-600 hover:border-olive-400",
            )}
          >
            {filter.label}
          </button>
        ))}
        <Select
          value={semesterFilter}
          onChange={setSemesterFilter}
          options={semesterOptions}
          pill
          className="w-40"
        />
      </div>

      <StudentTable
        students={filtered}
        onView={(student) => viewModal.open(student)}
        onEdit={(student) => editModal.open(student)}
        onDelete={(student) => deleteModal.open(student)}
      />

      <Modal
        isOpen={viewModal.isOpen}
        onClose={viewModal.close}
        title="Student Profile"
        size="md"
      >
        {viewModal.payload && <StudentDetails student={viewModal.payload} />}
      </Modal>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Add Student"
        size="lg"
      >
        <StudentForm
          mode="add"
          onCancel={addModal.close}
          onSubmit={(values) => {
            addStudent(values);
            addModal.close();
          }}
        />
      </Modal>

      <Modal
        isOpen={editModal.isOpen}
        onClose={editModal.close}
        title="Edit Student"
        size="lg"
      >
        {editModal.payload && (
          <StudentForm
            mode="edit"
            initialValues={editModal.payload}
            onCancel={editModal.close}
            onSubmit={(values) => {
              updateStudent(editModal.payload.id, {
                ...values,
                semester: Number(values.semester),
              });
              editModal.close();
            }}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.close}
        title="Delete Student?"
        description={`Are you sure you want to remove ${deleteModal.payload?.name || "this student"}? This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={() =>
          deleteModal.payload && deleteStudent(deleteModal.payload.id)
        }
      />
    </div>
  );
}
