import express from "express";
import Survey from "../models/Survey.js";

const router = express.Router();

// --- POST new survey ---
router.post("/", async (req, res) => {
  try {
    const newSurvey = new Survey(req.body);
    await newSurvey.save();
    res.status(201).json({ message: "Survey saved" });
  } catch (err) {
    console.error("❌ Save error:", err.message);
    res.status(500).json({ error: "Failed to save survey" });
  }
});

// --- GET aggregated survey statistics ---
router.get("/stats", async (req, res) => {
  try {
    const surveys = await Survey.find();

    if (surveys.length === 0) {
      return res.status(200).json({
        message: "No data yet",
        total: 0,
        averages: {},
        breakdowns: {}
      });
    }

    // --- Numeric fields for averages ---
    const numericFields = [
      "mood",
      "stress",
      "sleep",
      "energy",
      "focus",
      "workLifeBalance",
      "overallHappiness"
    ];

    const averages = {};
    for (const field of numericFields) {
      const sum = surveys.reduce((acc, s) => acc + (Number(s[field]) || 0), 0);
      // ✅ Convert to number (not string)
      averages[field] = parseFloat((sum / surveys.length).toFixed(2));
    }

    // --- Categorical fields for frequency counts ---
    const categoryFields = [
      "activity",
      "social",
      "screenTime",
      "nutrition",
      "recommendation"
    ];

    const breakdowns = {};
    for (const cat of categoryFields) {
      breakdowns[cat] = {};
      for (const s of surveys) {
        const value = s[cat] || "Unknown";
        breakdowns[cat][value] = (breakdowns[cat][value] || 0) + 1;
      }
    }

    // --- Final structured response ---
    res.status(200).json({
      total: surveys.length,
      averages,
      breakdowns
    });

  } catch (err) {
    console.error("❌ Stats error:", err.message);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

export default router;
