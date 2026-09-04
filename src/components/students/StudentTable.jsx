import Avatar from "../common/Avatar";
import Badge from "../common/Badge";
import Icon from "../common/Icon";
import EmptyState from "../common/EmptyState";
import {
  calculateAttendancePercent,
  calculateOverallPerformance,
} from "../../utils/calculations";

function ActionButton({ icon, label, onClick, tone = "default" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
        tone === "danger"
          ? "text-clay-500 hover:bg-clay-100"
          : "text-sand-500 hover:bg-olive-100 hover:text-olive-800"
      }`}
    >
      <Icon name={icon} size={13} />
    </button>
  );
}

export default function StudentTable({ students, onView, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <EmptyState
        icon="users"
        title="No students found"
        description="Try a different search term or filter, or add a new student profile."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-olive-100 bg-white shadow-card">
      <div className="scrollbar-thin overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-olive-100 text-left text-xs font-semibold text-sand-500">
              <th className="px-5 py-3">Student</th>
              <th className="px-5 py-3">Program</th>
              <th className="px-5 py-3">Semester</th>
              <th className="px-5 py-3">Overall</th>
              <th className="px-5 py-3">Attendance</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const performance = calculateOverallPerformance(student);
              const attendance = calculateAttendancePercent(student.attendance);
              return (
                <tr
                  key={student.id}
                  className="border-b border-olive-50 last:border-0 hover:bg-olive-50/60"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={student.image}
                        name={student.name}
                        size={36}
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-olive-950">
                          {student.name}
                        </p>
                        <p className="truncate text-xs text-sand-500">
                          {student.studentId}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sand-600">{student.program}</td>
                  <td className="px-5 py-3 text-sand-600">
                    Sem {student.semester}
                  </td>
                  <td className="px-5 py-3">
                    <Badge
                      tone={
                        performance >= 80
                          ? "success"
                          : performance >= 60
                            ? "warning"
                            : "danger"
                      }
                    >
                      {performance}%
                    </Badge>
                  </td>
                  <td className="px-5 py-3">
                    <Badge
                      tone={
                        attendance >= 80
                          ? "success"
                          : attendance >= 70
                            ? "warning"
                            : "danger"
                      }
                    >
                      {attendance}%
                    </Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <ActionButton
                        icon="view"
                        label="View student"
                        onClick={() => onView(student)}
                      />
                      <ActionButton
                        icon="edit"
                        label="Edit student"
                        onClick={() => onEdit(student)}
                      />
                      <ActionButton
                        icon="trash"
                        label="Delete student"
                        tone="danger"
                        onClick={() => onDelete(student)}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
