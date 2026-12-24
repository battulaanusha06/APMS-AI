import { Menu, X, Home, LogOut } from "lucide-react";
﻿import { useEffect,  useState  } from "react";
import { useNavigate } from "react-router-dom";

const modules = [
  ["", "Notifications", "View project alerts, deadlines and announcements.", "notifications"],
  ["", "Batch Activities", "View shared batch schedules and milestone calendars.", "batch-activities"],
  ["", "Previous Project Repository & Title Recommendation", "Explore archive & check title novelty with AI.", "project-repo-recommendation"],
  ["", "RM Activities", "Check Research Methodology rubrics and criteria.", "rm-activities"],
  ["", "Grievance System", "Raise and track project or resource concerns.", "grievance-system"],
  ["", "Technical Paper Writing", "IEEE/Springer checklists and abstract evaluator.", "technical-paper-writing"]
];

export default function StudentDashboard() {
  const navigate = useNavigate();
  const currentUser = (() => {
    try { return JSON.parse(sessionStorage.getItem("apms_user") || "{}"); }
    catch { return {}; }
  })();
  const isSuperAdmin = currentUser.role === "Super Admin";
  useEffect(() => {
    if (isSuperAdmin || !currentUser?.college_id) return;
    fetch(`http://127.0.0.1:8000/api/batches/by-student/${encodeURIComponent(currentUser.college_id)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data && data.batchId) {
          setBatchInfo(data);
          if (data.title) setProjectTitle(data.title);
          if (data.domain) setProjectDomain(data.domain);
          return fetch(`http://127.0.0.1:8000/api/submissions/${encodeURIComponent(data.batchId)}`)
            .then((sr) => sr.json())
            .then((subs) => {
              if (Array.isArray(subs)) setSubmittedReports(subs);
            });
        }
      })
      .catch(() => {});
  }, [currentUser?.college_id, isSuperAdmin]);

  const handleSaveProjectTitle = (e) => {
    e.preventDefault();
    if (!titleDraft.trim()) return;
    setProjectTitle(titleDraft.trim());
    setTitleEditing(false);
    if (batchInfo?.batchId) {
      fetch(`http://127.0.0.1:8000/api/batches/${encodeURIComponent(batchInfo.batchId)}/title`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: titleDraft.trim(), domain: projectDomain })
      })
        .then(() => setStudentNotice("Shared project title saved for all members of " + batchInfo.batchId + "."))
        .catch(() => setStudentNotice("Saved locally; could not reach backend."));
    } else {
      setStudentNotice("Project title saved locally. Waiting for coordinator/guide verification.");
    }
  };

  const handleSubmitWeeklyProgress = (e) => {
    e.preventDefault();
    if (!workDone.trim() || !nextPlan.trim()) {
      setStudentNotice("Please enter both Work Completed and Next Week's Plan.");
      return;
    }
    const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    setSubmittedReports((prev) => [
      {
        week: weekNum,
        submittedBy: currentUser.name || currentUser.username || "Student",
        date: today,
        work: workDone.trim(),
        challenges: challenges.trim(),
        nextPlan: nextPlan.trim(),
        status: "Submitted"
      },
      ...prev.filter((r) => r.week !== weekNum)
    ]);
    setWorkDone("");
    setChallenges("");
    setNextPlan("");
    setWeekNum((w) => w + 1);
    if (batchInfo?.batchId) {
      fetch("http://127.0.0.1:8000/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          batch_id: batchInfo.batchId,
          week: weekNum,
          submitted_by: currentUser.name || currentUser.college_id || "Student",
          date: today,
          work_completed: workDone.trim(),
          challenges: challenges.trim(),
          next_plan: nextPlan.trim()
        })
      })
        .then(() => setStudentNotice("Week " + weekNum + " submitted and synced to all members of " + batchInfo.batchId + "!"))
        .catch(() => setStudentNotice("Saved locally; backend sync failed."));
    } else {
      setStudentNotice("Week " + weekNum + " progress submitted successfully and awaiting guide review.");
    }
  };
  const [adminEditMode, setAdminEditMode] = useState(true);
  const [projectTitle, setProjectTitle] = useState("");
  const [titleDraft, setTitleDraft] = useState("");
  const [titleEditing, setTitleEditing] = useState(false);
  const [projectDomain, setProjectDomain] = useState("");
  const [weekNum, setWeekNum] = useState(1);
  const [workDone, setWorkDone] = useState("");
  const [challenges, setChallenges] = useState("");
  const [nextPlan, setNextPlan] = useState("");
  const [submittedReports, setSubmittedReports] = useState([]);
  const [studentNotice, setStudentNotice] = useState("");
  const [batchInfo, setBatchInfo] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const fullName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username || "Student";
  const initials = fullName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const [activeNav, setActiveNav] = useState("Dashboard");

  const navItems = [
    ["Dashboard", "top", "⌂"],
    ["My Batch", "members", ""],
    ["Project Guide", "guide", "♙"],
    ["Project Info", "project", "▣"],
    ["Weekly Progress", "weekly", "◷"],
    ["Tasks & Deadlines", "tasks", "☷"],
    ["Notifications", "notifications", ""],
    ["Core Modules", "modules", "▦"]
  ];

  const scrollTo = (id, label) => {
    setActiveNav(label);
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLogout = () => {
    sessionStorage.removeItem("apms_user");
    navigate("/");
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
            <small>STUDENT PORTAL</small>
          </div>
        </a>
        <div className="sidebar-label">WORKSPACE</div>
        <nav>
          {navItems.map(([label, target, icon]) => (
            <button
              key={label}
              className={activeNav === label ? "active" : ""}
              onClick={() => scrollTo(target, label)}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </nav>
        <button className="sidebar-logout" onClick={handleLogout}>
           Sign out
        </button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">APMS-AI PORTAL · {user.department || "DEPARTMENT NOT SET"}</span>
            <h1>Student Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>{user.college_id || "ID Not Set"} · {user.department || "—"}</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>WELCOME, {fullName.toUpperCase()}</span>
            <h2>Your batch project workspace</h2>
            <p>Email: {user.email || "Not provided"} · Mobile: {user.mobile || "Not provided"}</p>
          </div>
          <div className="batch-chip">
            <small>YOUR BATCH</small>
            <strong>BATCH NOT ASSIGNED</strong>
          </div>
        </section>

        {isSuperAdmin && (
          <section className="content-card" style={{ marginBottom: "18px", borderLeft: "4px solid #8b1c22", background: "#fdf6f6" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
              <div>
                <span className="section-label">SUPER ADMIN OVERSIGHT</span>
                <h3 style={{ margin: "2px 0 4px" }}>Student Portal Edit Mode is {adminEditMode ? "ON" : "OFF"}</h3>
                <p style={{ margin: 0, fontSize: "12px", color: "#5e4346" }}>
                  You can directly edit project titles, add/remove tasks, and publish announcements visible on the Student Portal.
                </p>
              </div>
              <button
                type="button"
                className={adminEditMode ? "primary-button compact-btn" : "secondary-button compact-btn"}
                onClick={() => setAdminEditMode((v) => !v)}
              >
                {adminEditMode ? "Disable Edit Mode" : "Enable Edit Mode"}
              </button>
            </div>
          </section>
        )}

        <section className="stat-grid">
          <article className="stat-card"><span>COMMON PROJECT</span><strong>—</strong><small>No project assigned yet</small></article>
          <article className="stat-card"><span>BATCH MEMBERS</span><strong>00</strong><small>Batch not assigned</small></article>
          <article className="stat-card"><span>WEEKLY REPORTS</span><strong>00</strong><small>No data available</small></article>
          <article className="stat-card"><span>AWAITING REVIEW</span><strong>00</strong><small>No data available</small></article>
        </section>

        <section className="content-card project-card" id="project">
          <div className="card-heading">
            <div><span className="section-label">SHARED BATCH PROJECT</span><h2>Project Information</h2></div>
            <span className="status-pill muted">Not Assigned</span>
          </div>
          <p className="helper-text">No data available yet. Once your coordinator assigns a batch and project, details will appear here.</p>
        </section>

        <div className="two-column">
          <section className="content-card" id="members">
            <div className="card-heading">
              <div><span className="section-label">COLLABORATION</span><h2>My Batch Members</h2></div>
              <span className="count-chip">NOT ASSIGNED</span>
            </div>
            <p className="helper-text">Batch not assigned yet. No member data available.</p>
          </section>

          <section className="content-card" id="guide">
            <div className="card-heading">
              <div><span className="section-label">FACULTY SUPERVISION</span><h2>Project Guide</h2></div>
              <span className="status-pill muted">Not Assigned</span>
            </div>
            <p className="helper-text">Faculty not assigned yet. Guide details will appear here once mapped by the coordinator.</p>
          </section>
        </div>

        <section className="content-card" id="weekly">
          <div className="card-heading">
            <div><span className="section-label">BATCH-WIDE REPORTING</span><h2>Weekly Progress & Guide Feedback</h2></div>
            <span className="count-chip">NO DATA</span>
          </div>
          <p className="helper-text">No weekly progress reports submitted yet.</p>
        </section>

        <div className="two-column">
          <section className="content-card" id="tasks">
            <div className="card-heading">
              <div><span className="section-label">PROJECT PLANNING</span><h2>Tasks & Deadlines</h2></div>
            </div>
            <p className="helper-text">No data available yet.</p>
          </section>

          <section className="content-card" id="notifications">
            <div className="card-heading">
              <div><span className="section-label">LATEST UPDATES</span><h2>Notifications</h2></div>
            </div>
            <p className="helper-text">No notifications yet.</p>
          </section>
        </div>

        
        {studentNotice && (
          <div className="dashboard-notice" style={{ marginBottom: "16px" }}>
            <span>{studentNotice}</span>
            <button type="button" onClick={() => setStudentNotice("")}>�</button>
          </div>
        )}

        <section className="content-card" id="student-project-title-edit" style={{ marginBottom: "18px" }}>
          <div className="card-heading">
            <div>
              <span className="section-label">PROJECT PROPOSAL & TITLE</span>
              <h2>Project Title Submission</h2>
            </div>
            {!titleEditing && (
              <button
                type="button"
                className="secondary-button compact-btn"
                onClick={() => {
                  setTitleDraft(projectTitle);
                  setTitleEditing(true);
                }}
              >
                {projectTitle ? "Edit Title" : "+ Submit Project Title"}
              </button>
            )}
          </div>
          {titleEditing ? (
            <form className="progress-form" onSubmit={handleSaveProjectTitle}>
              <label>
                PROPOSED PROJECT TITLE
                <input
                  value={titleDraft}
                  onChange={(e) => setTitleDraft(e.target.value)}
                  placeholder="Enter your batch's proposed project title..."
                  required
                />
              </label>
              <label>
                DOMAIN (OPTIONAL)
                <input
                  value={projectDomain}
                  onChange={(e) => setProjectDomain(e.target.value)}
                  placeholder="e.g., Artificial Intelligence, Computer Vision, NLP..."
                />
              </label>
              <div style={{ display: "flex", gap: "10px" }}>
                <button type="submit" className="primary-button">Save Title</button>
                <button type="button" className="secondary-button" onClick={() => setTitleEditing(false)}>Cancel</button>
              </div>
            </form>
          ) : (
            <div style={{ padding: "12px", background: "#faf7f7", borderRadius: "8px", border: "1px solid #ede2e3" }}>
              <small style={{ fontWeight: 700, color: "#7a5b5e" }}>CURRENT PROJECT TITLE</small>
              <p style={{ margin: "6px 0 0", fontSize: "14px", fontWeight: 600, color: projectTitle ? "#2b181a" : "#7a5b5e" }}>
                {projectTitle || "No data available yet. Click '+ Submit Project Title' above to add your project title."}
              </p>
              {projectDomain && <small style={{ display: "block", marginTop: "6px", color: "#5e4346" }}>Domain: {projectDomain}</small>}
            </div>
          )}
        </section>

        <section className="content-card submission-card" id="student-submit-section" style={{ marginBottom: "18px" }}>
          <div className="card-heading">
            <div>
              <span className="section-label">WEEKLY SUBMISSION</span>
              <h2>Submit Batch Progress</h2>
              <p>Submit one consolidated update on behalf of the entire batch.</p>
            </div>
          </div>

          <form className="progress-form" onSubmit={handleSubmitWeeklyProgress}>
            <div className="form-row">
              <label>
                WEEK NUMBER
                <select value={weekNum} onChange={(e) => setWeekNum(Number(e.target.value))}>
                  {[1,2,3,4,5,6,7,8,9,10,11,12].map((w) => (
                    <option key={w} value={w}>Week {w}</option>
                  ))}
                </select>
              </label>
              <label>
                SUBMITTED BY
                <input value={currentUser.name || currentUser.username || "Student"} disabled />
              </label>
            </div>
            <label>
              WORK COMPLETED THIS WEEK
              <textarea
                rows="3"
                value={workDone}
                onChange={(e) => setWorkDone(e.target.value)}
                placeholder="Summarize the work completed by the batch this week..."
                required
              />
            </label>
            <label>
              CHALLENGES FACED
              <textarea
                rows="2"
                value={challenges}
                onChange={(e) => setChallenges(e.target.value)}
                placeholder="Mention technical or coordination challenges, if any..."
              />
            </label>
            <label>
              NEXT WEEK'S PLAN
              <textarea
                rows="2"
                value={nextPlan}
                onChange={(e) => setNextPlan(e.target.value)}
                placeholder="Describe the planned activities for next week..."
                required
              />
            </label>
            <div className="submission-footer">
              <span>Once submitted, this week's report is shared with your batch and sent to the guide for review.</span>
              <button className="primary-button" type="submit">Submit weekly progress ?</button>
            </div>
          </form>

          {submittedReports.length > 0 && (
            <div style={{ marginTop: "18px" }}>
              <span className="section-label">SUBMITTED REPORTS ({submittedReports.length})</span>
              <div className="table-wrap" style={{ marginTop: "8px" }}>
                <table className="progress-table">
                  <thead>
                    <tr>
                      <th>WEEK</th>
                      <th>SUBMITTED BY</th>
                      <th>DATE</th>
                      <th>STATUS</th>
                      <th>WORK SUMMARY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submittedReports.map((r) => (
                      <tr key={r.week}>
                        <td><strong>Week {r.week}</strong></td>
                        <td>{r.submittedBy}</td>
                        <td>{r.date}</td>
                        <td><span className="status-pill amber">{r.status}</span></td>
                        <td>{r.work}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        <section className="content-card modules-area" id="modules">
          <div className="card-heading">
            <div><span className="section-label">STUDENT FUNCTIONALITIES</span><h2>Six Core Modules</h2></div>
          </div>
          <div className="student-module-grid">
            {modules.map(([icon, name, desc, slug]) => (
              <article className="student-module" key={name}>
                <span>{icon}</span>
                <h3>{name}</h3>
                <p>{desc}</p>
                <button onClick={() => navigate(`/modules/${slug}`)}>Open module →</button>
              </article>
            ))}
          </div>
        </section>

        <footer className="student-footer"> 2026 APMS-AI Portal · AITAM Tekkali</footer>
      </main>
    </div>
  );
}
