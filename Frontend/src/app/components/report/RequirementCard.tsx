import StatusBadge from "../ui/StatusBadge";

interface RequirementCardProps {
  requirement: {
    requirementTitle: string;
    description: string;
    priority: string;
    requirementType: string;
    sourceName: string;
    sourceUrl: string;
    status: string;
    explanation: string;
  };
}

export default function RequirementCard({
  requirement,
}: RequirementCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">
            {requirement.requirementTitle}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {requirement.description}
          </p>
        </div>

        <StatusBadge status={requirement.status} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
          Priority: {requirement.priority}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
          {requirement.requirementType}
        </span>
      </div>

      {requirement.explanation && (
        <div className="mt-4 rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-semibold text-slate-700">
            Evidence analysis
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            {requirement.explanation}
          </p>
        </div>
      )}

      {requirement.sourceUrl && (
        <a
          href={requirement.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          Source: {requirement.sourceName || "View source"} ↗
        </a>
      )}
    </article>
  );
}