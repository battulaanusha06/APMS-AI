import { useNavigate } from "react-router-dom";
import { LayoutDashboard, TrendingUp, Award, LogOut, Bell, Users, ClipboardList, BookOpen, ShieldAlert, FilePenLine, Menu, X, Home } from "lucide-react";

const modules = [
  { Icon: Bell, name: "Notifications", desc: "Executive alerts, institutional milestones and policy updates.", slug: "notifications" },
  { Icon: Users, name: "Batch Activities", desc: "Macro-level project progress across all programs.", slug: "batch-activities" },
  { Icon: BookOpen, name: "Previous Project Repository & Title Recommendation", desc: "Multi-year archive paired with AI novelty checks.", slug: "project-repo-recommendation" },
  { Icon: ClipboardList, name: "RM Activities", desc: "Institutional research methodology standards.", slug: "rm-activities" },
  { Icon: ShieldAlert, name: "Grievance System", desc: "High-level grievance resolution oversight.", slug: "grievance-system" },
  { Icon: FilePenLine, name: "Technical Paper Writing", desc: "Student & faculty publication outcomes.", slug: "technical-paper-writing" }
];

export default function DirectorDashboard() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username || "Director";
  const initials = fullName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

  const openModule = (slug) => {
    sessionStorage.setItem("apms_role_label", "Director");
    sessionStorage.setItem("apms_dashboard_path", "/principal-director");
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
            <small>DIRECTOR PORTAL</small>
          </div>
        </a>
        <div className="sidebar-label">STRATEGIC OVERSIGHT</div>
        <nav>
          <button className="active" onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}>
            <LayoutDashboard size={15} /> Executive Summary
          </button>
          <button onClick={() => document.getElementById("benchmarks")?.scrollIntoView({ behavior: "smooth" })}>
            <TrendingUp size={15} /> Strategic Benchmarks
          </button>
          <button onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}>
            <Award size={15} /> Six Core Modules
          </button>
        </nav>
        <button className="sidebar-logout" onClick={() => { sessionStorage.removeItem("apms_user"); navigate("/"); }}>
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
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>{user.college_id || "ID Not Set"} · Director</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>STRATEGIC LEADERSHIP WORKSPACE</span>
            <h2>Welcome, {fullName}</h2>
            <p>Email: {user.email || "Not provided"} · Mobile: {user.mobile || "Not provided"}</p>
          </div>
          <div className="batch-chip">
            <small>ACADEMIC YEAR</small>
            <strong>NO DATA ADDED YET</strong>
          </div>
        </section>

        <section className="stat-grid">
          <article className="stat-card"><span>INDUSTRY PROJECTS</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>AI & ML CAPSTONES</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>PAPER SUBMISSIONS</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>PATENT PROPOSALS</span><strong>00</strong><small>No data available</small></article>
        </section>

        <section className="content-card" id="benchmarks">
          <div className="card-heading">
            <div>
              <span className="section-label">STRATEGIC GUIDELINES</span>
              <h2>Institutional Project Quality Targets</h2>
            </div>
            <span className="status-pill muted">Standard Criteria</span>
          </div>
          <div className="table-wrap">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>STRATEGIC PARAMETER</th>
                  <th>STANDARD TARGET</th>
                  <th>CURRENT DATA</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>On-Time Weekly Progress Reporting</strong></td><td>95%</td><td>No data yet</td></tr>
                <tr><td><strong>Originality / Similarity Threshold</strong></td><td>&lt; 15% Similarity</td><td>No data yet</td></tr>
                <tr><td><strong>Conference / Journal Manuscripts</strong></td><td>Department-wise Target</td><td>No data yet</td></tr>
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
            {modules.map(({ Icon, name, desc, slug }) => (
              <article className="student-module" key={name}>
                <div className="mod-icon-badge"><Icon size={17} /></div>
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
