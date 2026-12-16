import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, FileCheck2, Sparkles, LogOut, Bell, Users, ClipboardList, BookOpen, ShieldAlert, FilePenLine, Lightbulb } from "lucide-react";

const initialPapers = [
  { id: "PUB-01", batch: "Batch-SI-1 (CSM-I)", title: "Hybrid Collaborative Filtering for Curriculum Advising", venue: "IEEE Access / Conference", plagiarism: "6%", status: "Recommended" },
  { id: "PUB-02", batch: "Batch-SII-1 (CSM-II)", title: "Vision Transformers for Early Regional Crop Blight Detection", venue: "Springer LNNS", plagiarism: "8%", status: "Under Review" },
  { id: "PUB-03", batch: "Batch-SI-4 (CSM-I)", title: "Edge-AI Traffic Violation Analytics Using YOLOv10", venue: "IEEE ICCCNT 2026", plagiarism: "11%", status: "Revision Needed" }
];

const modules = [
  ["01", "Notifications", "Announcements, weekly submission deadlines, guide feedback and review alerts.", "notifications"],
  ["02", "Batch Activities", "Shared batch workspace where team members collaborate on one project and one weekly timeline.", "batch-activities"],
  ["03", "Previous Project Repository & Title Recommendation", "Curated archive of past AITAM projects paired with AI topic suggestions and duplicate similarity checks.", "project-repo-recommendation"],
  ["04", "RM Activities", "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.", "rm-activities"],
  ["05", "Grievance System", "Transparent channel for students and guides to raise and track project-related concerns.", "grievance-system"],
  ["06", "Technical Paper Writing", "Guided manuscript preparation, formatting checks and publication readiness support.", "technical-paper-writing"]
];

export default function RdDeanDashboard() {
  const navigate = useNavigate();
  const [papers, setPapers] = useState(initialPapers);
  const [notice, setNotice] = useState("");

  const endorsePaper = (id) => {
    setPapers((prev) => prev.map((p) => (p.id === id ? { ...p, status: "Endorsed by R&D" } : p)));
    setNotice(`Manuscript ${id} endorsed for publication fee reimbursement & conference submission.`);
  };

  return (
    <div className="student-shell">
      <aside className="student-sidebar">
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
          <button onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}><Sparkles size={15} /> Core Modules</button>
        </nav>
        <button className="sidebar-logout" onClick={() => navigate("/")}><LogOut size={15} /> Sign out</button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">RESEARCH & DEVELOPMENT CELL · AITAM TEKKALI</span>
            <h1>R&D Dean Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">RD</div>
            <div>
              <strong>Dr. P. Srinivasa Rao</strong>
              <small>RND2026001 · Dean (R&D), AITAM</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>RESEARCH & PUBLICATION GOVERNANCE</span>
            <h2>Welcome, Dean — Research & Development</h2>
            <p>Evaluate technical paper readiness, monitor plagiarism similarity thresholds, and endorse student patents and conference papers.</p>
          </div>
          <div className="batch-chip">
            <small>PUBLICATION PIPELINE</small>
            <strong>54 MANUSCRIPTS · 11 PATENTS</strong>
          </div>
        </section>

        {notice && <div className="dashboard-notice"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>}

        <section className="stat-grid">
          <article className="stat-card"><span>DRAFT MANUSCRIPTS</span><strong>54</strong><small>Submitted by project batches</small></article>
          <article className="stat-card"><span>ENDORSED FOR IEEE/SCOPUS</span><strong>29</strong><small>Passed &lt;12% similarity check</small></article>
          <article className="stat-card"><span>PATENT DISCLOSURES</span><strong>11</strong><small>Under novelty examination</small></article>
          <article className="stat-card"><span>RM RUBRIC SCORE</span><strong>89%</strong><small>Literature survey compliance</small></article>
        </section>

        <section className="content-card" id="manuscripts">
          <div className="card-heading">
            <div>
              <span className="section-label">PUBLICATION & NOVELTY AUDIT</span>
              <h2>Student Technical Paper Screening Queue</h2>
            </div>
            <span className="count-chip">SIMILARITY LIMIT ≤ 12%</span>
          </div>
          <div className="table-wrap">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>BATCH</th>
                  <th>MANUSCRIPT TITLE</th>
                  <th>TARGET VENUE</th>
                  <th>SIMILARITY</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {papers.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.id}</strong></td>
                    <td>{p.batch}</td>
                    <td>{p.title}</td>
                    <td>{p.venue}</td>
                    <td><span className="status-pill blue">{p.plagiarism}</span></td>
                    <td><span className={`status-pill ${p.status.includes("Endorsed") || p.status === "Recommended" ? "green" : "amber"}`}>{p.status}</span></td>
                    <td>
                      <button className="primary-button compact-btn" onClick={() => endorsePaper(p.id)}>Endorse</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="content-card modules-area" id="modules">
          <div className="card-heading">
            <div>
              <span className="section-label">R&D TOOLS</span>
              <h2>Six Core Modules</h2>
            </div>
          </div>
          <div className="student-module-grid">
            {modules.map(([icon, name, desc, slug]) => (<article className="student-module" key={name} style={{ cursor: "pointer" }} onClick={() => { sessionStorage.setItem("apms_role_label", "R&D Dean"); sessionStorage.setItem("apms_dashboard_path", "/rd-dean"); navigate("/modules/" + slug); }}><span style={{ fontWeight: 800, fontSize: "13px", color: "#a32026" }}>{icon}</span><h3>{name}</h3><p>{desc}</p><button type="button" onClick={(e) => { e.stopPropagation(); sessionStorage.setItem("apms_role_label", "R&D Dean"); sessionStorage.setItem("apms_dashboard_path", "/rd-dean"); navigate("/modules/" + slug); }}>Open module ?</button></article>))}
          </div>
        </section>

        <footer className="student-footer">© 2026 APMS-AI · Research & Development Cell, AITAM Tekkali</footer>
      </main>
    </div>
  );
}
