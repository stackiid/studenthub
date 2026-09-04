import Badge from "../common/Badge";
import { getGrade } from "../../utils/calculations";
import { cn } from "../../utils/helpers";

function gradeTone(marks) {
  if (marks >= 80) return "success";
  if (marks >= 60) return "warning";
  return "danger";
}

export default function CoursePerformance({ courses }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {courses.map((course) => (
        <div
          key={course.id}
          className="flex flex-col gap-3.5 rounded-2xl border border-olive-100 bg-white p-5 shadow-card transition-shadow hover:shadow-lift"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h4 className="truncate font-display text-sm font-bold text-olive-950">
                {course.name}
              </h4>
              <p className="text-xs text-sand-500">
                {course.code} &middot; {course.instructor}
              </p>
            </div>
            <Badge tone={gradeTone(course.marks)}>
              {getGrade(course.marks)}
            </Badge>
          </div>

          <div className="flex items-center justify-between text-xs text-sand-500">
            <span>{course.creditHours} Credit Hours</span>
            <span className="tabular font-semibold text-olive-800">
              {course.marks}%
            </span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-olive-100">
            <div
              className={cn(
                "h-full rounded-full",
                course.marks >= 80
                  ? "bg-olive-600"
                  : course.marks >= 60
                    ? "bg-amber-500"
                    : "bg-clay-500",
              )}
              style={{ width: `${course.marks}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-sand-500">
            <span>Attendance</span>
            <span className="tabular font-semibold text-olive-700">
              {course.attendance}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
