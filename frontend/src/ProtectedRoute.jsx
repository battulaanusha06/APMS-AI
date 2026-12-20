import { Navigate, Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function ProtectedRoute({ requiredPage, children }) {
  const raw = sessionStorage.getItem("apms_user");
  if (!raw) return <Navigate to="/login" replace />;

  const user = JSON.parse(raw);

  // Super Admin has full access to all pages
  if (user.role === "Super Admin") return children;

  // Check if account is blocked or page is not granted by Super Admin
  const allowed = Array.isArray(user.allowed_pages) ? user.allowed_pages : [];
  if (!user.is_approved || (requiredPage && !allowed.includes(requiredPage))) {
    return (
      <div className="role-page glass-auth-page" style={{ display: "grid", placeItems: "center", padding: "24px", background: "linear-gradient(125deg, #2a0d10, #7a181d)" }}>
        <div className="glass-card" style={{ maxWidth: "480px", textAlign: "center", padding: "40px 30px" }}>
          <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(255,255,255,0.16)", color: "#ffd5d7", display: "grid", placeItems: "center", margin: "0 auto 16px" }}>
            <ShieldAlert size={34} />
          </div>
          <h2>Access Denied</h2>
          <p className="login-description" style={{ marginTop: "10px", lineHeight: 1.6 }}>
            Your account (<strong>{user.username}</strong>) does not have permission to open <code>{requiredPage}</code>. Please contact the <strong>Super Admin</strong> to grant access.
          </p>
          <div style={{ display: "flex", gap: "10px", marginTop: "20px", justifyContent: "center" }}>
            <Link to="/login" className="glass-btn-primary" style={{ padding: "0 20px" }}>
              <ArrowLeft size={14} /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
