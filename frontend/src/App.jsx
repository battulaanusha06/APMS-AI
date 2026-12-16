import { useState } from "react";
import {
  BrowserRouter, Routes, Route, Navigate, useNavigate, useParams
} from "react-router-dom";
import {
  Bell, Users, ClipboardList, BookOpen, ShieldAlert, FilePenLine,
  GraduationCap, Lock, Sparkles, MapPin, Phone, Mail, ArrowRight, ArrowUp,
  ArrowLeft, Eye, EyeOff
} from "lucide-react";
import "./index.css";
import StudentDashboard from "./StudentDashboard";
import GuideDashboard from "./GuideDashboard";
import CoordinatorDashboard from "./CoordinatorDashboard";
import HodDashboard from "./HodDashboard";
import PrincipalDashboard from "./PrincipalDashboard";
import DirectorDashboard from "./DirectorDashboard";
import RdDeanDashboard from "./RdDeanDashboard";
import ExamCellDashboard from "./ExamCellDashboard";
import IqacDashboard from "./IqacDashboard";
import CoreModulePage from "./CoreModulePage";

const roles = [
  "Student", "Guide", "Coordinator", "HOD", "Principal",
  "Director", "R&D Dean", "Exam Cell", "IQAC"
];

const roleSlugs = {
  Student: "student", Guide: "guide", Coordinator: "coordinator",
  HOD: "hod", Principal: "principal", Director: "director",
  "R&D Dean": "rd-dean", "Exam Cell": "exam-cell", IQAC: "iqac"
};

const credentials = {
  student: { id: "STU2026001", password: "Stu@2026", label: "Student" },
  guide: { id: "GUI2026001", password: "Guide@2026", label: "Guide" },
  coordinator: { id: "COO2026001", password: "Coord@2026", label: "Coordinator" },
  hod: { id: "HOD2026001", password: "Hod@2026", label: "HOD" },
  principal: { id: "PRI2026001", password: "Prin@2026", label: "Principal" },
  director: { id: "DIR2026001", password: "Dir@2026", label: "Director" },
  "rd-dean": { id: "RND2026001", password: "Dean@2026", label: "R&D Dean" },
  "exam-cell": { id: "EXM2026001", password: "Exam@2026", label: "Exam Cell" },
  iqac: { id: "IQA2026001", password: "Iqac@2026", label: "IQAC" }
};

