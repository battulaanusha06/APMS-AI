import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Shield, Users, LogOut, RefreshCw, Search, Filter, X, CheckCircle2, Settings2, Menu, Home } from "lucide-react";

const API_BASE = "http://127.0.0.1:8000/api";

const ROLE_OPTIONS = [
  "All",
  "Student",
  "Guide",
  "Coordinator",
  "HOD",
  "Principal",
  "Director",
  "R&D Dean",
  "Exam Cell",
  "IQAC"
];

const BRANCH_OPTIONS = [
  "All",
  "CSM",
  "CSE",
  "ECE",
  "EEE",
  "IT",
  "MECH",
  "CIVIL",
  "Central",
  "Administration"
];

const ACADEMIC_YEARS = ["All", "2026-2027", "2025-2026", "2024-2025", "2023-2024"];

const PAGE_PERMISSIONS = [
  { label: "Student Portal", path: "/student" },
  { label: "Guide Portal", path: "/guide" },
  { label: "HOD + Coordinator", path: "/hod-coordinator" },
  { label: "Principal + Director", path: "/principal-director" },
  { label: "Exam Cell", path: "/exam-cell" },
  { label: "R&D Dean + IQAC", path: "/rd-iqac" }
];

export default function SuperAdminDashboard() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);
  const [users, setUsers] = useState([]);
  const [notice, setNotice] = useState("");

  // Global Filters
  const [selectedRole, setSelectedRole] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [nameQuery, setNameQuery] = useState("");
  const [idQuery, setIdQuery] = useState("");

  // Access Control Modal State
  const [activeUser, setActiveUser] = useState(null);
  const [editApproved, setEditApproved] = useState(true);
  const [editPages, setEditPages] = useState([]);
  const [saving, setSaving] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/users`);
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch {
      setNotice("Could not load users from backend.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const openAccessModal = (user) => {
    setActiveUser(user);
    setEditApproved(user.is_approved !== false);
    setEditPages(Array.isArray(user.allowed_pages) ? user.allowed_pages : []);
  };

  const togglePagePermission = (path) => {
    setEditPages((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]
    );
  };

  const saveAccess = async () => {
    if (!activeUser) return;
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/admin/users/${activeUser.id}/access`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          is_approved: editApproved,
          allowed_pages: editPages
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.detail || "Failed to update access permissions.");
      } else {
        setNotice(`Updated access permissions for "${activeUser.username}".`);
        setActiveUser(null);
        fetchUsers();
      }
    } catch {
      setNotice("Could not reach backend to save access permissions.");
    } finally {
      setSaving(false);
    }
  };
