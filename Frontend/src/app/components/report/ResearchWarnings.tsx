interface ResearchWarningsProps {
  warnings: string[];
}

export default function ResearchWarnings({
  warnings,
}: ResearchWarningsProps) {
  if (!warnings.length) return null;

  return (
    <section className="rounded-xl border border-amber-200 bg-amber-50 p-5">
      <h3 className="font-semibold text-amber-900">
        Research warnings
      </h3>

      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-amber-800">
        {warnings.map((warning, index) => (
          <li key={index}>{warning}</li>
        ))}
      </ul>
    </section>
  );
}