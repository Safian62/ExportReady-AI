
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { InvestigationResult } from "./components/types/investigation.types";
import { runInvestigation } from "./services/investigation.service";
import Header from "./components/layout/Header";
import InvestigationForm from "./components/investigation/InvestigationForm";
import LoadingState from "./components/investigation/LoadingState";
import ReportPanel from "./components/report/ReportPanel";
import Footer from "./components/layout/Footer";


export default function Home() {
  const [product, setProduct] = useState("Cotton T-shirts");
  const [origin, setOrigin] = useState("Pakistan");
  const [destination, setDestination] = useState("Germany");
  const [hsCode, setHsCode] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<InvestigationResult | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);

    if (files.length === 0) {
      setError("Please upload at least one PDF document.");
      return;
    }

    try {
      setLoading(true);

      const data = await runInvestigation({
        product,
        origin,
        destination,
        hsCode,
        documents: files,
      });

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header />

      <section className="mx-auto w-full max-w-7xl flex-1 px-6 py-12">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
            Know before you export
          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Is your product ready for the global market?
          </h2>

          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Discover export requirements, analyze your documents, and identify
            missing compliance evidence with AI.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <InvestigationForm
              product={product}
              origin={origin}
              destination={destination}
              hsCode={hsCode}
              files={files}
              loading={loading}
              onProductChange={setProduct}
              onOriginChange={setOrigin}
              onDestinationChange={setDestination}
              onHsCodeChange={setHsCode}
              onFilesChange={setFiles}
              onSubmit={handleSubmit}
            />

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            {!result && !loading && (
              <div className="flex min-h-[450px] flex-col items-center justify-center text-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
                  🌍
                </div>

                <h3 className="text-xl font-bold">
                  Your export readiness report
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                  Your research findings, regulatory requirements, document
                  matches, and missing evidence will appear here.
                </p>

                <div className="mt-8 grid w-full max-w-md grid-cols-3 gap-3">
                  {["Research", "Requirements", "Evidence"].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-600"
                    >
                      ✓ {item}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {loading && <LoadingState />}

            {result && (
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                    Investigation completed
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    Export readiness report
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {result.investigation.product} ·{" "}
                    {result.investigation.origin} →{" "}
                    {result.investigation.destination}
                  </p>
                </div>

                <ReportPanel result={result} />
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
