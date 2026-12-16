import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, TrendingUp, Award, LogOut, Bell, Users, ClipboardList, BookOpen, ShieldAlert, FilePenLine, Lightbulb } from "lucide-react";

const modules = [
  ["01", "Notifications", "Announcements, weekly submission deadlines, guide feedback and review alerts.", "notifications"],
  ["02", "Batch Activities", "Shared batch workspace where team members collaborate on one project and one weekly timeline.", "batch-activities"],
  ["03", "Previous Project Repository & Title Recommendation", "Curated archive of past AITAM projects paired with AI topic suggestions and duplicate similarity checks.", "project-repo-recommendation"],
  ["04", "RM Activities", "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.", "rm-activities"],
  ["05", "Grievance System", "Transparent channel for students and guides to raise and track project-related concerns.", "grievance-system"],
  ["06", "Technical Paper Writing", "Guided manuscript preparation, formatting checks and publication readiness support.", "technical-paper-writing"]
];

export default function DirectorDashboard() {
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");

  return (
    <div className="student-shell">
      <aside className="student-sidebar">
        <a className="student-brand" href="#top">
          <div className="brand-logo">A</div>
          <div>
            <strong>APMS-AI</strong>
            <small>DIRECTOR PORTAL · AITAM</small>
          </div>
        </a>
        <div className="sidebar-label">STRATEGIC OVERSIGHT</div>
        <nav>
          <button className="active" onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}>
            <LayoutDashboard size={15} /> Executive Summary
          </button>
          <button onClick={() => document.getElementById("benchmarks")?.scrollIntoView({ behavior: "smooth" })}>
            <TrendingUp size={15} /> Strategic KPIs
          </button>
          <button onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}>
            <Award size={15} /> Core Modules
          </button>
        </nav>
        <button className="sidebar-logout" onClick={() => navigate("/")}>
          <LogOut size={15} /> Sign out
        </button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">ADITYA EDUCATIONAL SOCIETY · TEKKALI</span>
            <h1>Director Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">DR</div>
            <div>
              <strong>Prof. V. V. Nageswara Rao</strong>
              <small>DIR2026001 · Director, AITAM Tekkali</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>STRATEGIC LEADERSHIP WORKSPACE</span>
            <h2>Welcome, Director · AITAM Tekkali</h2>
            <p>High-level overview of institutional innovation, industry-aligned capstone projects, and research publication metrics.</p>
          </div>
          <div className="batch-chip">
            <small>ACADEMIC YEAR</small>
            <strong>2026–2027 · AUTONOMOUS</strong>
          </div>
        </section>

        {notice && (
          <div className="dashboard-notice">
            <span>{notice}</span>
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        <section className="stat-grid">
          <article className="stat-card"><span>INDUSTRY PROJECTS</span><strong>42</strong><small>25.6% industry-mentored batches</small></article>
          <article className="stat-card"><span>AI & ML CAPSTONES</span><strong>68</strong><small>Across CSM, CSE & CSD</small></article>
          <article className="stat-card"><span>PAPER SUBMISSIONS</span><strong>54</strong><small>IEEE / Springer / Scopus targets</small></article>
          <article className="stat-card"><span>PATENT PROPOSALS</span><strong>11</strong><small>Screened via R&D Cell</small></article>
        </section>

        <section className="content-card" id="benchmarks">
          <div className="card-heading">
            <div>
              <span className="section-label">INSTITUTIONAL OUTCOMES</span>
              <h2>Strategic Project Quality & Innovation Benchmarks</h2>
            </div>
            <span className="status-pill green">NAAC A+ Aligned</span>
          </div>
          <div className="table-wrap">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>STRATEGIC PARAMETER</th>
                  <th>TARGET (AY 2026–27)</th>
                  <th>CURRENT ACHIEVEMENT</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>On-Time Weekly Progress Reporting</strong></td><td>95%</td><td>90.2%</td><td><span className="status-pill green">On Track</span></td></tr>
                <tr><td><strong>Zero-Similarity Original Project Titles</strong></td><td>100%</td><td>98.8% (AI Verified)</td><td><span className="status-pill green">Verified</span></td></tr>
                <tr><td><strong>Scopus / IEEE Conference Manuscripts</strong></td><td>60 Papers</td><td>54 Drafts Ready</td><td><span className="status-pill amber">In Progress</span></td></tr>
                <tr><td><strong>Societal & Rural Impact Projects</strong></td><td>30 Batches</td><td>34 Batches</td><td><span className="status-pill green">Exceeded</span></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="content-card modules-area" id="modules">
          <div className="card-heading">
            <div>
              <span className="section-label">INSTITUTIONAL ACCESS</span>
              <h2>Six Core Modules</h2>
            </div>
          </div>
          <div className="student-module-grid">
            {modules.map(([icon, name, desc, slug]) => (<article className="student-module" key={name} style={{ cursor: "pointer" }} onClick={() => { sessionStorage.setItem("apms_role_label", "Director"); sessionStorage.setItem("apms_dashboard_path", "/director"); navigate("/modules/" + slug); }}><span style={{ fontWeight: 800, fontSize: "13px", color: "#a32026" }}>{icon}</span><h3>{name}</h3><p>{desc}</p><button type="button" onClick={(e) => { e.stopPropagation(); sessionStorage.setItem("apms_role_label", "Director"); sessionStorage.setItem("apms_dashboard_path", "/director"); navigate("/modules/" + slug); }}>Open module ?</button></article>))}
          </div>
        </section>

        <footer className="student-footer">© 2026 APMS-AI · Aditya Institute of Technology and Management, Tekkali</footer>
      </main>
    </div>
  );
}
