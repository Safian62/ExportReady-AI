
import { InvestigationResult } from "../components/types/investigation.types";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export interface InvestigationInput {
    product: string;
    origin: string;
    destination: string;
    hsCode?: string;
    documents: File[];
}

export async function runInvestigation(
    input: InvestigationInput
): Promise<InvestigationResult> {
    const formData = new FormData();

    formData.append("product", input.product);
    formData.append("origin", input.origin);
    formData.append("destination", input.destination);
    formData.append("hsCode", input.hsCode || "");

    input.documents.forEach((file) => {
        formData.append("documents", file);
    });

    let response: Response;

    try {
        response = await fetch(
            `${API_URL}/investigations/run-with-evidence`,
            {
                method: "POST",
                body: formData,
            }
        );
    } catch {
        throw new Error(
            "Unable to connect to the server. Please check your connection and try again."
        );
    }

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error(
            "The server returned an invalid response. Please try again."
        );
    }

    if (!response.ok || !data.success) {
        const message = data.message || "Investigation failed.";

        if (
            response.status === 429 ||
            message.toLowerCase().includes("quota") ||
            message.includes("RESOURCE_EXHAUSTED")
        ) {
            throw new Error(
                "AI analysis is temporarily unavailable because the daily API quota has been reached. Please try again after the quota resets."
            );
        }

        throw new Error(message);
    }

    return data as InvestigationResult;
}
