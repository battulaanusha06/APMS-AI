import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft, Bell, Users, BookOpen, ClipboardList,
  ShieldAlert, FilePenLine, Sparkles, FileText
} from "lucide-react";

const pastProjects = [
  { year: "2025-26", batch: "Batch-SI-04", title: "Federated Learning for Privacy-Preserving Diabetic Retinopathy Screening", domain: "Healthcare AI", guide: "Dr. M.V.B. Chandrasekhar", outcome: "IEEE Access Published · 94.2% Acc" },
  { year: "2025-26", batch: "Batch-SII-02", title: "Edge-AI Smart Traffic Violation & Helmet Detection Using YOLOv9", domain: "Computer Vision", guide: "Dr. B. Kiran Kumar", outcome: "Patent Filed · Deployed at Campus Gate" },
  { year: "2024-25", batch: "Batch-SI-09", title: "Telugu-English Legal Contract Summarizer Using Fine-Tuned mT5", domain: "NLP & LegalTech", guide: "Dr. K. Sangeeta", outcome: "Springer LNNS · Best Project Award" },
  { year: "2024-25", batch: "Batch-SII-07", title: "Microgrid Solar Load Forecasting Using Hybrid BiLSTM-Attention", domain: "Smart Energy", guide: "Sri A. Dasaradha", outcome: "Scopus Indexed · 3.1% MAPE" },
  { year: "2023-24", batch: "Batch-SI-02", title: "Explainable Credit Risk Scoring for Rural Microfinance Using SHAP", domain: "FinTech & XAI", guide: "Dr. Omkar Pattnaik", outcome: "IEEE Conference · GitHub Open Source" }
];

const rmMilestones = [
  { stage: "RM-01", title: "Problem Identification & Gap Analysis", weight: "10 Marks", deadline: "15 Dec 2026", deliverable: "Minimum 15 IEEE/Scopus base papers (2022–2026) with comparative matrix", status: "Completed" },
  { stage: "RM-02", title: "Objectives, Scope & Feasibility Study", weight: "10 Marks", deadline: "28 Dec 2026", deliverable: "SRS Document, Dataset Specification & Hardware/Cloud Architecture", status: "In Progress" },
  { stage: "RM-03", title: "Methodology & Mathematical Formulation", weight: "15 Marks", deadline: "18 Jan 2027", deliverable: "Algorithm workflow, loss functions, baseline comparison metrics", status: "Upcoming" },
  { stage: "RM-04", title: "Zero-Review & Synopsis Defense", weight: "15 Marks", deadline: "05 Feb 2027", deliverable: "12-slide technical deck + AI novelty clearance (<12% similarity)", status: "Upcoming" }
];

