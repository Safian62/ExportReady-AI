
import { DocumentResult } from "../types/investigation.types";

interface DocumentListProps {
  documents: DocumentResult[];
}

export default function DocumentList({ documents }: DocumentListProps) {
  if (!documents.length) return null;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="font-semibold text-slate-900">
        Uploaded documents
      </h3>

      <div className="mt-4 space-y-3">
        {documents.map((document, index) => (
          <div
            key={`${document.originalName}-${index}`}
            className="rounded-lg bg-slate-50 p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-800">
                {document.originalName}
              </p>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  document.success
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {document.success
                  ? "AI analysis completed"
                  : "Analysis unavailable"}
              </span>
            </div>

            {document.extractedCharacters !== undefined && (
              <p className="mt-2 text-xs text-slate-500">
                Extracted text:{" "}
                {document.extractedCharacters.toLocaleString()} characters
              </p>
            )}

            {document.analysis?.documentType && (
              <p className="mt-2 text-xs text-slate-500">
                Document type: {document.analysis.documentType}
              </p>
            )}

            {document.analysis?.documentSummary && (
              <p className="mt-2 text-sm text-slate-600">
                {document.analysis.documentSummary}
              </p>
            )}

            {!document.success && (
              <p className="mt-2 text-sm text-amber-700">
                {document.message ||
                  "AI analysis could not be completed. Evidence verification is pending."}
              </p>
            )}

            {document.analysis?.warnings?.map((warning, warningIndex) => (
              <p
                key={warningIndex}
                className="mt-2 text-xs text-amber-700"
              >
                {warning}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
