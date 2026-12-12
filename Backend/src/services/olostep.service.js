
const OLOSTEP_API_URL = "https://api.olostep.com/v1";

async function parseResponse(response, operation, url = "") {
  const rawBody = await response.text();

  let data = {};

  try {
    data = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    data = {};
  }

  if (!response.ok) {
    const requestId =
      response.headers.get("x-request-id") ||
      response.headers.get("request-id") ||
      "Not provided";

    console.error("Olostep API Error:", {
      operation,
      url,
      status: response.status,
      statusText: response.statusText,
      requestId,
      responseBody: rawBody.slice(0, 2000),
    });

    throw new Error(
      `Olostep ${operation} failed: ${response.status} ${response.statusText}. Request ID: ${requestId}`
    );
  }

  return data;
}

async function searchWeb(query) {
  const response = await fetch(`${OLOSTEP_API_URL}/searches`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OLOSTEP_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      limit: 5,
    }),
  });

  const data = await parseResponse(response, "search");

  return data.result?.links || [];
}

async function scrapePage(url) {
  const response = await fetch(`${OLOSTEP_API_URL}/scrapes`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OLOSTEP_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      url_to_scrape: url,
      formats: ["markdown"],
    }),
  });

  const data = await parseResponse(response, "scrape", url);

  return data.result?.markdown_content || "";
}

module.exports = { searchWeb, scrapePage };
