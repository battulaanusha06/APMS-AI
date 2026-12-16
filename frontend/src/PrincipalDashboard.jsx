import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Building2, ShieldAlert, CheckCircle2, FileText,
  Bell, Users, ClipboardList, BookOpen, FilePenLine, Lightbulb, LogOut, Sparkles
} from "lucide-react";

const deptOverview = [
  { dept: "CSM (CSE - AI & ML)", hod: "Dr. M.V.B. Chandrasekhar", batches: 34, students: 136, guides: 17, onTrack: 30, delayed: 4, completion: "88%" },
  { dept: "CSE (Computer Science)", hod: "Dr. B. V. Ramana", batches: 42, students: 168, guides: 21, onTrack: 38, delayed: 4, completion: "90%" },
  { dept: "CSD (CSE - Data Science)", hod: "Dr. G. Nageswara Rao", batches: 28, students: 112, guides: 14, onTrack: 25, delayed: 3, completion: "89%" },
  { dept: "IT (Information Technology)", hod: "Dr. Ch. Ramesh", batches: 24, students: 96, guides: 12, onTrack: 22, delayed: 2, completion: "92%" },
  { dept: "ECE (Electronics & Comm.)", hod: "Dr. K. V. L. Bhavani", batches: 36, students: 144, guides: 18, onTrack: 33, delayed: 3, completion: "91%" }
];

const modules = [
  ["01", "Notifications", "Announcements, weekly submission deadlines, guide feedback and review alerts.", "notifications"],
  ["02", "Batch Activities", "Shared batch workspace where team members collaborate on one project and one weekly timeline.", "batch-activities"],
  ["03", "Previous Project Repository & Title Recommendation", "Curated archive of past AITAM projects paired with AI topic suggestions and duplicate similarity checks.", "project-repo-recommendation"],
  ["04", "RM Activities", "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.", "rm-activities"],
  ["05", "Grievance System", "Transparent channel for students and guides to raise and track project-related concerns.", "grievance-system"],
  ["06", "Technical Paper Writing", "Guided manuscript preparation, formatting checks and publication readiness support.", "technical-paper-writing"]
];

