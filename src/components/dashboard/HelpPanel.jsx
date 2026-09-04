import Icon from "../common/Icon";

const FAQS = [
  {
    q: "How do I switch to a different student profile?",
    a: "Open the profile menu in the top-right corner and choose Log out, then select another profile from the welcome screen. Your data for every student is preserved.",
  },
  {
    q: "Where does my data get saved?",
    a: "Everything - added students, edits, and deletions - is stored in your browser's local storage, so it survives a page refresh but stays on this device.",
  },
  {
    q: "How are GPA and overall performance calculated?",
    a: "GPA is a credit-weighted average of your course grades on a 4.00 scale. Overall performance blends coursework, quizzes, assignments, and presentations.",
  },
  {
    q: "Can I recover a deleted student?",
    a: "Deletions are permanent. Use Settings > Reset demo data to restore the original seven profiles if you need to start over.",
  },
];

export default function HelpPanel() {
  return (
    <div className="flex max-w-2xl flex-col gap-5">
      <div className="rounded-2xl border border-olive-100 bg-white p-5 shadow-card">
        <h3 className="font-display text-base font-bold text-olive-950">
          Frequently Asked Questions
        </h3>
        <div className="mt-3 flex flex-col divide-y divide-olive-50">
          {FAQS.map((item) => (
            <div key={item.q} className="py-4">
              <p className="flex items-start gap-2.5 text-sm font-semibold text-olive-900">
                <Icon
                  name="help"
                  size={13}
                  className="mt-0.5 shrink-0 text-olive-500"
                />
                {item.q}
              </p>
              <p className="mt-1.5 pl-6 text-sm text-sand-600">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
