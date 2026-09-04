import { useEffect, useRef } from "react";
import gsap from "gsap";
import MetricCard from "./MetricCard";
import AttendanceChart from "../charts/AttendanceChart";
import PerformanceChart from "../charts/PerformanceChart";
import Icon from "../common/Icon";
import EmptyState from "../common/EmptyState";
import {
  calculateOverallPerformance,
  calculateAttendancePercent,
  calculateQuizAverage,
  calculateAssignmentAverage,
  calculatePresentationAverage,
  calculateGPA,
  getAttendanceStatus,
  getPendingWork,
  formatDate,
} from "../../utils/calculations";

export default function Overview({ student, onNavigate }) {
  const gridRef = useRef(null);

  const overall = calculateOverallPerformance(student);
  const attendance = calculateAttendancePercent(student.attendance);
  const quizAvg = calculateQuizAverage(student.quizzes);
  const assignmentAvg = calculateAssignmentAverage(student.assignments);
  const presentationAvg = calculatePresentationAverage(student.presentations);
  const gpa = calculateGPA(student.courses);
  const pending = getPendingWork(student);
  const attendanceStatus = getAttendanceStatus(attendance);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".metric-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.05 },
    );
  }, [student.id]);

  const recentActivity = [...student.activity]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);
  const topCourses = [...student.courses]
    .sort((a, b) => b.marks - a.marks)
    .slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
      <div ref={gridRef} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          icon="chart"
          label="Overall Performance"
          value={`${overall}%`}
          support="Weighted across all categories"
        />
        <MetricCard
          icon="calendar"
          label="Attendance"
          value={`${attendance}%`}
          support={attendanceStatus === "Good" ? "On track" : attendanceStatus}
        />
        <MetricCard
          icon="quiz"
          label="Quiz Average"
          value={`${quizAvg}%`}
          support={`${student.quizzes.length} quizzes recorded`}
        />
        <MetricCard
          icon="file"
          label="Assignment Average"
          value={`${assignmentAvg}%`}
          support={`${pending} pending`}
        />
        <MetricCard
          icon="presentation"
          label="Presentation Average"
          value={`${presentationAvg}%`}
          support={`${student.presentations.length} graded`}
        />
        <MetricCard
          icon="award"
          label="Current GPA"
          value={gpa.toFixed(2)}
          support="On a 4.00 scale"
        />
        <MetricCard
          icon="book"
          label="Completed Credits"
          value={student.completedCredits}
          support={`of ${student.totalCreditsRequired} required`}
        />
        <MetricCard
          icon="checklist"
          label="Pending Work"
          value={pending}
          support="Assignments awaiting submission"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
        <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card xl:col-span-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold text-olive-950">
                Performance this Semester
              </h3>
              <p className="text-xs text-sand-500">
                Graded quizzes and assignments over time
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("performance")}
              className="text-xs font-semibold text-olive-700 hover:underline"
            >
              See Details
            </button>
          </div>
          <PerformanceChart student={student} />
        </div>

        <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card xl:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-olive-950">
              Attendance Overview
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("attendance")}
              className="text-xs font-semibold text-olive-700 hover:underline"
            >
              See Details
            </button>
          </div>
          <AttendanceChart attendance={student.attendance} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-olive-950">
              Course Performance
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("courses")}
              className="text-xs font-semibold text-olive-700 hover:underline"
            >
              See All
            </button>
          </div>
          <div className="flex flex-col divide-y divide-olive-50">
            {topCourses.map((course) => (
              <div
                key={course.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-olive-900">
                    {course.name}
                  </p>
                  <p className="text-xs text-sand-500">{course.code}</p>
                </div>
                <span className="tabular shrink-0 text-sm font-semibold text-olive-800">
                  {course.marks}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-olive-950">
              Recent Activity
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("activity")}
              className="text-xs font-semibold text-olive-700 hover:underline"
            >
              See All
            </button>
          </div>
          {recentActivity.length === 0 ? (
            <EmptyState icon="activity" title="No recent activity" />
          ) : (
            <div className="flex flex-col divide-y divide-olive-50">
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-center gap-3 py-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-olive-100 text-olive-700">
                    <Icon name="activity" size={12} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-olive-900">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-sand-500">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] text-sand-400">
                    {formatDate(item.date, { month: "short", day: "numeric" })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
