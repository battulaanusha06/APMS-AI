import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, UserPlus, CalendarClock, Megaphone,
  Bell, CalendarRange, ClipboardList, BookOpen, ShieldAlert, FilePenLine,
  Lightbulb, LogOut, ArrowRight, CheckCircle2, PlusCircle, RefreshCw, Info
} from "lucide-react";

const facultyList = [
  "Dr. M.V.B. CHANDRASEKHAR",
  "Dr. B. KIRAN KUMAR",
  "Dr. K. ANANDA KUMAR",
  "Dr. OMKAR PATTNAIK",
  "Dr. M. SUDHIR KUMAR",
  "Dr. K. SANGEETA",
  "Sri PRADEEP KUMAR MAHAPATRO",
  "Smt. V. YAMUNA",
  "Sri A. DASARADHA",
  "Sri K. V. CHANDRA SEKHAR",
  "Sri K. SRINIVASA RAO",
  "Sri N. SAI KIRAN",
  "Ms. M. DEVAMMA",
  "Smt. T. SRIKANYA",
  "Sri D. REVENTH RAJ",
  "Mr. P. SAI THARUN",
  "Smt. K. SAI SHRI",
  "Sri S. SRINIVAS RAO",
  "Ms. N. ASHA SRI"
];

const initialBatches = [
  // SECTION CSM-I (17 BATCHES)
  { batchId: "Batch-SI-1", section: "CSM-I", guide: "Dr. M.V.B. CHANDRASEKHAR", title: "AI-Assisted Academic Project Management & Delay Prediction System", domain: "Artificial Intelligence & EdTech", rolls: ["23A51A4237", "23A51A4250", "23A51A4246", "24A55A4211"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-2", section: "CSM-I", guide: "Dr. B. KIRAN KUMAR", title: "Explainable AI Framework for Credit Risk Scoring", domain: "FinTech & Explainable AI", rolls: ["23A51A4230", "24A55A4207", "23A51A4232", "24A55A4204"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-3", section: "CSM-I", guide: "Dr. K. ANANDA KUMAR", title: "Real-Time Traffic Anomaly Detection at Urban Intersections", domain: "Deep Learning & Intelligent Transport", rolls: ["23A51A4248", "23A51A4205", "24A55A4210", "23A51A4234"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-4", section: "CSM-I", guide: "Dr. OMKAR PATTNAIK", title: "Federated Learning for Privacy-Preserving Medical Imaging", domain: "Healthcare AI & Federated Systems", rolls: ["23A51A4214", "23A51A4261", "23A51A4218", "23A51A4225"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-5", section: "CSM-I", guide: "Dr. K. SANGEETA", title: "NLP-Driven Telugu-English Legal Document Summarizer", domain: "Natural Language Processing", rolls: ["23A51A4207", "23A51A4258", "24A55A4203", "23A51A4222"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-6", section: "CSM-I", guide: "Sri PRADEEP KUMAR MAHAPATRO", title: "IoT-Enabled Predictive Maintenance for Industrial Motors", domain: "Edge AI & Industrial IoT", rolls: ["23A51A4212", "23A51A4247", "24A55A4205", "23A51A4209"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-7", section: "CSM-I", guide: "Smt. V. YAMUNA", title: "Automated Code Plagiarism & Logic Similarity Analyzer", domain: "Software Engineering & AI", rolls: ["23A51A4229", "23A51A4251", "23A51A4217", "23A51A4249"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-8", section: "CSM-I", guide: "Sri A. DASARADHA", title: "Smart Microgrid Load Forecasting Using Hybrid LSTM", domain: "Energy Analytics & Deep Learning", rolls: ["23A51A4231", "23A51A4220", "24A55A4206", "23A51A4203"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-9", section: "CSM-I", guide: "Sri K. V. CHANDRA SEKHAR", title: "Deepfake Video Forensics Using Spatio-Temporal Artifacts", domain: "Cybersecurity & Media Forensics", rolls: ["23A51A4208", "23A51A4260", "23A51A4235", "23A51A4241"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-10", section: "CSM-I", guide: "Sri K. SRINIVASA RAO", title: "Personalized Adaptive E-Learning Path Recommender", domain: "EdTech & Reinforcement Learning", rolls: ["23A51A4224", "23A51A4256", "23A51A4202", "23A51A4211"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-11", section: "CSM-I", guide: "Sri N. SAI KIRAN", title: "Drone-Based Coastal Erosion Monitoring Using Segmentation", domain: "Remote Sensing & Computer Vision", rolls: ["23A51A4233", "23A51A4245", "23A51A4257", "23A51A4243"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-12", section: "CSM-I", guide: "Ms. M. DEVAMMA", title: "Graph Neural Networks for Drug-Drug Interaction Prediction", domain: "Bioinformatics & Graph AI", rolls: ["23A51A4255", "23A51A4219", "23A51A4254", "24A55A4209"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-13", section: "CSM-I", guide: "Smt. T. SRIKANYA", title: "Voice-Assisted Triage Chatbot for Rural Primary Health Centers", domain: "Conversational AI & Healthcare", rolls: ["23A51A4226", "23A51A4206", "24A55A4202", "23A51A4215"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-14", section: "CSM-I", guide: "Sri D. REVENTH RAJ", title: "Zero-Trust Intrusion Detection System for Campus Networks", domain: "Network Security & ML", rolls: ["23A51A4210", "23A51A4252", "24A55A4208", "23A51A4223"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-15", section: "CSM-I", guide: "Mr. P. SAI THARUN", title: "Sentiment & Aspect Mining for Institutional Course Feedback", domain: "Text Analytics & NLP", rolls: ["23A51A4216", "23A51A4227", "24A55A4201", "23A51A4228"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-16", section: "CSM-I", guide: "Smt. K. SAI SHRI", title: "Smart Waste Segregation System Using Edge Computer Vision", domain: "Sustainability & Embedded AI", rolls: ["23A51A4238", "23A51A4213", "23A51A4244", "23A51A4253"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SI-17", section: "CSM-I", guide: "Sri S. SRINIVAS RAO", title: "Automated Resume Screening & Skill Gap Mapper", domain: "HR Tech & Semantic Search", rolls: ["23A51A4240", "23A51A4204", "23A51A4221"], allocationStatus: "Confirmed" },

  // SECTION CSM-II (17 BATCHES)
  { batchId: "Batch-SII-1", section: "CSM-II", guide: "Dr. M.V.B. CHANDRASEKHAR", title: "Multimodal Crop Disease Early Detection Using Vision Transformers", domain: "Computer Vision & Smart Agriculture", rolls: ["23A51A4299", "23A51A42A3", "23A51A42C4", "24A55A4218", "23A51A42B3", "24A55A4217"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-2", section: "CSM-II", guide: "Dr. B. KIRAN KUMAR", title: "Adaptive Federated Intrusion Detection for Edge IoT", domain: "Cybersecurity & Federated AI", rolls: ["23A51A4280", "23A51A42B0", "23A51A4291", "23A51A42C5"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-3", section: "CSM-II", guide: "Dr. K. ANANDA KUMAR", title: "Autonomous Flood Inundation Mapping Using SAR Imagery", domain: "Geospatial AI & Deep Learning", rolls: ["24A55A4215", "23A51A4267", "23A51A4279", "23A51A42C1"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-4", section: "CSM-II", guide: "Dr. M. SUDHIR KUMAR", title: "Clinical Decision Support System for Early Sepsis Risk", domain: "Healthcare Analytics & ML", rolls: ["23A51A4274", "23A51A42C0", "23A51A42A4", "23A51A42B9"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-5", section: "CSM-II", guide: "Dr. K. SANGEETA", title: "Multilingual Sign Language to Speech Translation Engine", domain: "Computer Vision & Accessibility", rolls: ["23A51A42A0", "23A51A4294", "23A51A4264", "23A51A4297"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-6", section: "CSM-II", guide: "Sri PRADEEP KUMAR MAHAPATRO", title: "Digital Twin Anomaly Forecasting for Smart Substations", domain: "Industrial IoT & Time-Series AI", rolls: ["23A51A4265", "23A51A42B2", "23A51A4263", "23A51A4290"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-7", section: "CSM-II", guide: "Smt. V. YAMUNA", title: "Automated Bug Triage & Root-Cause Localization via LLMs", domain: "AI for Software Engineering", rolls: ["23A51A4266", "23A51A4286", "23A51A4284", "23A51A4282"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-8", section: "CSM-II", guide: "Sri A. DASARADHA", title: "EV Charging Demand Optimization Using Deep Reinforcement Learning", domain: "Smart Grid & RL", rolls: ["23A51A4293", "23A51A42B7", "23A51A42B5", "23A51A4275"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-9", section: "CSM-II", guide: "Sri K. V. CHANDRA SEKHAR", title: "Adversarial Robustness Verification for Autonomous Vision", domain: "AI Safety & Computer Vision", rolls: ["23A51A4271", "23A51A4281", "24A55A4219", "23A51A42A9"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-10", section: "CSM-II", guide: "Sri K. SRINIVASA RAO", title: "Knowledge-Graph Enhanced Academic Question Answering", domain: "NLP & Knowledge Graphs", rolls: ["23A51A42B1", "23A51A42A6", "23A51A4298", "23A51A42A1"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-11", section: "CSM-II", guide: "Sri N. SAI KIRAN", title: "Hyperspectral Soil Nutrient Estimation for Precision Farming", domain: "AgriTech & Remote Sensing", rolls: ["23A51A4262", "24A55A4212", "23A51A4269", "23A51A42A7"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-12", section: "CSM-II", guide: "Ms. M. DEVAMMA", title: "Molecular Property Prediction Using Equivariant GNNs", domain: "Computational Biology & AI", rolls: ["23A51A4272", "23A51A4273", "23A51A4283", "23A51A4288"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-13", section: "CSM-II", guide: "Smt. T. SRIKANYA", title: "Low-Resource Telugu Speech Recognition for Civic Helplines", domain: "Speech AI & NLP", rolls: ["23A51A4285", "23A51A4277", "23A51A42A8", "24A55A4216"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-14", section: "CSM-II", guide: "Sri D. REVENTH RAJ", title: "Encrypted Traffic Classification Using Graph Attention Networks", domain: "Network Security & Deep Learning", rolls: ["23A51A4268", "23A51A4276", "23A51A42C3", "23A51A4296"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-15", section: "CSM-II", guide: "Mr. P. SAI THARUN", title: "Fake Review & Coordinated Campaign Detection in E-Commerce", domain: "Social Network Analytics & NLP", rolls: ["23A51A4289", "23A51A42A5", "24A55A4220", "24A55A4213"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-16", section: "CSM-II", guide: "Smt. K. SAI SHRI", title: "Vision-Guided Robotic Arm Sorting for Recycling Facilities", domain: "Robotics & Edge Computer Vision", rolls: ["23A51A42C2", "23A51A42A2", "23A51A4295", "23A51A42B4"], allocationStatus: "Confirmed" },
  { batchId: "Batch-SII-17", section: "CSM-II", guide: "Ms. N. ASHA SRI", title: "Intelligent Timetable & Resource Conflict Solver Using SAT-ML", domain: "Optimization & Institutional AI", rolls: ["23A51A4292", "23A51A4287", "23A51A42B8", "23A51A4278"], allocationStatus: "Confirmed" }
];

const initialMilestones = [
  { id: "M1", phase: "RM Phase 1 · Abstract & Domain Approval", dueDate: "05 Dec 2026", target: "All 34 Batches (CSM-I & II)", status: "Completed" },
  { id: "M2", phase: "RM Phase 2 · Literature Survey & SRS", dueDate: "15 Dec 2026", target: "All 34 Batches (CSM-I & II)", status: "Active" },
  { id: "M3", phase: "Zero-th Project Review (PRC-0)", dueDate: "28 Dec 2026", target: "Batch-SI-1 to 17 & Batch-SII-1 to 17", status: "Scheduled" },
  { id: "M4", phase: "First Technical Review & Prototype Demo", dueDate: "18 Jan 2027", target: "All 34 Batches (CSM-I & II)", status: "Upcoming" }
];

const initialCirculars = [
  { id: 1, title: "Week 3 Consolidated Batch Progress Deadline", audience: "All Batches & Guides (CSM-I & II)", date: "14 Dec 2026", note: "All batch representatives must submit Week 3 progress logs before Wednesday 5:00 PM." },
  { id: 2, title: "Zero-th Review Rubric & PPT Template Published", audience: "All 34 Batches", date: "11 Dec 2026", note: "Download the standard AITAM CSM project review deck from RM Activities." }
];

const modules = [
  ["01", "Notifications", "Announcements, weekly submission deadlines, guide feedback and review alerts.", "notifications"],
  ["02", "Batch Activities", "Shared batch workspace where team members collaborate on one project and one weekly timeline.", "batch-activities"],
  ["03", "Previous Project Repository & Title Recommendation", "Curated archive of past AITAM projects paired with AI topic suggestions and duplicate similarity checks.", "project-repo-recommendation"],
  ["04", "RM Activities", "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.", "rm-activities"],
  ["05", "Grievance System", "Transparent channel for students and guides to raise and track project-related concerns.", "grievance-system"],
  ["06", "Technical Paper Writing", "Guided manuscript preparation, formatting checks and publication readiness support.", "technical-paper-writing"]
];

export default function CoordinatorDashboard() {
  const navigate = useNavigate();
  const [batches, setBatches] = useState(initialBatches);
  const [sectionFilter, setSectionFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [notice, setNotice] = useState("");
  const [activeNav, setActiveNav] = useState("Coordinator Overview");

  // New Batch Form State
  const [newBatchId, setNewBatchId] = useState("");
  const [newSection, setNewSection] = useState("CSM-I");
  const [newTitle, setNewTitle] = useState("");
  const [newDomain, setNewDomain] = useState("");
  const [newGuide, setNewGuide] = useState(facultyList[0]);
  const [newRolls, setNewRolls] = useState("");

  // Milestones & Circulars State
  const [milestones, setMilestones] = useState(initialMilestones);
  const [phaseInput, setPhaseInput] = useState("");
  const [dueDateInput, setDueDateInput] = useState("");
  const [targetInput, setTargetInput] = useState("All 34 Batches (CSM-I & II)");

  const [circulars, setCirculars] = useState(initialCirculars);
  const [circTitle, setCircTitle] = useState("");
  const [circAudience, setCircAudience] = useState("All Batches & Guides (CSM-I & II)");
  const [circNote, setCircNote] = useState("");

  const csm1Count = batches.filter((b) => b.section === "CSM-I").length;
  const csm2Count = batches.filter((b) => b.section === "CSM-II").length;
  const totalStudents = batches.reduce((sum, b) => sum + b.rolls.length, 0);
  const uniqueGuides = new Set(batches.map((b) => b.guide)).size;

  const filteredBatches = batches.filter((b) => {
    const matchesSection = sectionFilter === "All" || b.section === sectionFilter;
    const matchesQuery =
      b.batchId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.guide.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.rolls.some((r) => r.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSection && matchesQuery;
  });

  const handleGuideReassign = (batchId, updatedGuide) => {
    setBatches((prev) =>
      prev.map((b) =>
        b.batchId === batchId
          ? { ...b, guide: updatedGuide, allocationStatus: "Reassigned" }
          : b
      )
    );
    setNotice(`Guide allocation updated: ${batchId} is now assigned to ${updatedGuide}.`);
  };

  const handleCreateBatch = (e) => {
    e.preventDefault();
    if (!newBatchId.trim() || !newTitle.trim() || !newRolls.trim()) {
      setNotice("Please enter Batch ID, Project Title, and at least one Student Roll Number.");
      return;
    }
    if (batches.some((b) => b.batchId.toLowerCase() === newBatchId.trim().toLowerCase())) {
      setNotice(`Batch ID "${newBatchId.trim()}" already exists. Please use a unique ID.`);
      return;
    }
    const parsedRolls = newRolls
      .split(",")
      .map((r) => r.trim().toUpperCase())
      .filter(Boolean);

    const created = {
      batchId: newBatchId.trim(),
      section: newSection,
      guide: newGuide,
      title: newTitle.trim(),
      domain: newDomain.trim() || "Artificial Intelligence & Machine Learning",
      rolls: parsedRolls,
      allocationStatus: "Confirmed"
    };

    setBatches((prev) => [created, ...prev]);
    setNotice(`Created ${created.batchId} (${created.section}) with ${parsedRolls.length} students and allocated to ${created.guide}.`);
    setNewBatchId("");
    setNewTitle("");
    setNewDomain("");
    setNewRolls("");
  };

  const handleAddMilestone = (e) => {
    e.preventDefault();
    if (!phaseInput.trim() || !dueDateInput.trim()) {
      setNotice("Please enter milestone title and target date.");
      return;
    }
    const newItem = {
      id: `M${milestones.length + 1}`,
      phase: phaseInput.trim(),
      dueDate: dueDateInput.trim(),
      target: targetInput,
      status: "Scheduled"
    };
    setMilestones((prev) => [...prev, newItem]);
    setNotice(`Milestone "${newItem.phase}" scheduled for ${newItem.dueDate}.`);
    setPhaseInput("");
    setDueDateInput("");
  };

  const toggleMilestoneStatus = (id) => {
    const order = ["Upcoming", "Scheduled", "Active", "Completed"];
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const nextStatus = order[(order.indexOf(m.status) + 1) % order.length];
        return { ...m, status: nextStatus };
      })
    );
  };

  const handlePublishCircular = (e) => {
    e.preventDefault();
    if (!circTitle.trim() || !circNote.trim()) {
      setNotice("Please enter both circular title and message.");
      return;
    }
    const today = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    setCirculars((prev) => [
      { id: Date.now(), title: circTitle.trim(), audience: circAudience, date: today, note: circNote.trim() },
      ...prev
    ]);
    setNotice(`Circular "${circTitle.trim()}" broadcast to ${circAudience}.`);
    setCircTitle("");
    setCircNote("");
  };

  const navConfig = [
    { label: "Coordinator Overview", Icon: LayoutDashboard, target: "top" },
    { label: "Guide Allocation Matrix", Icon: Users, target: "allocation-matrix" },
    { label: "Create New Batch", Icon: UserPlus, target: "create-batch" },
    { label: "RM & Review Schedule", Icon: CalendarClock, target: "schedule-section" },
    { label: "Broadcast Circulars", Icon: Megaphone, target: "circulars-section" },
    { label: "Six Core Modules", Icon: ClipboardList, target: "coord-modules" }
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
            <small>COORDINATOR · CSM</small>
          </div>
        </a>
        <div className="sidebar-label">COORDINATION CELL</div>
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
            <span className="eyebrow">ADITYA INSTITUTE OF TECHNOLOGY AND MANAGEMENT, TEKKALI · DEPT. OF CSM</span>
            <h1>Project Coordinator Dashboard</h1>
          </div>
          <div className="student-user">
            <div className="avatar">PC</div>
            <div>
              <strong>Sri K. Srinivasa Rao</strong>
              <small>COO2026001 · Department Project Coordinator (CSM)</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>DEPARTMENT COORDINATION WORKSPACE</span>
            <h2>Batch Formation, Guide Allocation & Review Schedules</h2>
            <p>
              Manage all {batches.length} project batches across Section CSM-I ({csm1Count}) and Section CSM-II ({csm2Count}), update faculty guide mappings, and publish weekly/RM review timelines.
            </p>
          </div>
          <div className="batch-chip">
            <small>ACTIVE COHORT</small>
            <strong>{batches.length} BATCHES · {totalStudents} STUDENTS</strong>
          </div>
        </section>

        {notice && (
          <div className="dashboard-notice">
            <span>{notice}</span>
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        {/* KPI Cards */}
        <section className="stat-grid">
          <article className="stat-card">
            <span>TOTAL CONFIGURED BATCHES</span>
            <strong>{batches.length}</strong>
            <small>{csm1Count} in CSM-I · {csm2Count} in CSM-II</small>
          </article>
          <article className="stat-card">
            <span>ENROLLED STUDENTS</span>
            <strong>{totalStudents}</strong>
            <small>Mapped to shared batch workspaces</small>
          </article>
          <article className="stat-card">
            <span>ALLOCATED FACULTY GUIDES</span>
            <strong>{uniqueGuides}</strong>
            <small>2 batches per faculty across sections</small>
          </article>
          <article className="stat-card">
            <span>SCHEDULED MILESTONES</span>
            <strong>0{milestones.length}</strong>
            <small>RM phases & PRC review dates</small>
          </article>
        </section>

        {/* 1. Batch & Guide Allocation Matrix */}
        <section className="content-card" id="allocation-matrix">
          <div className="card-heading">
            <div>
              <span className="section-label">FACULTY MAPPING · CSM-I & CSM-II</span>
              <h2>Batch & Guide Allocation Matrix</h2>
              <p>Filter by section or search by Batch ID, Roll Number, or Guide. Use the dropdown in any row to reassign a faculty guide.</p>
            </div>
            <div className="hod-filter-bar">
              <select
                className="hod-filter-select"
                value={sectionFilter}
                onChange={(e) => setSectionFilter(e.target.value)}
              >
                <option value="All">All Sections ({batches.length})</option>
                <option value="CSM-I">Section CSM-I ({csm1Count})</option>
                <option value="CSM-II">Section CSM-II ({csm2Count})</option>
              </select>
              <input
                className="hod-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search batch, roll no, guide..."
              />
            </div>
          </div>

          <div className="table-wrap">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>BATCH ID</th>
                  <th>SECTION</th>
                  <th>PROJECT TITLE</th>
                  <th>STUDENT ROLL NUMBERS</th>
                  <th>ALLOCATED GUIDE (EDITABLE)</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {filteredBatches.map((b) => (
                  <tr key={b.batchId}>
                    <td>
                      <strong>{b.batchId}</strong>
                      <div style={{ fontSize: "8px", color: "#826b6d" }}>
                        {b.rolls.length} Members
                      </div>
                    </td>
                    <td>
                      <span className="status-pill blue">{b.section}</span>
                    </td>
                    <td style={{ maxWidth: "230px" }}>
                      <strong>{b.title}</strong>
                      <div style={{ fontSize: "8px", color: "#756062", marginTop: "2px" }}>
                        {b.domain}
                      </div>
                    </td>
                    <td>
                      <div className="roll-chip-wrap">
                        {b.rolls.map((roll) => (
                          <span key={roll} className="roll-chip">
                            {roll}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <select
                        className="hod-filter-select"
                        style={{ minWidth: "215px", fontWeight: 600 }}
                        value={b.guide}
                        onChange={(e) => handleGuideReassign(b.batchId, e.target.value)}
                      >
                        {facultyList.map((fac) => (
                          <option key={fac} value={fac}>
                            {fac}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <span
                        className={`status-pill ${
                          b.allocationStatus === "Confirmed" ? "green" : "amber"
                        }`}
                      >
                        <CheckCircle2 size={11} style={{ marginRight: "4px" }} />
                        {b.allocationStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. Create New Batch & Allocate Guide */}
        <section className="content-card" id="create-batch">
          <div className="card-heading">
            <div>
              <span className="section-label">BATCH FORMATION</span>
              <h2>Create New Project Batch & Assign Guide</h2>
              <p>Register a new student batch under Section CSM-I or CSM-II and map an approved faculty guide.</p>
            </div>
            <span className="count-chip">NEW ENTRY</span>
          </div>

          <form className="progress-form" onSubmit={handleCreateBatch}>
            <div className="form-row">
              <label>
                BATCH ID (E.G., BATCH-SI-18)
                <input
                  value={newBatchId}
                  onChange={(e) => setNewBatchId(e.target.value)}
                  placeholder="Enter Batch ID (e.g., Batch-SI-18)"
                />
              </label>
              <label>
                SECTION
                <select
                  value={newSection}
                  onChange={(e) => setNewSection(e.target.value)}
                >
                  <option value="CSM-I">Section CSM-I</option>
                  <option value="CSM-II">Section CSM-II</option>
                </select>
              </label>
            </div>

            <div className="form-row">
              <label>
                ALLOCATED FACULTY GUIDE
                <select
                  value={newGuide}
                  onChange={(e) => setNewGuide(e.target.value)}
                >
                  {facultyList.map((fac) => (
                    <option key={fac} value={fac}>
                      {fac}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                PROJECT DOMAIN
                <input
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value)}
                  placeholder="e.g., Computer Vision & Healthcare"
                />
              </label>
            </div>

            <label>
              APPROVED / PROPOSED PROJECT TITLE
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Enter common project title for the batch"
              />
            </label>

            <label>
              STUDENT ROLL NUMBERS (COMMA-SEPARATED)
              <input
                value={newRolls}
                onChange={(e) => setNewRolls(e.target.value)}
                placeholder="e.g., 23A51A4261, 23A51A4262, 24A55A4219, 23A51A4263"
              />
            </label>

            <div className="submission-footer">
              <span className="icon-inline">
                <Info size={13} /> All entered roll numbers will share one common workspace under the selected guide.
              </span>
              <button type="submit" className="primary-button">
                <PlusCircle size={14} /> Create Batch & Allocate Guide
              </button>
            </div>
          </form>
        </section>

        {/* 3 & 4. RM / Review Schedule + Broadcast Circulars */}
        <div className="two-column">
          <section className="content-card" id="schedule-section">
            <div className="card-heading">
              <div>
                <span className="section-label">ACADEMIC TIMELINE</span>
                <h2>RM & Project Review Schedule</h2>
                <p>Click any status pill to cycle milestone state.</p>
              </div>
            </div>

            <div className="member-list" style={{ marginBottom: "16px" }}>
              {milestones.map((m) => (
                <div className="task-row" key={m.id}>
                  <span
                    className={`task-dot ${
                      m.status === "Completed"
                        ? "green-dot"
                        : m.status === "Active"
                        ? "amber-dot"
                        : "gray-dot"
                    }`}
                  />
                  <div>
                    <strong>{m.phase}</strong>
                    <small>
                      Due: {m.dueDate} · {m.target}
                    </small>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleMilestoneStatus(m.id)}
                    className={`status-pill ${
                      m.status === "Completed"
                        ? "green"
                        : m.status === "Active"
                        ? "amber"
                        : "muted"
                    }`}
                    style={{ border: 0 }}
                    title="Click to update status"
                  >
                    <RefreshCw size={10} style={{ marginRight: "4px" }} />
                    {m.status}
                  </button>
                </div>
              ))}
            </div>

            <form className="progress-form" onSubmit={handleAddMilestone}>
              <div className="form-row">
                <label>
                  MILESTONE / REVIEW PHASE
                  <input
                    value={phaseInput}
                    onChange={(e) => setPhaseInput(e.target.value)}
                    placeholder="e.g., Second Project Review (PRC-2)"
                  />
                </label>
                <label>
                  DEADLINE DATE
                  <input
                    value={dueDateInput}
                    onChange={(e) => setDueDateInput(e.target.value)}
                    placeholder="e.g., 12 Feb 2027"
                  />
                </label>
              </div>
              <button type="submit" className="secondary-button full-btn">
                Add Review Milestone <ArrowRight size={13} />
              </button>
            </form>
          </section>

          <section className="content-card" id="circulars-section">
            <div className="card-heading">
              <div>
                <span className="section-label">ANNOUNCEMENTS</span>
                <h2>Broadcast Coordinator Circular</h2>
                <p>Publish deadline reminders and instructions to batches and guides.</p>
              </div>
            </div>

            <form className="progress-form" onSubmit={handlePublishCircular}>
              <label>
                CIRCULAR SUBJECT
                <input
                  value={circTitle}
                  onChange={(e) => setCircTitle(e.target.value)}
                  placeholder="e.g., Week 4 Report & IEEE Format Check"
                />
              </label>
              <label>
                TARGET AUDIENCE
                <select
                  value={circAudience}
                  onChange={(e) => setCircAudience(e.target.value)}
                >
                  <option value="All Batches & Guides (CSM-I & II)">All Batches & Guides (CSM-I & II)</option>
                  <option value="Section CSM-I Batches Only">Section CSM-I Batches Only</option>
                  <option value="Section CSM-II Batches Only">Section CSM-II Batches Only</option>
                  <option value="All Faculty Guides">All Faculty Guides</option>
                </select>
              </label>
              <label>
                INSTRUCTION DETAILS
                <textarea
                  rows="2"
                  value={circNote}
                  onChange={(e) => setCircNote(e.target.value)}
                  placeholder="Enter circular instructions..."
                />
              </label>
              <button type="submit" className="primary-button full-btn">
                Publish Circular <ArrowRight size={14} />
              </button>
            </form>

            <div className="member-list" style={{ marginTop: "16px" }}>
              {circulars.map((c) => (
                <div className="notification-row" key={c.id}>
                  <span className="notification-icon">
                    <Megaphone size={13} />
                  </span>
                  <div>
                    <strong>{c.title}</strong>
                    <small>
                      {c.audience} · {c.date}
                    </small>
                    <small style={{ color: "#4a3537", marginTop: "3px" }}>{c.note}</small>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Six Core Modules */}
        <section className="content-card modules-area" id="coord-modules">
          <div className="card-heading">
            <div>
              <span className="section-label">COORDINATOR FUNCTIONALITIES</span>
              <h2>Six Core Modules</h2>
              <p>Department coordination controls across all seven system modules.</p>
            </div>
          </div>
          <div className="student-module-grid">
            {modules.map(([icon, name, desc, slug]) => (<article className="student-module" key={name} style={{ cursor: "pointer" }} onClick={() => { sessionStorage.setItem("apms_role_label", "Coordinator"); sessionStorage.setItem("apms_dashboard_path", "/coordinator"); navigate("/modules/" + slug); }}><span style={{ fontWeight: 800, fontSize: "13px", color: "#a32026" }}>{icon}</span><h3>{name}</h3><p>{desc}</p><button type="button" onClick={(e) => { e.stopPropagation(); sessionStorage.setItem("apms_role_label", "Coordinator"); sessionStorage.setItem("apms_dashboard_path", "/coordinator"); navigate("/modules/" + slug); }}>Open module ?</button></article>))}
          </div>
        </section>

        <footer className="student-footer">
          © 2026 APMS-AI · Department of CSM, Aditya Institute of Technology and Management, Tekkali
        </footer>
      </main>
    </div>
  );
}