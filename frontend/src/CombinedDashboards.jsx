import { useState } from "react";
import HodDashboard from "./HodDashboard";
import CoordinatorDashboard from "./CoordinatorDashboard";
import PrincipalDashboard from "./PrincipalDashboard";
import DirectorDashboard from "./DirectorDashboard";
import RdDeanDashboard from "./RdDeanDashboard";
import IqacDashboard from "./IqacDashboard";

export function HodCoordinatorPage() {
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const [tab, setTab] = useState(user.role === "Coordinator" ? "coordinator" : "hod");

  return (
    <div>
      <div style={{ background: "#6e1419", padding: "10px 24px", display: "flex", gap: "10px", justifyContent: "flex-end", borderBottom: "1px solid #ffffff25" }}>
        <button className={tab === "hod" ? "mode-btn active" : "mode-btn"} onClick={() => setTab("hod")}>
          All Batches Oversight (HOD View)
        </button>
        <button className={tab === "coordinator" ? "mode-btn active" : "mode-btn"} onClick={() => setTab("coordinator")}>
          Allocation & Scheduler (Coordinator View)
        </button>
      </div>
      {tab === "hod" ? <HodDashboard /> : <CoordinatorDashboard />}
    </div>
  );
}

export function PrincipalDirectorPage() {
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const [tab, setTab] = useState(user.role === "Director" ? "director" : "principal");

  return (
    <div>
      <div style={{ background: "#6e1419", padding: "10px 24px", display: "flex", gap: "10px", justifyContent: "flex-end", borderBottom: "1px solid #ffffff25" }}>
        <button className={tab === "principal" ? "mode-btn active" : "mode-btn"} onClick={() => setTab("principal")}>
          Principal View
        </button>
        <button className={tab === "director" ? "mode-btn active" : "mode-btn"} onClick={() => setTab("director")}>
          Director View
        </button>
      </div>
      {tab === "principal" ? <PrincipalDashboard /> : <DirectorDashboard />}
    </div>
  );
}

export function RdIqacPage() {
  const user = JSON.parse(sessionStorage.getItem("apms_user") || "{}");
  const [tab, setTab] = useState(user.role === "IQAC" ? "iqac" : "rd");

  return (
    <div>
      <div style={{ background: "#6e1419", padding: "10px 24px", display: "flex", gap: "10px", justifyContent: "flex-end", borderBottom: "1px solid #ffffff25" }}>
        <button className={tab === "rd" ? "mode-btn active" : "mode-btn"} onClick={() => setTab("rd")}>
          R&D Dean View
        </button>
        <button className={tab === "iqac" ? "mode-btn active" : "mode-btn"} onClick={() => setTab("iqac")}>
          IQAC View
        </button>
      </div>
      {tab === "rd" ? <RdDeanDashboard /> : <IqacDashboard />}
    </div>
  );
}
