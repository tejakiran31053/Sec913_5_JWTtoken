// File Name: Dashboard.jsx
import { useState, useEffect } from "react";
import { callApi } from "../lib.js";

const BASE = "http://127.0.0.1:8000/authservice";

export default function Dashboard({ userData }) {
    const [tasks,    setTasks]    = useState([]);
    const [users,    setUsers]    = useState([]);
    const [roles,    setRoles]    = useState([]);

    useEffect(() => {
        const jwt = sessionStorage.getItem("jwt");
        // Load tasks
        callApi("GET", BASE + "/tasks", null, null, (res) => {
            if (Array.isArray(res)) setTasks(res);
        }, jwt);
        // Load users
        callApi("GET", BASE + "/listusers", null, null, (res) => {
            if (res.code === 200 && Array.isArray(res.users)) setUsers(res.users);
        }, jwt);
        // Load roles
        callApi("GET", BASE + "/roles", null, null, (res) => {
            if (res.code === 200 && Array.isArray(res.roles)) setRoles(res.roles);
        }, jwt);
    }, []);

    const statCards = [
        { icon: "👥", label: "Total Users",  value: users.length,  bg: "#eff6ff", color: "#2563eb" },
        { icon: "📋", label: "Total Tasks",  value: tasks.length,  bg: "#f0fdf4", color: "#16a34a" },
        { icon: "🔑", label: "Total Roles",  value: roles.length,  bg: "#fdf4ff", color: "#9333ea" },
        { icon: "✅", label: "Active Users", value: users.filter(u => u.status === 1).length, bg: "#fff7ed", color: "#ea580c" },
    ];

    return (
        <div style={{ display:"flex", flexDirection:"column", gap:"24px", animation:"fadeSlideIn 0.4s ease" }}>

            {/* Welcome Banner */}
            <div style={{
                background: "linear-gradient(135deg, #1e40af, #7c3aed)",
                borderRadius: "16px",
                padding: "28px 32px",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 4px 20px rgba(37,99,235,0.3)"
            }}>
                <div>
                    <h2 style={{ margin:"0 0 6px 0", fontSize:"18pt", fontWeight:800 }}>
                        Welcome back, {userData?.fullname || "User"} 👋
                    </h2>
                    <p style={{ margin:0, opacity:0.85, fontSize:"10.5pt" }}>
                        Here's what's happening in your workspace today.
                    </p>
                </div>
                <div style={{ fontSize:"48pt" }}>🏠</div>
            </div>

            {/* Stat Cards */}
            <div className="stat-cards">
                {statCards.map((s, i) => (
                    <div key={i} className="stat-card">
                        <div className="stat-icon" style={{ background: s.bg, color: s.color }}>
                            {s.icon}
                        </div>
                        <div className="stat-info">
                            <span className="stat-value" style={{ color: s.color }}>{s.value}</span>
                            <span className="stat-label">{s.label}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Tasks + Users Grid */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px" }}>

                {/* Recent Tasks */}
                <div className="dash-recent">
                    <h3 style={{ margin:"0 0 16px 0", fontSize:"12pt", fontWeight:700, color:"#1e293b" }}>
                        📋 Recent Tasks
                    </h3>
                    <div className="recent-list">
                        {tasks.length === 0 ? (
                            <p style={{ color:"#94a3b8", fontSize:"10pt" }}>No tasks yet.</p>
                        ) : (
                            tasks.slice(-5).reverse().map((t, i) => (
                                <div key={t.id ?? i} className="recent-item">
                                    <div className="recent-dot" style={{ background: i % 2 === 0 ? "#2563eb" : "#10b981" }} />
                                    <div className="recent-info">
                                        <span className="recent-task-name">TASK-{String(t.id).padStart(3,"0")} — {t.task}</span>
                                        {t.desc && <span className="recent-date">{t.desc}</span>}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Recent Users */}
                <div className="dash-recent">
                    <h3 style={{ margin:"0 0 16px 0", fontSize:"12pt", fontWeight:700, color:"#1e293b" }}>
                        👥 Registered Users
                    </h3>
                    <div className="recent-list">
                        {users.length === 0 ? (
                            <p style={{ color:"#94a3b8", fontSize:"10pt" }}>No users found.</p>
                        ) : (
                            users.slice(0, 5).map((u, i) => (
                                <div key={u.id ?? i} className="recent-item">
                                    <div className="recent-dot" style={{ background: "#7c3aed" }} />
                                    <div className="recent-info">
                                        <span className="recent-task-name">{u.fullname}</span>
                                        <span className="recent-date">{u.email} &nbsp;|&nbsp; Role: {u.role}</span>
                                    </div>
                                    <span className="recent-badge" style={{
                                        background: u.status === 1 ? "#f0fdf4" : "#fef2f2",
                                        color: u.status === 1 ? "#16a34a" : "#dc2626"
                                    }}>
                                        {u.status === 1 ? "Active" : "Inactive"}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>

            {/* Roles Table */}
            {roles.length > 0 && (
                <div className="dash-recent">
                    <h3 style={{ margin:"0 0 16px 0", fontSize:"12pt", fontWeight:700, color:"#1e293b" }}>
                        🔑 Roles Overview
                    </h3>
                    <div className="roles-table-wrapper" style={{ marginBottom:0 }}>
                        <table className="roles-table">
                            <thead>
                                <tr><th>#</th><th>Role ID</th><th>Role Name</th></tr>
                            </thead>
                            <tbody>
                                {roles.map((r, i) => (
                                    <tr key={r.role ?? i}>
                                        <td>{i + 1}</td>
                                        <td>{r.role}</td>
                                        <td>{r.rolename}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

        </div>
    );
}
