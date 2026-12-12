import FileUpload from "./FileUpload";

interface InvestigationFormProps {
  product: string;
  origin: string;
  destination: string;
  hsCode: string;
  files: File[];
  loading: boolean;
  onProductChange: (value: string) => void;
  onOriginChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
  onHsCodeChange: (value: string) => void;
  onFilesChange: (files: File[]) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export default function InvestigationForm({
  product,
  origin,
  destination,
  hsCode,
  files,
  loading,
  onProductChange,
  onOriginChange,
  onDestinationChange,
  onHsCodeChange,
  onFilesChange,
  onSubmit,
}: InvestigationFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Start an export investigation
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Enter your shipment details and upload documents for evidence
          analysis.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Product
        </label>
        <input
          required
          value={product}
          onChange={(event) => onProductChange(event.target.value)}
          placeholder="e.g. Cotton T-shirts"
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Origin country
          </label>
          <select
            required
            value={origin}
            onChange={(event) => onOriginChange(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="">Select origin country</option>
            <option value="Pakistan">Pakistan</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Destination country
          </label>
          <select
            required
            value={destination}
            onChange={(event) => onDestinationChange(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="">Select destination country</option>
            <option value="Germany">Germany</option>
            <option value="Japan">Japan</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          HS code (optional)
        </label>
        <input
          value={hsCode}
          onChange={(event) => onHsCodeChange(event.target.value)}
          placeholder="Enter HS code if known"
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
        />
      </div>

      <FileUpload files={files} onChange={onFilesChange} />

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Investigating..." : "Analyze Export Readiness"}
      </button>
    </form>
  );
}
