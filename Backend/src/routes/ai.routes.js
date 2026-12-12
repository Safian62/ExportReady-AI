
const express = require("express");
const router = express.Router();

const { extractRequirements } = require("../services/gemini.service");

router.post("/test", async (req, res) => {
  try {
    const { researchContent, exportDetails } = req.body;

    if (!researchContent || !exportDetails) {
      return res.status(400).json({
        success: false,
        message: "researchContent and exportDetails are required",
      });
    }

    const result = await extractRequirements(
      researchContent,
      exportDetails
    );

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Gemini error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
