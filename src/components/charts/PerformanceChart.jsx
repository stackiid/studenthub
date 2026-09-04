import { Line } from "react-chartjs-2";
import { CHART_COLORS } from "../../utils/constants";
import { formatDate } from "../../utils/calculations";

function buildTrend(student) {
  const quizPoints = student.quizzes.map((q) => ({
    date: q.date,
    percent: Math.round((q.score / q.maxScore) * 100),
  }));
  const assignmentPoints = student.assignments
    .filter((a) => a.marks !== null)
    .map((a) => ({
      date: a.dueDate,
      percent: Math.round((a.marks / a.maxMarks) * 100),
    }));

  return [...quizPoints, ...assignmentPoints].sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  );
}

export default function PerformanceChart({ student }) {
  const trend = buildTrend(student);

  const data = {
    labels: trend.map((p) =>
      formatDate(p.date, { month: "short", day: "numeric" }),
    ),
    datasets: [
      {
        label: "Score",
        data: trend.map((p) => p.percent),
        borderColor: CHART_COLORS.primary,
        backgroundColor: "rgba(88, 100, 55, 0.12)",
        pointBackgroundColor: CHART_COLORS.primary,
        pointBorderColor: "#fff",
        pointBorderWidth: 1.5,
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.35,
        fill: true,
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
        callbacks: { label: (ctx) => ` Score: ${ctx.raw}%` },
      },
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        grid: { color: CHART_COLORS.grid },
        ticks: { callback: (v) => `${v}%`, font: { size: 11 } },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 11 }, maxRotation: 0, autoSkip: true },
      },
    },
  };

  return (
    <div className="relative h-64 w-full">
      <Line data={data} options={options} />
    </div>
  );
}
