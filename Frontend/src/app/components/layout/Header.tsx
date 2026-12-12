export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            ExportReady <span className="text-blue-600">AI</span>
          </h1>
          <p className="text-xs text-slate-500">
            Export Readiness & Compliance Intelligence
          </p>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          Powered by Olostep + Gemini
        </span>
      </div>
    </header>
  );
}