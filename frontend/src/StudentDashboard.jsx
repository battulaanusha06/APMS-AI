import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, UserCheck, FolderKanban, Clock, CheckSquare,
  Bell, CalendarRange, ClipboardList, BookOpen, ShieldAlert, FilePenLine,
  Lightbulb, LogOut, Pencil, CheckCircle2, Mail, ArrowRight, Info
} from "lucide-react";

const initialWeeks = [
  { week: 1, submitted: true, status: "Reviewed", feedback: "Good project understanding. Continue with requirement analysis.", date: "02 Dec 2026", submittedBy: "Anusha (23A51A4237)" },
  { week: 2, submitted: true, status: "Verified", feedback: "Requirements are clear. Add the use-case diagram in the next update.", date: "09 Dec 2026", submittedBy: "Rahul (23A51A4250)" },
  { week: 3, submitted: false, status: "Not Submitted", feedback: "", date: "", submittedBy: "" },
  { week: 4, submitted: false, status: "Not Submitted", feedback: "", date: "", submittedBy: "" }
];

const members = [
  ["Anusha Battula", "23A51A4237", "Batch Representative · CGPA 9.14"],
  ["Rahul Kumar", "23A51A4250", "Team Member · CGPA 8.08"],
  ["Kavya Reddy", "23A51A4246", "Team Member · CGPA 8.04"],
  ["Varun Teja", "24A55A4211", "Team Member"]
];

