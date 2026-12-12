export default function LoadingState() {
  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50 p-8 text-center">
      <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />

      <h3 className="text-lg font-semibold text-slate-900">
        Investigating export requirements...
      </h3>

      <p className="mt-2 text-sm text-slate-600">
        Olostep is researching official sources and Gemini is analyzing
        requirements and your uploaded documents.
      </p>

      <p className="mt-3 text-xs text-slate-500">
        This may take a little time. Please keep this page open.
      </p>
    </div>
  );
}