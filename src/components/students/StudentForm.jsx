import { useState } from "react";
import Button from "../common/Button";
import Select from "../common/Select";
import { validateStudentForm } from "../../utils/helpers";

const GENDER_OPTIONS = [
  { value: "Female", label: "Female" },
  { value: "Male", label: "Male" },
];

const EMPTY_VALUES = {
  name: "",
  email: "",
  gender: "Female",
  studentId: "",
  program: "BS Computer Science",
  department: "Computer Science",
  semester: 1,
  section: "A",
  course: "",
  marks: "",
  attendancePercent: "",
  quiz: "",
  assignment: "",
  presentation: "",
};

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-olive-800">{label}</span>
      {children}
      {error && <span className="text-xs text-clay-600">{error}</span>}
    </label>
  );
}

const inputClass =
  "rounded-xl border border-olive-200 bg-white px-3.5 py-2.5 text-sm text-olive-900 placeholder:text-sand-400 focus:border-olive-500 focus:outline-none focus:ring-2 focus:ring-olive-100";

export default function StudentForm({
  mode = "add",
  initialValues,
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState({ ...EMPTY_VALUES, ...initialValues });
  const [errors, setErrors] = useState({});

  const update = (key) => (e) =>
    setValues((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStudentForm(
      mode === "add" ? values : { ...values, marks: 0, attendancePercent: 0 },
    );
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name}>
          <input
            className={inputClass}
            value={values.name}
            onChange={update("name")}
            placeholder="e.g. Sara Malik"
          />
        </Field>
        <Field label="Email" error={errors.email}>
          <input
            className={inputClass}
            type="email"
            value={values.email}
            onChange={update("email")}
            placeholder="name@students.asit.edu"
          />
        </Field>
        <Field label="Gender">
          <Select
            value={values.gender}
            onChange={(v) => setValues((prev) => ({ ...prev, gender: v }))}
            options={GENDER_OPTIONS}
          />
        </Field>
        <Field label="Student ID" error={errors.studentId}>
          <input
            className={inputClass}
            value={values.studentId}
            onChange={update("studentId")}
            placeholder="ASIT-26-CS-000"
          />
        </Field>
        <Field label="Program" error={errors.program}>
          <input
            className={inputClass}
            value={values.program}
            onChange={update("program")}
          />
        </Field>
        <Field label="Department">
          <input
            className={inputClass}
            value={values.department}
            onChange={update("department")}
          />
        </Field>
        <Field label="Semester" error={errors.semester}>
          <input
            className={inputClass}
            type="number"
            min={1}
            max={8}
            value={values.semester}
            onChange={update("semester")}
          />
        </Field>
        <Field label="Section">
          <input
            className={inputClass}
            value={values.section}
            onChange={update("section")}
          />
        </Field>
      </div>

      {mode === "add" && (
        <>
          <div className="border-t border-olive-100 pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-sand-400">
              Initial Academic Record
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Primary Course">
                <input
                  className={inputClass}
                  value={values.course}
                  onChange={update("course")}
                  placeholder="e.g. Programming Fundamentals"
                />
              </Field>
              <Field label="Overall Marks (%)" error={errors.marks}>
                <input
                  className={inputClass}
                  type="number"
                  min={0}
                  max={100}
                  value={values.marks}
                  onChange={update("marks")}
                />
              </Field>
              <Field label="Attendance (%)" error={errors.attendancePercent}>
                <input
                  className={inputClass}
                  type="number"
                  min={0}
                  max={100}
                  value={values.attendancePercent}
                  onChange={update("attendancePercent")}
                />
              </Field>
              <Field label="Quiz Score (%)">
                <input
                  className={inputClass}
                  type="number"
                  min={0}
                  max={100}
                  value={values.quiz}
                  onChange={update("quiz")}
                />
              </Field>
              <Field label="Assignment Score (%)">
                <input
                  className={inputClass}
                  type="number"
                  min={0}
                  max={100}
                  value={values.assignment}
                  onChange={update("assignment")}
                />
              </Field>
              <Field label="Presentation Score (%)">
                <input
                  className={inputClass}
                  type="number"
                  min={0}
                  max={100}
                  value={values.presentation}
                  onChange={update("presentation")}
                />
              </Field>
            </div>
          </div>
        </>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {mode === "add" ? "Add Student" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
