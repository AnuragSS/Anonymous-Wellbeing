import { useState } from "react";
import API from "../api";
import Spinner from "../components/Spinner";

const initialState = {
  mood: 3,
  stress: 3,
  sleep: 3,
  energy: 3,
  focus: 3,
  workLifeBalance: 3,
  overallHappiness: 3,
  activity: "",
  social: "",
  screenTime: "",
  nutrition: "",
  recommendation: ""
};

export default function SurveyForm() {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const onChange = (key) => (e) => {
    const value = e.target.type === "range" ? Number(e.target.value) : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const validate = () => {
    const required = ["activity", "social", "screenTime", "nutrition", "recommendation"];
    for (const k of required) {
      if (!form[k]) return `Please select a value for "${k}".`;
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    const err = validate();
    if (err) {
      setMsg({ type: "error", text: err });
      return;
    }

    setLoading(true);
    try {
      await API.post("/survey", form);
      setMsg({ type: "success", text: "Submitted anonymously. Thank you! 🎉" });
      setForm(initialState);
    } catch (e2) {
      console.error(e2);
      setMsg({ type: "error", text: "Could not submit. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card animate-pop">
      <h1>Anonymous Wellbeing Survey</h1>

      <form onSubmit={handleSubmit} className="grid">
        {/* Sliders */}
        {[
          { id: "mood", label: "Mood (1–5)" },
          { id: "stress", label: "Stress (1–5)" },
          { id: "sleep", label: "Sleep Quality (1–5)" },
          { id: "energy", label: "Energy (1–5)" },
          { id: "focus", label: "Focus (1–5)" },
          { id: "workLifeBalance", label: "Work–Life Balance (1–5)" },
          { id: "overallHappiness", label: "Overall Happiness (1–5)" }
        ].map((f) => (
          <div className="field" key={f.id}>
            <label htmlFor={f.id}>{f.label}</label>
            <input
              id={f.id}
              type="range"
              min="1"
              max="5"
              value={form[f.id]}
              onChange={onChange(f.id)}
            />
            <div className="range-value">{form[f.id]}</div>
          </div>
        ))}

        {/* Dropdowns */}
        <div className="field">
          <label>Physical Activity</label>
          <select value={form.activity} onChange={onChange("activity")}>
            <option value="">Select…</option>
            <option>Daily</option>
            <option>3–4 times a week</option>
            <option>Rarely</option>
            <option>Never</option>
          </select>
        </div>

        <div className="field">
          <label>Social Interaction</label>
          <select value={form.social} onChange={onChange("social")}>
            <option value="">Select…</option>
            <option>Daily</option>
            <option>A few times a week</option>
            <option>Once a week</option>
            <option>Rarely/Never</option>
          </select>
        </div>

        <div className="field">
          <label>Daily Screen Time</label>
          <select value={form.screenTime} onChange={onChange("screenTime")}>
            <option value="">Select…</option>
            <option>&lt; 2 hours</option>
            <option>2–5 hours</option>
            <option>5–8 hours</option>
            <option>&gt; 8 hours</option>
          </select>
        </div>

        <div className="field">
          <label>Nutrition Quality</label>
          <select value={form.nutrition} onChange={onChange("nutrition")}>
            <option value="">Select…</option>
            <option>Great</option>
            <option>Okay</option>
            <option>Poor</option>
          </select>
        </div>

        <div className="field">
          <label>Recommend wellbeing sessions?</label>
          <select value={form.recommendation} onChange={onChange("recommendation")}>
            <option value="">Select…</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>

        <div className="actions">
          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Submitting…" : "Submit"}
          </button>
        </div>
      </form>

      {loading && <Spinner label="Sending your anonymous response…" />}

      {msg.text && (
        <p
          role="alert"
          className={`toast ${msg.type === "error" ? "toast-error" : "toast-success"} animate-fade`}
        >
          {msg.type === "error" ? "✗ " : "✓ "} {msg.text}
        </p>
      )}
    </section>
  );
}
