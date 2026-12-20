import { useNavigate } from "react-router-dom";
import { LayoutDashboard, ShieldCheck, ClipboardCheck, LogOut, Bell, Users, ClipboardList, BookOpen, ShieldAlert, FilePenLine, Menu, X, Home } from "lucide-react";

const modules = [
  { Icon: Bell, name: "Notifications", desc: "IQAC audit schedules, NAAC/NBA documentation alerts.", slug: "notifications" },
  { Icon: Users, name: "Batch Activities", desc: "Audit trail of batch meetings and guide interactions.", slug: "batch-activities" },
  { Icon: BookOpen, name: "Previous Project Repository & Title Recommendation", desc: "Sample best-practice projects & AI similarity audit logs.", slug: "project-repo-recommendation" },
  { Icon: ClipboardList, name: "RM Activities", desc: "Outcome-Based Education (OBE) & PO-PSO attainment rubrics.", slug: "rm-activities" },
  { Icon: ShieldAlert, name: "Grievance System", desc: "Transparency and turnaround-time quality audit.", slug: "grievance-system" },
  { Icon: FilePenLine, name: "Technical Paper Writing", desc: "Quality assurance of student research outputs.", slug: "technical-paper-writing" }
];

export default function IqacDashboard() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username || "IQAC Coordinator";
  const initials = fullName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

  const openModule = (slug) => {
    sessionStorage.setItem("apms_role_label", "IQAC");
    sessionStorage.setItem("apms_dashboard_path", "/rd-iqac");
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
            <small>IQAC PORTAL</small>
          </div>
        </a>
        <div className="sidebar-label">QUALITY ASSURANCE</div>
        <nav>
          <button className="active" onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}><LayoutDashboard size={15} /> Quality Overview</button>
          <button onClick={() => document.getElementById("naac")?.scrollIntoView({ behavior: "smooth" })}><ShieldCheck size={15} /> NAAC / NBA Audit</button>
          <button onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}><ClipboardCheck size={15} /> Six Core Modules</button>
        </nav>
        <button className="sidebar-logout" onClick={() => { sessionStorage.removeItem("apms_user"); navigate("/"); }}><LogOut size={15} /> Sign out</button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">INTERNAL QUALITY ASSURANCE CELL · NAAC 'A+' & NBA</span>
            <h1>IQAC Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>{user.college_id || "ID Not Set"} · IQAC</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>QUALITY ASSURANCE & ACCREDITATION WORKSPACE</span>
            <h2>Welcome, {fullName}</h2>
            <p>Email: {user.email || "Not provided"} · Mobile: {user.mobile || "Not provided"}</p>
          </div>
          <div className="batch-chip">
            <small>ACCREDITATION</small>
            <strong>NAAC 'A+' · NBA TIER-I</strong>
          </div>
        </section>

        <section className="stat-grid">
          <article className="stat-card"><span>PO-PSO MAPPING</span><strong>—</strong><small>No batch data yet</small></article>
          <article className="stat-card"><span>GUIDE AUDIT TRAIL</span><strong>—</strong><small>No data available</small></article>
          <article className="stat-card"><span>PLAGIARISM CHECK</span><strong>—</strong><small>No data available</small></article>
          <article className="stat-card"><span>SSR EVIDENCE</span><strong>00</strong><small>No dossiers uploaded</small></article>
        </section>

        <section className="content-card" id="naac">
          <div className="card-heading">
            <div>
              <span className="section-label">ACCREDITATION & OBE CRITERIA</span>
              <h2>NAAC & NBA Project Quality Audit Matrix</h2>
            </div>
            <span className="status-pill muted">Standard Criteria</span>
          </div>
          <div className="table-wrap">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>ACCREDITATION CRITERION</th>
                  <th>EXPECTED EVIDENCE</th>
                  <th>CURRENT STATUS</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Criterion 1.3 · Curriculum & Project Learning</strong></td><td>PO-PSO mapped problem statements</td><td>No data yet</td></tr>
                <tr><td><strong>Criterion 2.6 · Learning Outcomes</strong></td><td>Weekly rubric-based guide evaluations</td><td>No data yet</td></tr>
                <tr><td><strong>Criterion 3.4 · Research & Innovation</strong></td><td>Student manuscripts & patent filings</td><td>No data yet</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="content-card modules-area" id="modules">
          <div className="card-heading">
            <div>
              <span className="section-label">IQAC AUDIT ACCESS</span>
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