export default function PrincipalDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Overview");
  const [notice, setNotice] = useState("");
  const [circularText, setCircularText] = useState("");
  const [approvals, setApprovals] = useState([
    { id: "REQ-101", dept: "CSM", subject: "Zero-Review Panel Schedule & External Examiners Approval", status: "Pending" },
    { id: "REQ-102", dept: "CSE", subject: "Industry-Sponsored Capstone Batch Exemption (2 Batches)", status: "Pending" },
    { id: "REQ-103", dept: "ECE", subject: "Hardware Prototyping Lab Extended Hours Permission", status: "Approved" }
  ]);

  const approveRequest = (id) => {
    setApprovals((prev) => prev.map((a) => (a.id === id ? { ...a, status: "Approved" } : a)));
    setNotice(`Institutional request ${id} approved by Principal.`);
  };

  const issueCircular = (e) => {
    e.preventDefault();
    if (!circularText.trim()) return;
    setNotice(`Institutional directive broadcast to all HODs and Project Coordinators: "${circularText.trim()}"`);
    setCircularText("");
  };

  return (
    <div className="student-shell">
      <aside className="student-sidebar">
        <a className="student-brand" href="#top">
          <div className="brand-logo">A</div>
          <div>
            <strong>APMS-AI</strong>
            <small>PRINCIPAL PORTAL · AITAM</small>
          </div>
        </a>
        <div className="sidebar-label">INSTITUTIONAL GOVERNANCE</div>
        <nav>
          {[
            { Icon: LayoutDashboard, label: "Overview", id: "top" },
            { Icon: Building2, label: "Department Performance", id: "departments" },
            { Icon: CheckCircle2, label: "Institutional Approvals", id: "approvals" },
            { Icon: FileText, label: "Core Modules", id: "modules" }
          ].map(({ Icon, label, id }) => (
            <button
              key={label}
              className={activeNav === label ? "active" : ""}
              onClick={() => {
                setActiveNav(label);
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </nav>
        <button className="sidebar-logout" onClick={() => navigate("/")}>
          <LogOut size={15} /> Sign out
        </button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">ADITYA INSTITUTE OF TECHNOLOGY AND MANAGEMENT (AUTONOMOUS)</span>
            <h1>Principal Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">PR</div>
            <div>
              <strong>Dr. A. S. Srinivasa Rao</strong>
              <small>PRI2026001 · Principal, AITAM Tekkali</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>INSTITUTIONAL EXECUTIVE WORKSPACE</span>
            <h2>Welcome, Principal · AITAM Tekkali</h2>
            <p>Monitor institution-wide academic project execution across all B.Tech departments, approve review schedules, and track delayed batches.</p>
          </div>
          <div className="batch-chip">
            <small>INSTITUTIONAL TOTAL</small>
            <strong>164 BATCHES · 656 STUDENTS</strong>
          </div>
        </section>

        {notice && (
          <div className="dashboard-notice">
            <span>{notice}</span>
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        <section className="stat-grid">
          <article className="stat-card"><span>ACTIVE DEPARTMENTS</span><strong>05</strong><small>Final Year B.Tech Programs</small></article>
          <article className="stat-card"><span>TOTAL PROJECT BATCHES</span><strong>164</strong><small>656 Students · 82 Guides</small></article>
          <article className="stat-card"><span>OVERALL COMPLIANCE</span><strong>90%</strong><small>148 Batches on schedule</small></article>
          <article className="stat-card"><span>ESCALATED DELAYS</span><strong>16</strong><small>Flagged for HOD follow-up</small></article>
        </section>

        <section className="content-card" id="departments">
          <div className="card-heading">
            <div>
              <span className="section-label">CROSS-DEPARTMENT ANALYTICS</span>
              <h2>Department-Wise Project Execution Summary</h2>
              <p>Consolidated weekly progress compliance across all AITAM departments.</p>
            </div>
            <span className="count-chip">AY 2026–2027</span>
          </div>
          <div className="table-wrap">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>DEPARTMENT</th>
                  <th>HEAD OF DEPARTMENT</th>
                  <th>BATCHES</th>
                  <th>STUDENTS</th>
                  <th>ON TRACK</th>
                  <th>DELAYED</th>
                  <th>COMPLIANCE</th>
                </tr>
              </thead>
              <tbody>
                {deptOverview.map((d) => (
                  <tr key={d.dept}>
                    <td><strong>{d.dept}</strong></td>
                    <td>{d.hod}</td>
                    <td>{d.batches}</td>
                    <td>{d.students}</td>
                    <td><span className="status-pill green">{d.onTrack}</span></td>
                    <td><span className="status-pill amber">{d.delayed}</span></td>
                    <td><strong>{d.completion}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="two-column" id="approvals">
          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-label">GOVERNANCE QUEUE</span>
                <h2>Department Approvals & Permissions</h2>
              </div>
            </div>
            {approvals.map((item) => (
              <div className="task-row" key={item.id}>
                <div>
                  <strong>{item.id} · {item.dept}</strong>
                  <small>{item.subject}</small>
                </div>
                {item.status === "Pending" ? (
                  <button className="primary-button compact-btn" onClick={() => approveRequest(item.id)}>Approve</button>
                ) : (
                  <span className="status-pill green">✓ Approved</span>
                )}
              </div>
            ))}
          </section>

          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-label">INSTITUTIONAL DIRECTIVE</span>
                <h2>Broadcast Notice to HODs</h2>
              </div>
            </div>
            <form className="progress-form" onSubmit={issueCircular}>
              <label>
                CIRCULAR / REVIEW INSTRUCTION
                <textarea
                  rows="3"
                  value={circularText}
                  onChange={(e) => setCircularText(e.target.value)}
                  placeholder="Enter institutional review deadline or quality directive..."
                />
              </label>
              <button className="primary-button" type="submit">Publish Institutional Notice</button>
            </form>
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
            {modules.map(([icon, name, desc, slug]) => (<article className="student-module" key={name} style={{ cursor: "pointer" }} onClick={() => { sessionStorage.setItem("apms_role_label", "Principal"); sessionStorage.setItem("apms_dashboard_path", "/principal"); navigate("/modules/" + slug); }}><span style={{ fontWeight: 800, fontSize: "13px", color: "#a32026" }}>{icon}</span><h3>{name}</h3><p>{desc}</p><button type="button" onClick={(e) => { e.stopPropagation(); sessionStorage.setItem("apms_role_label", "Principal"); sessionStorage.setItem("apms_dashboard_path", "/principal"); navigate("/modules/" + slug); }}>Open module ?</button></article>))}
          </div>
        </section>

        <footer className="student-footer">© 2026 APMS-AI · Aditya Institute of Technology and Management (Autonomous), Tekkali</footer>
      </main>
    </div>
  );
}
