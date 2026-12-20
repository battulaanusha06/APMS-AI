import { Menu, X, Home, LogOut } from "lucide-react";
﻿import { useEffect,  useState  } from "react";
import { useNavigate } from "react-router-dom";

const modules = [
  ["", "Notifications", "Broadcast department circulars, review schedules and delay alerts.", "notifications"],
  ["", "Batch Activities", "Monitor batch allocations and coordinator updates.", "batch-activities"],
  ["", "Previous Project Repository & Title Recommendation", "Audit historical projects and verify novelty compliance.", "project-repo-recommendation"],
  ["", "RM Activities", "Oversee Research Methodology milestones and evaluation rubrics.", "rm-activities"],
  ["", "Grievance System", "Resolve escalated student or guide project concerns.", "grievance-system"],
  ["", "Technical Paper Writing", "Track departmental publication readiness and conference targets.", "technical-paper-writing"]
];

export default function HodDashboard() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username || "Head of Department";
  const initials = fullName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const [activeNav, setActiveNav] = useState("Department Overview");

  const openModule = (slug) => {
    sessionStorage.setItem("apms_role_label", "HOD");
    sessionStorage.setItem("apms_dashboard_path", "/hod-coordinator");
    navigate(`/modules/${slug}`);
  };

  return (
    <div className="student-shell">
      <header className="mobile-dashboard-header">
        <div className="mobile-header-left">
          <button
            type="button"
            className="mobile-icon-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <span className="mobile-header-title">APMS-AI</span>
        </div>
        <div className="mobile-header-actions">
          <button
            type="button"
            className="mobile-icon-btn"
            onClick={() => { setMobileMenuOpen(false); navigate("/"); }}
            aria-label="Go to Home"
          >
            <Home size={18} />
          </button>
          <button
            type="button"
            className="mobile-icon-btn"
            onClick={() => {
              sessionStorage.removeItem("apms_user");
              setMobileMenuOpen(false);
              navigate("/");
            }}
            aria-label="Sign out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>
      <div
        className={mobileMenuOpen ? "mobile-drawer-overlay show" : "mobile-drawer-overlay"}
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside className={mobileMenuOpen ? "student-sidebar mobile-open" : "student-sidebar"}>
        <a className="student-brand" href="#top">
          <div className="brand-logo">A</div>
          <div>
            <strong>APMS-AI</strong>
            <small>HOD · {user.department || "DEPT"}</small>
          </div>
        </a>
        <div className="sidebar-label">HOD & GUIDE PORTAL</div>
        <nav>
          <button className={activeNav === "Department Overview" ? "active" : ""} onClick={() => { setActiveNav("Department Overview"); document.getElementById("top")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span>⌂</span> Department Overview
          </button>
          <button className={activeNav === "AI Delayed-Batch Insights" ? "active" : ""} onClick={() => { setActiveNav("AI Delayed-Batch Insights"); document.getElementById("ai-delay-risk")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span>✦</span> AI Delayed-Batch Insights
          </button>
          <button className={activeNav === "All Department Batches" ? "active" : ""} onClick={() => { setActiveNav("All Department Batches"); document.getElementById("all-batches-table")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span>▣</span> All Department Batches
          </button>
          <button className={activeNav === "My Mentored Batches" ? "active" : ""} onClick={() => { setActiveNav("My Mentored Batches"); document.getElementById("hod-mentored-section")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span></span> My Mentored Batches
          </button>
          <button className={activeNav === "Six Core Modules" ? "active" : ""} onClick={() => { setActiveNav("Six Core Modules"); document.getElementById("hod-modules")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span>▦</span> Six Core Modules
          </button>
        </nav>
        <button className="sidebar-logout" onClick={() => { sessionStorage.removeItem("apms_user"); navigate("/"); }}>
           Sign out
        </button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">AITAM TEKKALI · DEPT. OF {user.department || "NOT SET"}</span>
            <h1>HOD Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>{user.college_id || "ID Not Set"} · Head of Department</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>DUAL-ROLE INSTITUTIONAL WORKSPACE</span>
            <h2>Department of {user.department || "—"} — Project Oversight</h2>
            <p>Email: {user.email || "Not provided"} · Mobile: {user.mobile || "Not provided"}</p>
          </div>
          <div className="batch-chip">
            <small>DEPARTMENT STATUS</small>
            <strong>NO BATCHES ADDED YET</strong>
          </div>
        </section>

        <section className="stat-grid">
          <article className="stat-card"><span>TOTAL DEPT BATCHES</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>FACULTY GUIDES</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>AI DELAYED / AT-RISK</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>HOD MENTORED BATCHES</span><strong>00</strong><small>No data available</small></article>
        </section>

        <section className="content-card ai-summarizer-card" id="ai-delay-risk">
          <div className="card-heading">
            <div><span className="section-label">AI GOVERNANCE INSIGHTS</span><h2>AI Delayed-Batch Risk Analyzer</h2></div>
            <span className="status-pill muted">No Data</span>
          </div>
          <p className="helper-text">No batches added yet. Delayed-batch risk alerts will appear here automatically once weekly reporting begins.</p>
        </section>

        <section className="content-card" id="all-batches-table">
          <div className="card-heading">
            <div><span className="section-label">DEPARTMENT DIRECTORY</span><h2>All Project Batches, Roll Numbers & Guides</h2></div>
            <span className="count-chip">0 BATCHES</span>
          </div>
          <p className="helper-text">No batches added yet. Add real batch and guide allocations to populate this directory.</p>
        </section>

        <section className="content-card" id="hod-mentored-section">
          <div className="card-heading">
            <div><span className="section-label">HOD AS PROJECT GUIDE</span><h2>My Directly Mentored Batches</h2></div>
            <span className="count-chip">NOT ASSIGNED</span>
          </div>
          <p className="helper-text">No mentored batches assigned yet.</p>
        </section>

        <section className="content-card modules-area" id="hod-modules">
          <div className="card-heading">
            <div><span className="section-label">DEPARTMENT GOVERNANCE</span><h2>Six Core Modules</h2></div>
          </div>
          <div className="student-module-grid">
            {modules.map(([icon, name, desc, slug]) => (
              <article className="student-module" key={name}>
                <span>{icon}</span>
                <h3>{name}</h3>
                <p>{desc}</p>
                <button onClick={() => openModule(slug)}>Open module →</button>
              </article>
            ))}
          </div>
        </section>

        <footer className="student-footer"> 2026 APMS-AI Portal · AITAM Tekkali</footer>
      </main>
    </div>
  );
}
