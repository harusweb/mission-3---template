import express from "express";
import cors from "cors";
import { config } from "./src/config/env.js";
import interviewRoutes from "./src/routes/interviewRoutes.js";

const app = express();

app.use(
  cors({
    origin: config.frontendOrigin,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "mission3-backend",
    model: config.claudeModel,
  });
});

app.use("/api/interview", interviewRoutes);

app.listen(config.port, () => {
  console.log(`Mission 3 backend running on http://localhost:${config.port}`);
});
