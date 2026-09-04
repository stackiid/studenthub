import Avatar from "../common/Avatar";
import Badge from "../common/Badge";
import {
  calculateAttendancePercent,
  calculateOverallPerformance,
  calculateGPA,
  formatDate,
} from "../../utils/calculations";

export default function StudentDetails({ student }) {
  const attendance = calculateAttendancePercent(student.attendance);
  const performance = calculateOverallPerformance(student);
  const gpa = calculateGPA(student.courses);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Avatar src={student.image} name={student.name} size={56} />
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-bold text-olive-950">
            {student.name}
          </h3>
          <p className="truncate text-sm text-sand-500">{student.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          ["Student ID", student.studentId],
          ["Gender", student.gender],
          ["Program", student.program],
          ["Department", student.department],
          ["Semester", student.semester],
          ["Section", student.section],
          ["Enrolled", formatDate(student.enrollmentDate)],
          ["Status", student.academicStatus],
        ].map(([label, value]) => (
          <div key={label}>
            <p className="text-[11px] font-medium text-sand-400">{label}</p>
            <p className="mt-0.5 truncate text-sm font-semibold text-olive-900">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 border-t border-olive-100 pt-4">
        <div className="rounded-xl bg-olive-50 px-3 py-3 text-center">
          <p className="tabular font-display text-lg font-bold text-olive-900">
            {performance}%
          </p>
          <p className="text-[11px] text-sand-500">Overall</p>
        </div>
        <div className="rounded-xl bg-olive-50 px-3 py-3 text-center">
          <p className="tabular font-display text-lg font-bold text-olive-900">
            {attendance}%
          </p>
          <p className="text-[11px] text-sand-500">Attendance</p>
        </div>
        <div className="rounded-xl bg-olive-50 px-3 py-3 text-center">
          <p className="tabular font-display text-lg font-bold text-olive-900">
            {gpa.toFixed(2)}
          </p>
          <p className="text-[11px] text-sand-500">GPA</p>
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sand-400">
          Enrolled Courses
        </p>
        <div className="flex flex-col divide-y divide-olive-50 rounded-xl border border-olive-100">
          {student.courses.map((course) => (
            <div
              key={course.id}
              className="flex items-center justify-between px-3.5 py-2.5 text-sm"
            >
              <span className="truncate text-olive-800">{course.name}</span>
              <Badge
                tone={
                  course.marks >= 80
                    ? "success"
                    : course.marks >= 60
                      ? "warning"
                      : "danger"
                }
              >
                {course.marks}%
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
