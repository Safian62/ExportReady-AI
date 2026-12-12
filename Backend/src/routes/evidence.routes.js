const express = require("express");
const multer = require("multer");
const fs = require("fs/promises");

const {
  extractPdfText,
  analyzeEvidence,
} = require("../services/evidence.service");
const {
  analyzeMultipleDocuments,
} = require("../services/evidence-analysis.service");

const router = express.Router();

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

// Single PDF extraction
router.post("/upload", upload.single("document"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please upload a PDF document.",
    });
  }

  try {
    const extractedText = await extractPdfText(req.file.path);

    if (!extractedText) {
      return res.status(422).json({
        success: false,
        message: "No readable text found in this PDF.",
      });
    }

    res.json({
      success: true,
      message: "Document uploaded and processed.",
      document: {
        originalName: req.file.originalname,
        size: req.file.size,
        extractedCharacters: extractedText.length,
        preview: extractedText.slice(0, 3000),
      },
    });
  } catch (error) {
    console.error("PDF extraction error:", error.message);

    res.status(500).json({
      success: false,
      message: "Could not process the PDF document.",
    });
  } finally {
    await fs.unlink(req.file.path).catch(() => {});
  }
});

// Multiple PDF evidence analysis

router.post("/analyze", upload.array("documents", 10), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please upload at least one PDF document.",
    });
  }

  try {
    const requirements = JSON.parse(req.body.requirements || "[]");

    if (!Array.isArray(requirements) || requirements.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid requirements.",
      });
    }

    const analysis = await analyzeMultipleDocuments(req.files, requirements);

    res.json({
      success: true,
      message: "Evidence analysis completed.",
      ...analysis,
    });
  } catch (error) {
    console.error("Evidence analysis error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to analyze documents.",
    });
  } finally {
    await Promise.all(
      req.files.map((file) => fs.unlink(file.path).catch(() => {})),
    );
  }
});

module.exports = router;
