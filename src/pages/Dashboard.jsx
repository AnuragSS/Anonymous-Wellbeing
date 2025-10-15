import { useEffect, useState, useRef } from "react";
import { Chart as ChartJS } from "chart.js/auto";
import { Bar } from "react-chartjs-2";
import API from "../api";
import Spinner from "../components/Spinner";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const chartRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    API.get("/survey/stats")
      .then((res) => {
        if (mounted) setStats(res.data);
      })
      .catch((e) => {
        console.error(e);
        setErr("Failed to load stats.");
      })
      .finally(() => setLoading(false));
    return () => (mounted = false);
  }, []);

  if (loading) {
    return (
      <section className="card animate-pop">
        <Spinner label="Loading live stats…" />
      </section>
    );
  }

  if (err) {
    return (
      <section className="card animate-pop">
        <p className="toast toast-error">{err}</p>
      </section>
    );
  }

  if (!stats || stats.total === 0) {
    return (
      <section className="card animate-pop">
        <h1>Survey Dashboard</h1>
        <p className="muted">No submissions yet — be the first to submit!</p>
      </section>
    );
  }

  // === Gradient Backgrounds for Bars ===
  const createGradient = (ctx, area) => {
    const gradient = ctx.createLinearGradient(0, area.bottom, 0, area.top);
    gradient.addColorStop(0, "rgba(37, 99, 235, 0.2)");  // bottom soft blue
    gradient.addColorStop(0.5, "rgba(59, 130, 246, 0.6)"); // mid intense
    gradient.addColorStop(1, "rgba(96, 165, 250, 0.9)");  // top glow
    return gradient;
  };

  const chartData = {
    labels: [
      "Mood",
      "Stress",
      "Sleep",
      "Energy",
      "Focus",
      "Work–Life Balance",
      "Overall Happiness"
    ],
    datasets: [
      {
        label: "Average Rating (1–5)",
        data: [
          parseFloat(stats.averages?.mood) || 0,
          parseFloat(stats.averages?.stress) || 0,
          parseFloat(stats.averages?.sleep) || 0,
          parseFloat(stats.averages?.energy) || 0,
          parseFloat(stats.averages?.focus) || 0,
          parseFloat(stats.averages?.workLifeBalance) || 0,
          parseFloat(stats.averages?.overallHappiness) || 0
        ],
        backgroundColor: function (context) {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return "rgba(96,165,250,0.8)";
          return createGradient(ctx, chartArea);
        },
        borderColor: "#3b82f6",
        borderWidth: 1.5,
        borderRadius: 8,
        hoverBackgroundColor: "#60a5fa",
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    animation: {
      duration: 1200,
      easing: "easeInOutQuart"
    },
    plugins: {
      legend: {
        labels: { color: "#cbd5e1" },
      },
      tooltip: {
        backgroundColor: "#0f172a",
        titleColor: "#fff",
        bodyColor: "#e2e8f0",
        borderColor: "#3b82f6",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: { color: "#cbd5e1", font: { size: 13 } },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
      y: {
        beginAtZero: true,
        max: 5,
        ticks: { color: "#cbd5e1", stepSize: 1 },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
  };

  return (
    <section className="card animate-pop">
      <h1>Survey Dashboard</h1>
      <p className="muted">
        Total Submissions: <strong>{stats.total}</strong>
      </p>

      <div className="chart-wrap">
        <Bar ref={chartRef} data={chartData} options={chartOptions} />
      </div>

      <h3>Category Breakdown</h3>
      <div className="list">
        {Object.entries(stats.breakdowns || {}).map(([key, value]) => (
          <div key={key} className="category-group">
            <strong className="capitalize">{key}</strong>
            <ul>
              {Object.entries(value).map(([label, count]) => (
                <li key={label} className="muted">
                  {label}: <span className="chip">{count}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
