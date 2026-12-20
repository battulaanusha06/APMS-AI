import { useNavigate } from "react-router-dom";
import { LayoutDashboard, CalendarCheck2, Award, LogOut, Bell, Users, ClipboardList, BookOpen, ShieldAlert, FilePenLine, Menu, X, Home } from "lucide-react";

const modules = [
  { Icon: Bell, name: "Notifications", desc: "Viva-voce schedules, rubric deadlines and hall-ticket alerts.", slug: "notifications" },
  { Icon: Users, name: "Batch Activities", desc: "Batch eligibility verification for end-semester project viva.", slug: "batch-activities" },
  { Icon: BookOpen, name: "Previous Project Repository & Title Recommendation", desc: "Approved final thesis titles for transcript records.", slug: "project-repo-recommendation" },
  { Icon: ClipboardList, name: "RM Activities", desc: "Continuous internal evaluation (CIE) milestone records.", slug: "rm-activities" },
  { Icon: ShieldAlert, name: "Grievance System", desc: "Re-evaluation or schedule conflict requests.", slug: "grievance-system" },
  { Icon: FilePenLine, name: "Technical Paper Writing", desc: "Final bound thesis & plagiarism certificate verification.", slug: "technical-paper-writing" }
];

export default function ExamCellDashboard() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username || "Exam Cell";
  const initials = fullName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

  const openModule = (slug) => {
    sessionStorage.setItem("apms_role_label", "Exam Cell");
    sessionStorage.setItem("apms_dashboard_path", "/exam-cell");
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
            <small>EXAM CELL PORTAL</small>
          </div>
        </a>
        <div className="sidebar-label">EVALUATION & VIVA</div>
        <nav>
          <button className="active" onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}><LayoutDashboard size={15} /> Evaluation Overview</button>
          <button onClick={() => document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth" })}><CalendarCheck2 size={15} /> Viva & Marks Ledger</button>
          <button onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}><Award size={15} /> Six Core Modules</button>
        </nav>
        <button className="sidebar-logout" onClick={() => { sessionStorage.removeItem("apms_user"); navigate("/"); }}><LogOut size={15} /> Sign out</button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">CONTROLLER OF EXAMINATIONS · AITAM (AUTONOMOUS)</span>
            <h1>Exam Cell Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>{user.college_id || "ID Not Set"} · Exam Cell</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>AUTONOMOUS EXAMINATION WORKSPACE</span>
            <h2>Welcome, {fullName}</h2>
            <p>Email: {user.email || "Not provided"} · Mobile: {user.mobile || "Not provided"}</p>
          </div>
          <div className="batch-chip">
            <small>EVALUATION WEIGHTAGE</small>
            <strong>REVIEW-0 (20M) · REVIEW-I (30M)</strong>
          </div>
        </section>

        <section className="stat-grid">
          <article className="stat-card"><span>REVIEW-0 LOCKED</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>REVIEW-I LOCKED</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>VIVA ELIGIBLE</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>ON HOLD</span><strong>00</strong><small>No data available</small></article>
        </section>

        <section className="content-card" id="schedule">
          <div className="card-heading">
            <div>
              <span className="section-label">CONTINUOUS INTERNAL EVALUATION & VIVA</span>
              <h2>Batch Evaluation & Final Viva Eligibility Ledger</h2>
            </div>
            <span className="count-chip">NO DATA</span>
          </div>
          <p className="helper-text">No batch evaluation marks recorded yet. Once guides and coordinators submit review scores, the eligibility ledger will populate here.</p>
        </section>

        <section className="content-card modules-area" id="modules">
          <div className="card-heading">
            <div>
              <span className="section-label">EXAM CELL TOOLS</span>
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
