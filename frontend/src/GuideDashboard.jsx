import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, FolderKanban, Clock, Sparkles, MessageSquareCheck,
  Bell, CalendarRange, ClipboardList, BookOpen, ShieldAlert, FilePenLine,
  Lightbulb, LogOut, FileText, CheckCircle2, ArrowRight, Info
} from "lucide-react";

const initialBatches = [
  {
    batchId: "Batch-SI-2",
    section: "CSM-I",
    batchName: "Batch-SI-2 · Section CSM-I",
    title: "Explainable AI Framework for Credit Risk Scoring",
    domain: "FinTech & Explainable AI",
    department: "CSE - AI & ML (CSM)",
    academicYear: "2026–2027",
    description:
      "Interpretable credit risk assessment platform combining gradient boosted trees with SHAP feature attributions to help financial institutions justify loan approvals transparently.",
    members: [
      { name: "Sravani K", roll: "23A51A4230", cgpa: "9.12", role: "Batch Representative" },
      { name: "Teja Vardhan", roll: "24A55A4207", cgpa: "8.11", role: "Team Member" },
      { name: "Bhargavi P", roll: "23A51A4232", cgpa: "7.97", role: "Team Member" },
      { name: "Rakesh M", roll: "24A55A4204", cgpa: "—", role: "Team Member" }
    ],
    submissions: [
      {
        week: 1, submitted: true, date: "02 Dec 2026", submittedBy: "Sravani K (23A51A4230)",
        workCompleted: "Completed literature survey of 12 IEEE/Springer papers on explainable credit scoring, finalized problem statement, and defined functional scope.",
        challenges: "Selecting an appropriate open-source dataset without severe demographic bias.",
        nextPlan: "Design system architecture, data preprocessing pipeline, and UML diagrams.",
        reviewStatus: "Reviewed", remarks: "Good project understanding. Scope is realistic for final year.",
        suggestions: "Compare SHAP vs. LIME interpretability stability in your documentation.",
        nextInstructions: "Continue with requirement analysis and submit UML diagrams next week.", reviewedDate: "04 Dec 2026"
      },
      {
        week: 2, submitted: true, date: "09 Dec 2026", submittedBy: "Teja Vardhan (24A55A4207)",
        workCompleted: "Prepared Software Requirements Specification (SRS), cleaned 10,000 anonymized loan records, and drafted architecture diagram.",
        challenges: "Handling missing income verification values across applicant records.",
        nextPlan: "Set up Python FastAPI backend skeleton and train baseline XGBoost model.",
        reviewStatus: "Verified", remarks: "Requirements and preprocessing pipeline are well structured and verified.",
        suggestions: "Use stratified k-fold cross-validation to prevent class leakage.",
        nextInstructions: "Add the refined use-case diagram and begin prototype API setup.", reviewedDate: "11 Dec 2026"
      },
      {
        week: 3, submitted: true, date: "16 Dec 2026", submittedBy: "Bhargavi P (23A51A4232)",
        workCompleted: "Built FastAPI inference endpoint, trained XGBoost baseline (AUC-ROC 0.87), and generated initial SHAP summary plots.",
        challenges: "Latency optimization when computing kernel SHAP values for batch requests.",
        nextPlan: "Switch to TreeSHAP for faster inference and build initial React dashboard UI.",
        reviewStatus: "Pending", remarks: "", suggestions: "", nextInstructions: "", reviewedDate: ""
      }
    ]
  },
  {
    batchId: "Batch-SII-2",
    section: "CSM-II",
    batchName: "Batch-SII-2 · Section CSM-II",
    title: "Multimodal Crop Disease Early Detection Using Vision Transformers",
    domain: "Computer Vision & Smart Agriculture",
    department: "CSE - AI & ML (CSM)",
    academicYear: "2026–2027",
    description:
      "Early leaf-blight and fungal infection detection pipeline combining Vision Transformers (ViT) with field humidity/temperature metadata for regional farmers.",
    members: [
      { name: "Sai Charan", roll: "23A51A4280", cgpa: "8.92", role: "Batch Representative" },
      { name: "Divya Sree", roll: "23A51A42B0", cgpa: "8.34", role: "Team Member" },
      { name: "Nikhil Varma", roll: "23A51A4291", cgpa: "7.95", role: "Team Member" },
      { name: "Poojitha Nair", roll: "23A51A42C5", cgpa: "7.80", role: "Team Member" }
    ],
    submissions: [
      {
        week: 1, submitted: true, date: "03 Dec 2026", submittedBy: "Sai Charan (23A51A4280)",
        workCompleted: "Collected PlantVillage and local crop leaf images; standardized image resolution and class labels.",
        challenges: "Class imbalance across rare early-stage fungal infection categories.",
        nextPlan: "Apply targeted augmentation and train baseline ResNet-50 classifier.",
        reviewStatus: "Verified", remarks: "Solid dataset preparation and clear problem framing.",
        suggestions: "Document augmentation parameters clearly in Chapter 3.",
        nextInstructions: "Proceed with baseline CNN vs ViT benchmark comparison.", reviewedDate: "05 Dec 2026"
      },
      {
        week: 2, submitted: true, date: "10 Dec 2026", submittedBy: "Divya Sree (23A51A42B0)",
        workCompleted: "Trained ResNet-50 baseline (91.4% validation accuracy) and configured Swin-Transformer training pipeline.",
        challenges: "GPU memory constraints during high-resolution patch embedding.",
        nextPlan: "Enable mixed-precision training and evaluate per-class F1-score.",
        reviewStatus: "Pending", remarks: "", suggestions: "", nextInstructions: "", reviewedDate: ""
      }
    ]
  }
];

