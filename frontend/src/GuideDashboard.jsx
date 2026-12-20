import { Menu, X, Home, LogOut } from "lucide-react";
﻿import { useEffect,  useState  } from "react";
import { useNavigate } from "react-router-dom";

const modules = [
  ["", "Notifications", "Send batch alerts, review updates and deadline reminders.", "notifications"],
  ["", "Batch Activities", "Monitor batch schedules, review meetings and milestones.", "batch-activities"],
  ["", "Previous Project Repository & Title Recommendation", "Check past projects and verify title novelty.", "project-repo-recommendation"],
  ["", "RM Activities", "Evaluate research methodology tasks and documentation.", "rm-activities"],
  ["", "Grievance System", "View and respond to batch or academic project concerns.", "grievance-system"],
  ["", "Technical Paper Writing", "Review draft manuscripts and suggest structural improvements.", "technical-paper-writing"]
];

export default function GuideDashboard() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username || "Faculty Guide";
  const initials = fullName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const [activeNav, setActiveNav] = useState("Dashboard");

  const navItems = [
    ["Dashboard", "top", "⌂"],
    ["Assigned Batches", "assigned-batches", ""],
    ["Batch Project Details", "batch-details", "▣"],
    ["Weekly Progress Review", "weekly-review", "◷"],
    ["AI Progress Summarizer", "ai-summarizer", "✦"],
    ["Guide Feedback", "guide-feedback", "✎"],
    ["Six Core Modules", "guide-modules", "▦"]
  ];

  const scrollTo = (id, label) => {
    setActiveNav(label);
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openModule = (slug) => {
    sessionStorage.setItem("apms_role_label", "Guide");
    sessionStorage.setItem("apms_dashboard_path", "/guide");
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
            <small>GUIDE PORTAL</small>
          </div>
        </a>
        <div className="sidebar-label">SUPERVISION WORKSPACE</div>
        <nav>
          {navItems.map(([label, target, icon]) => (
            <button
              key={label}
              className={activeNav === label ? "active" : ""}
              onClick={() => scrollTo(target, label)}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </nav>
        <button className="sidebar-logout" onClick={() => { sessionStorage.removeItem("apms_user"); navigate("/"); }}>
           Sign out
        </button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">FACULTY SUPERVISION · {user.department || "DEPARTMENT NOT SET"}</span>
            <h1>Guide Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>{user.college_id || "ID Not Set"} · {user.department || "—"}</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>FACULTY WORKSPACE</span>
            <h2>Welcome, {fullName}</h2>
            <p>Email: {user.email || "Not provided"} · Mobile: {user.mobile || "Not provided"}</p>
          </div>
          <div className="batch-chip">
            <small>ASSIGNED LOAD</small>
            <strong>NO BATCHES ASSIGNED</strong>
          </div>
        </section>

        <section className="stat-grid">
          <article className="stat-card"><span>ASSIGNED BATCHES</span><strong>00</strong><small>No batches assigned yet</small></article>
          <article className="stat-card"><span>PENDING REVIEWS</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>SUBMISSIONS RECEIVED</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>REVIEWED / VERIFIED</span><strong>00</strong><small>No data available</small></article>
        </section>

        <section className="content-card" id="assigned-batches">
          <div className="card-heading">
            <div><span className="section-label">BATCH SUPERVISION</span><h2>My Assigned Project Batches</h2></div>
            <span className="count-chip">NO DATA</span>
          </div>
          <p className="helper-text">No batches assigned yet. Once the coordinator maps student batches to you, they will appear here.</p>
        </section>

        <section className="content-card" id="batch-details">
          <div className="card-heading">
            <div><span className="section-label">WORKSPACE</span><h2>Selected Batch Project Details</h2></div>
            <span className="status-pill muted">Not Assigned</span>
          </div>
          <p className="helper-text">No data available yet.</p>
        </section>

        <section className="content-card" id="weekly-review">
          <div className="card-heading">
            <div><span className="section-label">BATCH SUBMISSIONS</span><h2>Weekly Progress Reports</h2></div>
            <span className="count-chip">NO DATA</span>
          </div>
          <p className="helper-text">No weekly progress submissions received yet.</p>
        </section>

        <div className="two-column">
          <section className="content-card ai-summarizer-card" id="ai-summarizer">
            <div className="card-heading">
              <div><span className="section-label">AI REVIEW ASSISTANT</span><h2>AI Weekly Progress Summarizer</h2></div>
            </div>
            <p className="helper-text">No submission selected. Once a batch submits a weekly report, AI summaries will be generated here.</p>
          </section>

          <section className="content-card" id="guide-feedback">
            <div className="card-heading">
              <div><span className="section-label">FACULTY EVALUATION</span><h2>Guide Remarks & Feedback</h2></div>
            </div>
            <p className="helper-text">No active batch report available for review.</p>
          </section>
        </div>

        <section className="content-card modules-area" id="guide-modules">
          <div className="card-heading">
            <div><span className="section-label">FACULTY FUNCTIONALITIES</span><h2>Six Core Modules</h2></div>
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
