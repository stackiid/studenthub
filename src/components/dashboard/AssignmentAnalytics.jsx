import Badge from "../common/Badge";
import Icon from "../common/Icon";
import EmptyState from "../common/EmptyState";
import { formatDate } from "../../utils/calculations";

const STATUS_TONE = {
  Submitted: "info",
  Pending: "warning",
  Late: "danger",
  Graded: "success",
};

export default function AssignmentAnalytics({ assignments }) {
  if (assignments.length === 0) {
    return (
      <EmptyState
        icon="file"
        title="No assignments yet"
        description="Assignments will appear here once assigned."
      />
    );
  }

  const graded = assignments.filter((a) => a.marks !== null);
  const pending = assignments.filter((a) => a.status === "Pending").length;
  const average = graded.length
    ? Math.round(
        (graded.reduce((sum, a) => sum + (a.marks / a.maxMarks) * 100, 0) /
          graded.length) *
          10,
      ) / 10
    : 0;

  const stats = [
    { label: "Total Assignments", value: assignments.length },
    { label: "Submitted / Graded", value: graded.length },
    { label: "Pending", value: pending },
    { label: "Average Marks", value: `${average}%` },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-olive-100 bg-white p-4 text-center shadow-card"
          >
            <p className="tabular font-display text-xl font-bold text-olive-950">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-sand-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {assignments.map((assignment) => (
          <div
            key={assignment.id}
            className="flex flex-col gap-3 rounded-2xl border border-olive-100 bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-olive-100 text-olive-700">
                <Icon name="file" size={14} />
              </div>
              <div>
                <p className="text-sm font-semibold text-olive-950">
                  {assignment.title}
                </p>
                <p className="text-xs text-sand-500">
                  {assignment.course} &middot; Due{" "}
                  {formatDate(assignment.dueDate)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 pl-12 sm:pl-0">
              <Badge tone={STATUS_TONE[assignment.status]}>
                {assignment.status}
              </Badge>
              <span className="tabular text-sm font-semibold text-olive-800">
                {assignment.marks !== null
                  ? `${assignment.marks}/${assignment.maxMarks}`
                  : "-"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
