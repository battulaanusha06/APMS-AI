import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, CalendarCheck2, Award, LogOut, Bell, Users, ClipboardList, BookOpen, ShieldAlert, FilePenLine, Lightbulb } from "lucide-react";

const evalSchedule = [
  { batch: "Batch-SI-1 (CSM-I)", guide: "Dr. M.V.B. Chandrasekhar", review0: "Completed (18/20)", review1: "Completed (27/30)", finalViva: "Scheduled · 18 Mar 2027", eligibility: "Eligible" },
  { batch: "Batch-SI-2 (CSM-I)", guide: "Dr. B. Kiran Kumar", review0: "Completed (17/20)", review1: "Completed (26/30)", finalViva: "Scheduled · 18 Mar 2027", eligibility: "Eligible" },
  { batch: "Batch-SI-11 (CSM-I)", guide: "Dr. T. P. R. Vital", review0: "Completed (15/20)", review1: "Pending Week 3 Log", finalViva: "On Hold", eligibility: "Clearance Needed" },
  { batch: "Batch-SII-1 (CSM-II)", guide: "Dr. M.V.B. Chandrasekhar", review0: "Completed (19/20)", review1: "Completed (28/30)", finalViva: "Scheduled · 19 Mar 2027", eligibility: "Eligible" }
];

const modules = [
  ["01", "Notifications", "Announcements, weekly submission deadlines, guide feedback and review alerts.", "notifications"],
  ["02", "Batch Activities", "Shared batch workspace where team members collaborate on one project and one weekly timeline.", "batch-activities"],
  ["03", "Previous Project Repository & Title Recommendation", "Curated archive of past AITAM projects paired with AI topic suggestions and duplicate similarity checks.", "project-repo-recommendation"],
  ["04", "RM Activities", "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.", "rm-activities"],
  ["05", "Grievance System", "Transparent channel for students and guides to raise and track project-related concerns.", "grievance-system"],
  ["06", "Technical Paper Writing", "Guided manuscript preparation, formatting checks and publication readiness support.", "technical-paper-writing"]
];

export default function ExamCellDashboard() {
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");

  return (
    <div className="student-shell">
      <aside className="student-sidebar">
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
          <button onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}><Award size={15} /> Core Modules</button>
        </nav>
        <button className="sidebar-logout" onClick={() => navigate("/")}><LogOut size={15} /> Sign out</button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">CONTROLLER OF EXAMINATIONS · AITAM (AUTONOMOUS)</span>
            <h1>Exam Cell Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">EC</div>
            <div>
              <strong>Dr. K. V. Subba Rao</strong>
              <small>EXM2026001 · Controller of Examinations</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>AUTONOMOUS EXAMINATION WORKSPACE</span>
            <h2>Welcome, Exam Cell · AITAM Tekkali</h2>
            <p>Manage Review-0, Review-I, Review-II internal marks consolidation, external examiner panel mapping, and final project viva eligibility.</p>
          </div>
          <div className="batch-chip">
            <small>VIVA ELIGIBILITY</small>
            <strong>30 / 34 CSM BATCHES CLEARED</strong>
          </div>
        </section>

        {notice && <div className="dashboard-notice"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>}

        <section className="stat-grid">
          <article className="stat-card"><span>REVIEW-0 MARKS</span><strong>100%</strong><small>Locked by guides</small></article>
          <article className="stat-card"><span>REVIEW-I MARKS</span><strong>88%</strong><small>30 of 34 batches finalized</small></article>
          <article className="stat-card"><span>VIVA ELIGIBLE BATCHES</span><strong>30</strong><small>Cleared weekly log check</small></article>
          <article className="stat-card"><span>HOLD / DEFICIENT</span><strong>04</strong><small>Pending weekly log clearance</small></article>
        </section>

        <section className="content-card" id="schedule">
          <div className="card-heading">
            <div>
              <span className="section-label">CONTINUOUS INTERNAL EVALUATION & VIVA</span>
              <h2>Batch Evaluation & Final Viva Eligibility Ledger</h2>
            </div>
            <button className="primary-button compact-btn" onClick={() => setNotice("Consolidated CIE marks sheet exported for Autonomous Exam Cell records.")}>
              Export CIE Ledger
            </button>
          </div>
          <div className="table-wrap">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>BATCH</th>
                  <th>PROJECT GUIDE</th>
                  <th>REVIEW-0 (20M)</th>
                  <th>REVIEW-I (30M)</th>
                  <th>EXTERNAL VIVA SLOT</th>
                  <th>ELIGIBILITY</th>
                </tr>
              </thead>
              <tbody>
                {evalSchedule.map((row) => (
                  <tr key={row.batch}>
                    <td><strong>{row.batch}</strong></td>
                    <td>{row.guide}</td>
                    <td>{row.review0}</td>
                    <td>{row.review1}</td>
                    <td>{row.finalViva}</td>
                    <td>
                      <span className={`status-pill ${row.eligibility === "Eligible" ? "green" : "amber"}`}>
                        {row.eligibility}
                      </span>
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
              <span className="section-label">EXAM CELL TOOLS</span>
              <h2>Six Core Modules</h2>
            </div>
          </div>
          <div className="student-module-grid">
            {modules.map(([icon, name, desc, slug]) => (<article className="student-module" key={name} style={{ cursor: "pointer" }} onClick={() => { sessionStorage.setItem("apms_role_label", "Exam Cell"); sessionStorage.setItem("apms_dashboard_path", "/exam-cell"); navigate("/modules/" + slug); }}><span style={{ fontWeight: 800, fontSize: "13px", color: "#a32026" }}>{icon}</span><h3>{name}</h3><p>{desc}</p><button type="button" onClick={(e) => { e.stopPropagation(); sessionStorage.setItem("apms_role_label", "Exam Cell"); sessionStorage.setItem("apms_dashboard_path", "/exam-cell"); navigate("/modules/" + slug); }}>Open module ?</button></article>))}
          </div>
        </section>

        <footer className="student-footer">© 2026 APMS-AI · Autonomous Examination Cell, AITAM Tekkali</footer>
      </main>
    </div>
  );
}
