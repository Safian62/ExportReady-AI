
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const researchRoutes = require("./routes/research.routes");
const aiRoutes = require("./routes/ai.routes");
const investigationRoutes = require("./routes/investigation.routes");
const evidenceRoutes = require("./routes/evidence.routes");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "ExportReady AI backend is running!",
  });
});


const PORT = process.env.PORT || 5000;

app.use("/api/research", researchRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/investigations", investigationRoutes);
app.use("/api/evidence", evidenceRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
