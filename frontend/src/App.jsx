// File Name: App.jsx

import { useState, useEffect } from "react";
import { imgurl, callApi } from "./lib.js";
import "./App.css";

import Auth        from "./pages/Auth";
import Dashboard   from "./pages/Dashboard";
import TaskManager from "./pages/TaskManager";
import UserManager from "./pages/UserManager";
import Profile     from "./pages/Profile";
import RolesManager from "./pages/RolesManager";
import JwtDemo     from "./components/JwtDemo";

const App = () => {
    const [activeMenu, setActiveMenu] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData,   setUserData]   = useState(null);

    useEffect(() => {
        const token = sessionStorage.getItem("jwt");
        if (token) {
            callApi("GET", "http://127.0.0.1:8000/authservice/uinfo", null, null, uinfoHandler, token);
        }
    }, []);

    function uinfoHandler(res) {
        if (res.code === 200) {
            setUserData(res);
            setIsLoggedIn(true);
        } else {
            alert("Failed to fetch user info: " + res.message);
            sessionStorage.removeItem("jwt");
        }
    }

    function logout() {
        sessionStorage.removeItem("jwt");
        setIsLoggedIn(false);
        setUserData(null);
        setActiveMenu(null);
    }

    // ── FIXED sidebar menus — always shown, not dependent on DB ──────────────
    const MAIN_MENUS = [
        { menu: "Dashboard",    emoji: "🏠", bg: "#2563eb" },
        { menu: "My Task",      emoji: "📋", bg: "#e05252" },
        { menu: "Task Manager", emoji: "⚙️", bg: "#0891b2" },
        { menu: "User Manager", emoji: "👥", bg: "#7c3aed" },
        { menu: "My Profile",   emoji: "👤", bg: "#e8a020" },
    ];

    const REPORT_MENUS = [
        { menu: "Roles",        emoji: "🔑", bg: "#6c5ce7" },
    ];

    const TOOL_MENUS = [
        { menu: "JWT Demo",     emoji: "🔐", bg: "#10b981" },
    ];

    // ── Render the correct page based on selected menu ────────────────────────
    function renderContent() {
        if (activeMenu === null)
            return (
                <div className="page-welcome">
                    <div className="welcome-icon">👈</div>
                    <h2>Select a menu item</h2>
                    <p>Choose an option from the sidebar to get started.</p>
                </div>
            );

        const { menu } = activeMenu;

        switch (menu) {
            case "Dashboard":    return <Dashboard userData={userData} />;
            case "My Task":      return <TaskManager />;
            case "Task Manager": return <TaskManager />;
            case "User Manager": return <UserManager />;
            case "My Profile":   return <Profile userData={userData} />;
            case "Roles":        return <RolesManager />;
            case "JWT Demo":  return <JwtDemo />;
            default:
                return (
                    <div className="page-welcome">
                        <div className="welcome-icon">🔍</div>
                        <h2>Page Not Found</h2>
                        <p>This section is under construction.</p>
                    </div>
                );
        }
    }

    // ── Nav item component ────────────────────────────────────────────────────
    function NavItem({ item }) {
        const isActive = activeMenu?.menu === item.menu;
        return (
            <div
                className={"dash-nav-item" + (isActive ? " active" : "")}
                onClick={() => setActiveMenu(item)}
            >
                <span
                    className="nav-icon-badge"
                    style={{ background: item.bg || "rgba(255,255,255,0.2)" }}
                >
                    {item.emoji}
                </span>
                <span>{item.menu}</span>
            </div>
        );
    }

    if (isLoggedIn && userData) {
        return (
            <div className="dashboard-app">

                {/* ── Top Header ── */}
                <header className="dash-header">
                    <div className="dash-logo">
                        <img src={imgurl + "logo.png"} alt="logo"
                            onError={e => { e.target.style.display = "none"; }} />
                        <div className="dash-logo-text">
                            <span className="logo-title">Micro-Task</span>
                            <span className="logo-sub">– Hub –</span>
                        </div>
                    </div>
                    <div className="dash-user-info">
                        <span className="dash-username">👋 {userData.fullname}</span>
                        <button className="dash-user-btn" onClick={logout} title="Logout">⏻</button>
                    </div>
                </header>

                {/* ── Body: Sidebar + Content ── */}
                <div className="dash-body">

                    <aside className="dash-sidebar">
                        {/* Main menus — always visible */}
                        {MAIN_MENUS.map(item => <NavItem key={item.menu} item={item} />)}

                        {/* Report section */}
                        <div className="sidebar-section-label">Report</div>
                        {REPORT_MENUS.map(item => <NavItem key={item.menu} item={item} />)}

                        {/* Tools section */}
                        <div className="sidebar-section-label">Tools</div>
                        {TOOL_MENUS.map(item => <NavItem key={item.menu} item={item} />)}
                    </aside>

                    {/* Main Content */}
                    <main className="dash-main">
                        <div className="dash-content-area">
                            {renderContent()}
                        </div>
                        <footer className="dash-footer">
                            Copyright &copy; Developed_by_Teja_2500031053. All rights reserved.
                        </footer>
                    </main>

                </div>
            </div>
        );
    }

    return (
        <div className="app">
            <Auth setUserData={setUserData} setIsLoggedIn={setIsLoggedIn} />
        </div>
    );
};

export default App;