const handleDelete = async (id, username) => {
    if (!window.confirm(`Delete registered user "${username}"?`)) return;
    try {
      const res = await fetch(`${API_BASE}/admin/users/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.detail || "Delete failed.");
        return;
      }
      setNotice(`Deleted user "${username}" from database.`);
      if (activeUser?.id === id) setActiveUser(null);
      fetchUsers();
    } catch {
      setNotice("Delete request failed.");
    }
  };

  const resetFilters = () => {
    setSelectedRole("All");
    setBranchFilter("All");
    setYearFilter("All");
    setNameQuery("");
    setIdQuery("");
  };

  const filteredUsers = useMemo(() => {
    return users
      .filter((u) => u.role !== "Super Admin")
      .filter((u) => {
        const matchRole = selectedRole === "All" || u.role === selectedRole;
        const matchBranch =
          branchFilter === "All" ||
          String(u.department || "").toLowerCase() === branchFilter.toLowerCase();
        const matchName =
          !nameQuery.trim() ||
          String(u.name || "").toLowerCase().includes(nameQuery.trim().toLowerCase()) ||
          String(u.username || "").toLowerCase().includes(nameQuery.trim().toLowerCase());
        const matchId =
          !idQuery.trim() ||
          String(u.college_id || "").toLowerCase().includes(idQuery.trim().toLowerCase()) ||
          String(u.id || "").includes(idQuery.trim());
        const userYear =
          u.academic_year ||
          (u.college_id?.startsWith("23")
            ? "2023-2024"
            : u.college_id?.startsWith("24")
            ? "2024-2025"
            : u.college_id?.startsWith("25")
            ? "2025-2026"
            : "2026-2027");
        const matchYear = yearFilter === "All" || userYear === yearFilter;
        return matchRole && matchBranch && matchName && matchId && matchYear;
      });
  }, [users, selectedRole, branchFilter, yearFilter, nameQuery, idQuery]);

  const quickPortals = [
    ["Student Portal", "/student"],
    ["Guide Portal", "/guide"],
    ["HOD + Coordinator", "/hod-coordinator"],
    ["Principal + Director", "/principal-director"],
    ["Exam Cell", "/exam-cell"],
    ["R&D Dean + IQAC", "/rd-iqac"]
  ];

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
            <small>SUPER ADMIN</small>
          </div>
        </a>
        <div className="sidebar-label">ADMIN ACCESS</div>
        <nav>
          <button className="active">
            <Shield size={15} /> User Management
          </button>
          {quickPortals.map(([label, path]) => (
            <button key={path} onClick={() => navigate(path)}>
              <Users size={15} /> {label}
            </button>
          ))}
        </nav>
        <button
          className="sidebar-logout"
          onClick={() => {
            sessionStorage.removeItem("apms_user");
            navigate("/");
          }}
        >
          <LogOut size={15} /> Sign out
        </button>
      </aside>

      <main className="student-main" id="top">
        <header className="student-topbar">
          <div>
            <span className="eyebrow">FULL INSTITUTIONAL CONTROL</span>
            <h1>Super Admin Dashboard</h1>
          </div>
          <button className="secondary-button" onClick={fetchUsers}>
            <RefreshCw size={14} /> Refresh DB
          </button>
        </header>

        {notice && (
          <div className="dashboard-notice">
            <span>{notice}</span>
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        {/* Common Filter Bar with Role Dropdown (No Super Admin) */}
        <section className="content-card" style={{ marginBottom: "18px" }}>
          <div className="card-heading" style={{ marginBottom: "12px" }}>
            <div>
              <span className="section-label">
                <Filter size={12} style={{ marginRight: "4px" }} />
                FILTERS & QUICK SEARCH
              </span>
              <h2>Filter Users by Role, Academic Year, Branch, Name or ID</h2>
            </div>
            <button type="button" className="secondary-button compact-btn" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
              gap: "12px"
            }}
          >
            <label style={{ fontSize: "10px", fontWeight: 700, color: "#6a4c4f" }}>
              ROLE
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                style={{ width: "100%", marginTop: "5px", padding: "8px 10px", borderRadius: "6px", border: "1px solid #dfd3d4" }}
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>

            <label style={{ fontSize: "10px", fontWeight: 700, color: "#6a4c4f" }}>
              ACADEMIC YEAR
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                style={{ width: "100%", marginTop: "5px", padding: "8px 10px", borderRadius: "6px", border: "1px solid #dfd3d4" }}
              >
                {ACADEMIC_YEARS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </label>

            <label style={{ fontSize: "10px", fontWeight: 700, color: "#6a4c4f" }}>
              BRANCH / DEPARTMENT
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                style={{ width: "100%", marginTop: "5px", padding: "8px 10px", borderRadius: "6px", border: "1px solid #dfd3d4" }}
              >
                {BRANCH_OPTIONS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </label>

            <label style={{ fontSize: "10px", fontWeight: 700, color: "#6a4c4f" }}>
              SEARCH BY NAME / USERNAME
              <div style={{ position: "relative", marginTop: "5px" }}>
                <input
                  value={nameQuery}
                  onChange={(e) => setNameQuery(e.target.value)}
                  placeholder="Enter name..."
                  style={{ width: "100%", padding: "8px 10px 8px 30px", borderRadius: "6px", border: "1px solid #dfd3d4" }}
                />
                <Search size={13} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "#8a6d70" }} />
              </div>
            </label>

            <label style={{ fontSize: "10px", fontWeight: 700, color: "#6a4c4f" }}>
              SEARCH BY COLLEGE ID
              <input
                value={idQuery}
                onChange={(e) => setIdQuery(e.target.value)}
                placeholder="e.g., 23A51A4237"
                style={{ width: "100%", marginTop: "5px", padding: "8px 10px", borderRadius: "6px", border: "1px solid #dfd3d4" }}
              />
            </label>
          </div>
        </section>

        {/* Directory Table */}
        <section className="content-card">
          <div className="card-heading">
            <div>
              <span className="section-label">LIVE SQLITE DATABASE</span>
              <h2>
                {selectedRole === "All" ? "All Registered Users" : `${selectedRole} Directory`} ({filteredUsers.length})
              </h2>
              <p>Click "Manage Access" on any user to view details and grant or revoke dashboard permissions.</p>
            </div>
          </div>

          <div className="table-wrap">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>COLLEGE ID</th>
                  <th>NAME</th>
                  <th>EMAIL</th>
                  <th>BRANCH</th>
                  <th>ROLE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: "center", padding: "24px", color: "#6a4c4f" }}>
                      No records found for the selected filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td><strong>{u.college_id}</strong></td>
                      <td>
                        <strong>{u.name}</strong>
                        <br />
                        <small style={{ color: "#7a5b5e" }}>@{u.username}</small>
                      </td>
                      <td>{u.email}</td>
                      <td>{u.department}</td>
                      <td><span className="status-pill blue">{u.role}</span></td>
                      <td>
                        <span className={u.is_approved === false ? "status-pill amber" : "status-pill green"}>
                          {u.is_approved === false ? "Blocked" : "Active"}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                          <button
                            className="primary-button compact-btn"
                            onClick={() => openAccessModal(u)}
                          >
                            <Settings2 size={13} /> Manage Access
                          </button>
                          <button
                            className="secondary-button compact-btn"
                            onClick={() => handleDelete(u.id, u.username)}
                          >
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
{/* Manage Access Modal */}
        {activeUser && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(28, 15, 17, 0.55)",
              display: "grid",
              placeItems: "center",
              zIndex: 1000,
              padding: "16px"
            }}
            onClick={() => setActiveUser(null)}
          >
            <div
              className="content-card"
              style={{ maxWidth: "520px", width: "100%", margin: 0, padding: "24px", borderRadius: "12px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                <div>
                  <span className="section-label">ROLE & PAGE ACCESS CONTROL</span>
                  <h2 style={{ margin: "2px 0 0" }}>{activeUser.name}</h2>
                  <small style={{ color: "#6a4c4f" }}>
                    ID: {activeUser.id} · {activeUser.college_id} · {activeUser.department} · {activeUser.role}
                  </small>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveUser(null)}
                  style={{ border: 0, background: "transparent", cursor: "pointer", color: "#6a4c4f" }}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: "12px", background: "#f9f5f5", borderRadius: "8px", marginBottom: "16px", fontSize: "12px", color: "#4a3537" }}>
                <div><strong>Username:</strong> {activeUser.username}</div>
                <div><strong>Email:</strong> {activeUser.email}</div>
                <div><strong>Mobile:</strong> {activeUser.mobile || "Not provided"}</div>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={editApproved}
                    onChange={(e) => setEditApproved(e.target.checked)}
                  />
                  Account Approved (Allow Login)
                </label>
              </div>

              <div style={{ marginBottom: "18px" }}>
                <span className="section-label" style={{ display: "block", marginBottom: "8px" }}>
                  GRANT ACCESS TO DASHBOARD PAGES
                </span>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  {PAGE_PERMISSIONS.map((perm) => (
                    <label
                      key={perm.path}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "8px 10px",
                        border: "1px solid #e6dadc",
                        borderRadius: "6px",
                        fontSize: "12px",
                        cursor: "pointer",
                        background: editPages.includes(perm.path) ? "#fdf2f3" : "#fff"
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={editPages.includes(perm.path)}
                        onChange={() => togglePagePermission(perm.path)}
                      />
                      <span>{perm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setActiveUser(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="primary-button"
                  onClick={saveAccess}
                  disabled={saving}
                >
                  <CheckCircle2 size={14} /> {saving ? "Saving..." : "Save Access"}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