export default function CoreModulePage() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const roleLabel = sessionStorage.getItem("apms_role_label") || "Workspace";
  const dashboardPath = sessionStorage.getItem("apms_dashboard_path") || "/";

  const [repoSearch, setRepoSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState("All");
  const [proposedTitle, setProposedTitle] = useState("");
  const [similarityResult, setSimilarityResult] = useState(null);
  const [grievanceText, setGrievanceText] = useState("");
  const [grievanceCategory, setGrievanceCategory] = useState("Lab / GPU Resource Request");
  const [grievances, setGrievances] = useState([
    { id: "GRV-2026-14", category: "Dataset / IRB Clearance", desc: "Requesting institutional bonafide letter for regional hospital imaging dataset access.", status: "Resolved by HOD", date: "04 Dec 2026" },
    { id: "GRV-2026-19", category: "High-Performance GPU Slot", desc: "Need A100 / RTX workstation allocation for Vision Transformer training.", status: "In Review (Coordinator)", date: "09 Dec 2026" }
  ]);
  const [paperAbstract, setPaperAbstract] = useState("");
  const [paperFeedback, setPaperFeedback] = useState("");

  const checkTitleNovelty = (e) => {
    e.preventDefault();
    if (!proposedTitle.trim()) return;
    const lower = proposedTitle.toLowerCase();
    const matched = pastProjects.find((p) =>
      p.title.toLowerCase().split(" ").some((w) => w.length > 5 && lower.includes(w))
    );
    if (matched) {
      setSimilarityResult({
        score: "38% Overlap Detected",
        isHigh: true,
        matchTitle: `${matched.title} (${matched.year})`,
        suggestions: [
          `Multimodal ${proposedTitle.trim()} with Explainable SHAP Verification`,
          `Edge-Optimized ${proposedTitle.trim()} for Low-Resource Campus Deployment`,
          `Federated ${proposedTitle.trim()} with Real-Time Drift Detection`
        ]
      });
    } else {
      setSimilarityResult({
        score: "9% Similarity (Highly Novel)",
        isHigh: false,
        matchTitle: "No direct duplicate found in 2022–2026 AITAM repository",
        suggestions: [
          `${proposedTitle.trim()}: Architecture, Empirical Evaluation & Deployment`,
          `An AI-Driven Framework for ${proposedTitle.trim()}`,
          `Scalable ${proposedTitle.trim()} Using Hybrid Deep Learning`
        ]
      });
    }
  };

  const submitGrievance = (e) => {
    e.preventDefault();
    if (!grievanceText.trim()) return;
    setGrievances((prev) => [
      {
        id: `GRV-2026-${20 + prev.length}`,
        category: grievanceCategory,
        desc: grievanceText.trim(),
        status: "Submitted to Coordinator",
        date: "10 Dec 2026"
      },
      ...prev
    ]);
    setGrievanceText("");
  };

  const analyzeAbstract = (e) => {
    e.preventDefault();
    if (!paperAbstract.trim()) return;
    const words = paperAbstract.trim().split(/\s+/).length;
    setPaperFeedback(
      `Word Count: ${words} words (IEEE Target: 150–250 words). Structure Check: ${
        words < 120
          ? "Add quantitative accuracy/F1 metrics and dataset size to strengthen the abstract."
          : "Good length! Ensure Problem Statement, Proposed Methodology, Dataset, and Key Result are clearly stated in active voice."
      }`
    );
  };

  const filteredRepo = pastProjects.filter((p) => {
    const matchesQuery =
      p.title.toLowerCase().includes(repoSearch.toLowerCase()) ||
      p.domain.toLowerCase().includes(repoSearch.toLowerCase()) ||
      p.guide.toLowerCase().includes(repoSearch.toLowerCase());
    const matchesDomain = domainFilter === "All" || p.domain.includes(domainFilter);
    return matchesQuery && matchesDomain;
  });

  const moduleMeta = {
    "notifications": { num: "01", title: "Notifications & Institutional Alerts", subtitle: "Real-time deadlines, review schedules, guide remarks and circular broadcasts", Icon: Bell },
    "batch-activities": { num: "02", title: "Batch Activities & Collaboration Hub", subtitle: "Shared batch milestones, guide consultation logs, and sprint deliverables", Icon: Users },
    "project-repo-recommendation": { num: "03", title: "Previous Project Repository & Title Recommendation", subtitle: "Curated AITAM project archive (2022–2026) integrated with AI novelty & title recommender", Icon: BookOpen },
    "rm-activities": { num: "04", title: "Research Methodology (RM) Activities", subtitle: "Structured RM evaluation rubrics, literature survey benchmarks, and zero-review criteria", Icon: ClipboardList },
    "grievance-system": { num: "05", title: "Academic Project Grievance System", subtitle: "Transparent escalation & resolution tracking for lab resources, guide mapping & reviews", Icon: ShieldAlert },
    "technical-paper-writing": { num: "06", title: "Technical Paper Writing & Publication Studio", subtitle: "IEEE / Springer manuscript templates, plagiarism thresholds, and AI abstract evaluator", Icon: FilePenLine }
  };
  const current = moduleMeta[moduleId] || moduleMeta["notifications"];
  const HeaderIcon = current.Icon;

  return (
    <div className="student-shell">
      <header className="role-page-header" style={{ borderBottom: "1px solid #efe4e5", position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={() => navigate(dashboardPath)} className="back-home-btn">
          <ArrowLeft size={15} /> Back to {roleLabel} Dashboard
        </button>
        <div className="brand-logo">A</div>
        <span>APMS-AI · CORE MODULE {current.num}</span>
      </header>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "28px 5%" }}>
        <section className="welcome-banner" style={{ marginBottom: "22px" }}>
          <div>
            <span>CORE MODULE {current.num} · {roleLabel.toUpperCase()} ACCESS</span>
            <h2 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <HeaderIcon size={24} /> {current.title}
            </h2>
            <p>{current.subtitle}</p>
          </div>
          <div className="batch-chip">
            <small>INSTITUTION</small>
            <strong>AITAM TEKKALI · AY 2026–27</strong>
          </div>
        </section>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "22px" }}>
          {Object.entries(moduleMeta).map(([slug, info]) => (
            <button
              key={slug}
              onClick={() => navigate(`/modules/${slug}`)}
              className={slug === moduleId ? "primary-button compact-btn" : "secondary-button compact-btn"}
            >
              {info.num}. {info.title.split("&")[0].trim()}
            </button>
          ))}
        </div>

        {moduleId === "notifications" && (
          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-label">PRIORITY ANNOUNCEMENTS & DEADLINES</span>
                <h2>Active Academic Project Circulars</h2>
              </div>
              <span className="count-chip">04 ACTIVE ALERTS</span>
            </div>
            {[
              { tag: "URGENT DEADLINE", title: "Week 3 Consolidated Batch Progress Report Due", desc: "All CSM-I & CSM-II batches must upload their Week 3 progress log before Friday, 5:00 PM. Delayed submissions will automatically flag in HOD & Coordinator dashboards.", time: "2 hours ago", pill: "amber" },
              { tag: "ZERO-REVIEW SCHEDULE", title: "Zero-Review & Synopsis Defense Panel Announced", desc: "Zero-Review evaluations (20 Marks) will be conducted from 05 Feb 2027 in Seminar Hall-II. Ensure AI similarity score is below 12% prior to presentation.", time: "Yesterday", pill: "blue" },
              { tag: "R&D CELL NOTICE", title: "IEEE / Springer Conference Publication Fee Reimbursement", desc: "Batches whose manuscripts pass R&D Dean screening and achieve acceptance in Scopus/IEEE conferences are eligible for 100% registration reimbursement from AITAM R&D Cell.", time: "2 days ago", pill: "green" },
              { tag: "GUIDE FEEDBACK", title: "Week 2 Verification Completed by Project Guides", desc: "Batch-SI-1 & Batch-SII-1 reports verified. Guides have published improvement notes for system architecture diagrams.", time: "4 days ago", pill: "green" }
            ].map((n) => (
              <div className="notification-row" key={n.title} style={{ alignItems: "flex-start", padding: "16px 0" }}>
                <span className="notification-icon"><Bell size={14} /></span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <span className={`status-pill ${n.pill}`}>{n.tag}</span>
                    <small style={{ margin: 0 }}>{n.time}</small>
                  </div>
                  <strong style={{ fontSize: "12px" }}>{n.title}</strong>
                  <small style={{ fontSize: "11px", lineHeight: "1.6", color: "#4a3537" }}>{n.desc}</small>
                </div>
              </div>
            ))}
          </section>
        )}

        {moduleId === "batch-activities" && (
          <>
            <section className="stat-grid">
              <article className="stat-card"><span>BATCH GOVERNANCE</span><strong>100%</strong><small>Shared single-workspace policy</small></article>
              <article className="stat-card"><span>WEEKLY CADENCE</span><strong>12 Weeks</strong><small>Structured sprint tracking</small></article>
              <article className="stat-card"><span>CONSULTATION LOGS</span><strong>Weekly</strong><small>Mandatory guide sign-off</small></article>
              <article className="stat-card"><span>EVALUATION PHASES</span><strong>04</strong><small>Zero, Review-I, Review-II, Final Viva</small></article>
            </section>
            <section className="content-card">
              <div className="card-heading">
                <div>
                  <span className="section-label">COLLABORATIVE EXECUTION MATRIX</span>
                  <h2>Batch Sprint & Milestone Calendar (AY 2026–2027)</h2>
                </div>
              </div>
              <div className="table-wrap">
                <table className="progress-table">
                  <thead>
                    <tr>
                      <th>PHASE / SPRINT</th>
                      <th>TIMELINE</th>
                      <th>REQUIRED BATCH DELIVERABLE</th>
                      <th>FACULTY VERIFICATION</th>
                      <th>WEIGHTAGE</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>Phase 1: Synopsis & Title Lock</strong></td><td>Weeks 1 – 2</td><td>Problem statement, base papers, AI novelty report (&lt;12%)</td><td><span className="status-pill green">Guide + Coordinator</span></td><td>10 Marks</td></tr>
                    <tr><td><strong>Phase 2: System Architecture & SRS</strong></td><td>Weeks 3 – 5</td><td>ER/DFD diagrams, dataset pipeline, tech stack prototype</td><td><span className="status-pill blue">Guide Review</span></td><td>15 Marks</td></tr>
                    <tr><td><strong>Phase 3: Core Model & Implementation</strong></td><td>Weeks 6 – 9</td><td>Working modules, baseline vs proposed model metrics</td><td><span className="status-pill amber">Review-I Panel</span></td><td>25 Marks</td></tr>
                    <tr><td><strong>Phase 4: Testing, Paper & Final Thesis</strong></td><td>Weeks 10 – 12</td><td>IEEE manuscript draft, plagiarism certificate, final viva</td><td><span className="status-pill green">External + Exam Cell</span></td><td>50 Marks</td></tr>
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {moduleId === "project-repo-recommendation" && (
          <>
            <section className="content-card ai-summarizer-card">
              <div className="card-heading">
                <div>
                  <span className="section-label">AI NOVELTY & DUPLICATE CHECKER</span>
                  <h2>AI Project Title Recommendation & Similarity Engine</h2>
                  <p>Test your proposed project title against AITAM&apos;s past repository to detect overlap and generate refined academic titles.</p>
                </div>
                <span className="status-pill blue"><Sparkles size={12} style={{ marginRight: "4px" }} /> AI Engine Active</span>
              </div>
              <form className="progress-form" onSubmit={checkTitleNovelty}>
                <label>
                  ENTER PROPOSED PROJECT IDEA OR TITLE
                  <input
                    value={proposedTitle}
                    onChange={(e) => setProposedTitle(e.target.value)}
                    placeholder="e.g., Smart Traffic Violation Detection or Diabetic Retinopathy Screening..."
                  />
                </label>
                <button type="submit" className="primary-button" style={{ width: "fit-content" }}>
                  Check Similarity & Generate AI Titles
                </button>
              </form>

              {similarityResult && (
                <div className="submission-detail-box">
                  <div className="submission-detail-header">
                    <div>
                      <span className="section-label">AI SIMILARITY AUDIT REPORT</span>
                      <h3>{similarityResult.matchTitle}</h3>
                    </div>
                    <span className={`status-pill ${similarityResult.isHigh ? "amber" : "green"}`}>
                      {similarityResult.score}
                    </span>
                  </div>
                  <div className="ai-summary-block">
                    <strong>Recommended High-Novelty Academic Titles:</strong>
                    <ul style={{ marginTop: "8px", paddingLeft: "18px", color: "#2b181a", fontSize: "11px", lineHeight: "1.9" }}>
                      {similarityResult.suggestions.map((s) => (
                        <li key={s}><strong>{s}</strong></li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </section>

            <section className="content-card">
              <div className="card-heading">
                <div>
                  <span className="section-label">CURATED INSTITUTIONAL ARCHIVE</span>
                  <h2>Previous AITAM Project Repository (2023–2026)</h2>
                  <p>Reference verified capstone projects, domains, guides, and publication outcomes.</p>
                </div>
                <div className="hod-filter-bar">
                  <input
                    className="hod-search-input"
                    value={repoSearch}
                    onChange={(e) => setRepoSearch(e.target.value)}
                    placeholder="Search title, domain, guide..."
                  />
                  <select className="hod-filter-select" value={domainFilter} onChange={(e) => setDomainFilter(e.target.value)}>
                    <option value="All">All Domains</option>
                    <option value="Healthcare">Healthcare AI</option>
                    <option value="Computer Vision">Computer Vision</option>
                    <option value="NLP">NLP & LegalTech</option>
                    <option value="Energy">Smart Energy</option>
                    <option value="FinTech">FinTech & XAI</option>
                  </select>
                </div>
              </div>
              <div className="table-wrap">
                <table className="progress-table">
                  <thead>
                    <tr>
                      <th>YEAR</th>
                      <th>BATCH</th>
                      <th>PROJECT TITLE</th>
                      <th>DOMAIN</th>
                      <th>PROJECT GUIDE</th>
                      <th>OUTCOME / PUBLICATION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRepo.map((p) => (
                      <tr key={p.title}>
                        <td><strong>{p.year}</strong></td>
                        <td>{p.batch}</td>
                        <td><strong>{p.title}</strong></td>
                        <td><span className="status-pill blue">{p.domain}</span></td>
                        <td>{p.guide}</td>
                        <td><span className="status-pill green">{p.outcome}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {moduleId === "rm-activities" && (
          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-label">RESEARCH METHODOLOGY & RUBRICS</span>
                <h2>RM Milestones & Evaluation Benchmarks</h2>
                <p>Mandatory Research Methodology deliverables required prior to Review-I & Final Viva.</p>
              </div>
              <span className="count-chip">50 MARKS CIE RUBRIC</span>
            </div>
            <div className="table-wrap">
              <table className="progress-table">
                <thead>
                  <tr>
                    <th>STAGE</th>
                    <th>RM ACTIVITY</th>
                    <th>WEIGHTAGE</th>
                    <th>DEADLINE</th>
                    <th>MANDATORY DELIVERABLE</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {rmMilestones.map((m) => (
                    <tr key={m.stage}>
                      <td><strong>{m.stage}</strong></td>
                      <td><strong>{m.title}</strong></td>
                      <td>{m.weight}</td>
                      <td>{m.deadline}</td>
                      <td>{m.deliverable}</td>
                      <td>
                        <span className={`status-pill ${m.status === "Completed" ? "green" : m.status === "In Progress" ? "amber" : "muted"}`}>
                          {m.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {moduleId === "grievance-system" && (
          <div className="two-column">
            <section className="content-card">
              <div className="card-heading">
                <div>
                  <span className="section-label">RAISE CONCERN</span>
                  <h2>Submit Project Grievance / Resource Request</h2>
                </div>
              </div>
              <form className="progress-form" onSubmit={submitGrievance}>
                <label>
                  CATEGORY
                  <select value={grievanceCategory} onChange={(e) => setGrievanceCategory(e.target.value)}>
                    <option>Lab / GPU Resource Request</option>
                    <option>Dataset / Institutional Bonafide Letter</option>
                    <option>Review Schedule Conflict</option>
                    <option>Batch / Guide Coordination Issue</option>
                  </select>
                </label>
                <label>
                  DESCRIPTION
                  <textarea
                    rows="4"
                    value={grievanceText}
                    onChange={(e) => setGrievanceText(e.target.value)}
                    placeholder="Provide batch ID and specific details for Coordinator / HOD resolution..."
                  />
                </label>
                <button type="submit" className="primary-button">Submit Ticket</button>
              </form>
            </section>

            <section className="content-card">
              <div className="card-heading">
                <div>
                  <span className="section-label">TRACKING LEDGER</span>
                  <h2>Active & Resolved Grievances</h2>
                </div>
              </div>
              {grievances.map((g) => (
                <div className="task-row" key={g.id} style={{ alignItems: "flex-start" }}>
                  <div>
                    <strong>{g.id} · {g.category}</strong>
                    <small style={{ color: "#4a3537", marginTop: "4px" }}>{g.desc}</small>
                    <small>Logged: {g.date}</small>
                  </div>
                  <span className={`status-pill ${g.status.includes("Resolved") ? "green" : "amber"}`}>{g.status}</span>
                </div>
              ))}
            </section>
          </div>
        )}

        {moduleId === "technical-paper-writing" && (
          <div className="two-column">
            <section className="content-card">
              <div className="card-heading">
                <div>
                  <span className="section-label">AI MANUSCRIPT ASSISTANT</span>
                  <h2>Abstract Quality & IEEE Readiness Check</h2>
                </div>
              </div>
              <form className="progress-form" onSubmit={analyzeAbstract}>
                <label>
                  PASTE DRAFT ABSTRACT
                  <textarea
                    rows="5"
                    value={paperAbstract}
                    onChange={(e) => setPaperAbstract(e.target.value)}
                    placeholder="Paste your 150–250 word paper abstract here for instant IEEE structure & clarity check..."
                  />
                </label>
                <button type="submit" className="primary-button">Evaluate Abstract</button>
              </form>
              {paperFeedback && (
                <div className="dashboard-notice" style={{ marginTop: "14px" }}>
                  <span>{paperFeedback}</span>
                </div>
              )}
            </section>

            <section className="content-card">
              <div className="card-heading">
                <div>
                  <span className="section-label">PUBLICATION STANDARDS</span>
                  <h2>AITAM R&D Manuscript Checklist</h2>
                </div>
              </div>
              {[
                ["IEEE Double-Column LaTeX / Word Format", "Mandatory 6-page conference template with vector figures (300 DPI)."],
                ["Turnitin / DrillBit Similarity ≤ 12%", "Single-source overlap must be strictly below 3% before R&D Dean endorsement."],
                ["Reproducibility & Dataset Citation", "Include hyperparameter tables, ablation study, and public dataset DOIs."],
                ["Target Venues (Scopus / IEEE / Springer)", "IEEE ICCCNT, Springer LNNS, IEEE Access, or Scopus-indexed journals."]
              ].map(([t, d]) => (
                <div className="notification-row" key={t}>
                  <span className="notification-icon"><FileText size={14} /></span>
                  <div>
                    <strong>{t}</strong>
                    <small>{d}</small>
                  </div>
                </div>
              ))}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}