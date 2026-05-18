import "dotenv/config";
import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT) || 3000;
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "tabtech-captive-portal-api",
    phase: 1,
  });
});

app.listen(port, () => {
  console.log(`TabTech API listening on http://localhost:${port}`);
});
