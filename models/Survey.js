import mongoose from "mongoose";

const surveySchema = new mongoose.Schema(
  {
    // Quantitative fields (1–5)
    mood: { type: Number, required: true },
    stress: { type: Number, required: true },
    sleep: { type: Number, required: true },
    energy: { type: Number, required: true },
    focus: { type: Number, required: true },
    workLifeBalance: { type: Number, required: true },
    overallHappiness: { type: Number, required: true },

    // Qualitative (categorical)
    activity: { type: String, default: "Unknown" },
    social: { type: String, default: "Unknown" },
    screenTime: { type: String, default: "Unknown" },
    nutrition: { type: String, default: "Unknown" },
    recommendation: { type: String, default: "Unknown" },

    // Metadata
    createdAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Survey", surveySchema);
