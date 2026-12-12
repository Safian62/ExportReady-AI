const express = require("express");
const multer = require("multer");
const fs = require("fs/promises");

const router = express.Router();

const {
  analyzeMultipleDocuments,
} = require("../services/evidence-analysis.service");

const { conductResearch } = require("../services/research.service");
const { extractRequirements } = require("../services/gemini.service");

const upload = multer({
  dest: "uploads/",
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 10,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed."));
    }
  },
});

function getErrorStatus(error) {
  const message = error.message || "";

  if (
    message.toLowerCase().includes("quota") ||
    message.includes("RESOURCE_EXHAUSTED")
  ) {
    return 429;
  }

  return 500;
}

router.post("/run", async (req, res) => {
  try {
    const { product, origin, destination, hsCode } = req.body;

    if (!product || !origin || !destination) {
      return res.status(400).json({
        success: false,
        message: "Product, origin and destination are required.",
      });
    }

    const exportDetails = {
      product,
      origin,
      destination,
      hsCode: hsCode || "Not provided",
    };

    console.log("Starting export investigation...");

    const researchData = await conductResearch(exportDetails);
    const analysis = await extractRequirements(researchData);

    return res.json({
      success: true,
      message: "Export investigation completed.",
      data: analysis,
    });
  } catch (error) {
    console.error("Investigation error:", error.message);

    return res.status(getErrorStatus(error)).json({
      success: false,
      message: error.message || "Investigation failed.",
    });
  }
});

router.post(
  "/run-with-evidence",
  upload.array("documents", 10),
  async (req, res) => {
    const files = req.files || [];

    try {
      if (files.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Please upload at least one PDF document.",
        });
      }

      const { product, origin, destination, hsCode } = req.body;

      if (!product || !origin || !destination) {
        return res.status(400).json({
          success: false,
          message: "Product, origin and destination are required.",
        });
      }

      const exportDetails = {
        product,
        origin,
        destination,
        hsCode: hsCode || "Not provided",
      };

      console.log("Starting investigation with evidence...");

      console.time("Research");
      const researchData = await conductResearch(exportDetails);
      console.timeEnd("Research");

      console.time("Gemini Requirements");
      const researchAnalysis = await extractRequirements(researchData);
      console.timeEnd("Gemini Requirements");

      if (!researchAnalysis.requirements?.length) {
        return res.status(422).json({
          success: false,
          message: "No supported requirements were extracted.",
        });
      }

      console.time("Evidence Analysis");
      const evidenceAnalysis = await analyzeMultipleDocuments(
        files,
        researchAnalysis.requirements,
      );
      console.timeEnd("Evidence Analysis");

      return res.json({
        success: true,
        message: "Investigation and evidence analysis completed.",
        investigation: researchAnalysis,
        evidence: evidenceAnalysis,
      });
    } catch (error) {
      console.error("Investigation with evidence error:", error);

      return res.status(getErrorStatus(error)).json({
        success: false,
        message: error.message || "Investigation failed.",
      });
    } finally {
      await Promise.all(
        files.map((file) => fs.unlink(file.path).catch(() => {})),
      );
    }
  },
);

module.exports = router;
