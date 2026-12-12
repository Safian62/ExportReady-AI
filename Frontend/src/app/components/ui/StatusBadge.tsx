
interface StatusBadgeProps {
  status: string;
}

const styles: Record<string, string> = {
  found: "bg-emerald-100 text-emerald-800",
  supported_by_source: "bg-emerald-100 text-emerald-800",
  needs_verification: "bg-amber-100 text-amber-800",
  missing_evidence: "bg-red-100 text-red-800",
  action_required: "bg-red-100 text-red-800",
  incomplete_review: "bg-orange-100 text-orange-800",
};

const labels: Record<string, string> = {
  found: "Evidence found",
  supported_by_source: "Source supported",
  needs_verification: "Needs verification",
  missing_evidence: "Missing evidence",
  action_required: "Action required",
  incomplete_review: "Incomplete review",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || "bg-slate-100 text-slate-700"
      }`}
    >
      {labels[status] || status.replaceAll("_", " ")}
    </span>
  );
}
