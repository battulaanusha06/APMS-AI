import { useNavigate } from "react-router-dom";
import { LayoutDashboard, FileCheck2, Sparkles, LogOut, Bell, Users, ClipboardList, BookOpen, ShieldAlert, FilePenLine, Menu, X, Home } from "lucide-react";

const modules = [
  { Icon: Bell, name: "Notifications", desc: "Conference deadlines, patent filing alerts and R&D notices.", slug: "notifications" },
  { Icon: Users, name: "Batch Activities", desc: "Research-track batches and publication progress.", slug: "batch-activities" },
  { Icon: BookOpen, name: "Previous Project Repository & Title Recommendation", desc: "Novelty comparison against past AITAM research.", slug: "project-repo-recommendation" },
  { Icon: ClipboardList, name: "RM Activities", desc: "Research Methodology rubrics and literature review audits.", slug: "rm-activities" },
  { Icon: ShieldAlert, name: "Grievance System", desc: "Research ethics and authorship dispute resolution.", slug: "grievance-system" },
  { Icon: FilePenLine, name: "Technical Paper Writing", desc: "Manuscript quality, formatting & plagiarism screening.", slug: "technical-paper-writing" }
];

export default function RdDeanDashboard() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username || "R&D Dean";
  const initials = fullName.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

  const openModule = (slug) => {
    sessionStorage.setItem("apms_role_label", "R&D Dean");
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
            <small>R&D DEAN PORTAL</small>
          </div>
        </a>
        <div className="sidebar-label">RESEARCH & INNOVATION</div>
        <nav>
          <button className="active" onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}><LayoutDashboard size={15} /> R&D Overview</button>
          <button onClick={() => document.getElementById("manuscripts")?.scrollIntoView({ behavior: "smooth" })}><FileCheck2 size={15} /> Manuscript Screening</button>
          <button onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}><Sparkles size={15} /> Six Core Modules</button>
        </nav>
        <button className="sidebar-logout" onClick={() => { sessionStorage.removeItem("apms_user"); navigate("/"); }}><LogOut size={15} /> Sign out</button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">RESEARCH & DEVELOPMENT CELL · AITAM TEKKALI</span>
            <h1>R&D Dean Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>{user.college_id || "ID Not Set"} · Dean (R&D)</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>RESEARCH & PUBLICATION GOVERNANCE</span>
            <h2>Welcome, {fullName}</h2>
            <p>Email: {user.email || "Not provided"} · Mobile: {user.mobile || "Not provided"}</p>
          </div>
          <div className="batch-chip">
            <small>PUBLICATION PIPELINE</small>
            <strong>NO DATA ADDED YET</strong>
          </div>
        </section>

        <section className="stat-grid">
          <article className="stat-card"><span>DRAFT MANUSCRIPTS</span><strong>00</strong><small>No submissions yet</small></article>
          <article className="stat-card"><span>ENDORSED PAPERS</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>PATENT DISCLOSURES</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>SIMILARITY LIMIT</span><strong>≤ 12%</strong><small>Standard R&D policy</small></article>
        </section>

        <section className="content-card" id="manuscripts">
          <div className="card-heading">
            <div>
              <span className="section-label">PUBLICATION & NOVELTY AUDIT</span>
              <h2>Student Technical Paper Screening Queue</h2>
            </div>
            <span className="count-chip">NO DATA</span>
          </div>
          <p className="helper-text">No manuscripts submitted yet. Once batches upload drafts, they will appear here for plagiarism & novelty review.</p>
        </section>

        <section className="content-card modules-area" id="modules">
          <div className="card-heading">
            <div>
              <span className="section-label">R&D TOOLS</span>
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