const modules = [
  ["01", "Notifications", "Announcements, weekly submission deadlines, guide feedback and review alerts.", "notifications"],
  ["02", "Batch Activities", "Shared batch workspace where team members collaborate on one project and one weekly timeline.", "batch-activities"],
  ["03", "Previous Project Repository & Title Recommendation", "Curated archive of past AITAM projects paired with AI topic suggestions and duplicate similarity checks.", "project-repo-recommendation"],
  ["04", "RM Activities", "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.", "rm-activities"],
  ["05", "Grievance System", "Transparent channel for students and guides to raise and track project-related concerns.", "grievance-system"],
  ["06", "Technical Paper Writing", "Guided manuscript preparation, formatting checks and publication readiness support.", "technical-paper-writing"]
];

function generateAiSummary(submission, batch) {
  if (!submission || !submission.submitted) return null;
  const blockerText = submission.challenges && submission.challenges.trim()
    ? submission.challenges.trim()
    : "No major blockers reported by the batch for this week.";
  const paceNote = submission.reviewStatus === "Pending"
    ? "Ready for guide evaluation and feedback."
    : `Already marked as ${submission.reviewStatus} on ${submission.reviewedDate}.`;
  return {
    completed: `${batch.batchName} (${submission.submittedBy}) reported: ${submission.workCompleted}`,
    currentProgress: `Week ${submission.week} milestone is active under "${batch.title}". ${paceNote}`,
    blockers: blockerText,
    nextSteps: submission.nextPlan
  };
}

