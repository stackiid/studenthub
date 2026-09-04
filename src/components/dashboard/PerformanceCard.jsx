import PerformanceChart from "../charts/PerformanceChart";
import SubjectChart from "../charts/SubjectChart";
import SkillsChart from "../charts/SkillsChart";
import Badge from "../common/Badge";
import {
  calculateCourseAverage,
  getBestAndWeakestCourse,
} from "../../utils/calculations";

export default function PerformanceCard({ student }) {
  const average = calculateCourseAverage(student.courses);
  const { best, weakest } = getBestAndWeakestCourse(student.courses);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-olive-100 bg-white p-4 shadow-card">
          <p className="text-xs font-medium text-sand-500">Average Marks</p>
          <p className="tabular mt-1 font-display text-2xl font-bold text-olive-950">
            {average}%
          </p>
        </div>
        <div className="rounded-2xl border border-olive-100 bg-white p-4 shadow-card">
          <p className="text-xs font-medium text-sand-500">Strongest Subject</p>
          <p className="mt-1 truncate text-sm font-semibold text-olive-900">
            {best?.name}
          </p>
          <Badge tone="success" className="mt-2">
            {best?.marks}%
          </Badge>
        </div>
        <div className="rounded-2xl border border-olive-100 bg-white p-4 shadow-card">
          <p className="text-xs font-medium text-sand-500">Needs Focus</p>
          <p className="mt-1 truncate text-sm font-semibold text-olive-900">
            {weakest?.name}
          </p>
          <Badge tone="warning" className="mt-2">
            {weakest?.marks}%
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card">
          <h3 className="font-display text-base font-bold text-olive-950">
            Performance Trend
          </h3>
          <p className="text-xs text-sand-500">
            Graded quizzes and assignments this semester
          </p>
          <PerformanceChart student={student} />
        </div>
        <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card">
          <h3 className="font-display text-base font-bold text-olive-950">
            Marks by Subject
          </h3>
          <p className="text-xs text-sand-500">
            Current standing across enrolled courses
          </p>
          <SubjectChart courses={student.courses} />
        </div>
      </div>

      <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card">
        <h3 className="font-display text-base font-bold text-olive-950">
          Skill Breakdown
        </h3>
        <p className="text-xs text-sand-500">
          A composite view across every graded category
        </p>
        <div className="mx-auto max-w-sm">
          <SkillsChart student={student} />
        </div>
      </div>
    </div>
  );
}
