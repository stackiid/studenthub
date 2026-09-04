import { Doughnut } from "react-chartjs-2";
import { CHART_COLORS } from "../../utils/constants";

export default function AttendanceChart({ attendance }) {
  const { present, absent, late, excused } = attendance;

  const data = {
    labels: ["Present", "Absent", "Late", "Excused"],
    datasets: [
      {
        data: [present, absent, late, excused],
        backgroundColor: [
          CHART_COLORS.primary,
          CHART_COLORS.tertiary,
          CHART_COLORS.secondary,
          CHART_COLORS.primarySoft,
        ],
        borderWidth: 0,
        borderRadius: 4,
        spacing: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 10,
          boxHeight: 10,
          padding: 16,
          font: { size: 12 },
        },
      },
      tooltip: {
        backgroundColor: "#262B1A",
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => ` ${ctx.label}: ${ctx.raw} days`,
        },
      },
    },
  };

  return (
    <div className="relative h-56 w-full">
      <Doughnut data={data} options={options} />
    </div>
  );
}
