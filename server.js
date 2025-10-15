import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import surveyRoutes from "./routes/surveyRoutes.js";

// --- Load environment variables ---
dotenv.config();

const app = express();

// --- Security & core middleware ---
app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));

// --- CORS CONFIG (no manual app.options needed) ---
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";
const corsOptions = {
  origin: FRONTEND_ORIGIN,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
  optionsSuccessStatus: 204, // for older browsers
};
app.use(cors(corsOptions)); // ✅ handles preflight internally

// --- Health check ---
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "API is healthy" });
});

// --- API routes ---
app.use("/api/survey", surveyRoutes);

// --- Root route ---
app.get("/", (req, res) => {
  res.send("🧠 Anonymous Wellbeing Survey API running (no PII logged)");
});

// --- Startup ---
const PORT = process.env.PORT || 5000;
const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`🌐 CORS Origin: ${FRONTEND_ORIGIN}`);
    });

    // graceful shutdown
    const shutdown = () => {
      console.log("\n🛑 Shutting down gracefully...");
      server.close(() => process.exit(0));
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (err) {
    console.error("❌ Server startup error:", err.message);
    process.exit(1);
  }
};

startServer();
