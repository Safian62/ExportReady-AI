# ExportReady AI

**AI-powered Export Readiness & Compliance Evidence Agent**

Know the requirements. Prove your readiness. Ship with confidence.

ExportReady AI helps exporters investigate potential international trade requirements and check whether their uploaded documents provide evidence for those requirements.

Instead of simply generating a checklist, it connects regulatory research with document-level evidence analysis.

## The Problem

Exporting products internationally involves navigating regulations, documentation requirements, product standards, and destination-country rules.

Exporters often struggle with questions such as:

- What requirements may apply to my product?
- Which official sources explain these requirements?
- Do my existing documents provide sufficient evidence?
- Which documents are missing or need further verification?

ExportReady AI aims to make this research and preparation process easier.

## Key Features

### 1. AI-Powered Regulatory Research
- Enter a product, origin country, and destination country.
- Search for relevant regulatory information using Olostep.
- Retrieve content from official government and regulatory sources.
- Use Google Gemini to extract structured requirements.
- Keep source URLs attached to the extracted requirements.

### 2. Evidence Document Analysis
- Upload PDF documents for review.
- Extract text from uploaded PDFs.
- Analyze documents against identified export requirements.
- Identify relevant document details and supporting evidence.
- Review multiple documents together without assuming that evidence in one document exists in another.

### 3. Evidence-to-Requirement Intelligence

Each requirement receives an evidence status:

| Status | Meaning |
|---|---|
| Found | Supporting evidence was identified in an uploaded document. |
| Needs Verification | Evidence exists, but further review is necessary. |
| Missing Evidence | No supporting evidence was identified. |
| Incomplete Review | The document analysis could not be completed. |

### 4. Export Readiness Report
The dashboard presents:
- Total identified requirements
- Evidence found
- Items requiring verification
- Missing evidence
- Incomplete reviews
- Document analysis summaries
- Research and verification warnings

## What Makes ExportReady AI Different?

Many tools generate generic export checklists or answer trade-related questions.

ExportReady AI focuses on connecting two important things:

**Regulatory Requirements + Exporter Documents**

It investigates potential requirements and then checks uploaded documents against those requirements.

This creates a practical evidence-based workflow that helps exporters understand what they have, what may be missing, and what needs human verification.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend application |
| React | User interface |
| TypeScript | Frontend type safety |
| Tailwind CSS | Styling |
| Node.js | Backend runtime |
| Express.js | REST API |
| Olostep API | Web research and page scraping |
| Google Gemini | AI requirement extraction and document analysis |
| pdfjs-dist | PDF text extraction |
| Multer | Document uploads |

## Architecture

```text
                  EXPORTER
                      |
                      v
             Next.js Frontend
                      |
                      v
              Express Backend
                      |
          +-----------+-----------+
          |                       |
          v                       v
    Olostep API              PDF Uploads
          |                       |
          v                       v
   Official Sources          PDF Text Extraction
          |                       |
          v                       |
   Google Gemini <----------------+
          |
          v
   Structured Requirements
          |
          v
   Evidence Matching
          |
          v
   Export Readiness Report
```

## Supported Demo Countries

The current application configuration supports:

- **Origin:** Pakistan
- **Destinations:** Germany and Japan

These are the currently configured demo options, not a claim of comprehensive regulatory coverage.

## Getting Started

### Prerequisites

Install the following:

- Node.js
- npm
- Olostep API key
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ExportReady-AI.git
cd ExportReady-AI
```

### 2. Set Up the Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory:

```env
PORT=5000
OLOSTEP_API_KEY=your_olostep_api_key
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

The backend API runs at:

```text
http://localhost:5000
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env.local` file inside the `Frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

**Note:** Use the scripts defined in each directory's `package.json`. API keys must remain private and must never be committed to GitHub.

## Example Workflow

1. Enter a product name, such as cotton T-shirts.
2. Select Pakistan as the origin.
3. Select Germany as the destination.
4. Start the investigation.
5. Review the researched requirements and source links.
6. Upload relevant PDF documents.
7. Review document analysis and evidence statuses.
8. Identify items that need additional documentation or verification.

## Responsible Use

ExportReady AI is a research and document-preparation assistant. It does not provide legal advice or guarantee that a shipment complies with all applicable regulations.

Regulatory requirements may depend on product classification, HS code, materials, intended use, origin, destination, and current legislation.

- Always verify requirements against current official sources.
- Confirm product classification with a qualified customs professional.
- Review uncertain or incomplete evidence manually.
- Do not treat an uploaded document as proof of compliance merely because it was successfully processed.

## Project Status

Developed as a hackathon project exploring the use of web research and AI-powered document analysis to simplify export preparation.

The current implementation focuses on the research-to-evidence workflow and its configured demo countries.

## Acknowledgements

- [Olostep](https://olostep.com/) — Web research and scraping infrastructure.
- [Google Gemini](https://ai.google.dev/) — AI-powered analysis.

---

**ExportReady AI — From export requirements to evidence-based readiness.**
