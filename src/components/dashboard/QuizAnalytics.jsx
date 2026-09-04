import Icon from "../common/Icon";
import EmptyState from "../common/EmptyState";
import { formatDate } from "../../utils/calculations";
import { cn } from "../../utils/helpers";

export default function QuizAnalytics({ quizzes }) {
  if (quizzes.length === 0) {
    return (
      <EmptyState
        icon="quiz"
        title="No quizzes yet"
        description="Quiz results will appear here once recorded."
      />
    );
  }

  const percentages = quizzes.map((q) => (q.score / q.maxScore) * 100);
  const average =
    Math.round((percentages.reduce((a, b) => a + b, 0) / quizzes.length) * 10) /
    10;
  const highest = Math.max(...percentages);
  const lowest = Math.min(...percentages);

  const stats = [
    { label: "Quiz Count", value: quizzes.length },
    { label: "Average Score", value: `${average}%` },
    { label: "Highest", value: `${Math.round(highest)}%` },
    { label: "Lowest", value: `${Math.round(lowest)}%` },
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

      <div className="overflow-hidden rounded-2xl border border-olive-100 bg-white shadow-card">
        <div className="scrollbar-thin overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-olive-100 text-left text-xs font-semibold text-sand-500">
                <th className="px-5 py-3">Quiz</th>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3 text-right">Score</th>
              </tr>
            </thead>
            <tbody>
              {quizzes
                .slice()
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map((quiz) => {
                  const percent = Math.round(
                    (quiz.score / quiz.maxScore) * 100,
                  );
                  return (
                    <tr
                      key={quiz.id}
                      className="border-b border-olive-50 last:border-0 hover:bg-olive-50/60"
                    >
                      <td className="flex items-center gap-2.5 px-5 py-3 font-medium text-olive-900">
                        <Icon
                          name="quiz"
                          size={12}
                          className="text-olive-400"
                        />
                        {quiz.title}
                      </td>
                      <td className="px-5 py-3 text-sand-600">{quiz.course}</td>
                      <td className="px-5 py-3 text-sand-500">
                        {formatDate(quiz.date)}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <span
                          className={cn(
                            "tabular font-semibold",
                            percent >= 80
                              ? "text-olive-700"
                              : percent >= 60
                                ? "text-amber-600"
                                : "text-clay-600",
                          )}
                        >
                          {quiz.score}/{quiz.maxScore}
                        </span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
