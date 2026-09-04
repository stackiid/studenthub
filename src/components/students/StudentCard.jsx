import Avatar from "../common/Avatar";
import Icon from "../common/Icon";
import {
  calculateOverallPerformance,
  calculateAttendancePercent,
} from "../../utils/calculations";
import { getPerformanceTier } from "../../utils/calculations";

const TIER_TONE = {
  "High Performer": "text-olive-700 bg-olive-100",
  "Average Performer": "text-amber-600 bg-amber-100",
  "Needs Improvement": "text-clay-600 bg-clay-100",
};

export default function StudentCard({ student, onSelect }) {
  const performance = calculateOverallPerformance(student);
  const attendance = calculateAttendancePercent(student.attendance);
  const tier = getPerformanceTier(performance);

  return (
    <button
      type="button"
      onClick={() => onSelect(student.id)}
      className="student-card group flex flex-col items-start gap-4 rounded-2xl border border-olive-100 bg-white p-5 text-left shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-olive-300 hover:shadow-lift focus-visible:-translate-y-1"
    >
      <div className="flex w-full items-start justify-between">
        <Avatar
          src={student.image}
          name={student.name}
          size={56}
          className="ring-4 ring-olive-50 transition-transform duration-200 group-hover:scale-105"
        />
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${TIER_TONE[tier]}`}
        >
          {tier}
        </span>
      </div>

      <div className="min-w-0">
        <h3 className="truncate font-display text-base font-bold text-olive-950">
          {student.name}
        </h3>
        <p className="truncate text-sm text-sand-500">{student.email}</p>
      </div>

      <div className="flex w-full flex-col gap-1.5 border-t border-olive-50 pt-3 text-sm text-sand-600">
        <div className="flex items-center gap-2">
          <Icon name="book" size={13} className="text-olive-400" />
          <span className="truncate">{student.program}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="layers" size={13} className="text-olive-400" />
          <span>
            Semester {student.semester} &middot; Section {student.section}
          </span>
        </div>
      </div>

      <div className="flex w-full items-center justify-between rounded-xl bg-olive-50 px-3 py-2 text-xs font-semibold text-olive-800">
        <span>Overall {performance}%</span>
        <span>Attendance {attendance}%</span>
      </div>
    </button>
  );
}