const modules = [
  ["01", "Notifications", "Announcements, weekly submission deadlines, guide feedback and review alerts.", "notifications"],
  ["02", "Batch Activities", "Shared batch workspace where team members collaborate on one project and one weekly timeline.", "batch-activities"],
  ["03", "Previous Project Repository & Title Recommendation", "Curated archive of past AITAM projects paired with AI topic suggestions and duplicate similarity checks.", "project-repo-recommendation"],
  ["04", "RM Activities", "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.", "rm-activities"],
  ["05", "Grievance System", "Transparent channel for students and guides to raise and track project-related concerns.", "grievance-system"],
  ["06", "Technical Paper Writing", "Guided manuscript preparation, formatting checks and publication readiness support.", "technical-paper-writing"]
];

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("AI-Assisted Academic Project Management & Delay Prediction System");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);
  const [weeks, setWeeks] = useState(initialWeeks);
  const [activeWeek, setActiveWeek] = useState(3);
  const [work, setWork] = useState("");
  const [challenges, setChallenges] = useState("");
  const [nextPlan, setNextPlan] = useState("");
  const [submitter, setSubmitter] = useState("Anusha Battula (23A51A4237)");
  const [notice, setNotice] = useState("");
  const [activeNav, setActiveNav] = useState("Dashboard");

  const submitProgress = (e) => {
    e.preventDefault();
    const current = weeks.find((w) => w.week === activeWeek);
    if (!work.trim() || !nextPlan.trim()) {
      setNotice("Please enter completed work and next week's plan.");
      return;
    }
    if (current?.submitted) {
      setNotice("This week's batch report has already been submitted.");
      return;
    }
    setWeeks((old) =>
      old.map((w) =>
        w.week === activeWeek
          ? {
              ...w,
              submitted: true,
              status: "Submitted",
              feedback: "",
              date: new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
              }),
              submittedBy: submitter
            }
          : w
      )
    );
    setNotice(`Week ${activeWeek} batch progress submitted successfully. It is now awaiting guide review.`);
    setWork("");
    setChallenges("");
    setNextPlan("");
  };

  const saveTitle = () => {
    if (!draft.trim()) return;
    setTitle(draft.trim());
    setEditing(false);
    setNotice("Project title updated in this demo. Guide approval workflow will be connected with the backend.");
  };

  const navConfig = [
    { label: "Dashboard", Icon: LayoutDashboard, target: "top" },
    { label: "My Batch Members", Icon: Users, target: "members" },
    { label: "My Project Guide", Icon: UserCheck, target: "guide" },
    { label: "My Project", Icon: FolderKanban, target: "project" },
    { label: "Weekly Progress", Icon: Clock, target: "weekly" },
    { label: "Tasks & Deadlines", Icon: CheckSquare, target: "tasks" },
    { label: "Notifications", Icon: Bell, target: "notifications" },
    { label: "Batch Activities", Icon: CalendarRange, target: "modules" },
    { label: "RM Activities", Icon: ClipboardList, target: "modules" },
    { label: "Previous Project Repository", Icon: BookOpen, target: "modules" },
    { label: "Grievance System", Icon: ShieldAlert, target: "modules" },
    { label: "Technical Paper Writing", Icon: FilePenLine, target: "modules" },
    { label: "Project Title Recommendation", Icon: Lightbulb, target: "modules" }
  ];

  const scrollTo = (id, label) => {
    setActiveNav(label);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="student-shell">
      <aside className="student-sidebar">
        <a className="student-brand" href="#top">
          <div className="brand-logo">A</div>
          <div>
            <strong>APMS-AI</strong>
            <small>STUDENT PORTAL · CSM</small>
          </div>
        </a>
        <div className="sidebar-label">WORKSPACE</div>
        <nav>
          {navConfig.map(({ label, Icon, target }) => (
            <button
              key={label}
              className={activeNav === label ? "active" : ""}
              onClick={() => scrollTo(target, label)}
            >
              <Icon size={15} />
              <span>{label}</span>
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
            <span className="eyebrow">ADITYA INSTITUTE OF TECHNOLOGY & MANAGEMENT · CSM-I</span>
            <h1>Student Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">AB</div>
            <div>
              <strong>Anusha Battula</strong>
              <small>23A51A4237 · Batch-SI-1 (CSM-I)</small>
            </div>
          </div>
        </header>
        <section className="welcome-banner">
          <div>
            <span>WELCOME BACK</span>
            <h2>Batch-SI-1 Shared Project Workspace</h2>
            <p>All members share one project, one guide, and one consolidated weekly progress history.</p>
          </div>
          <div className="batch-chip">
            <small>YOUR BATCH</small>
            <strong>Batch-SI-1 · CSM-I</strong>
          </div>
        </section>

        {notice && (
          <div className="dashboard-notice">
            <span>{notice}</span>
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        <section className="stat-grid">
          <article className="stat-card"><span>COMMON PROJECT</span><strong>01</strong><small>Shared by all 4 batch members</small></article>
          <article className="stat-card"><span>BATCH MEMBERS</span><strong>04</strong><small>One collaborative team</small></article>
          <article className="stat-card"><span>WEEKLY REPORTS</span><strong>{weeks.filter((w) => w.submitted).length}</strong><small>Submitted by batch members</small></article>
          <article className="stat-card"><span>AWAITING REVIEW</span><strong>{weeks.filter((w) => w.status === "Submitted").length}</strong><small>Pending guide feedback</small></article>
        </section>

        <section className="content-card project-card" id="project">
          <div className="card-heading">
            <div><span className="section-label">SHARED BATCH PROJECT</span><h2>Project Information</h2></div>
            <span className="status-pill green">Active</span>
          </div>
          <div className="project-title-area">
            <div>
              <small>PROJECT TITLE</small>
              {editing ? <input className="title-edit-input" value={draft} onChange={(e) => setDraft(e.target.value)} /> : <h3>{title}</h3>}
            </div>
            {editing ? (
              <div className="inline-actions">
                <button className="secondary-button" onClick={() => { setEditing(false); setDraft(title); }}>Cancel</button>
                <button className="primary-button" onClick={saveTitle}>Save title</button>
              </div>
            ) : (
              <button className="secondary-button" onClick={() => { setDraft(title); setEditing(true); }}>
                <Pencil size={13} /> Edit title
              </button>
            )}
          </div>
          <div className="project-meta">
            <div><small>PROJECT DOMAIN</small><strong>Artificial Intelligence & EdTech</strong></div>
            <div><small>DEPARTMENT</small><strong>CSE - AI & ML (CSM)</strong></div>
            <div><small>ACADEMIC YEAR</small><strong>2026–2027</strong></div>
          </div>
          <p className="helper-text">Any authorized batch member can propose an updated title. In the connected system, title changes are versioned and sent to the guide for approval.</p>
        </section>

        <div className="two-column">
          <section className="content-card" id="members">
            <div className="card-heading">
              <div><span className="section-label">COLLABORATION</span><h2>My Batch Members (Batch-SI-1)</h2></div>
              <span className="count-chip">04 MEMBERS</span>
            </div>
            <div className="member-list">
              {members.map(([name, id, role], i) => (
                <div className="member-row" key={id}>
                  <div className="avatar small">{name.split(" ").map((x) => x[0]).slice(0, 2).join("")}</div>
                  <div className="member-details"><strong>{name}</strong><small>{id}</small></div>
                  <span className="member-role">{i === 0 ? "Batch representative" : role}</span>
                </div>
              ))}
            </div>
            <p className="helper-text">This is a shared batch workspace. Individual weekly reports and individual progress scores are not used.</p>
          </section>
          <section className="content-card" id="guide">
            <div className="card-heading">
              <div><span className="section-label">FACULTY SUPERVISION</span><h2>Project Guide</h2></div>
              <span className="status-pill green">Assigned</span>
            </div>
            <div className="guide-profile">
              <div className="guide-avatar">MC</div>
              <div><h3>Dr. M.V.B. Chandrasekhar</h3><p>Head of Department & Professor · CSM</p><small>Aditya Institute of Technology & Management, Tekkali</small></div>
            </div>
            <div className="guide-contact">
              <span className="icon-inline"><Mail size={13} /> hod.csm@adityatekkali.edu.in</span>
              <span className="icon-inline"><Clock size={13} /> Consultation: Wednesday, 2:00–4:00 PM</span>
            </div>
            <p className="helper-text">Guide assignment and contact details are managed by the department coordinator.</p>
          </section>
        </div>

        <section className="content-card" id="weekly">
          <div className="card-heading">
            <div><span className="section-label">BATCH-WIDE REPORTING</span><h2>Weekly Progress & Guide Feedback</h2><p>One report per batch per week. Any one batch member may submit it.</p></div>
            <span className="count-chip">{weeks.filter((w) => w.submitted).length} / {weeks.length} SUBMITTED</span>
          </div>
          <div className="table-wrap">
            <table className="progress-table">
              <thead><tr><th>WEEK</th><th>SUBMISSION</th><th>GUIDE REVIEW</th><th>SUBMITTED BY</th><th>DATE</th><th>FEEDBACK</th></tr></thead>
              <tbody>
                {weeks.map((w) => (
                  <tr key={w.week}>
                    <td><strong>Week {w.week}</strong></td>
                    <td><span className={`status-pill ${w.submitted ? "blue" : "muted"}`}>{w.submitted ? "Submitted" : "Not Submitted"}</span></td>
                    <td>
                      <span className={`status-pill ${w.status === "Verified" || w.status === "Reviewed" ? "green" : w.status === "Submitted" ? "amber" : "muted"}`}>
                        {(w.status === "Verified" || w.status === "Reviewed") && <CheckCircle2 size={11} style={{ marginRight: "4px" }} />}
                        {w.status}
                      </span>
                    </td>
                    <td>{w.submitted ? w.submittedBy : "—"}</td>
                    <td>{w.date || "—"}</td>
                    <td className="feedback-cell">{w.feedback || "Awaiting submission"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="content-card submission-card">
          <div className="card-heading">
            <div><span className="section-label">WEEKLY SUBMISSION</span><h2>Submit Batch Progress</h2><p>Submit one consolidated update on behalf of the entire batch.</p></div>
          </div>
          <form className="progress-form" onSubmit={submitProgress}>
            <div className="form-row">
              <label>WEEK TO SUBMIT
                <select value={activeWeek} onChange={(e) => setActiveWeek(Number(e.target.value))}>
                  {weeks.filter((w) => !w.submitted).map((w) => <option key={w.week} value={w.week}>Week {w.week}</option>)}
                </select>
              </label>
              <label>SUBMITTED BY
                <select value={submitter} onChange={(e) => setSubmitter(e.target.value)}>
                  {members.map(([name, id]) => <option key={id}>{name} ({id})</option>)}
                </select>
              </label>
            </div>
            <label>WORK COMPLETED THIS WEEK<textarea rows="4" value={work} onChange={(e) => setWork(e.target.value)} placeholder="Summarize the work completed by the batch this week..." /></label>
            <label>CHALLENGES FACED<textarea rows="3" value={challenges} onChange={(e) => setChallenges(e.target.value)} placeholder="Mention technical or coordination challenges, if any..." /></label>
            <label>NEXT WEEK'S PLAN<textarea rows="3" value={nextPlan} onChange={(e) => setNextPlan(e.target.value)} placeholder="Describe the planned activities for next week..." /></label>
            <div className="submission-footer">
              <span className="icon-inline"><Info size={13} /> Once submitted, this week's report is shared with all batch members and sent to the guide for review.</span>
              <button className="primary-button" type="submit" disabled={weeks.every((w) => w.submitted)}>
                Submit weekly progress <ArrowRight size={14} />
              </button>
            </div>
          </form>
        </section>

        <div className="two-column">
          <section className="content-card" id="tasks">
            <div className="card-heading"><div><span className="section-label">PROJECT PLANNING</span><h2>Tasks & Deadlines</h2></div></div>
            <div className="task-row"><span className="task-dot amber-dot" /><div><strong>Complete requirement analysis</strong><small>Due: 18 December 2026</small></div><span className="status-pill amber">In Progress</span></div>
            <div className="task-row"><span className="task-dot green-dot" /><div><strong>Prepare project architecture</strong><small>Due: 24 December 2026</small></div><span className="status-pill green">On Track</span></div>
            <div className="task-row"><span className="task-dot gray-dot" /><div><strong>Submit design documentation</strong><small>Due: 30 December 2026</small></div><span className="status-pill muted">Upcoming</span></div>
          </section>
          <section className="content-card" id="notifications">
            <div className="card-heading"><div><span className="section-label">LATEST UPDATES</span><h2>Notifications</h2></div></div>
            <div className="notification-row"><span className="notification-icon"><CheckCircle2 size={14} /></span><div><strong>Week 2 feedback received</strong><small>Your guide has reviewed the batch submission.</small></div></div>
            <div className="notification-row"><span className="notification-icon"><Clock size={14} /></span><div><strong>Weekly progress reminder</strong><small>Submit the next batch update before the deadline.</small></div></div>
          </section>
        </div>

        <section className="content-card modules-area" id="modules">
          <div className="card-heading"><div><span className="section-label">STUDENT FUNCTIONALITIES</span><h2>Six Core Modules</h2><p>Tools available to support the batch project lifecycle.</p></div></div>
          <div className="student-module-grid">
            {modules.map(([icon, name, desc, slug]) => (<article className="student-module" key={name} style={{ cursor: "pointer" }} onClick={() => { sessionStorage.setItem("apms_role_label", "Student"); sessionStorage.setItem("apms_dashboard_path", "/student"); navigate("/modules/" + slug); }}><span style={{ fontWeight: 800, fontSize: "13px", color: "#a32026" }}>{icon}</span><h3>{name}</h3><p>{desc}</p><button type="button" onClick={(e) => { e.stopPropagation(); sessionStorage.setItem("apms_role_label", "Student"); sessionStorage.setItem("apms_dashboard_path", "/student"); navigate("/modules/" + slug); }}>Open module ?</button></article>))}
          </div>
        </section>
        <footer className="student-footer">© 2026 APMS-AI · Department of CSM, Aditya Institute of Technology & Management, Tekkali</footer>
      </main>
    </div>
  );
}
