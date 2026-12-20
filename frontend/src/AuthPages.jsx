import { useState, useEffect } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Eye, EyeOff, Lock, CheckCircle2,
  MailCheck, ShieldCheck, GraduationCap, Sparkles, BookOpen
} from "lucide-react";

const API_BASE = "http://127.0.0.1:8000/api";

const ROLES = [
  "Student", "Guide", "Coordinator", "HOD",
  "Principal", "Director", "R&D Dean", "Exam Cell", "IQAC",
];

const DEPARTMENTS = ["CSE", "CSM", "CSD", "IT", "ECE", "CIVIL", "MECH", "EEE", "Central"];

function getDashboardRoute(role) {
  switch (role) {
    case "Student": return "/student";
    case "Guide": return "/guide";
    case "HOD":
    case "Coordinator": return "/hod-coordinator";
    case "Principal":
    case "Director": return "/principal-director";
    case "Exam Cell": return "/exam-cell";
    case "R&D Dean":
    case "IQAC": return "/rd-iqac";
    case "Super Admin": return "/super-admin";
    default: return "/";
  }
}

function validatePassword(pwd) {
  if (pwd.length < 8 || pwd.length > 20) return "Password must be 8-20 characters long.";
  if (!/[A-Z]/.test(pwd)) return "Include at least 1 Capital letter (A-Z).";
  if (!/[a-z]/.test(pwd)) return "Include at least 1 Small letter (a-z).";
  if (!/\d/.test(pwd)) return "Include at least 1 Number (0-9).";
  if (!/[!@#$%^&*(),.?":{}|<>_\-]/.test(pwd)) return "Include at least 1 Special character (!@#$%^&*...).";
  return "";
}

const bgStyle = {
  backgroundImage: `linear-gradient(125deg, rgba(20, 12, 14, 0.72) 0%, rgba(122, 24, 29, 0.58) 52%, rgba(20, 12, 14, 0.78) 100%), url('/college-bg.png'), url('/college-bg.jpg')`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
};

export function UnifiedLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = () => {
    setUsername("");
    setPassword("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Please enter both User Name and Password.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || "Invalid username or password.");
        return;
      }
      sessionStorage.setItem("apms_user", JSON.stringify(data));
      navigate(getDashboardRoute(data.role));
    } catch {
      setError("Cannot connect to backend server (http://127.0.0.1:8000). Make sure uvicorn is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="role-page glass-auth-page" style={bgStyle}>
      <div className="ambient-glow glow-one" />
      <div className="ambient-glow glow-two" />

      <header className="role-page-header glass-header">
        <button onClick={() => navigate("/")} className="back-home-btn">
          <ArrowLeft size={14} /> Back to Home
        </button>
        <div className="brand-logo" style={{ borderRadius: "10px" }}>A</div>
        <span>APMS-AI PORTAL</span>
      </header>

      <div className="role-page-content glass-content-wide">
        <div className="role-page-info">
          <span className="glass-badge">
            <GraduationCap size={14} /> AITAM TEKKALI · APMS-AI PORTAL
          </span>
          <h1>
            Welcome Back to<br />
            <span>APMS-AI Portal.</span>
          </h1>
          <p>
            Manage academic projects, weekly reviews, AI-assisted recommendations, and research papers inside one unified institutional workspace.
          </p>
          <div className="glass-feature-pills">
            <div><ShieldCheck size={14} /> Secure Role Access</div>
            <div><Sparkles size={14} /> AI-Assisted Reviews</div>
            <div><BookOpen size={14} /> Unified Project Hub</div>
          </div>
        </div>

        <div className="glass-card standalone-login">
          <div className="login-card-top">
            <div className="login-logo" style={{ borderRadius: "12px" }}>A</div>
            <span>APMS-AI PORTAL</span>
          </div>
          <h2>Sign In</h2>
          <p className="login-description">Enter your registered credentials to continue.</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="username">USER NAME</label>
            <input
              id="username"
              className="glass-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
<label htmlFor="password">PASSWORD</label>
            <div className="password-input">
              <input
                id="password"
                className="glass-input"
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="button" onClick={() => setShowPwd((v) => !v)}>
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "-10px", marginBottom: "16px" }}>
              <Link to="/forgot-password" style={{ color: "#ffd5d7", fontSize: "11px", fontWeight: 700 }}>
                Forgot password?
              </Link>
            </div>

            {error && (
              <div className="glass-error" role="status">
                <div>{error}</div>
                <div style={{ marginTop: "6px", display: "flex", gap: "14px", fontWeight: 700 }}>
                  <Link to="/forgot-password" style={{ color: "#fff", textDecoration: "underline" }}>Forgot Password</Link>
                  <Link to="/register" style={{ color: "#fff", textDecoration: "underline" }}>Register</Link>
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: "12px" }}>
              <button className="glass-btn-secondary" type="button" onClick={handleReset} style={{ flex: 1 }}>
                Reset
              </button>
              <button className="glass-btn-primary" type="submit" disabled={loading} style={{ flex: 2 }}>
                {loading ? "CHECKING..." : <>SIGN IN <ArrowRight size={15} /></>}
              </button>
            </div>
          </form>

          <div className="login-note" style={{ color: "rgba(255,255,255,0.85)", marginTop: "18px" }}>
            New to APMS-AI Portal?{" "}
            <Link to="/register" style={{ color: "#ffd5d7", fontWeight: 800, marginLeft: "5px", textDecoration: "underline" }}>
              Register here
            </Link>
          </div>
          <div className="login-note" style={{ color: "rgba(255,255,255,0.68)", marginTop: "8px" }}>
            <Lock size={12} /> Protected Institutional Access
          </div>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const initialForm = {
    username: "",
    first_name: "",
    last_name: "",
    college_id: "",
    email: "",
    password: "",
    confirm_password: "",
    mobile: "",
    department: "",
    role: "",
  };
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const pwdErr = validatePassword(form.password);
    if (pwdErr) { setError(pwdErr); return; }
    if (form.password !== form.confirm_password) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || "Registration failed.");
        return;
      }
      navigate("/registration-success");
    } catch {
      setError("Cannot connect to backend server (http://127.0.0.1:8000).");
    } finally {
      setLoading(false);
    }
  };

    const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  return (
    <div className="role-page glass-auth-page" style={{ ...bgStyle, paddingBottom: "48px" }}>
      <div className="ambient-glow glow-one" />
      <div className="ambient-glow glow-two" />

      <header className="role-page-header glass-header">
        <button onClick={() => navigate("/")} className="back-home-btn">
          <ArrowLeft size={14} /> Back to Home
        </button>
        <div className="brand-logo" style={{ borderRadius: "10px" }}>A</div>
        <span>APMS-AI PORTAL</span>
      </header>

      <div className="role-page-content glass-content-wide register-grid-layout">
        <div className="role-page-info">
          <span className="glass-badge">
            <Sparkles size={14} /> NEW ENROLLMENT
          </span>
          <h1>
            Join the<br />
            <span>APMS-AI Portal.</span>
          </h1>
          <p>
            Create your institutional account to collaborate with your batch, submit weekly progress reports, and connect with your guide.
          </p>
          <div className="glass-feature-pills">
            <div><GraduationCap size={14} /> 8 Academic Departments</div>
            <div><ShieldCheck size={14} /> Verified College Accounts</div>
            <div><BookOpen size={14} /> Six Core Project Modules</div>
          </div>
        </div>

        <div className="glass-card standalone-login register-card-wide">
          <div className="login-card-top">
            <div className="login-logo" style={{ borderRadius: "12px" }}>A</div>
            <span>APMS-AI PORTAL</span>
          </div>
          <h2>Register</h2>
          <p className="login-description">Fill in your details below to create your account.</p>

          <form onSubmit={handleSubmit}>
            <div className="register-form-grid">
              <div>
                <label>USER NAME</label>
                <input className="glass-input" required value={form.username} onChange={(e) => update("username", e.target.value)} />
              </div>
              <div>
                <label>COLLEGE ID</label>
                <input className="glass-input" required value={form.college_id} onChange={(e) => update("college_id", e.target.value)} />
              </div>
              <div>
                <label>FIRST NAME</label>
                <input className="glass-input" required value={form.first_name} onChange={(e) => update("first_name", e.target.value)} />
              </div>
              <div>
                <label>LAST NAME</label>
                <input className="glass-input" required value={form.last_name} onChange={(e) => update("last_name", e.target.value)} />
              </div>
              <div>
                <label>COLLEGE EMAIL ID</label>
                <input className="glass-input" type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} />
              </div>
              <div>
                <label>MOBILE NO</label>
                <input className="glass-input" required value={form.mobile} onChange={(e) => update("mobile", e.target.value)} />
              </div>
              <div>
                <label>DEPARTMENT</label>
                <select className="glass-input" required value={form.department} onChange={(e) => update("department", e.target.value)}>
                  <option value="" disabled>-- Select Department --</option>
                  {DEPARTMENTS.map((d) => <option key={d} value={d} style={{ color: "#1c1314" }}>{d}</option>)}
                </select>
              </div>
              <div>
                <label>ROLE</label>
                <select className="glass-input" required value={form.role} onChange={(e) => update("role", e.target.value)}>
                  <option value="" disabled>-- Select Role --</option>
                  {ROLES.map((r) => <option key={r} value={r} style={{ color: "#1c1314" }}>{r}</option>)}
                </select>
              </div>
              <div>
                <label>PASSWORD</label>
                <div className="password-input">
                  <input className="glass-input" type={showPwd ? "text" : "password"} required value={form.password} onChange={(e) => update("password", e.target.value)} />
                  <button type="button" onClick={() => setShowPwd((v) => !v)} aria-label="Toggle password visibility">
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <div>
                <label>CONFIRM PASSWORD</label>
                <div className="password-input">
                  <input className="glass-input" type={showConfirmPwd ? "text" : "password"} required value={form.confirm_password} onChange={(e) => update("confirm_password", e.target.value)} />
                  <button type="button" onClick={() => setShowConfirmPwd((v) => !v)} aria-label="Toggle confirm password visibility">
                    {showConfirmPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-pwd-hint">
              <strong>Password Instructions:</strong> 8–20 characters · At least 1 Capital letter · 1 Small letter · 1 Number · 1 Special character
            </div>

            {error && <div className="glass-error">{error}</div>}

            <div style={{ display: "flex", gap: "12px" }}>
              <button className="glass-btn-secondary" type="button" onClick={() => { setForm(initialForm); setError(""); }} style={{ flex: 1 }}>
                Reset
              </button>
              <button className="glass-btn-primary" type="submit" disabled={loading} style={{ flex: 2 }}>
                {loading ? "REGISTERING..." : <>REGISTER <ArrowRight size={15} /></>}
              </button>
            </div>
          </form>

          <div className="login-note" style={{ color: "rgba(255,255,255,0.85)", marginTop: "18px" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#ffd5d7", fontWeight: 800, marginLeft: "5px", textDecoration: "underline" }}>
              Login here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RegistrationConfirmationPage() {
  const navigate = useNavigate();
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(timer);
          navigate("/login");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="role-page glass-auth-page" style={{ ...bgStyle, display: "grid", placeItems: "center", padding: "24px" }}>
      <div className="ambient-glow glow-one" />
      <div className="glass-card standalone-login" style={{ maxWidth: "490px", textAlign: "center", padding: "40px 32px" }}>
        <div style={{ width: "68px", height: "68px", borderRadius: "50%", background: "rgba(46, 179, 98, 0.2)", border: "1px solid rgba(130, 240, 170, 0.5)", color: "#8ff0b0", display: "grid", placeItems: "center", margin: "0 auto 18px" }}>
          <CheckCircle2 size={36} />
        </div>
        <h2>Registration Complete</h2>
        <p className="login-description" style={{ fontSize: "13px", marginTop: "10px", lineHeight: 1.7 }}>
          Thanks for your enrollment in <strong>APMS-AI Portal</strong>. You will be redirected to the login page within <strong>{seconds}</strong> seconds.
        </p>
        <Link to="/login" className="glass-btn-primary" style={{ marginTop: "18px", display: "inline-flex", width: "100%", justifyContent: "center" }}>
          Go to Login Page <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.detail || "Failed to initiate password reset."); return; }
      navigate("/reset-initiated");
    } catch {
      setError("Cannot connect to backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="role-page glass-auth-page" style={{ ...bgStyle, display: "grid", placeItems: "center", padding: "24px" }}>
      <div className="glass-card standalone-login" style={{ maxWidth: "430px" }}>
        <div className="login-card-top">
          <div className="login-logo" style={{ borderRadius: "12px" }}>A</div>
          <span>APMS-AI PORTAL</span>
        </div>
        <h2>Forgot Password</h2>
        <p className="login-description">Enter your registered College Email ID to receive a reset link.</p>
        <form onSubmit={handleSubmit}>
          <label>EMAIL ID</label>
          <input className="glass-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          {error && <div className="glass-error">{error}</div>}
          <div style={{ display: "flex", gap: "12px" }}>
            <button type="button" className="glass-btn-secondary" onClick={() => { setEmail(""); setError(""); }} style={{ flex: 1 }}>Reset</button>
            <button type="submit" className="glass-btn-primary" disabled={loading} style={{ flex: 2 }}>
              {loading ? "SENDING..." : "CONTINUE"}
            </button>
          </div>
        </form>
        <div className="login-note" style={{ marginTop: "18px" }}>
          <Link to="/login" style={{ color: "#ffd5d7", fontWeight: 700 }}>← Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export function ResetInitiationPage() {
  return (
    <div className="role-page glass-auth-page" style={{ ...bgStyle, display: "grid", placeItems: "center", padding: "24px" }}>
      <div className="glass-card standalone-login" style={{ maxWidth: "480px", textAlign: "center", padding: "36px 30px" }}>
        <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.16)", color: "#ffd5d7", display: "grid", placeItems: "center", margin: "0 auto 18px" }}>
          <MailCheck size={32} />
        </div>
        <h2>Reset Email Sent</h2>
        <p className="login-description" style={{ fontSize: "12.5px", marginTop: "10px", lineHeight: 1.7 }}>
          An email has been sent to your registered mail ID for resetting the password with subject <strong>"Pwd Reset for APMS-AI Portal"</strong>.
        </p>
        <Link to="/login" className="glass-btn-primary" style={{ marginTop: "14px", display: "inline-flex", width: "100%", justifyContent: "center" }}>
          Back to Login
        </Link>
      </div>
    </div>
  );
}

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState(params.get("email") || "");
  const token = params.get("token") || "";
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmNewPwd, setShowConfirmNewPwd] = useState(false);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const pwdErr = validatePassword(newPassword);
    if (pwdErr) { setError(pwdErr); return; }
    if (newPassword !== confirmPassword) { setError("Passwords do not match."); return; }
    try {
      const res = await fetch(`${API_BASE}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token, new_password: newPassword, confirm_password: confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.detail || "Reset failed."); return; }
      setMsg("Password changed successfully! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch {
      setError("Cannot connect to backend server.");
    }
  };

  return (
    <div className="role-page glass-auth-page" style={{ ...bgStyle, display: "grid", placeItems: "center", padding: "24px" }}>
      <div className="glass-card standalone-login" style={{ maxWidth: "430px" }}>
        <div className="login-card-top">
          <div className="login-logo" style={{ borderRadius: "12px" }}>A</div>
          <span>APMS-AI PORTAL</span>
        </div>
        <h2>Change Password</h2>
        <form onSubmit={handleSubmit}>
          <label>EMAIL ID</label>
          <input className="glass-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} readOnly={Boolean(params.get("email"))} />
          <label>NEW PASSWORD</label>
          <div className="password-input">
            <input className="glass-input" type={showNewPwd ? "text" : "password"} required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            <button type="button" onClick={() => setShowNewPwd((v) => !v)} aria-label="Toggle new password visibility">
              {showNewPwd ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          <label>CONFIRM PASSWORD</label>
          <div className="password-input">
            <input className="glass-input" type={showConfirmNewPwd ? "text" : "password"} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            <button type="button" onClick={() => setShowConfirmNewPwd((v) => !v)} aria-label="Toggle confirm password visibility">
              {showConfirmNewPwd ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          <div className="glass-pwd-hint">
            <strong>Password Instructions:</strong> 8–20 characters · 1 Capital · 1 Small · 1 Number · 1 Special character
          </div>
          {error && <div className="glass-error">{error}</div>}
          {msg && <div className="dashboard-notice" style={{ marginBottom: "12px", borderRadius: "12px" }}>{msg}</div>}
          <div style={{ display: "flex", gap: "12px" }}>
            <button type="button" className="glass-btn-secondary" onClick={() => { setNewPassword(""); setConfirmPassword(""); setError(""); }} style={{ flex: 1 }}>Reset</button>
            <button type="submit" className="glass-btn-primary" style={{ flex: 2 }}>CHANGE PWD</button>
          </div>
        </form>
      </div>
    </div>
  );
}
