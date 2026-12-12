const {
  extractPdfText,
  analyzeMultipleEvidenceDocuments,
} = require("./evidence.service");

async function analyzeMultipleDocuments(files, requirements, options = {}) {
  const extractedDocuments = [];
  const documentResults = [];

  // Step 1: Extract text from every PDF
  for (const file of files) {
    try {
      const documentText = await extractPdfText(file.path);

      if (!documentText || documentText.length < 20) {
        documentResults.push({
          originalName: file.originalname,
          success: false,
          extractedCharacters: documentText?.length || 0,
          message: "No readable text found in this PDF.",
        });
        continue;
      }

      extractedDocuments.push({
        originalName: file.originalname,
        text: documentText,
      });
    } catch (error) {
      console.error(
        `PDF extraction failed: ${file.originalname}`,
        error.message,
      );

      documentResults.push({
        originalName: file.originalname,
        success: false,
        extractedCharacters: 0,
        message: "Could not extract text from this PDF.",
      });
    }
  }

  // Step 2: Analyze all readable PDFs in one Gemini request

  // Step 2: Analyze all readable PDFs
  if (options.skipAiAnalysis) {
    for (const document of extractedDocuments) {
      documentResults.push({
        originalName: document.originalName,
        success: false,
        extractedCharacters: document.text.length,
        message:
          "PDF text extracted successfully. AI analysis was skipped for this fallback test.",
      });
    }
  } else if (extractedDocuments.length > 0) {
    try {
      const analyses = await analyzeMultipleEvidenceDocuments(
        extractedDocuments,
        requirements,
      );

      documentResults.push(...analyses);
    } catch (error) {
      console.error("Batch evidence analysis failed:", error.message);

      const quotaExceeded =
        error.message.toLowerCase().includes("quota") ||
        error.message.includes("RESOURCE_EXHAUSTED");

      for (const document of extractedDocuments) {
        documentResults.push({
          originalName: document.originalName,
          success: false,
          extractedCharacters: document.text.length,
          message: quotaExceeded
            ? "PDF text extracted successfully, but AI analysis is unavailable because the daily API quota was exceeded."
            : "PDF text extracted successfully, but AI analysis could not be completed.",
        });
      }
    }
  }

  // Step 3: Combine evidence across documents
  const combinedRequirements = requirements.map((requirement) => {
    const matches = [];

    for (const document of documentResults) {
      if (!document.success) continue;

      const match = document.analysis.requirementMatches.find(
        (item) =>
          item.requirementTitle?.toLowerCase() ===
          requirement.title?.toLowerCase(),
      );

      if (match) {
        matches.push({
          originalName: document.originalName,
          status: match.status,
          explanation: match.explanation,
          evidenceExcerpt: match.evidenceExcerpt || "",
        });
      }
    }

    const hasFound = matches.some((match) => match.status === "found");

    const needsVerification = matches.some(
      (match) => match.status === "needs_verification",
    );

    const hasFailedDocuments = documentResults.some(
      (document) => !document.success,
    );

    let status = "missing_evidence";

    if (hasFound) {
      status = "found";
    } else if (needsVerification) {
      status = "needs_verification";
    } else if (hasFailedDocuments) {
      status = "incomplete_review";
    }

    return {
      requirementTitle: requirement.title,
      description: requirement.description || "",
      category: requirement.category || "documentation",
      priority: requirement.priority || "medium",
      requirementType: requirement.requirementType || "legal",
      sourceName: requirement.sourceName || "",
      sourceUrl: requirement.sourceUrl || "",
      status,
      supportingDocuments: matches.filter((match) => match.status === "found"),
      documentChecks: matches,
      explanation:
        status === "found"
          ? "Supporting evidence was identified in at least one uploaded document."
          : status === "needs_verification"
            ? "Potential evidence was found, but it needs further verification."
            : status === "incomplete_review"
              ? "Some documents could not be analyzed. Missing evidence cannot yet be confirmed."
              : "No supporting evidence was identified in the successfully analyzed documents.",
    };
  });

  // Step 4: Collect warnings
  const warnings = documentResults
    .filter((document) => document.success)
    .flatMap((document) =>
      (document.analysis.warnings || []).map((warning) => ({
        document: document.originalName,
        warning,
      })),
    );

  const found = combinedRequirements.filter(
    (item) => item.status === "found",
  ).length;

  const needsVerification = combinedRequirements.filter(
    (item) => item.status === "needs_verification",
  ).length;

  const missingEvidence = combinedRequirements.filter(
    (item) => item.status === "missing_evidence",
  ).length;

  const incompleteReview = combinedRequirements.filter(
    (item) => item.status === "incomplete_review",
  ).length;

  const overallStatus =
    incompleteReview > 0
      ? "incomplete_review"
      : needsVerification > 0
        ? "needs_verification"
        : missingEvidence > 0
          ? "action_required"
          : "evidence_found";

  return {
    totalDocuments: files.length,
    successfullyAnalyzed: documentResults.filter((document) => document.success)
      .length,
    failedDocuments: documentResults.filter((document) => !document.success)
      .length,
    results: documentResults,
    combinedAnalysis: {
      totalRequirements: combinedRequirements.length,
      found,
      needsVerification,
      missingEvidence,
      incompleteReview,
      requirements: combinedRequirements,
    },
    overallStatus,
    warnings,
  };
}

module.exports = { analyzeMultipleDocuments };
