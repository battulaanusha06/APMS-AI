import { useEffect,  useState  } from "react";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, Building2, ShieldAlert, CheckCircle2, FileText, Bell, Users, ClipboardList, BookOpen, FilePenLine, LogOut, Menu, X, Home } from "lucide-react";

const modules = [
  { Icon: Bell, name: "Notifications", desc: "Institutional circulars, review schedules and escalations.", slug: "notifications" },
  { Icon: Users, name: "Batch Activities", desc: "Cross-department project progress and milestone tracking.", slug: "batch-activities" },
  { Icon: BookOpen, name: "Previous Project Repository & Title Recommendation", desc: "Archive of past projects paired with AI novelty checks.", slug: "project-repo-recommendation" },
  { Icon: ClipboardList, name: "RM Activities", desc: "Institution-wide Research Methodology rubric compliance.", slug: "rm-activities" },
  { Icon: ShieldAlert, name: "Grievance System", desc: "Escalated academic or guide allocation grievances.", slug: "grievance-system" },
  { Icon: FilePenLine, name: "Technical Paper Writing", desc: "Department-wise student publication readiness.", slug: "technical-paper-writing" }
];

export default function PrincipalDashboard() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username || "Principal";
  const initials = fullName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  const [activeNav, setActiveNav] = useState("Overview");

  const openModule = (slug) => {
    sessionStorage.setItem("apms_role_label", "Principal");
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
            <small>PRINCIPAL PORTAL</small>
          </div>
        </a>
        <div className="sidebar-label">INSTITUTIONAL GOVERNANCE</div>
        <nav>
          {[
            { Icon: LayoutDashboard, label: "Overview", id: "top" },
            { Icon: Building2, label: "Department Performance", id: "departments" },
            { Icon: CheckCircle2, label: "Institutional Approvals", id: "approvals" },
            { Icon: FileText, label: "Six Core Modules", id: "modules" }
          ].map(({ Icon, label, id }) => (
            <button
              key={label}
              className={activeNav === label ? "active" : ""}
              onClick={() => {
                setActiveNav(label);
    setMobileMenuOpen(false);
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </nav>
        <button className="sidebar-logout" onClick={() => { sessionStorage.removeItem("apms_user"); navigate("/"); }}>
          <LogOut size={15} /> Sign out
        </button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">ADITYA INSTITUTE OF TECHNOLOGY AND MANAGEMENT (AUTONOMOUS), TEKKALI</span>
            <h1>Principal Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>{user.college_id || "ID Not Set"} · Principal</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>INSTITUTIONAL EXECUTIVE WORKSPACE</span>
            <h2>Welcome, {fullName}</h2>
            <p>Email: {user.email || "Not provided"} · Mobile: {user.mobile || "Not provided"}</p>
          </div>
          <div className="batch-chip">
            <small>INSTITUTIONAL STATUS</small>
            <strong>NO DATA ADDED YET</strong>
          </div>
        </section>

        <section className="stat-grid">
          <article className="stat-card"><span>ACTIVE DEPARTMENTS</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>TOTAL BATCHES</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>COMPLIANCE RATE</span><strong>—</strong><small>Awaiting reports</small></article>
          <article className="stat-card"><span>ESCALATED DELAYS</span><strong>00</strong><small>No escalations</small></article>
        </section>

        <section className="content-card" id="departments">
          <div className="card-heading">
            <div>
              <span className="section-label">CROSS-DEPARTMENT ANALYTICS</span>
              <h2>Department-Wise Project Execution Summary</h2>
            </div>
            <span className="count-chip">NO DATA</span>
          </div>
          <p className="helper-text">No department project batches registered yet. Live comparison tables will appear once departments add batches.</p>
        </section>

        <div className="two-column" id="approvals">
          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-label">GOVERNANCE QUEUE</span>
                <h2>Escalated Approvals & Requests</h2>
              </div>
            </div>
            <p className="helper-text">No pending approvals or escalated grievances.</p>
          </section>

          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-label">GOVERNANCE STANDARDS</span>
                <h2>Institutional Review Policy</h2>
              </div>
            </div>
            <p className="helper-text">• Weekly batch logs verified by assigned guides.<br />• Minimum Review-0, Review-I & Final Viva attendance required.<br />• Zero-similarity title check enforced prior to topic lock.</p>
          </section>
        </div>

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
