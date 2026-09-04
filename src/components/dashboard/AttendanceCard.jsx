import AttendanceChart from "../charts/AttendanceChart";
import Icon from "../common/Icon";
import {
  calculateAttendancePercent,
  getAttendanceStatus,
} from "../../utils/calculations";
import { cn } from "../../utils/helpers";

const STAT_TONE = {
  Present: "text-olive-700",
  Absent: "text-clay-600",
  Late: "text-amber-600",
  Excused: "text-sand-500",
};

const STATUS_COPY = {
  Good: {
    tone: "bg-olive-100 text-olive-800",
    message: "Attendance is in great shape - keep it up.",
  },
  Fair: {
    tone: "bg-amber-100 text-amber-700",
    message: "Attendance is fair but worth watching closely.",
  },
  "Needs Attention": {
    tone: "bg-clay-100 text-clay-600",
    message: "Attendance requires attention this semester.",
  },
};

export default function AttendanceCard({ student }) {
  const percent = calculateAttendancePercent(student.attendance);
  const status = getAttendanceStatus(percent);
  const statusInfo = STATUS_COPY[status];
  const stats = [
    { label: "Present", value: student.attendance.present },
    { label: "Absent", value: student.attendance.absent },
    { label: "Late", value: student.attendance.late },
    { label: "Excused", value: student.attendance.excused },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
      <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card lg:col-span-2">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-olive-950">
            Attendance Overview
          </h3>
          <span className="tabular font-display text-xl font-bold text-olive-800">
            {percent}%
          </span>
        </div>
        <AttendanceChart attendance={student.attendance} />
        <div
          className={cn(
            "mt-2 flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-sm",
            statusInfo.tone,
          )}
        >
          <Icon name="warning" size={14} className="mt-0.5 shrink-0" />
          <p>{statusInfo.message}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card lg:col-span-3">
        <h3 className="font-display text-base font-bold text-olive-950">
          Course-wise Attendance
        </h3>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-olive-50 px-3 py-3 text-center"
            >
              <p
                className={cn(
                  "tabular font-display text-xl font-bold",
                  STAT_TONE[stat.label],
                )}
              >
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-sand-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-3">
          {student.courses.map((course) => (
            <div key={course.id}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="truncate font-medium text-olive-800">
                  {course.name}
                </span>
                <span className="tabular font-semibold text-sand-500">
                  {course.attendance}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-olive-100">
                <div
                  className={cn(
                    "h-full rounded-full",
                    course.attendance >= 80
                      ? "bg-olive-600"
                      : course.attendance >= 70
                        ? "bg-amber-500"
                        : "bg-clay-500",
                  )}
                  style={{ width: `${course.attendance}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