export default function GuideDashboard() {
  const navigate = useNavigate();
  const [batches, setBatches] = useState(initialBatches);
  const [selectedBatchId, setSelectedBatchId] = useState(initialBatches[0].batchId);
  const [selectedWeek, setSelectedWeek] = useState(3);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [notice, setNotice] = useState("");
  const [aiSummaryOpen, setAiSummaryOpen] = useState(true);
  const [aiGeneratedAt, setAiGeneratedAt] = useState("Auto-synthesized preview");

  const selectedBatch = batches.find((b) => b.batchId === selectedBatchId) || batches[0];
  const activeSubmission =
    selectedBatch.submissions.find((s) => s.week === selectedWeek) ||
    selectedBatch.submissions[selectedBatch.submissions.length - 1];

  const [remarksInput, setRemarksInput] = useState(activeSubmission?.remarks || "");
  const [suggestionsInput, setSuggestionsInput] = useState(activeSubmission?.suggestions || "");
  const [instructionsInput, setInstructionsInput] = useState(activeSubmission?.nextInstructions || "");
  const [statusInput, setStatusInput] = useState(
    activeSubmission?.reviewStatus === "Verified" ? "Verified" : "Reviewed"
  );

  const selectBatch = (batchId) => {
    setSelectedBatchId(batchId);
    const targetBatch = batches.find((b) => b.batchId === batchId);
    if (!targetBatch) return;
    const latestSub =
      [...targetBatch.submissions].reverse().find((s) => s.submitted) ||
      targetBatch.submissions[targetBatch.submissions.length - 1];
    setSelectedWeek(latestSub.week);
    setRemarksInput(latestSub.remarks || "");
    setSuggestionsInput(latestSub.suggestions || "");
    setInstructionsInput(latestSub.nextInstructions || "");
    setStatusInput(latestSub.reviewStatus === "Verified" ? "Verified" : "Reviewed");
    setAiSummaryOpen(true);
    setAiGeneratedAt("Auto-synthesized preview");
  };

  const selectWeekForReview = (weekNum) => {
    setSelectedWeek(weekNum);
    const targetSub = selectedBatch.submissions.find((s) => s.week === weekNum);
    if (!targetSub) return;
    setRemarksInput(targetSub.remarks || "");
    setSuggestionsInput(targetSub.suggestions || "");
    setInstructionsInput(targetSub.nextInstructions || "");
    setStatusInput(targetSub.reviewStatus === "Verified" ? "Verified" : "Reviewed");
    setAiSummaryOpen(true);
    setAiGeneratedAt("Auto-synthesized preview");
  };

  const handleSaveReview = (e) => {
    e.preventDefault();
    if (!activeSubmission || !activeSubmission.submitted) {
      setNotice("Cannot submit review: this week has not been submitted by the batch yet.");
      return;
    }
    if (!remarksInput.trim()) {
      setNotice("Please enter your review remarks before saving feedback.");
      return;
    }
    const todayStr = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    setBatches((prev) =>
      prev.map((b) => {
        if (b.batchId !== selectedBatch.batchId) return b;
        return {
          ...b,
          submissions: b.submissions.map((s) =>
            s.week === activeSubmission.week
              ? { ...s, reviewStatus: statusInput, remarks: remarksInput.trim(), suggestions: suggestionsInput.trim(), nextInstructions: instructionsInput.trim(), reviewedDate: todayStr }
              : s
          )
        };
      })
    );
    setNotice(`Week ${activeSubmission.week} review for ${selectedBatch.batchName} saved as "${statusInput}". Shared with all batch members.`);
  };

  const runAiSummarizer = () => {
    setAiSummaryOpen(true);
    setAiGeneratedAt(`Generated at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} (Demo AI Preview)`);
    setNotice(`AI summary refreshed for ${selectedBatch.batchName} · Week ${activeSubmission.week}.`);
  };

  const totalBatches = batches.length;
  const totalStudents = batches.reduce((sum, b) => sum + b.members.length, 0);
  const allSubmissions = batches.flatMap((b) => b.submissions.filter((s) => s.submitted));
  const pendingReviewsCount = allSubmissions.filter((s) => s.reviewStatus === "Pending").length;
  const reviewedCount = allSubmissions.filter((s) => s.reviewStatus === "Reviewed" || s.reviewStatus === "Verified").length;
  const aiSummary = generateAiSummary(activeSubmission, selectedBatch);

  const navConfig = [
    { label: "Dashboard", Icon: LayoutDashboard, target: "top" },
    { label: "Assigned Batches (2 Sections)", Icon: Users, target: "assigned-batches" },
    { label: "Batch Project Details", Icon: FolderKanban, target: "batch-details" },
    { label: "Weekly Progress Review", Icon: Clock, target: "weekly-review" },
    { label: "AI Progress Summarizer", Icon: Sparkles, target: "ai-summarizer" },
    { label: "Guide Feedback & Remarks", Icon: MessageSquareCheck, target: "guide-feedback" },
    { label: "Notifications", Icon: Bell, target: "guide-modules" },
    { label: "Batch Activities", Icon: CalendarRange, target: "guide-modules" },
    { label: "RM Activities", Icon: ClipboardList, target: "guide-modules" },
    { label: "Previous Project Repository", Icon: BookOpen, target: "guide-modules" },
    { label: "Grievance System", Icon: ShieldAlert, target: "guide-modules" },
    { label: "Technical Paper Writing", Icon: FilePenLine, target: "guide-modules" },
    { label: "Project Title Recommendation", Icon: Lightbulb, target: "guide-modules" }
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
          <div><strong>APMS-AI</strong><small>GUIDE PORTAL · CSM</small></div>
        </a>
        <div className="sidebar-label">SUPERVISION WORKSPACE</div>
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
          <div><span className="eyebrow">FACULTY SUPERVISION · TWO SECTIONS (CSM-I & CSM-II)</span><h1>Guide Dashboard</h1></div>
          <div className="student-user">
            <div className="avatar">BK</div>
            <div><strong>Dr. B. Kiran Kumar</strong><small>GUI2026001 · Faculty Guide (2 Batches · 8 Students)</small></div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>FACULTY WORKSPACE</span>
            <h2>Welcome, Dr. B. Kiran Kumar</h2>
            <p>You are supervising 2 batches (Batch-SI-2 from CSM-I and Batch-SII-2 from CSM-II — 8 students total). Review weekly batch progress and publish shared feedback.</p>
          </div>
          <div className="batch-chip"><small>ASSIGNED LOAD</small><strong>02 BATCHES · 08 STUDENTS</strong></div>
        </section>

        {notice && (
          <div className="dashboard-notice"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>
        )}

        <section className="stat-grid">
          <article className="stat-card"><span>ASSIGNED BATCHES</span><strong>0{totalBatches}</strong><small>Batch-SI-2 & Batch-SII-2 ({totalStudents} Students)</small></article>
          <article className="stat-card"><span>PENDING WEEKLY REVIEWS</span><strong>{String(pendingReviewsCount).padStart(2, "0")}</strong><small>Awaiting guide remarks</small></article>
          <article className="stat-card"><span>SUBMISSIONS RECEIVED</span><strong>{String(allSubmissions.length).padStart(2, "0")}</strong><small>Consolidated batch reports</small></article>
          <article className="stat-card"><span>REVIEWED / VERIFIED</span><strong>{String(reviewedCount).padStart(2, "0")}</strong><small>Completed weekly evaluations</small></article>
        </section>

        <section className="content-card" id="assigned-batches">
          <div className="card-heading">
            <div><span className="section-label">2 SECTIONS · 2 BATCHES · 8 STUDENTS</span><h2>My Assigned Project Batches</h2><p>Each faculty member mentors 1 batch from Section CSM-I and 1 batch from Section CSM-II.</p></div>
            <span className="count-chip">02 BATCHES · 08 STUDENTS</span>
          </div>
          <div className="two-column">
            {batches.map((batch) => {
              const submittedWeeks = batch.submissions.filter((s) => s.submitted);
              const hasPending = submittedWeeks.some((s) => s.reviewStatus === "Pending");
              const isSelected = batch.batchId === selectedBatch.batchId;
              return (
                <article key={batch.batchId} className={`guide-batch-card ${isSelected ? "selected" : ""}`} onClick={() => selectBatch(batch.batchId)}>
                  <div className="guide-batch-top">
                    <span className="batch-id-tag">{batch.batchId} · SECTION {batch.section}</span>
                    <span className={`status-pill ${hasPending ? "amber" : "green"}`}>{hasPending ? "Pending Review" : "Up to Date"}</span>
                  </div>
                  <h3>{batch.title}</h3>
                  <p className="guide-batch-domain">{batch.domain}</p>
                  <div className="guide-batch-footer">
                    <span className="icon-inline"><Users size={13} /> {batch.members.length} Students ({batch.section})</span>
                    <span className="icon-inline"><FileText size={13} /> {submittedWeeks.length}/{batch.submissions.length} Weeks</span>
                  </div>
                  <button type="button" className={isSelected ? "primary-button full-btn" : "secondary-button full-btn"}>
                    {isSelected ? (
                      <><CheckCircle2 size={14} /> Viewing {batch.section} Batch Workspace</>
                    ) : (
                      <>Open {batch.section} Batch Workspace <ArrowRight size={14} /></>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="content-card" id="batch-details">
          <div className="card-heading">
            <div><span className="section-label">SELECTED BATCH WORKSPACE · {selectedBatch.batchId} ({selectedBatch.section})</span><h2>{selectedBatch.batchName} — Shared Project Information</h2><p>One common project workspace shared across all 4 members of {selectedBatch.batchId}.</p></div>
            <span className="status-pill blue">{selectedBatch.academicYear}</span>
          </div>
          <div className="project-title-area">
            <div><small>APPROVED / ACTIVE PROJECT TITLE</small><h3>{selectedBatch.title}</h3></div>
            <span className="count-chip">{selectedBatch.members.length} TEAM MEMBERS</span>
          </div>
          <p className="batch-desc-box">{selectedBatch.description}</p>
          <div className="project-meta">
            <div><small>PROJECT DOMAIN</small><strong>{selectedBatch.domain}</strong></div>
            <div><small>SECTION & DEPARTMENT</small><strong>{selectedBatch.section} · {selectedBatch.department}</strong></div>
            <div><small>BATCH COLLABORATION RULE</small><strong>Unified Batch Progress (No Individual Split)</strong></div>
          </div>
          <div className="batch-members-strip">
            <small className="strip-label">BATCH MEMBERS ({selectedBatch.members.length} STUDENTS)</small>
            <div className="member-pill-grid">
              {selectedBatch.members.map((m) => (
                <div className="member-pill-card" key={m.roll}>
                  <div className="avatar small">{m.name.split(" ").map((x) => x[0]).slice(0, 2).join("")}</div>
                  <div><strong>{m.name}</strong><small>{m.roll} · CGPA {m.cgpa}</small></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="content-card" id="weekly-review">
          <div className="card-heading">
            <div><span className="section-label">BATCH SUBMISSION HISTORY</span><h2>Weekly Progress Reports ({selectedBatch.batchName})</h2><p>Click any week row to inspect the full submission, run the AI summarizer, or update guide review remarks.</p></div>
            <span className="count-chip">{selectedBatch.submissions.filter((s) => s.submitted).length} / {selectedBatch.submissions.length} SUBMITTED</span>
          </div>
          <div className="table-wrap">
            <table className="progress-table">
              <thead><tr><th>WEEK</th><th>SUBMISSION STATUS</th><th>SUBMITTED BY</th><th>DATE</th><th>REVIEW STATE</th><th>GUIDE REMARKS SUMMARY</th><th>ACTION</th></tr></thead>
              <tbody>
                {selectedBatch.submissions.map((sub) => {
                  const isCurrentWeek = sub.week === activeSubmission?.week;
                  return (
                    <tr key={sub.week} className={isCurrentWeek ? "active-week-row" : ""}>
                      <td><strong>Week {sub.week}</strong></td>
                      <td><span className={`status-pill ${sub.submitted ? "blue" : "muted"}`}>{sub.submitted ? "Submitted" : "Not Submitted"}</span></td>
                      <td>{sub.submitted ? sub.submittedBy : "—"}</td>
                      <td>{sub.date || "—"}</td>
                      <td><span className={`status-pill ${sub.reviewStatus === "Verified" || sub.reviewStatus === "Reviewed" ? "green" : sub.reviewStatus === "Pending" ? "amber" : "muted"}`}>{sub.reviewStatus}</span></td>
                      <td className="feedback-cell">{sub.remarks || (sub.submitted ? "Awaiting guide review" : "No report submitted")}</td>
                      <td><button type="button" className={isCurrentWeek ? "primary-button compact-btn" : "secondary-button compact-btn"} onClick={() => selectWeekForReview(sub.week)}>{isCurrentWeek ? "Inspecting" : "Select"}</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {activeSubmission && (
            <div className="submission-detail-box">
              <div className="submission-detail-header">
                <div><span className="section-label">WEEK {activeSubmission.week} REPORT DETAILS</span><h3>{activeSubmission.submitted ? `Submitted by ${activeSubmission.submittedBy} on ${activeSubmission.date}` : `Week ${activeSubmission.week} Report Not Yet Submitted`}</h3></div>
                <span className={`status-pill ${activeSubmission.reviewStatus === "Verified" || activeSubmission.reviewStatus === "Reviewed" ? "green" : "amber"}`}>Status: {activeSubmission.reviewStatus}</span>
              </div>
              {activeSubmission.submitted && (
                <div className="submission-fields-grid">
                  <div className="sub-field-card"><small>WORK COMPLETED THIS WEEK</small><p>{activeSubmission.workCompleted}</p></div>
                  <div className="sub-field-card"><small>CHALLENGES / BLOCKERS REPORTED</small><p>{activeSubmission.challenges || "No specific challenges reported."}</p></div>
                  <div className="sub-field-card"><small>NEXT WEEK'S PLAN</small><p>{activeSubmission.nextPlan}</p></div>
                </div>
              )}
            </div>
          )}
        </section>

        <div className="two-column">
          <section className="content-card ai-summarizer-card" id="ai-summarizer">
            <div className="card-heading">
              <div><span className="section-label">AI REVIEW ASSISTANT</span><h2>AI Weekly Progress Summarizer</h2><p>Structured breakdown of Week {activeSubmission?.week} batch report.</p></div>
              <button type="button" className="primary-button compact-btn" onClick={runAiSummarizer} disabled={!activeSubmission?.submitted}>
                <Sparkles size={13} /> Summarize Week {activeSubmission?.week}
              </button>
            </div>
            {activeSubmission?.submitted && aiSummary && aiSummaryOpen ? (
              <div className="ai-summary-output">
                <div className="ai-summary-meta">
                  <span className="icon-inline"><Sparkles size={12} /> AI-Structured Review Brief</span>
                  <small>{aiGeneratedAt}</small>
                </div>
                <div className="ai-summary-block"><strong>1. Completed Work</strong><p>{aiSummary.completed}</p></div>
                <div className="ai-summary-block"><strong>2. Current Progress & Status</strong><p>{aiSummary.currentProgress}</p></div>
                <div className="ai-summary-block"><strong>3. Issues / Blockers</strong><p>{aiSummary.blockers}</p></div>
                <div className="ai-summary-block"><strong>4. Pending Work & Next Steps</strong><p>{aiSummary.nextSteps}</p></div>
              </div>
            ) : (
              <div className="empty-ai-box"><p>Select a submitted week to generate an AI-structured summary.</p></div>
            )}
          </section>

          <section className="content-card" id="guide-feedback">
            <div className="card-heading">
              <div><span className="section-label">FACULTY EVALUATION</span><h2>Guide Remarks & Feedback</h2><p>Feedback is published to all members of {selectedBatch.batchName}.</p></div>
            </div>
            <form className="progress-form" onSubmit={handleSaveReview}>
              <label>REVIEW & VERIFICATION STATUS
                <select value={statusInput} onChange={(e) => setStatusInput(e.target.value)} disabled={!activeSubmission?.submitted}>
                  <option value="Reviewed">Reviewed (Feedback Provided)</option>
                  <option value="Verified">Verified (Milestone Approved)</option>
                  <option value="Pending">Pending Further Check</option>
                </select>
              </label>
              <label>REVIEW REMARKS (REQUIRED)<textarea rows="3" value={remarksInput} onChange={(e) => setRemarksInput(e.target.value)} placeholder="Enter your evaluation of this week's batch progress..." disabled={!activeSubmission?.submitted} /></label>
              <label>FEEDBACK & IMPROVEMENT SUGGESTIONS<textarea rows="2" value={suggestionsInput} onChange={(e) => setSuggestionsInput(e.target.value)} placeholder="Suggest improvements..." disabled={!activeSubmission?.submitted} /></label>
              <label>INSTRUCTIONS FOR NEXT WEEK<textarea rows="2" value={instructionsInput} onChange={(e) => setInstructionsInput(e.target.value)} placeholder="Specify deliverables expected next week..." disabled={!activeSubmission?.submitted} /></label>
              <div className="submission-footer">
                <span className="icon-inline"><Info size={13} /> Visible to all {selectedBatch.members.length} members in {selectedBatch.batchName}.</span>
                <button className="primary-button" type="submit" disabled={!activeSubmission?.submitted}>
                  Save & Publish Feedback <ArrowRight size={14} />
                </button>
              </div>
            </form>
          </section>
        </div>

        <section className="content-card modules-area" id="guide-modules">
          <div className="card-heading"><div><span className="section-label">FACULTY FUNCTIONALITIES</span><h2>Six Core Modules</h2><p>Institutional tools available to project guides across assigned batches.</p></div></div>
          <div className="student-module-grid">
            {modules.map(([icon, name, desc, slug]) => (<article className="student-module" key={name} style={{ cursor: "pointer" }} onClick={() => { sessionStorage.setItem("apms_role_label", "Guide"); sessionStorage.setItem("apms_dashboard_path", "/guide"); navigate("/modules/" + slug); }}><span style={{ fontWeight: 800, fontSize: "13px", color: "#a32026" }}>{icon}</span><h3>{name}</h3><p>{desc}</p><button type="button" onClick={(e) => { e.stopPropagation(); sessionStorage.setItem("apms_role_label", "Guide"); sessionStorage.setItem("apms_dashboard_path", "/guide"); navigate("/modules/" + slug); }}>Open module ?</button></article>))}
          </div>
        </section>
        <footer className="student-footer">© 2026 APMS-AI · Department of CSM, Aditya Institute of Technology and Management, Tekkali</footer>
      </main>
    </div>
  );
}
