import Icon from "../common/Icon";
import EmptyState from "../common/EmptyState";
import { formatDate } from "../../utils/calculations";

function ScorePill({ label, value }) {
  return (
    <div className="flex-1 rounded-xl bg-olive-50 px-3 py-2 text-center">
      <p className="tabular font-display text-base font-bold text-olive-900">
        {value}
      </p>
      <p className="text-[11px] text-sand-500">{label}</p>
    </div>
  );
}

export default function PresentationAnalytics({ presentations }) {
  if (presentations.length === 0) {
    return (
      <EmptyState
        icon="presentation"
        title="No presentations yet"
        description="Presentation feedback will appear here once graded."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {presentations.map((p) => (
        <div
          key={p.id}
          className="flex flex-col gap-4 rounded-2xl border border-olive-100 bg-white p-5 shadow-card"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h4 className="truncate font-display text-sm font-bold text-olive-950">
                {p.title}
              </h4>
              <p className="text-xs text-sand-500">
                {p.course} &middot; {formatDate(p.date)}
              </p>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-olive-100 text-olive-700">
              <Icon name="presentation" size={14} />
            </div>
          </div>

          <div className="flex gap-2.5">
            <ScorePill label="Communication" value={p.communicationScore} />
            <ScorePill label="Technical" value={p.technicalScore} />
            <ScorePill label="Overall" value={p.presentationScore} />
          </div>

          <p className="rounded-xl bg-sand-50 px-3.5 py-3 text-xs leading-relaxed text-sand-600">
            {p.feedback}
          </p>
        </div>
      ))}
    </div>
  );
}
