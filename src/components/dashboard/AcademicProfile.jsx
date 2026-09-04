import Avatar from "../common/Avatar";
import Icon from "../common/Icon";
import Badge from "../common/Badge";
import { formatDate } from "../../utils/calculations";

const FIELDS = [
  { key: "studentId", label: "Student ID", icon: "id" },
  { key: "gender", label: "Gender", icon: "profile" },
  { key: "institute", label: "Institute", icon: "building" },
  { key: "department", label: "Department", icon: "layers" },
  { key: "program", label: "Program", icon: "book" },
  { key: "section", label: "Section", icon: "layers" },
];

export default function AcademicProfile({ student }) {
  return (
    <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card sm:p-6">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Avatar
          src={student.image}
          name={student.name}
          size={64}
          className="ring-4 ring-olive-50"
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-lg font-bold text-olive-950">
            {student.name}
          </h3>
          <p className="flex items-center gap-1.5 truncate text-sm text-sand-500">
            <Icon name="email" size={12} />
            {student.email}
          </p>
        </div>
        <Badge tone="success">{student.academicStatus}</Badge>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-olive-50 pt-5 sm:grid-cols-3">
        {FIELDS.map((field) => (
          <div key={field.key}>
            <p className="flex items-center gap-1.5 text-xs font-medium text-sand-400">
              <Icon name={field.icon} size={11} />
              {field.label}
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-olive-900">
              {student[field.key]}
            </p>
          </div>
        ))}
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-sand-400">
            <Icon name="calendar" size={11} />
            Enrolled
          </p>
          <p className="mt-1 text-sm font-semibold text-olive-900">
            {formatDate(student.enrollmentDate)}
          </p>
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-sand-400">
            <Icon name="award" size={11} />
            Semester
          </p>
          <p className="mt-1 text-sm font-semibold text-olive-900">
            Semester {student.semester}
          </p>
        </div>
      </div>
    </div>
  );
}
