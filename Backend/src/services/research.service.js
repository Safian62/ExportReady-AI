const { searchWeb, scrapePage } = require("./olostep.service");

const COUNTRY_CONFIG = {
  Germany: {
    region: "European Union",
    domains: ["europa.eu", "ec.europa.eu", "trade.ec.europa.eu"],
  },
  Japan: {
    region: "Japan",
    domains: ["go.jp"],
  },
};

const ORIGIN_DOMAINS = {
  Pakistan: ["tdap.gov.pk", "gov.pk"],
};

function isOfficialSource(url, allowedDomains) {
  try {
    const hostname = new URL(url).hostname.toLowerCase();

    return allowedDomains.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
    );
  } catch {
    return false;
  }
}
 function getScrapeUrl(url) {
        try {
          const parsedUrl = new URL(url);

          // EUR-Lex PDF pages often time out during scraping.
          // Convert them to their HTML equivalent.
          if (
            parsedUrl.hostname === "eur-lex.europa.eu" &&
            parsedUrl.pathname.includes("/legal-content/") &&
            parsedUrl.pathname.endsWith("/PDF/")
          ) {
            parsedUrl.pathname = parsedUrl.pathname.replace(
              /\/PDF\/$/,
              "/HTML/",
            );

            return parsedUrl.toString();
          }

          return url;
        } catch {
          return url;
        }
      }

function getSourceScore(source, product, destination) {
  const text = `${source.title} ${source.url}`.toLowerCase();

  const productWords = product
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 2);

  let score = 0;

  if (text.includes(destination.toLowerCase())) score += 5;

  for (const word of productWords) {
    if (text.includes(word)) score += 2;
  }

  if (/import|customs|export|regulation|requirements/.test(text)) {
    score += 3;
  }

  if (/labelling|labeling|safety|chemical|textile|certificate/.test(text)) {
    score += 2;
  }

  return score;
}

async function conductResearch(exportDetails) {
  const { product, origin, destination } = exportDetails;

  const destinationConfig = COUNTRY_CONFIG[destination];
  const originDomains = ORIGIN_DOMAINS[origin] || [];

  if (!destinationConfig) {
    throw new Error(`Research for ${destination} is not supported yet.`);
  }

  const destinationDomains = destinationConfig.domains;

  const queries = [
    `site:${destinationDomains.join(" OR site:")} official ${product} import requirements ${destination}`,
    `site:${destinationDomains.join(" OR site:")} official ${product} product safety labelling customs regulations`,
    `site:${originDomains.join(" OR site:")} official export documentation ${product} ${origin}`,
  ].filter((query) => !query.includes("site: official"));

  const searchResults = await Promise.all(
    queries.map((query) => searchWeb(query)),
  );

  const uniqueSources = new Map();

  for (const results of searchResults) {
    for (const result of results) {
      if (!result.url) continue;

      const isDestinationSource = isOfficialSource(
        result.url,
        destinationDomains,
      );

      const isOriginSource = isOfficialSource(result.url, originDomains); 
         

      if (!isDestinationSource && !isOriginSource) continue;

      uniqueSources.set(result.url, {
        url: result.url,
        title: result.title || "Official source",
        jurisdiction: isDestinationSource ? destinationConfig.region : origin,
      });
    }
  }

  const selectedSources = [...uniqueSources.values()]
    .map((source) => ({
      ...source,
      score: getSourceScore(source, product, destination),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  if (!selectedSources.length) {
    throw new Error(
      "No relevant official sources found. Try a more specific product name.",
    );
  }

  const scrapedSources = await Promise.all(
    selectedSources.map(async (source) => {
      try {
        const scrapeUrl = getScrapeUrl(source.url);

        console.log("Scraping source:", {
          originalUrl: source.url,
          scrapeUrl,
        });

        const content = await scrapePage(scrapeUrl);
        return {
          ...source,
          content: content.slice(0, 10000),
          scrapeSuccess: Boolean(content),
        };
      } catch (error) {
        console.error(`Scraping failed: ${source.url}`, error.message);

        return {
          ...source,
          content: "",
          scrapeSuccess: false,
        };
      }
    }),
  );

  const usableSources = scrapedSources.filter(
    (source) => source.scrapeSuccess && source.content.trim().length > 100,
  );

  if (!usableSources.length) {
    throw new Error("Could not extract content from official sources.");
  }

  return {
    exportDetails,
    sources: usableSources,
  };
}

module.exports = { conductResearch };
