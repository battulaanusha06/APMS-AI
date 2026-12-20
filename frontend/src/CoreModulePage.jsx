import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft, Bell, Users, BookOpen, ClipboardList,
  ShieldAlert, FilePenLine, Sparkles, FileText
} from "lucide-react";

const rmMilestones = [
  { stage: "RM-01", title: "Problem Identification & Gap Analysis", weight: "10 Marks", deliverable: "Minimum 15 IEEE/Scopus base papers with comparative matrix", status: "Standard" },
  { stage: "RM-02", title: "Objectives, Scope & Feasibility Study", weight: "10 Marks", deliverable: "SRS Document, Dataset Specification & Hardware/Cloud Architecture", status: "Standard" },
  { stage: "RM-03", title: "Methodology & Mathematical Formulation", weight: "15 Marks", deliverable: "Algorithm workflow, loss functions, baseline comparison metrics", status: "Standard" },
  { stage: "RM-04", title: "Zero-Review & Synopsis Defense", weight: "15 Marks", deliverable: "12-slide technical deck + AI novelty clearance (<12% similarity)", status: "Standard" }
];

export default function CoreModulePage() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const roleLabel = sessionStorage.getItem("apms_role_label") || "Workspace";
  const dashboardPath = sessionStorage.getItem("apms_dashboard_path") || "/";

  const [proposedTitle, setProposedTitle] = useState("");
  const [similarityResult, setSimilarityResult] = useState(null);
  const [grievanceText, setGrievanceText] = useState("");
  const [grievanceCategory, setGrievanceCategory] = useState("Lab / GPU Resource Request");
  const [grievances, setGrievances] = useState([]);
  const [paperAbstract, setPaperAbstract] = useState("");
  const [paperFeedback, setPaperFeedback] = useState("");

  const checkTitleNovelty = (e) => {
    e.preventDefault();
    if (!proposedTitle.trim()) return;
    setSimilarityResult({
      score: "No Repository Data Yet",
      matchTitle: "Previous project archive is currently empty. Add past projects to enable similarity matching.",
      suggestions: [
        `${proposedTitle.trim()}: Architecture, Empirical Evaluation & Deployment`,
        `An AI-Driven Framework for ${proposedTitle.trim()}`,
        `Scalable ${proposedTitle.trim()} Using Hybrid Deep Learning`
      ]
    });
  };

  const submitGrievance = (e) => {
    e.preventDefault();
    if (!grievanceText.trim()) return;
    const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    setGrievances((prev) => [
      {
        id: `GRV-${2026}-${prev.length + 1}`,
        category: grievanceCategory,
        desc: grievanceText.trim(),
        status: "Submitted",
        date: today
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

  const moduleMeta = {
    "notifications": { num: "01", title: "Notifications & Institutional Alerts", subtitle: "Real-time deadlines, review schedules, guide remarks and circular broadcasts", Icon: Bell },
    "batch-activities": { num: "02", title: "Batch Activities & Collaboration Hub", subtitle: "Shared batch milestones, guide consultation logs, and sprint deliverables", Icon: Users },
    "project-repo-recommendation": { num: "03", title: "Previous Project Repository & Title Recommendation", subtitle: "Institutional project archive paired with AI novelty & title recommender", Icon: BookOpen },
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
              <span className="count-chip">NO DATA</span>
            </div>
            <p className="helper-text">No notifications or circulars published yet.</p>
          </section>
        )}

        {moduleId === "batch-activities" && (
          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-label">COLLABORATIVE EXECUTION MATRIX</span>
                <h2>Batch Activities & Sprint Calendar</h2>
              </div>
              <span className="count-chip">NO DATA</span>
            </div>
            <p className="helper-text">No batch activity data available yet. Schedules and milestone logs will appear here once batches are assigned.</p>
          </section>
        )}

        {moduleId === "project-repo-recommendation" && (
          <>
            <section className="content-card ai-summarizer-card">
              <div className="card-heading">
                <div>
                  <span className="section-label">AI NOVELTY & DUPLICATE CHECKER</span>
                  <h2>AI Project Title Recommendation & Similarity Engine</h2>
                  <p>Test your proposed project idea to generate refined academic title suggestions.</p>
                </div>
                <span className="status-pill blue"><Sparkles size={12} style={{ marginRight: "4px" }} /> Ready</span>
              </div>
              <form className="progress-form" onSubmit={checkTitleNovelty}>
                <label>
                  ENTER PROPOSED PROJECT IDEA OR TITLE
                  <input
                    value={proposedTitle}
                    onChange={(e) => setProposedTitle(e.target.value)}
                    placeholder="e.g., Smart Traffic Violation Detection..."
                  />
                </label>
                <button type="submit" className="primary-button" style={{ width: "fit-content" }}>
                  Generate Title Suggestions
                </button>
              </form>

              {similarityResult && (
                <div className="submission-detail-box">
                  <div className="submission-detail-header">
                    <div>
                      <span className="section-label">SIMILARITY AUDIT</span>
                      <h3>{similarityResult.matchTitle}</h3>
                    </div>
                    <span className="status-pill muted">{similarityResult.score}</span>
                  </div>
                  <div className="ai-summary-block">
                    <strong>Suggested Academic Titles:</strong>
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
                  <h2>Previous AITAM Project Repository</h2>
                </div>
                <span className="count-chip">NO DATA</span>
              </div>
              <p className="helper-text">No previous project records uploaded yet.</p>
            </section>
          </>
        )}

        {moduleId === "rm-activities" && (
          <section className="content-card">
            <div className="card-heading">
              <div>
                <span className="section-label">RESEARCH METHODOLOGY & RUBRICS</span>
                <h2>RM Evaluation Rubric Standards</h2>
                <p>Standard Research Methodology deliverables required prior to Review-I & Final Viva.</p>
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
                    <th>MANDATORY DELIVERABLE</th>
                    <th>TYPE</th>
                  </tr>
                </thead>
                <tbody>
                  {rmMilestones.map((m) => (
                    <tr key={m.stage}>
                      <td><strong>{m.stage}</strong></td>
                      <td><strong>{m.title}</strong></td>
                      <td>{m.weight}</td>
                      <td>{m.deliverable}</td>
                      <td><span className="status-pill muted">{m.status}</span></td>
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
                    placeholder="Provide details for Coordinator / HOD resolution..."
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
              {grievances.length === 0 ? (
                <p className="helper-text">No grievances submitted yet.</p>
              ) : (
                grievances.map((g) => (
                  <div className="task-row" key={g.id} style={{ alignItems: "flex-start" }}>
                    <div>
                      <strong>{g.id} · {g.category}</strong>
                      <small style={{ color: "#4a3537", marginTop: "4px" }}>{g.desc}</small>
                      <small>Logged: {g.date}</small>
                    </div>
                    <span className="status-pill amber">{g.status}</span>
                  </div>
                ))
              )}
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
