import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import SurveyForm from "./pages/SurveyForm";
import Dashboard from "./pages/Dashboard";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <header className="nav">
        <div className="brand">Wellbeing Survey</div>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
            Survey
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
            Dashboard
          </NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<SurveyForm />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>

      <footer className="footer">Built for anonymous insights • No PII stored</footer>
    </BrowserRouter>
  );
}
