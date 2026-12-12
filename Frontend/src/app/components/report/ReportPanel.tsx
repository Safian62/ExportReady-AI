import ReportSummary from "./ReportSummary";
import RequirementCard from "./RequirementCard";
import DocumentList from "./DocumentList";
import ResearchWarnings from "./ResearchWarnings";
import { InvestigationResult } from "../types/investigation.types";

interface ReportPanelProps {
  result: InvestigationResult;
}

export default function ReportPanel({ result }: ReportPanelProps) {
  const { investigation, evidence } = result;
  const analysis = evidence.combinedAnalysis;

  const allWarnings = [
    ...investigation.warnings,
    ...evidence.warnings.map(
      (item) => `${item.document}: ${item.warning}`
    ),
  ];

  return (
    <div className="space-y-6">
      <ReportSummary
        totalRequirements={analysis.totalRequirements}
        found={analysis.found}
        needsVerification={analysis.needsVerification}
        missingEvidence={analysis.missingEvidence}
        incompleteReview={analysis.incompleteReview}
        summary={investigation.summary}
      />

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Requirement-by-requirement analysis
        </h3>

        {analysis.requirements.length > 0 ? (
          analysis.requirements.map((requirement, index) => (
            <RequirementCard
              key={`${requirement.requirementTitle}-${index}`}
              requirement={requirement}
            />
          ))
        ) : (
          <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500">
            No requirements were extracted for this investigation.
          </p>
        )}
      </section>

      <DocumentList documents={evidence.results} />

      <ResearchWarnings warnings={allWarnings} />

      <p className="text-xs leading-5 text-slate-500">
        This report is an AI-generated research and evidence assessment.
        It is not a legal compliance certificate or a guarantee that a
        shipment meets all import requirements. Verify applicable
        requirements with the relevant authorities and qualified
        professionals before shipping.
      </p>
    </div>
  );
}