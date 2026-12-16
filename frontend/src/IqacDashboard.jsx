import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, ShieldCheck, ClipboardCheck, LogOut, Bell, Users, ClipboardList, BookOpen, ShieldAlert, FilePenLine, Lightbulb } from "lucide-react";

const qualityMetrics = [
  { criterion: "Criterion 1.3 · Curriculum Enrichment & Project Learning", evidence: "100% batches mapped to POs & PSOs", compliance: "Compliant", score: "A+" },
  { criterion: "Criterion 2.6 · Student Performance & Learning Outcomes", evidence: "Weekly rubric-based guide evaluations recorded", compliance: "Compliant", score: "A+" },
  { criterion: "Criterion 3.4 · Research Publications & Innovation", evidence: "54 student manuscripts & 11 patent filings tracked", compliance: "In Audit", score: "A" },
  { criterion: "Criterion 5.1 · Student Support & Grievance Redressal", evidence: "Zero unresolved batch grievances > 7 days", compliance: "Compliant", score: "A+" }
];

const modules = [
  ["01", "Notifications", "Announcements, weekly submission deadlines, guide feedback and review alerts.", "notifications"],
  ["02", "Batch Activities", "Shared batch workspace where team members collaborate on one project and one weekly timeline.", "batch-activities"],
  ["03", "Previous Project Repository & Title Recommendation", "Curated archive of past AITAM projects paired with AI topic suggestions and duplicate similarity checks.", "project-repo-recommendation"],
  ["04", "RM Activities", "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.", "rm-activities"],
  ["05", "Grievance System", "Transparent channel for students and guides to raise and track project-related concerns.", "grievance-system"],
  ["06", "Technical Paper Writing", "Guided manuscript preparation, formatting checks and publication readiness support.", "technical-paper-writing"]
];

export default function IqacDashboard() {
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");

  return (
    <div className="student-shell">
      <aside className="student-sidebar">
        <a className="student-brand" href="#top">
          <div className="brand-logo">A</div>
          <div>
            <strong>APMS-AI</strong>
            <small>IQAC PORTAL · AITAM</small>
          </div>
        </a>
        <div className="sidebar-label">QUALITY ASSURANCE</div>
        <nav>
          <button className="active" onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}><LayoutDashboard size={15} /> Quality Overview</button>
          <button onClick={() => document.getElementById("naac")?.scrollIntoView({ behavior: "smooth" })}><ShieldCheck size={15} /> NAAC / NBA Audit</button>
          <button onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}><ClipboardCheck size={15} /> Core Modules</button>
        </nav>
        <button className="sidebar-logout" onClick={() => navigate("/")}><LogOut size={15} /> Sign out</button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">INTERNAL QUALITY ASSURANCE CELL · NAAC 'A+' & NBA</span>
            <h1>IQAC Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">IQ</div>
            <div>
              <strong>Dr. G. V. S. N. R. V. Prasad</strong>
              <small>IQA2026001 · Coordinator, IQAC AITAM</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>QUALITY ASSURANCE & ACCREDITATION WORKSPACE</span>
            <h2>Welcome, IQAC Coordinator · AITAM Tekkali</h2>
            <p>Audit Outcome-Based Education (OBE) compliance, PO-PSO attainment mapping, guide review regularity, and NAAC/NBA project documentation.</p>
          </div>
          <div className="batch-chip">
            <small>ACCREDITATION STATUS</small>
            <strong>NAAC 'A+' · NBA TIER-I</strong>
          </div>
        </section>

        {notice && <div className="dashboard-notice"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>}

        <section className="stat-grid">
          <article className="stat-card"><span>PO-PSO MAPPING</span><strong>100%</strong><small>All 34 CSM batches mapped</small></article>
          <article className="stat-card"><span>GUIDE AUDIT TRAIL</span><strong>94%</strong><small>Timestamped weekly feedback</small></article>
          <article className="stat-card"><span>PLAGIARISM COMPLIANCE</span><strong>98.8%</strong><small>Verified via AI similarity check</small></article>
          <article className="stat-card"><span>NAAC SSR READINESS</span><strong>Ready</strong><small>Digital evidence archived</small></article>
        </section>

        <section className="content-card" id="naac">
          <div className="card-heading">
            <div>
              <span className="section-label">ACCREDITATION & OBE COMPLIANCE</span>
              <h2>NAAC & NBA Project Quality Audit Matrix</h2>
            </div>
            <button className="primary-button compact-btn" onClick={() => setNotice("NAAC / NBA Criterion-1 & Criterion-2 Project Audit Report generated.")}>
              Generate IQAC Audit Report
            </button>
          </div>
          <div className="table-wrap">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>ACCREDITATION CRITERION</th>
                  <th>DIGITAL EVIDENCE IN APMS-AI</th>
                  <th>AUDIT STATUS</th>
                  <th>GRADE</th>
                </tr>
              </thead>
              <tbody>
                {qualityMetrics.map((m) => (
                  <tr key={m.criterion}>
                    <td><strong>{m.criterion}</strong></td>
                    <td>{m.evidence}</td>
                    <td><span className={`status-pill ${m.compliance === "Compliant" ? "green" : "amber"}`}>{m.compliance}</span></td>
                    <td><strong>{m.score}</strong></td>
                  </tr>
                ))}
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
            {modules.map(([icon, name, desc, slug]) => (<article className="student-module" key={name} style={{ cursor: "pointer" }} onClick={() => { sessionStorage.setItem("apms_role_label", "IQAC"); sessionStorage.setItem("apms_dashboard_path", "/iqac"); navigate("/modules/" + slug); }}><span style={{ fontWeight: 800, fontSize: "13px", color: "#a32026" }}>{icon}</span><h3>{name}</h3><p>{desc}</p><button type="button" onClick={(e) => { e.stopPropagation(); sessionStorage.setItem("apms_role_label", "IQAC"); sessionStorage.setItem("apms_dashboard_path", "/iqac"); navigate("/modules/" + slug); }}>Open module ?</button></article>))}
          </div>
        </section>

        <footer className="student-footer">© 2026 APMS-AI · Internal Quality Assurance Cell (IQAC), AITAM Tekkali</footer>
      </main>
    </div>
  );
}
