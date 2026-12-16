import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Sparkles, FolderKanban, Users, LayoutGrid,
  Bell, CalendarRange, ClipboardList, BookOpen, ShieldAlert, FilePenLine,
  Lightbulb, LogOut, Building2, UserCheck, AlertTriangle, ArrowRight, CheckCircle2, Info
} from "lucide-react";

const initialDeptBatches = [
  // ================= SECTION CSM-I (17 BATCHES) =================
  {
    batchId: "Batch-SI-1", section: "CSM-I", guide: "Dr. M.V.B. CHANDRASEKHAR", isHodMentored: true,
    title: "AI-Assisted Academic Project Management & Delay Prediction System", domain: "Artificial Intelligence & EdTech",
    status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "",
    members: [{ roll: "23A51A4237", cgpa: "9.14" }, { roll: "23A51A4250", cgpa: "8.08" }, { roll: "23A51A4246", cgpa: "8.04" }, { roll: "24A55A4211", cgpa: "—" }],
    submissions: [
      { week: 1, submitted: true, date: "02 Dec 2026", submittedBy: "23A51A4237", workCompleted: "Finalized system architecture, role hierarchy (9 institutional roles), and batch-based data schema.", challenges: "Designing unified batch reporting without individual progress splitting.", nextPlan: "Build interactive Student & Guide dashboard prototypes.", reviewStatus: "Verified", remarks: "Architecture aligns well with CSM department workflow.", suggestions: "Ensure HOD dual-role is clearly separated in UI.", nextInstructions: "Proceed with weekly progress tracking." },
      { week: 2, submitted: true, date: "09 Dec 2026", submittedBy: "23A51A4250", workCompleted: "Implemented Student Dashboard with shared batch workspace and weekly submission history.", challenges: "Synchronizing status pills across pending and verified weeks.", nextPlan: "Develop Guide Dashboard with AI weekly progress summarizer.", reviewStatus: "Verified", remarks: "Clean UI and batch workflow verified.", suggestions: "Add clear verification indicators.", nextInstructions: "Complete Guide & HOD dashboard views." },
      { week: 3, submitted: true, date: "16 Dec 2026", submittedBy: "23A51A4246", workCompleted: "Built Guide Dashboard with multi-batch switcher and rule-based AI progress summarizer preview.", challenges: "Formatting structured 4-part AI summary blocks cleanly.", nextPlan: "Integrate HOD Department Oversight & Delayed Batch Risk Analyzer.", reviewStatus: "Pending", remarks: "", suggestions: "", nextInstructions: "" }
    ]
  },
  { batchId: "Batch-SI-2", section: "CSM-I", guide: "Dr. B. KIRAN KUMAR", isHodMentored: false, title: "Explainable AI Framework for Credit Risk Scoring", domain: "FinTech & Explainable AI", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4230", cgpa: "9.12" }, { roll: "24A55A4207", cgpa: "8.11" }, { roll: "23A51A4232", cgpa: "7.97" }, { roll: "24A55A4204", cgpa: "—" }], submissions: [] },
  { batchId: "Batch-SI-3", section: "CSM-I", guide: "Dr. K. ANANDA KUMAR", isHodMentored: false, title: "Real-Time Traffic Anomaly Detection at Urban Intersections", domain: "Deep Learning & Intelligent Transport", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4248", cgpa: "9.04" }, { roll: "23A51A4205", cgpa: "8.14" }, { roll: "24A55A4210", cgpa: "7.96" }, { roll: "23A51A4234", cgpa: "—" }], submissions: [] },
  { batchId: "Batch-SI-4", section: "CSM-I", guide: "Dr. OMKAR PATTNAIK", isHodMentored: false, title: "Federated Learning for Privacy-Preserving Medical Imaging", domain: "Healthcare AI & Federated Systems", status: "Delayed", delayReason: "Week 3 report overdue by 4 days; dataset IRB approval pending.", lastWeek: 2, reviewStatus: "Pending", hodAdvisory: "", members: [{ roll: "23A51A4214", cgpa: "8.99" }, { roll: "23A51A4261", cgpa: "8.16" }, { roll: "23A51A4218", cgpa: "7.93" }, { roll: "23A51A4225", cgpa: "—" }], submissions: [] },
  { batchId: "Batch-SI-5", section: "CSM-I", guide: "Dr. K. SANGEETA", isHodMentored: false, title: "NLP-Driven Telugu-English Legal Document Summarizer", domain: "Natural Language Processing", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4207", cgpa: "8.96" }, { roll: "23A51A4258", cgpa: "8.17" }, { roll: "24A55A4203", cgpa: "7.89" }, { roll: "23A51A4222", cgpa: "—" }], submissions: [] },
  { batchId: "Batch-SI-6", section: "CSM-I", guide: "Sri PRADEEP KUMAR MAHAPATRO", isHodMentored: false, title: "IoT-Enabled Predictive Maintenance for Industrial Motors", domain: "Edge AI & Industrial IoT", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4212", cgpa: "8.96" }, { roll: "23A51A4247", cgpa: "8.17" }, { roll: "24A55A4205", cgpa: "7.88" }, { roll: "23A51A4209", cgpa: "—" }], submissions: [] },
  { batchId: "Batch-SI-7", section: "CSM-I", guide: "Smt. V. YAMUNA", isHodMentored: false, title: "Automated Code Plagiarism & Logic Similarity Analyzer", domain: "Software Engineering & AI", status: "Delayed", delayReason: "Missed Week 2 & Week 3 weekly progress submissions.", lastWeek: 1, reviewStatus: "Overdue", hodAdvisory: "", members: [{ roll: "23A51A4229", cgpa: "8.92" }, { roll: "23A51A4251", cgpa: "8.18" }, { roll: "23A51A4217", cgpa: "7.87" }, { roll: "23A51A4249", cgpa: "6.62" }], submissions: [] },
  { batchId: "Batch-SI-8", section: "CSM-I", guide: "Sri A. DASARADHA", isHodMentored: false, title: "Smart Microgrid Load Forecasting Using Hybrid LSTM", domain: "Energy Analytics & Deep Learning", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4231", cgpa: "8.76" }, { roll: "23A51A4220", cgpa: "8.18" }, { roll: "24A55A4206", cgpa: "7.87" }, { roll: "23A51A4203", cgpa: "6.64" }], submissions: [] },
  { batchId: "Batch-SI-9", section: "CSM-I", guide: "Sri K. V. CHANDRA SEKHAR", isHodMentored: false, title: "Deepfake Video Forensics Using Spatio-Temporal Artifacts", domain: "Cybersecurity & Media Forensics", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4208", cgpa: "8.75" }, { roll: "23A51A4260", cgpa: "8.20" }, { roll: "23A51A4235", cgpa: "7.86" }, { roll: "23A51A4241", cgpa: "6.82" }], submissions: [] },
  { batchId: "Batch-SI-10", section: "CSM-I", guide: "Sri K. SRINIVASA RAO", isHodMentored: false, title: "Personalized Adaptive E-Learning Path Recommender", domain: "EdTech & Reinforcement Learning", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4224", cgpa: "8.70" }, { roll: "23A51A4256", cgpa: "8.21" }, { roll: "23A51A4202", cgpa: "7.68" }, { roll: "23A51A4211", cgpa: "6.89" }], submissions: [] },
  { batchId: "Batch-SI-11", section: "CSM-I", guide: "Sri N. SAI KIRAN", isHodMentored: false, title: "Drone-Based Coastal Erosion Monitoring Using Segmentation", domain: "Remote Sensing & Computer Vision", status: "Delayed", delayReason: "Guide flagged repeated blocker in aerial dataset annotation.", lastWeek: 2, reviewStatus: "Pending", hodAdvisory: "", members: [{ roll: "23A51A4233", cgpa: "8.60" }, { roll: "23A51A4245", cgpa: "8.21" }, { roll: "23A51A4257", cgpa: "7.62" }, { roll: "23A51A4243", cgpa: "7.04" }], submissions: [] },
  { batchId: "Batch-SI-12", section: "CSM-I", guide: "Ms. M. DEVAMMA", isHodMentored: false, title: "Graph Neural Networks for Drug-Drug Interaction Prediction", domain: "Bioinformatics & Graph AI", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4255", cgpa: "8.60" }, { roll: "23A51A4219", cgpa: "8.21" }, { roll: "23A51A4254", cgpa: "7.59" }, { roll: "24A55A4209", cgpa: "—" }], submissions: [] },
  { batchId: "Batch-SI-13", section: "CSM-I", guide: "Smt. T. SRIKANYA", isHodMentored: false, title: "Voice-Assisted Triage Chatbot for Rural Primary Health Centers", domain: "Conversational AI & Healthcare", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4226", cgpa: "8.57" }, { roll: "23A51A4206", cgpa: "8.27" }, { roll: "24A55A4202", cgpa: "7.68" }, { roll: "23A51A4215", cgpa: "7.11" }], submissions: [] },
  { batchId: "Batch-SI-14", section: "CSM-I", guide: "Sri D. REVENTH RAJ", isHodMentored: false, title: "Zero-Trust Intrusion Detection System for Campus Networks", domain: "Network Security & ML", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4210", cgpa: "8.56" }, { roll: "23A51A4252", cgpa: "8.29" }, { roll: "24A55A4208", cgpa: "7.53" }, { roll: "23A51A4223", cgpa: "7.21" }], submissions: [] },
  { batchId: "Batch-SI-15", section: "CSM-I", guide: "Mr. P. SAI THARUN", isHodMentored: false, title: "Sentiment & Aspect Mining for Institutional Course Feedback", domain: "Text Analytics & NLP", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4216", cgpa: "8.52" }, { roll: "23A51A4227", cgpa: "8.37" }, { roll: "24A55A4201", cgpa: "7.50" }, { roll: "23A51A4228", cgpa: "7.26" }], submissions: [] },
  { batchId: "Batch-SI-16", section: "CSM-I", guide: "Smt. K. SAI SHRI", isHodMentored: false, title: "Smart Waste Segregation System Using Edge Computer Vision", domain: "Sustainability & Embedded AI", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4238", cgpa: "8.44" }, { roll: "23A51A4213", cgpa: "8.42" }, { roll: "23A51A4244", cgpa: "7.44" }, { roll: "23A51A4253", cgpa: "7.42" }], submissions: [] },
  { batchId: "Batch-SI-17", section: "CSM-I", guide: "Sri S. SRINIVAS RAO", isHodMentored: false, title: "Automated Resume Screening & Skill Gap Mapper", domain: "HR Tech & Semantic Search", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4240", cgpa: "8.43" }, { roll: "23A51A4204", cgpa: "8.42" }, { roll: "23A51A4221", cgpa: "7.43" }], submissions: [] },

  // ================= SECTION CSM-II (17 BATCHES FROM OFFICIAL SHEET) =================
  {
    batchId: "Batch-SII-1", section: "CSM-II", guide: "Dr. M.V.B. CHANDRASEKHAR", isHodMentored: true,
    title: "Multimodal Crop Disease Early Detection Using Vision Transformers", domain: "Computer Vision & Smart Agriculture",
    status: "On Track", lastWeek: 3, reviewStatus: "Pending", hodAdvisory: "",
    members: [
      { roll: "23A51A4299", cgpa: "9.08" }, { roll: "23A51A42A3", cgpa: "8.64" }, { roll: "23A51A42C4", cgpa: "8.31" },
      { roll: "24A55A4218", cgpa: "8.15" }, { roll: "23A51A42B3", cgpa: "7.92" }, { roll: "24A55A4217", cgpa: "7.84" }
    ],
    submissions: [
      { week: 1, submitted: true, date: "03 Dec 2026", submittedBy: "23A51A4299", workCompleted: "Collected PlantVillage and regional leaf blight datasets; completed preprocessing pipeline for 6-member batch.", challenges: "Class imbalance in early-stage fungal infection images.", nextPlan: "Apply data augmentation and baseline ResNet-50 training.", reviewStatus: "Verified", remarks: "Dataset curation is thorough.", suggestions: "Include field-lighting augmentation.", nextInstructions: "Train baseline CNN vs ViT comparison models." },
      { week: 2, submitted: true, date: "10 Dec 2026", submittedBy: "23A51A42A3", workCompleted: "Trained ResNet-50 baseline (91.4% validation accuracy) and set up Swin-Transformer training script.", challenges: "GPU memory limits during high-resolution patch embedding.", nextPlan: "Use mixed-precision training and evaluate F1-score per crop class.", reviewStatus: "Pending", remarks: "", suggestions: "", nextInstructions: "" }
    ]
  },
  { batchId: "Batch-SII-2", section: "CSM-II", guide: "Dr. B. KIRAN KUMAR", isHodMentored: false, title: "Adaptive Federated Intrusion Detection for Edge IoT", domain: "Cybersecurity & Federated AI", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4280", cgpa: "8.92" }, { roll: "23A51A42B0", cgpa: "8.34" }, { roll: "23A51A4291", cgpa: "7.95" }, { roll: "23A51A42C5", cgpa: "7.80" }], submissions: [] },
  { batchId: "Batch-SII-3", section: "CSM-II", guide: "Dr. K. ANANDA KUMAR", isHodMentored: false, title: "Autonomous Flood Inundation Mapping Using SAR Imagery", domain: "Geospatial AI & Deep Learning", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "24A55A4215", cgpa: "8.85" }, { roll: "23A51A4267", cgpa: "8.22" }, { roll: "23A51A4279", cgpa: "7.98" }, { roll: "23A51A42C1", cgpa: "7.76" }], submissions: [] },
  { batchId: "Batch-SII-4", section: "CSM-II", guide: "Dr. M. SUDHIR KUMAR", isHodMentored: false, title: "Clinical Decision Support System for Early Sepsis Risk", domain: "Healthcare Analytics & ML", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4274", cgpa: "8.89" }, { roll: "23A51A42C0", cgpa: "8.19" }, { roll: "23A51A42A4", cgpa: "7.91" }, { roll: "23A51A42B9", cgpa: "7.65" }], submissions: [] },
  { batchId: "Batch-SII-5", section: "CSM-II", guide: "Dr. K. SANGEETA", isHodMentored: false, title: "Multilingual Sign Language to Speech Translation Engine", domain: "Computer Vision & Accessibility", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A42A0", cgpa: "8.78" }, { roll: "23A51A4294", cgpa: "8.12" }, { roll: "23A51A4264", cgpa: "7.88" }, { roll: "23A51A4297", cgpa: "7.54" }], submissions: [] },
  { batchId: "Batch-SII-6", section: "CSM-II", guide: "Sri PRADEEP KUMAR MAHAPATRO", isHodMentored: false, title: "Digital Twin Anomaly Forecasting for Smart Substations", domain: "Industrial IoT & Time-Series AI", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4265", cgpa: "8.81" }, { roll: "23A51A42B2", cgpa: "8.15" }, { roll: "23A51A4263", cgpa: "7.83" }, { roll: "23A51A4290", cgpa: "7.61" }], submissions: [] },
  { batchId: "Batch-SII-7", section: "CSM-II", guide: "Smt. V. YAMUNA", isHodMentored: false, title: "Automated Bug Triage & Root-Cause Localization via LLMs", domain: "AI for Software Engineering", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4266", cgpa: "8.74" }, { roll: "23A51A4286", cgpa: "8.09" }, { roll: "23A51A4284", cgpa: "7.81" }, { roll: "23A51A4282", cgpa: "7.49" }], submissions: [] },
  { batchId: "Batch-SII-8", section: "CSM-II", guide: "Sri A. DASARADHA", isHodMentored: false, title: "EV Charging Demand Optimization Using Deep Reinforcement Learning", domain: "Smart Grid & RL", status: "Delayed", delayReason: "Week 3 simulation logs pending submission by batch.", lastWeek: 2, reviewStatus: "Pending", hodAdvisory: "", members: [{ roll: "23A51A4293", cgpa: "8.68" }, { roll: "23A51A42B7", cgpa: "8.05" }, { roll: "23A51A42B5", cgpa: "7.77" }, { roll: "23A51A4275", cgpa: "7.42" }], submissions: [] },
  { batchId: "Batch-SII-9", section: "CSM-II", guide: "Sri K. V. CHANDRA SEKHAR", isHodMentored: false, title: "Adversarial Robustness Verification for Autonomous Vision", domain: "AI Safety & Computer Vision", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4271", cgpa: "8.72" }, { roll: "23A51A4281", cgpa: "8.11" }, { roll: "24A55A4219", cgpa: "7.79" }, { roll: "23A51A42A9", cgpa: "7.50" }], submissions: [] },
  { batchId: "Batch-SII-10", section: "CSM-II", guide: "Sri K. SRINIVASA RAO", isHodMentored: false, title: "Knowledge-Graph Enhanced Academic Question Answering", domain: "NLP & Knowledge Graphs", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A42B1", cgpa: "8.65" }, { roll: "23A51A42A6", cgpa: "8.06" }, { roll: "23A51A4298", cgpa: "7.74" }, { roll: "23A51A42A1", cgpa: "7.46" }], submissions: [] },
  { batchId: "Batch-SII-11", section: "CSM-II", guide: "Sri N. SAI KIRAN", isHodMentored: false, title: "Hyperspectral Soil Nutrient Estimation for Precision Farming", domain: "AgriTech & Remote Sensing", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4262", cgpa: "8.63" }, { roll: "24A55A4212", cgpa: "8.04" }, { roll: "23A51A4269", cgpa: "7.71" }, { roll: "23A51A42A7", cgpa: "7.39" }], submissions: [] },
  { batchId: "Batch-SII-12", section: "CSM-II", guide: "Ms. M. DEVAMMA", isHodMentored: false, title: "Molecular Property Prediction Using Equivariant GNNs", domain: "Computational Biology & AI", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4272", cgpa: "8.59" }, { roll: "23A51A4273", cgpa: "8.01" }, { roll: "23A51A4283", cgpa: "7.68" }, { roll: "23A51A4288", cgpa: "7.35" }], submissions: [] },
  { batchId: "Batch-SII-13", section: "CSM-II", guide: "Smt. T. SRIKANYA", isHodMentored: false, title: "Low-Resource Telugu Speech Recognition for Civic Helplines", domain: "Speech AI & NLP", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4285", cgpa: "8.55" }, { roll: "23A51A4277", cgpa: "7.99" }, { roll: "23A51A42A8", cgpa: "7.64" }, { roll: "24A55A4216", cgpa: "7.32" }], submissions: [] },
  { batchId: "Batch-SII-14", section: "CSM-II", guide: "Sri D. REVENTH RAJ", isHodMentored: false, title: "Encrypted Traffic Classification Using Graph Attention Networks", domain: "Network Security & Deep Learning", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4268", cgpa: "8.51" }, { roll: "23A51A4276", cgpa: "7.96" }, { roll: "23A51A42C3", cgpa: "7.60" }, { roll: "23A51A4296", cgpa: "7.28" }], submissions: [] },
  { batchId: "Batch-SII-15", section: "CSM-II", guide: "Mr. P. SAI THARUN", isHodMentored: false, title: "Fake Review & Coordinated Campaign Detection in E-Commerce", domain: "Social Network Analytics & NLP", status: "On Track", lastWeek: 3, reviewStatus: "Verified", hodAdvisory: "", members: [{ roll: "23A51A4289", cgpa: "8.48" }, { roll: "23A51A42A5", cgpa: "7.94" }, { roll: "24A55A4220", cgpa: "7.57" }, { roll: "24A55A4213", cgpa: "7.25" }], submissions: [] },
  { batchId: "Batch-SII-16", section: "CSM-II", guide: "Smt. K. SAI SHRI", isHodMentored: false, title: "Vision-Guided Robotic Arm Sorting for Recycling Facilities", domain: "Robotics & Edge Computer Vision", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A42C2", cgpa: "8.45" }, { roll: "23A51A42A2", cgpa: "7.91" }, { roll: "23A51A4295", cgpa: "7.52" }, { roll: "23A51A42B4", cgpa: "7.20" }], submissions: [] },
  { batchId: "Batch-SII-17", section: "CSM-II", guide: "Ms. N. ASHA SRI", isHodMentored: false, title: "Intelligent Timetable & Resource Conflict Solver Using SAT-ML", domain: "Optimization & Institutional AI", status: "On Track", lastWeek: 3, reviewStatus: "Reviewed", hodAdvisory: "", members: [{ roll: "23A51A4292", cgpa: "8.42" }, { roll: "23A51A4287", cgpa: "7.88" }, { roll: "23A51A42B8", cgpa: "7.48" }, { roll: "23A51A4278", cgpa: "7.18" }], submissions: [] }
];

const modules = [
  ["01", "Notifications", "Announcements, weekly submission deadlines, guide feedback and review alerts.", "notifications"],
  ["02", "Batch Activities", "Shared batch workspace where team members collaborate on one project and one weekly timeline.", "batch-activities"],
  ["03", "Previous Project Repository & Title Recommendation", "Curated archive of past AITAM projects paired with AI topic suggestions and duplicate similarity checks.", "project-repo-recommendation"],
  ["04", "RM Activities", "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.", "rm-activities"],
  ["05", "Grievance System", "Transparent channel for students and guides to raise and track project-related concerns.", "grievance-system"],
  ["06", "Technical Paper Writing", "Guided manuscript preparation, formatting checks and publication readiness support.", "technical-paper-writing"]
];

export default function HodDashboard() {
  const navigate = useNavigate();
  const [batches, setBatches] = useState(initialDeptBatches);
  const [viewMode, setViewMode] = useState("department");
  const [sectionFilter, setSectionFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [inspectedBatchId, setInspectedBatchId] = useState("Batch-SI-4");
  const [advisoryText, setAdvisoryText] = useState("");
  const [notice, setNotice] = useState("");
  const [activeNav, setActiveNav] = useState("Department Overview");

  const mentoredBatches = batches.filter((b) => b.isHodMentored);
  const [selectedMentoredId, setSelectedMentoredId] = useState(mentoredBatches[0]?.batchId || "Batch-SI-1");
  const activeMentoredBatch = mentoredBatches.find((b) => b.batchId === selectedMentoredId) || mentoredBatches[0];
  const [selectedWeek, setSelectedWeek] = useState(activeMentoredBatch?.submissions[activeMentoredBatch.submissions.length - 1]?.week || 1);
  const activeSubmission = activeMentoredBatch?.submissions.find((s) => s.week === selectedWeek) || activeMentoredBatch?.submissions[0];

  const [remarksInput, setRemarksInput] = useState(activeSubmission?.remarks || "");
  const [suggestionsInput, setSuggestionsInput] = useState(activeSubmission?.suggestions || "");
  const [instructionsInput, setInstructionsInput] = useState(activeSubmission?.nextInstructions || "");
  const [reviewStatusInput, setReviewStatusInput] = useState("Reviewed");

  const delayedBatches = batches.filter((b) => b.status === "Delayed");
  const totalStudents = batches.reduce((acc, b) => acc + b.members.length, 0);
  const uniqueGuidesCount = new Set(batches.map((b) => b.guide)).size;
  const csm1Count = batches.filter((b) => b.section === "CSM-I").length;
  const csm2Count = batches.filter((b) => b.section === "CSM-II").length;

  const filteredBatches = batches.filter((b) => {
    const matchesSection = sectionFilter === "All" || b.section === sectionFilter;
    const matchesSearch =
      b.batchId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.guide.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.members.some((m) => m.roll.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "HOD Mentored" && b.isHodMentored) ||
      b.status === statusFilter;
    return matchesSection && matchesSearch && matchesStatus;
  });

  const inspectedBatch = batches.find((b) => b.batchId === inspectedBatchId) || batches[0];

  const sendHodAdvisory = (e) => {
    e.preventDefault();
    if (!advisoryText.trim()) {
      setNotice("Please enter an advisory message before sending.");
      return;
    }
    setBatches((prev) => prev.map((b) => b.batchId === inspectedBatch.batchId ? { ...b, hodAdvisory: advisoryText.trim() } : b));
    setNotice(`HOD Advisory sent to ${inspectedBatch.batchId} (${inspectedBatch.guide} & batch members).`);
    setAdvisoryText("");
  };

  const selectMentoredBatch = (batchId) => {
    setSelectedMentoredId(batchId);
    const target = mentoredBatches.find((b) => b.batchId === batchId);
    const latest = target?.submissions[target.submissions.length - 1];
    if (latest) {
      setSelectedWeek(latest.week);
      setRemarksInput(latest.remarks || "");
      setSuggestionsInput(latest.suggestions || "");
      setInstructionsInput(latest.nextInstructions || "");
      setReviewStatusInput(latest.reviewStatus === "Verified" ? "Verified" : "Reviewed");
    }
  };

  const selectMentoredWeek = (weekNum) => {
    setSelectedWeek(weekNum);
    const sub = activeMentoredBatch?.submissions.find((s) => s.week === weekNum);
    if (sub) {
      setRemarksInput(sub.remarks || "");
      setSuggestionsInput(sub.suggestions || "");
      setInstructionsInput(sub.nextInstructions || "");
      setReviewStatusInput(sub.reviewStatus === "Verified" ? "Verified" : "Reviewed");
    }
  };

  const saveMentoredReview = (e) => {
    e.preventDefault();
    if (!remarksInput.trim()) {
      setNotice("Please enter your review remarks.");
      return;
    }
    setBatches((prev) =>
      prev.map((b) => {
        if (b.batchId !== activeMentoredBatch.batchId) return b;
        return {
          ...b,
          reviewStatus: reviewStatusInput,
          submissions: b.submissions.map((s) =>
            s.week === activeSubmission.week
              ? { ...s, reviewStatus: reviewStatusInput, remarks: remarksInput.trim(), suggestions: suggestionsInput.trim(), nextInstructions: instructionsInput.trim() }
              : s
          )
        };
      })
    );
    setNotice(`Guide review saved for ${activeMentoredBatch.batchId} · Week ${activeSubmission.week} (${reviewStatusInput}).`);
  };

  const navConfig = [
    { label: "Department Overview", Icon: LayoutDashboard },
    { label: "AI Delayed-Batch Insights", Icon: Sparkles },
    { label: "All Department Batches (34)", Icon: FolderKanban },
    { label: "My 2 Mentored Batches (Guide)", Icon: Users },
    { label: "Six Core Modules", Icon: LayoutGrid }
  ];

  const handleNav = (idx, label) => {
    setActiveNav(label);
    if (idx === 3) {
      setViewMode("mentored");
      setTimeout(() => document.getElementById("hod-mentored-section")?.scrollIntoView({ behavior: "smooth" }), 60);
      return;
    }
    setViewMode("department");
    setTimeout(() => {
      const targetId = idx === 0 ? "top" : idx === 1 ? "ai-delay-risk" : idx === 2 ? "all-batches-table" : "hod-modules";
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  return (
    <div className="student-shell">
      <aside className="student-sidebar">
        <a className="student-brand" href="#top"><div className="brand-logo">A</div><div><strong>APMS-AI</strong><small>HOD · DEPT OF CSM</small></div></a>
        <div className="sidebar-label">HOD & GUIDE PORTAL</div>
        <nav>
          {navConfig.map(({ label, Icon }, i) => (
            <button key={label} className={activeNav === label ? "active" : ""} onClick={() => handleNav(i, label)}>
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
          <div><span className="eyebrow">ADITYA INSTITUTE OF TECHNOLOGY AND MANAGEMENT, TEKKALI · DEPT. OF CSM</span><h1>HOD Dashboard</h1></div>
          <div className="student-user"><div className="avatar">MC</div><div><strong>Dr. M.V.B. Chandrasekhar</strong><small>HOD2026001 · Head of Department (CSM) & Project Guide</small></div></div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>DUAL-ROLE INSTITUTIONAL WORKSPACE</span>
            <h2>Department of CSM — Complete Oversight (CSM-I & CSM-II)</h2>
            <p>Monitor all {batches.length} batches ({csm1Count} in CSM-I & {csm2Count} in CSM-II), review AI-detected delay risks, and manage your own 2 mentored batches (Batch-SI-1 & Batch-SII-1).</p>
          </div>
          <div className="hod-mode-switch">
            <button type="button" className={viewMode === "department" ? "mode-btn active" : "mode-btn"} onClick={() => setViewMode("department")}>
              <Building2 size={14} /> Department HOD View ({batches.length})
            </button>
            <button type="button" className={viewMode === "mentored" ? "mode-btn active" : "mode-btn"} onClick={() => setViewMode("mentored")}>
              <UserCheck size={14} /> My Mentored Batches ({mentoredBatches.length})
            </button>
          </div>
        </section>

        {notice && <div className="dashboard-notice"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>}

        <section className="stat-grid">
          <article className="stat-card"><span>TOTAL DEPT BATCHES</span><strong>{batches.length}</strong><small>{csm1Count} CSM-I + {csm2Count} CSM-II ({totalStudents} Students)</small></article>
          <article className="stat-card"><span>FACULTY GUIDES</span><strong>{uniqueGuidesCount}</strong><small>Allocated across CSM-I & CSM-II</small></article>
          <article className="stat-card"><span>AI DELAYED / AT-RISK</span><strong style={{ color: "#a32026" }}>{String(delayedBatches.length).padStart(2, "0")}</strong><small>Batches needing HOD attention</small></article>
          <article className="stat-card"><span>HOD MENTORED BATCHES</span><strong>02</strong><small>Batch-SI-1 & Batch-SII-1 (10 Students)</small></article>
        </section>

        {viewMode === "department" ? (
          <>
            <section className="content-card ai-summarizer-card" id="ai-delay-risk">
              <div className="card-heading">
                <div><span className="section-label">AI GOVERNANCE INSIGHTS</span><h2>AI Delayed-Batch Risk Analyzer</h2><p>Automatically flags batches across CSM-I & CSM-II with overdue weekly reports or unresolved technical blockers.</p></div>
                <span className="status-pill amber">{delayedBatches.length} Batches Flagged</span>
              </div>
              <div className="guide-batch-grid">
                {delayedBatches.map((b) => (
                  <article className="guide-batch-card" key={b.batchId}>
                    <div className="guide-batch-top"><span className="batch-id-tag">{b.batchId} · {b.section}</span><span className="status-pill amber">Delayed Risk</span></div>
                    <h3>{b.title}</h3>
                    <p className="guide-batch-domain"><strong>Guide:</strong> {b.guide}</p>
                    <p className="delay-reason-text"><AlertTriangle size={12} style={{ marginRight: "5px", verticalAlign: "-2px" }} />{b.delayReason}</p>
                    <button type="button" className="secondary-button full-btn" onClick={() => { setInspectedBatchId(b.batchId); document.getElementById("hod-batch-inspector")?.scrollIntoView({ behavior: "smooth" }); }}>
                      Inspect & Send HOD Notice <ArrowRight size={13} />
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <section className="content-card" id="all-batches-table">
              <div className="card-heading">
                <div><span className="section-label">CSM DEPARTMENT DIRECTORY</span><h2>All Project Batches, Roll Numbers & Guides</h2><p>Filter by section (CSM-I / CSM-II) or search by Batch ID, Roll Number (e.g., 23A51A4299), Project Title, or Guide.</p></div>
                <div className="hod-filter-bar">
                  <select className="hod-filter-select" value={sectionFilter} onChange={(e) => setSectionFilter(e.target.value)}>
                    <option value="All">All Sections ({batches.length})</option>
                    <option value="CSM-I">Section CSM-I ({csm1Count})</option>
                    <option value="CSM-II">Section CSM-II ({csm2Count})</option>
                  </select>
                  <input className="hod-search-input" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search roll no, batch, guide..." />
                  <select className="hod-filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="All">All Statuses</option>
                    <option value="On Track">On Track</option>
                    <option value="Delayed">Delayed</option>
                    <option value="HOD Mentored">HOD Mentored (2)</option>
                  </select>
                </div>
              </div>
              <div className="table-wrap">
                <table className="progress-table">
                  <thead><tr><th>BATCH ID</th><th>ALLOCATED GUIDE</th><th>PROJECT TITLE</th><th>STUDENT ROLL NUMBERS</th><th>LAST WEEK</th><th>STATUS</th><th>ACTION</th></tr></thead>
                  <tbody>
                    {filteredBatches.map((b) => (
                      <tr key={b.batchId} className={b.batchId === inspectedBatch.batchId ? "active-week-row" : ""}>
                        <td><strong>{b.batchId}</strong><div style={{ fontSize: "8px", color: "#826b6d" }}>{b.section}{b.isHodMentored ? " · HOD Guide" : ""}</div></td>
                        <td><strong>{b.guide}</strong></td>
                        <td style={{ maxWidth: "240px" }}>{b.title}</td>
                        <td><div className="roll-chip-wrap">{b.members.map((m) => <span key={m.roll} className="roll-chip">{m.roll}</span>)}</div></td>
                        <td>Week {b.lastWeek}</td>
                        <td><span className={`status-pill ${b.status === "Delayed" ? "amber" : "green"}`}>{b.status}</span></td>
                        <td><button type="button" className={b.batchId === inspectedBatch.batchId ? "primary-button compact-btn" : "secondary-button compact-btn"} onClick={() => setInspectedBatchId(b.batchId)}>{b.batchId === inspectedBatch.batchId ? "Viewing" : "Details"}</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="content-card" id="hod-batch-inspector">
              <div className="card-heading">
                <div><span className="section-label">BATCH INSPECTION · {inspectedBatch.batchId} ({inspectedBatch.section})</span><h2>{inspectedBatch.title}</h2><p>Allocated Guide: <strong>{inspectedBatch.guide}</strong> · Review State: <strong>{inspectedBatch.reviewStatus}</strong></p></div>
                {inspectedBatch.isHodMentored && (
                  <button type="button" className="primary-button compact-btn" onClick={() => { selectMentoredBatch(inspectedBatch.batchId); setViewMode("mentored"); }}>
                    Open in My Guide Workspace <ArrowRight size={13} />
                  </button>
                )}
              </div>
              <div className="member-pill-grid">
                {inspectedBatch.members.map((m, idx) => (
                  <div className="member-pill-card" key={m.roll}><div className="avatar small">S{idx + 1}</div><div><strong>{m.roll}</strong><small>CGPA: {m.cgpa}</small></div></div>
                ))}
              </div>
              {inspectedBatch.hodAdvisory && <div className="dashboard-notice" style={{ marginTop: "14px" }}><span><strong>Latest HOD Advisory:</strong> {inspectedBatch.hodAdvisory}</span></div>}
              <form className="progress-form" style={{ marginTop: "16px" }} onSubmit={sendHodAdvisory}>
                <label>SEND OFFICIAL HOD ADVISORY / FOLLOW-UP INSTRUCTION TO GUIDE & BATCH<textarea rows="2" value={advisoryText} onChange={(e) => setAdvisoryText(e.target.value)} placeholder={`Enter department-level instruction for ${inspectedBatch.batchId} and ${inspectedBatch.guide}...`} /></label>
                <div className="submission-footer">
                  <span className="icon-inline"><Info size={13} /> Visible to the allocated guide and all members of {inspectedBatch.batchId}.</span>
                  <button type="submit" className="primary-button">Send HOD Advisory <ArrowRight size={14} /></button>
                </div>
              </form>
            </section>
          </>
        ) : (
          <div id="hod-mentored-section">
            <section className="content-card">
              <div className="card-heading">
                <div><span className="section-label">HOD AS PROJECT GUIDE (2 SECTIONS · 10 STUDENTS)</span><h2>My Directly Mentored Batches</h2><p>Dr. M.V.B. Chandrasekhar directly supervises Batch-SI-1 (4 members) from CSM-I and Batch-SII-1 (6 members) from CSM-II.</p></div>
                <span className="count-chip">02 BATCHES · 10 STUDENTS</span>
              </div>
              <div className="two-column">
                {mentoredBatches.map((mb) => {
                  const isSel = mb.batchId === activeMentoredBatch.batchId;
                  return (
                    <article key={mb.batchId} className={`guide-batch-card ${isSel ? "selected" : ""}`} onClick={() => selectMentoredBatch(mb.batchId)}>
                      <div className="guide-batch-top"><span className="batch-id-tag">{mb.batchId} · SECTION {mb.section}</span><span className="status-pill green">{mb.members.length} Members</span></div>
                      <h3>{mb.title}</h3>
                      <p className="guide-batch-domain">{mb.domain}</p>
                      <div className="roll-chip-wrap" style={{ marginBottom: "12px" }}>{mb.members.map((m) => <span key={m.roll} className="roll-chip">{m.roll} (CGPA {m.cgpa})</span>)}</div>
                      <button type="button" className={isSel ? "primary-button full-btn" : "secondary-button full-btn"}>
                        {isSel ? <><CheckCircle2 size={14} /> Reviewing This Batch</> : <>Select Batch to Review <ArrowRight size={14} /></>}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
            {activeMentoredBatch && (
              <section className="content-card">
                <div className="card-heading"><div><span className="section-label">WEEKLY PROGRESS REVIEW · {activeMentoredBatch.batchId} ({activeMentoredBatch.section})</span><h2>{activeMentoredBatch.title}</h2></div></div>
                <div className="table-wrap">
                  <table className="progress-table">
                    <thead><tr><th>WEEK</th><th>SUBMITTED BY</th><th>DATE</th><th>WORK COMPLETED</th><th>STATUS</th><th>ACTION</th></tr></thead>
                    <tbody>
                      {activeMentoredBatch.submissions.map((sub) => (
                        <tr key={sub.week} className={sub.week === activeSubmission?.week ? "active-week-row" : ""}>
                          <td><strong>Week {sub.week}</strong></td><td>{sub.submittedBy}</td><td>{sub.date}</td><td style={{ maxWidth: "280px" }}>{sub.workCompleted}</td>
                          <td><span className={`status-pill ${sub.reviewStatus === "Verified" || sub.reviewStatus === "Reviewed" ? "green" : "amber"}`}>{sub.reviewStatus}</span></td>
                          <td><button type="button" className="secondary-button compact-btn" onClick={() => selectMentoredWeek(sub.week)}>Review Week {sub.week}</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {activeSubmission && (
                  <div className="two-column" style={{ marginTop: "18px" }}>
                    <div className="ai-summary-output">
                      <div className="ai-summary-meta">
                        <span className="icon-inline"><Sparkles size={12} /> AI Weekly Summary · Week {activeSubmission.week}</span>
                        <small>Demo Preview</small>
                      </div>
                      <div className="ai-summary-block"><strong>Completed Work</strong><p>{activeSubmission.workCompleted}</p></div>
                      <div className="ai-summary-block"><strong>Challenges / Blockers</strong><p>{activeSubmission.challenges}</p></div>
                      <div className="ai-summary-block"><strong>Next Week's Plan</strong><p>{activeSubmission.nextPlan}</p></div>
                    </div>
                    <form className="progress-form" onSubmit={saveMentoredReview}>
                      <label>VERIFICATION STATUS<select value={reviewStatusInput} onChange={(e) => setReviewStatusInput(e.target.value)}><option value="Reviewed">Reviewed</option><option value="Verified">Verified</option></select></label>
                      <label>GUIDE REVIEW REMARKS<textarea rows="2" value={remarksInput} onChange={(e) => setRemarksInput(e.target.value)} placeholder="Enter guide remarks..." /></label>
                      <label>IMPROVEMENT SUGGESTIONS<textarea rows="2" value={suggestionsInput} onChange={(e) => setSuggestionsInput(e.target.value)} placeholder="Enter improvement suggestions..." /></label>
                      <label>NEXT WEEK INSTRUCTIONS<textarea rows="2" value={instructionsInput} onChange={(e) => setInstructionsInput(e.target.value)} placeholder="Enter instructions for next week..." /></label>
                      <button type="submit" className="primary-button">Save Guide Feedback <ArrowRight size={14} /></button>
                    </form>
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        <section className="content-card modules-area" id="hod-modules">
          <div className="card-heading"><div><span className="section-label">DEPARTMENT GOVERNANCE</span><h2>Six Core Modules</h2><p>Institutional modules with HOD-level oversight and approval access.</p></div></div>
          <div className="student-module-grid">
            {modules.map(([icon, name, desc, slug]) => (<article className="student-module" key={name} style={{ cursor: "pointer" }} onClick={() => { sessionStorage.setItem("apms_role_label", "HOD"); sessionStorage.setItem("apms_dashboard_path", "/hod"); navigate("/modules/" + slug); }}><span style={{ fontWeight: 800, fontSize: "13px", color: "#a32026" }}>{icon}</span><h3>{name}</h3><p>{desc}</p><button type="button" onClick={(e) => { e.stopPropagation(); sessionStorage.setItem("apms_role_label", "HOD"); sessionStorage.setItem("apms_dashboard_path", "/hod"); navigate("/modules/" + slug); }}>Open module ?</button></article>))}
          </div>
        </section>
        <footer className="student-footer">© 2026 APMS-AI · Department of CSM, Aditya Institute of Technology and Management, Tekkali</footer>
      </main>
    </div>
  );
}
