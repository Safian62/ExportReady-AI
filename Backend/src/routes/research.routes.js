
const express = require("express");
const router = express.Router();
const { searchWeb, scrapePage } = require("../services/olostep.service");
const {
  researchExportRequirements,
} = require("../services/research.service");

router.get("/test", async (req, res) => {
  try {
    const { searchWeb } = require("../services/olostep.service");

    const results = await searchWeb(
      "Official European Union import requirements for textile clothing from Pakistan"
    );

    res.json({
      success: true,
      count: results.length,
      results,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/scrape-test", async (req, res) => {
  try {
    const url =
      "https://tdap.gov.pk/wp-content/uploads/2022/04/Certification-requirements.pdf";

    const content = await scrapePage(url);

    res.json({
      success: true,
      source: url,
      contentLength: content.length,
      preview: content.slice(0, 5000),
    });
  } catch (error) {
    console.error("Olostep scrape error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/run", async (req, res) => {
  try {
    const research = await researchExportRequirements();

    res.json({
      success: true,
      research,
    });
  } catch (error) {
    console.error("Research error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
