import { Bar } from "react-chartjs-2";
import { CHART_COLORS } from "../../utils/constants";

export default function SubjectChart({ courses }) {
  const data = {
    labels: courses.map((c) => c.code),
    datasets: [
      {
        label: "Marks",
        data: courses.map((c) => c.marks),
        backgroundColor: CHART_COLORS.primary,
        hoverBackgroundColor: CHART_COLORS.quaternary,
        borderRadius: 6,
        maxBarThickness: 40,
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
        callbacks: {
          title: (items) => courses[items[0].dataIndex].name,
          label: (ctx) => ` Marks: ${ctx.raw}%`,
        },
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
        ticks: { font: { size: 11 } },
      },
    },
  };

  return (
    <div className="relative h-64 w-full">
      <Bar data={data} options={options} />
    </div>
  );
}
