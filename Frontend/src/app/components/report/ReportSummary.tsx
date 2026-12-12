interface ReportSummaryProps {
  totalRequirements: number;
  found: number;
  needsVerification: number;
  missingEvidence: number;
  incompleteReview: number;
  summary: string;
}

export default function ReportSummary({
  totalRequirements,
  found,
  needsVerification,
  missingEvidence,
  incompleteReview,
  summary,
}: ReportSummaryProps) {
  const metrics = [
    { label: "Total requirements", value: totalRequirements },
    { label: "Evidence found", value: found },
    { label: "Needs verification", value: needsVerification },
    { label: "Missing evidence", value: missingEvidence },
    { label: "Incomplete review", value: incompleteReview },
  ];

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Investigation results
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{summary}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <p className="text-xs text-slate-500">{metric.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {metric.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}