
export interface Requirement {
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  requirementType: string;
  sourceName: string;
  sourceUrl: string;
  evidence: string;
}

export interface DocumentResult {
  originalName: string;
  success: boolean;
  extractedCharacters?: number;
  message?: string;

  analysis?: {
    documentType: string;
    documentSummary: string;
    identifiedDetails?: string[];
    requirementMatches?: {
      requirementTitle: string;
      status: string;
      explanation: string;
      evidenceExcerpt: string;
    }[];
    warnings: string[];
  };
}

export interface DocumentCheck {
  originalName: string;
  status: string;
  explanation: string;
  evidenceExcerpt: string;
}

export interface CombinedRequirement {
  requirementTitle: string;
  description: string;
  category: string;
  priority: string;
  requirementType: string;
  sourceName: string;
  sourceUrl: string;
  status: string;
  explanation: string;
  supportingDocuments: DocumentCheck[];
  documentChecks: DocumentCheck[];
}

export interface InvestigationResult {
  investigation: {
    product: string;
    origin: string;
    destination: string;
    summary: string;
    requirements: Requirement[];
    sources: {
      title: string;
      url: string;
    }[];
    warnings: string[];
  };

  evidence: {
    totalDocuments: number;
    successfullyAnalyzed: number;
    failedDocuments: number;
    overallStatus: string;
    results: DocumentResult[];

    combinedAnalysis: {
      totalRequirements: number;
      found: number;
      needsVerification: number;
      missingEvidence: number;
      incompleteReview: number;
      requirements: CombinedRequirement[];
    };

    warnings: {
      document: string;
      warning: string;
    }[];
  };
}
