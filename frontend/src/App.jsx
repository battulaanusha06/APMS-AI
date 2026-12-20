import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import {
  Bell,
  Users,
  ClipboardList,
  BookOpen,
  ShieldAlert,
  FilePenLine,
  GraduationCap,
  Lock,
  Sparkles,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import "./index.css";

import ProtectedRoute from "./ProtectedRoute";
import {
  UnifiedLoginPage,
  RegisterPage,
  RegistrationConfirmationPage,
  ForgotPasswordPage,
  ResetInitiationPage,
  ResetPasswordPage,
} from "./AuthPages";
import SuperAdminDashboard from "./SuperAdminDashboard";
import {
  HodCoordinatorPage,
  PrincipalDirectorPage,
  RdIqacPage,
} from "./CombinedDashboards";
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
  "Student",
  "Guide",
  "Coordinator",
  "HOD",
  "Principal",
  "Director",
  "R&D Dean",
  "Exam Cell",
  "IQAC",
];
const roleSlugs = {
  Student: "student",
  Guide: "guide",
  Coordinator: "coordinator",
  HOD: "hod",
  Principal: "principal",
  Director: "director",
  "R&D Dean": "rd-dean",
  "Exam Cell": "exam-cell",
  IQAC: "iqac",
};

export const coreModulesList = [
  {
    slug: "notifications",
    Icon: Bell,
    title: "Notifications",
    desc: "Announcements, weekly submission deadlines, guide feedback and review alerts.",
  },
  {
    slug: "batch-activities",
    Icon: Users,
    title: "Batch Activities",
    desc: "Shared batch workspace where team members collaborate on one project and one weekly timeline.",
  },
  {
    slug: "project-repo-recommendation",
    Icon: BookOpen,
    title: "Previous Project Repository & Title Recommendation",
    desc: "Curated archive of past AITAM projects paired with AI-assisted topic suggestions and duplicate proposal similarity checks.",
  },
  {
    slug: "rm-activities",
    Icon: ClipboardList,
    title: "RM Activities",
    desc: "Structured Research Methodology milestones, literature survey tasks and evaluation rubrics.",
  },
  {
    slug: "grievance-system",
    Icon: ShieldAlert,
    title: "Grievance System",
    desc: "Transparent channel for students and guides to raise and track project-related concerns.",
  },
  {
    slug: "technical-paper-writing",
    Icon: FilePenLine,
    title: "Technical Paper Writing",
    desc: "Guided manuscript preparation, formatting checks and publication readiness support.",
  },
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
          <div className="brand-logo" style={{ borderRadius: "10px" }}>A</div>
          <div className="brand-text">
            <h1>APMS-AI Portal</h1>
            <p>ACADEMIC PROJECT MANAGEMENT SYSTEM</p>
          </div>
        </a>
        <nav className="nav-links">
          <a href="#about">About Us</a>
          <a href="#modules">Modules</a>
          <a href="#workflow">Workflow</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-auth-group">
          <button
            className="nav-register"
            onClick={() => navigate("/register")}
          >
            Register
          </button>
          <button
            className="nav-login"
            onClick={() => navigate("/login")}
            style={{ border: 0, borderRadius: "10px" }}
          >
            Login <ArrowRight size={14} />
          </button>
        </div>
      </header>

      <section
        className="hero campus-hero"
        style={{
          backgroundImage: `linear-gradient(110deg, rgba(24, 16, 18, 0.80) 0%, rgba(122, 24, 29, 0.68) 55%, rgba(24, 16, 18, 0.82) 100%), url('/college-bg.png'), url('/college-bg.jpg')`,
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
            ["05", "Complete", "Improve and submit final technical documents."],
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
           2026 Aditya Institute of Technology and Management (AITAM), Tekkali. All rights reserved.
        </div>
      </footer>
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
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/registration-success" element={<RegistrationConfirmationPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-initiated" element={<ResetInitiationPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route
          path="/student"
          element={
            <ProtectedRoute requiredPage="/student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/guide"
          element={
            <ProtectedRoute requiredPage="/guide">
              <GuideDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/coordinator"
          element={
            <ProtectedRoute requiredPage="/hod-coordinator">
              <CoordinatorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hod"
          element={
            <ProtectedRoute requiredPage="/hod-coordinator">
              <HodDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hod-coordinator"
          element={
            <ProtectedRoute requiredPage="/hod-coordinator">
              <HodCoordinatorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/principal"
          element={
            <ProtectedRoute requiredPage="/principal-director">
              <PrincipalDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/director"
          element={
            <ProtectedRoute requiredPage="/principal-director">
              <DirectorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/principal-director"
          element={
            <ProtectedRoute requiredPage="/principal-director">
              <PrincipalDirectorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rd-dean"
          element={
            <ProtectedRoute requiredPage="/rd-iqac">
              <RdDeanDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/iqac"
          element={
            <ProtectedRoute requiredPage="/rd-iqac">
              <IqacDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rd-iqac"
          element={
            <ProtectedRoute requiredPage="/rd-iqac">
              <RdIqacPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exam-cell"
          element={
            <ProtectedRoute requiredPage="/exam-cell">
              <ExamCellDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/super-admin"
          element={
            <ProtectedRoute requiredPage="/super-admin">
              <SuperAdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/modules/:moduleId" element={<CoreModulePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;