export const coreModulesList = [
  {
    slug: "notifications",
    Icon: Bell,
    title: "Notifications",
    desc: "Announcements, weekly submission deadlines, guide feedback and review alerts."
  },
  {
    slug: "batch-activities",
    Icon: Users,
    title: "Batch Activities",
    desc: "Shared batch workspace where team members collaborate on one project and one weekly timeline."
  },
  {
    slug: "project-repo-recommendation",
    Icon: BookOpen,
    title: "Previous Project Repository & Title Recommendation",
    desc: "Curated archive of past AITAM projects paired with AI-assisted topic suggestions and duplicate proposal similarity checks."
  },
  {
    slug: "rm-activities",
    Icon: ClipboardList,
    title: "RM Activities",
    desc: "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics."
  },
  {
    slug: "grievance-system",
    Icon: ShieldAlert,
    title: "Grievance System",
    desc: "Transparent channel for students and guides to raise and track project-related concerns."
  },
  {
    slug: "technical-paper-writing",
    Icon: FilePenLine,
    title: "Technical Paper Writing",
    desc: "Guided manuscript preparation, formatting checks and publication readiness support."
  }
];

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="website">
      <div className="inst-topbar">
        <span>ADITYA INSTITUTE OF TECHNOLOGY AND MANAGEMENT (AUTONOMOUS), TEKKALI</span>
        <span>NAAC 'A+' ACCREDITED · NBA ACCREDITED · AFFILIATED TO JNTU-GV</span>
      </div>

      <header className="navbar" id="home">
        <a className="brand" href="#home">
          <div className="brand-logo">A</div>
          <div className="brand-text">
            <h1>APMS-AI</h1>
            <p>ACADEMIC PROJECT MANAGEMENT SYSTEM</p>
          </div>
        </a>
        <nav className="nav-links">
          <a href="#about">About Us</a>
          <a href="#modules">Modules</a>
          <a href="#workflow">Workflow</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="nav-login" onClick={() => navigate("/login")} style={{ border: 0 }}>
          Login <ArrowRight size={14} />
        </button>
      </header>

      <section
        className="hero campus-hero"
        style={{
          backgroundImage: `linear-gradient(110deg, rgba(24, 16, 18, 0.80) 0%, rgba(122, 24, 29, 0.68) 55%, rgba(24, 16, 18, 0.82) 100%), url('/college-bg.png'), url('/college-bg.jpg')`
        }}
      >
        <div className="hero-content">
          <span className="hero-label">ADITYA INSTITUTE OF TECHNOLOGY AND MANAGEMENT · TEKKALI</span>
          <h2>
            Manage Academic<br />
            <span>Projects Smarter.</span>
          </h2>
          <p>
            A unified academic ecosystem connecting students, project guides, and institutional authorities at AITAM—from project idea discovery to final report review.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#modules">
              Explore Modules <ArrowRight size={14} />
            </a>
            <a className="outline-button" href="#about">About the System</a>
          </div>
          <div className="hero-caption">
            <span className="accent-dot" /> One batch. One project. One shared workspace.
          </div>
        </div>

        <div className="hero-visual">
          <div className="dashboard-preview">
            <div className="preview-header">
              <span>APMS-AI WORKSPACE</span>
              <span className="preview-status">● CONNECTED ECOSYSTEM</span>
            </div>
            <div className="preview-emblem">
              <GraduationCap size={30} strokeWidth={2.2} />
            </div>
            <h3>Academic Project Hub</h3>
            <p>Plan, collaborate, monitor and improve every project milestone.</p>
            <div className="preview-divider" />
            <div className="preview-stats">
              <div><strong>06</strong><span>Modules</span></div>
              <div><strong>09</strong><span>Roles</span></div>
              <div><strong>AI</strong><span>Assistance</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-heading">
          <span className="section-label">ABOUT US · AITAM & APMS-AI</span>
          <h2>More Than Project Tracking</h2>
          <p>
            Hosted at Aditya Institute of Technology and Management (AITAM), Tekkali, APMS-AI supports the complete academic project lifecycle. AI-assisted features help students discover ideas, check similar proposals, understand weekly progress and improve technical documentation, while faculty retain review and approval authority.
          </p>
        </div>
        <div className="about-grid">
          <article className="about-card">
            <span className="about-number">01</span>
            <h3>Shared Batch Workspace</h3>
            <p>All members of a batch work with the same project details, guide information and weekly progress history.</p>
          </article>
          <article className="about-card">
            <span className="about-number">02</span>
            <h3>Role-Based Collaboration</h3>
            <p>Dedicated workspaces give students, guides, HODs and institutional roles the information relevant to their responsibilities.</p>
          </article>
          <article className="about-card">
            <span className="about-number">03</span>
            <h3>AI Throughout the Lifecycle</h3>
            <p>AI assists with topic discovery, similarity checks, progress summaries, delay insights and report improvement.</p>
          </article>
        </div>
      </section>

      <main className="main-layout" id="modules">
        <section className="modules-section">
          <div className="modules-heading">
            <div>
              <span className="section-label">SYSTEM MODULES</span>
              <h2>Six Core Functionalities</h2>
              <p>Common modules with access and actions based on each institutional role.</p>
            </div>
            <span className="module-total">06 MODULES</span>
          </div>
          <div className="module-grid">
            {coreModulesList.map(({ slug, Icon, title, desc }, i) => (
              <article
                className="module-card"
                key={slug}
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div className="module-card-top">
                  <div className="module-icon">
                    <Icon size={20} strokeWidth={2.1} />
                  </div>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{title}</h3>
                <p className="module-description" style={{ flex: 1 }}>{desc}</p>
                <div style={{ marginTop: "16px" }}>
                  <button
                    type="button"
                    className="secondary-button compact-btn"
                    onClick={() => navigate("/login")}
                  >
                    Explore Page <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="login-sidebar" id="login">
          <div className="login-card">
            <div className="login-card-top">
              <div className="login-logo">A</div>
              <span>INSTITUTIONAL PORTAL</span>
            </div>
            <h2>Select Your Role</h2>
            <p className="login-description">Choose your role or click any module to open the sign-in portal.</p>
            <div className="role-selection-grid">
              {roles.map((role, i) => (
                <button
                  className="role-option"
                  key={role}
                  onClick={() => navigate(`/login/${roleSlugs[role]}`)}
                >
                  <span className="role-option-number">{String(i + 1).padStart(2, "0")}</span>
                  <span className="role-option-name">{role}</span>
                  <ArrowRight size={15} className="role-option-arrow" />
                </button>
              ))}
            </div>
            <div className="login-note">
              <Lock size={12} /> Authorized AITAM institutional access
            </div>
          </div>
          <div className="login-help">
            <strong>Need assistance?</strong>
            <p>Contact your department project coordinator.</p>
          </div>
        </aside>
      </main>

      <section className="workflow-section" id="workflow">
        <div className="section-heading">
          <span className="section-label">ACADEMIC PROJECT LIFECYCLE</span>
          <h2>From Idea to Final Review</h2>
          <p>A structured process supported by students, guides and institutional authorities.</p>
        </div>
        <div className="workflow-grid">
          {[
            ["01", "Discover", "Explore ideas and previous academic work."],
            ["02", "Organize", "Form batches and allocate project guides."],
            ["03", "Execute", "Work on the common project and submit weekly progress."],
            ["04", "Review", "Receive guide feedback and track milestones."],
            ["05", "Complete", "Improve and submit final technical documents."]
          ].map(([n, t, d]) => (
            <article className="workflow-card" key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ai-section">
        <div className="ai-content">
          <span className="section-label">AI-ASSISTED CAPABILITIES</span>
          <h2>Intelligent Support at Every Stage</h2>
          <p>
            AI is designed as a project assistant—not just a dashboard feature. Final academic decisions remain with students and authorized faculty.
          </p>
        </div>
        <div className="ai-feature-grid">
          <div><Sparkles size={13} /> Innovative project title suggestions</div>
          <div><Sparkles size={13} /> Similar or duplicate proposal detection</div>
          <div><Sparkles size={13} /> Weekly progress summaries</div>
          <div><Sparkles size={13} /> Delayed batch risk insights</div>
          <div><Sparkles size={13} /> Technical writing suggestions</div>
          <div><Sparkles size={13} /> Final report quality checks</div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-centered">
          <div className="section-heading">
            <span className="section-label">INSTITUTIONAL CONTACT & OFFICE</span>
          </div>
          <div className="contact-cards-row" style={{ marginTop: "20px" }}>
            <div className="contact-info-card">
              <div className="contact-icon-box"><MapPin size={18} /></div>
              <strong>Campus Address</strong>
              <span>Aditya Institute of Technology and Management (AITAM), K. Kotturu, Tekkali, Srikakulam Dist., Andhra Pradesh – 532201</span>
            </div>
            <div className="contact-info-card">
              <div className="contact-icon-box"><Phone size={18} /></div>
              <strong>Academic & Project Office</strong>
              <span>+91 (08945) 245666 · +91 94401 95534</span>
            </div>
            <div className="contact-info-card">
              <div className="contact-icon-box"><Mail size={18} /></div>
              <strong>Official Email & Web</strong>
              <span>info@adityatekkali.edu.in · www.adityatekkali.edu.in</span>
            </div>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="footer-main">
          <div>
            <h2>APMS-AI · AITAM TEKKALI</h2>
            <p>Academic Project Management System Integrated with AI</p>
          </div>
          <div className="footer-tagline">CONNECT · COLLABORATE · COMPLETE</div>
          <a href="#home" className="back-top-link">
            Back to top <ArrowUp size={13} />
          </a>
        </div>
        <div className="footer-bottom">
          © 2026 Aditya Institute of Technology and Management (AITAM), Tekkali. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function UnifiedLoginPage() {
  const { role } = useParams();
  const navigate = useNavigate();
  const preselected = role && credentials[role] ? credentials[role] : null;

  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const cleanId = userId.trim();

    // Match against all institutional roles automatically
    const matchedEntry = Object.entries(credentials).find(
      ([, cred]) => cred.id === cleanId && cred.password === password
    );

    if (!matchedEntry) {
      setMessage("Invalid User ID or Password. Please check your institutional credentials.");
      return;
    }

    const [matchedSlug, credInfo] = matchedEntry;
    const targetDashboard = `/${matchedSlug}`;
    sessionStorage.setItem("apms_role_label", credInfo.label);
    sessionStorage.setItem("apms_dashboard_path", targetDashboard);
    navigate(targetDashboard);
  };

  return (
    <div className="role-page">
      <header className="role-page-header">
        <button onClick={() => navigate("/")} className="back-home-btn">
          <ArrowLeft size={14} /> Back to Home
        </button>
        <div className="brand-logo">A</div>
        <span>APMS-AI | INSTITUTIONAL PORTAL</span>
      </header>
      <div className="role-page-content">
        <div className="role-page-info">
          <span className="section-label">ADITYA INSTITUTE OF TECHNOLOGY & MANAGEMENT</span>
          <h1>
            Your Academic<br />
            <span>Workspace Awaits.</span>
          </h1>
          <p>
            Sign in with your institutional User ID and Password to access your dedicated workspace and all six core project modules.
          </p>
          <div className="role-page-tagline">CONNECT · COLLABORATE · COMPLETE</div>
        </div>
        <div className="login-card standalone-login">
          <div className="login-card-top">
            <div className="login-logo">A</div>
            <span>{preselected ? `${preselected.label.toUpperCase()} LOGIN` : "INSTITUTIONAL LOGIN"}</span>
          </div>
          <h2>{preselected ? `Welcome, ${preselected.label}` : "Welcome to APMS-AI"}</h2>
          <p className="login-description">Enter your User ID and Password to sign in.</p>
          <form onSubmit={submit}>
            <label htmlFor="userId">USER ID</label>
            <input
              id="userId"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter your User ID (e.g., STU2026001)"
            />
            <label htmlFor="password">PASSWORD</label>
            <div className="password-input">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              <button type="button" onClick={() => setShowPassword((v) => !v)}>
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            {message && (
              <div className="login-message" role="status">
                {message}
              </div>
            )}
            <button className="sign-in-button" type="submit">
              SIGN IN <ArrowRight size={14} />
            </button>
          </form>
          <div className="login-note">
            <Lock size={12} /> Demo authentication · Auto-routes by User ID
          </div>
          <div className="demo-credentials">
            <strong>Demo Credentials (Any Role)</strong>
            {preselected ? (
              <>
                <span>User ID: {preselected.id}</span>
                <span>Password: {preselected.password}</span>
              </>
            ) : (
              <>
                <span>Student: STU2026001 / Stu@2026</span>
                <span>Guide: GUI2026001 / Guide@2026</span>
                <span>Coordinator: COO2026001 / Coord@2026</span>
                <span>HOD: HOD2026001 / Hod@2026</span>
                <span>Principal: PRI2026001 / Prin@2026</span>
                <span>Director: DIR2026001 / Dir@2026</span>
                <span>R&amp;D Dean: RND2026001 / Dean@2026</span>
                <span>Exam Cell: EXM2026001 / Exam@2026</span>
                <span>IQAC: IQA2026001 / Iqac@2026</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<UnifiedLoginPage />} />
        <Route path="/login/:role" element={<UnifiedLoginPage />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/guide" element={<GuideDashboard />} />
        <Route path="/coordinator" element={<CoordinatorDashboard />} />
        <Route path="/hod" element={<HodDashboard />} />
        <Route path="/principal" element={<PrincipalDashboard />} />
        <Route path="/director" element={<DirectorDashboard />} />
        <Route path="/rd-dean" element={<RdDeanDashboard />} />
        <Route path="/exam-cell" element={<ExamCellDashboard />} />
        <Route path="/iqac" element={<IqacDashboard />} />
        <Route path="/modules/:moduleId" element={<CoreModulePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;