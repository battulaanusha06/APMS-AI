import { Menu, X, Home, LogOut } from "lucide-react";
﻿import { useEffect,  useState  } from "react";
import { useNavigate } from "react-router-dom";

const modules = [
  ["", "Notifications", "Send batch alerts, schedule notices and deadline reminders.", "notifications"],
  ["", "Batch Activities", "Manage shared batch schedules and milestone calendars.", "batch-activities"],
  ["", "Previous Project Repository & Title Recommendation", "Check title uniqueness before locking batch topics.", "project-repo-recommendation"],
  ["", "RM Activities", "Coordinate Research Methodology schedules and rubrics.", "rm-activities"],
  ["", "Grievance System", "Address student and guide allocation grievances.", "grievance-system"],
  ["", "Technical Paper Writing", "Monitor manuscript submission timelines.", "technical-paper-writing"]
];

export default function CoordinatorDashboard() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username || "Project Coordinator";
  const initials = fullName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const [activeNav, setActiveNav] = useState("Overview");

  const openModule = (slug) => {
    sessionStorage.setItem("apms_role_label", "Coordinator");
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
            <small>COORDINATOR</small>
          </div>
        </a>
        <div className="sidebar-label">COORDINATION PORTAL</div>
        <nav>
          <button className={activeNav === "Overview" ? "active" : ""} onClick={() => { setActiveNav("Overview"); document.getElementById("top")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span>⌂</span> Overview
          </button>
          <button className={activeNav === "Batch Allocation" ? "active" : ""} onClick={() => { setActiveNav("Batch Allocation"); document.getElementById("allocations")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span></span> Batch Allocation
          </button>
          <button className={activeNav === "Six Core Modules" ? "active" : ""} onClick={() => { setActiveNav("Six Core Modules"); document.getElementById("coord-modules")?.scrollIntoView({ behavior: "smooth" }); }}>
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
            <h1>Coordinator Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>{user.college_id || "ID Not Set"} · Project Coordinator</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>ALLOCATION & SCHEDULER WORKSPACE</span>
            <h2>Welcome, {fullName}</h2>
            <p>Email: {user.email || "Not provided"} · Mobile: {user.mobile || "Not provided"}</p>
          </div>
          <div className="batch-chip">
            <small>ALLOCATIONS</small>
            <strong>NO DATA YET</strong>
          </div>
        </section>

        <section className="stat-grid">
          <article className="stat-card"><span>BATCHES CREATED</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>GUIDES ASSIGNED</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>PENDING TICKETS</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>ACTIVE SCHEDULES</span><strong>00</strong><small>No data available</small></article>
        </section>

        <section className="content-card" id="allocations">
          <div className="card-heading">
            <div><span className="section-label">BATCH & GUIDE MAPPING</span><h2>Batch Allocation Directory</h2></div>
            <span className="count-chip">NO DATA</span>
          </div>
          <p className="helper-text">No batches or faculty guide allocations have been added yet.</p>
        </section>

        <section className="content-card modules-area" id="coord-modules">
          <div className="card-heading">
            <div><span className="section-label">COORDINATOR TOOLS</span><h2>Six Core Modules</h2></div>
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
