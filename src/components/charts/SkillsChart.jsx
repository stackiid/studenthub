import { Radar } from "react-chartjs-2";
import { CHART_COLORS } from "../../utils/constants";
import {
  calculateAttendancePercent,
  calculateQuizAverage,
  calculateAssignmentAverage,
  calculatePresentationAverage,
  calculateCourseAverage,
} from "../../utils/calculations";

export default function SkillsChart({ student }) {
  const values = [
    calculateAttendancePercent(student.attendance),
    calculateQuizAverage(student.quizzes),
    calculateAssignmentAverage(student.assignments),
    calculatePresentationAverage(student.presentations),
    calculateCourseAverage(student.courses),
  ];

  const data = {
    labels: [
      "Attendance",
      "Quizzes",
      "Assignments",
      "Presentations",
      "Coursework",
    ],
    datasets: [
      {
        data: values,
        backgroundColor: "rgba(88, 100, 55, 0.18)",
        borderColor: CHART_COLORS.primary,
        pointBackgroundColor: CHART_COLORS.primary,
        pointBorderColor: "#fff",
        pointRadius: 4,
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#262B1A",
        padding: 10,
        cornerRadius: 8,
        callbacks: { label: (ctx) => ` ${ctx.label}: ${Math.round(ctx.raw)}%` },
      },
    },
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: { display: false, stepSize: 25 },
        grid: { color: CHART_COLORS.grid },
        angleLines: { color: CHART_COLORS.grid },
        pointLabels: { font: { size: 11 }, color: CHART_COLORS.text },
      },
    },
  };

  return (
    <div className="relative h-64 w-full">
      <Radar data={data} options={options} />
    </div>
  );
}
