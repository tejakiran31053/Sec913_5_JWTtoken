import { useState, useEffect } from "react";
import { callApi } from "../lib.js";

const BASE = "http://127.0.0.1:8000/authservice";

export default function UserManager() {
    const [allUsers, setAllUsers] = useState([]);
    const [loading,  setLoading]  = useState(false);

    useEffect(() => { fetchAllUsers(); }, []);

    function fetchAllUsers() {
        setLoading(true);
        const jwt = sessionStorage.getItem("jwt");
        callApi("GET", BASE + "/listusers", null, null, (res) => {
            setLoading(false);
            if (res.code === 200 && Array.isArray(res.users))
                setAllUsers(res.users);
            else if (Array.isArray(res))
                setAllUsers(res);
        }, jwt);
    }

    return (
        <div className="roles-page">
            <div className="rm-section-header">User Manager</div>
            <div className="roles-section">
                <button className="roles-btn" onClick={fetchAllUsers} style={{marginBottom:"1rem"}}>
                    {loading ? "Loading..." : "🔄 Refresh"}
                </button>
                <div className="roles-table-wrapper">
                    <table className="roles-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>ID</th>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Role</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {allUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="7" style={{textAlign:"center", opacity:0.5}}>
                                        {loading ? "Loading..." : "No users found"}
                                    </td>
                                </tr>
                            ) : (
                                allUsers.map((u, i) => (
                                    <tr key={u.id ?? i}>
                                        <td>{i + 1}</td>
                                        <td>{u.id}</td>
                                        <td>{u.fullname}</td>
                                        <td>{u.email}</td>
                                        <td>{u.phone || "—"}</td>
                                        <td>{u.role}</td>
                                        <td>{u.status === 1 ? "✅ Active" : "❌ Inactive"}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
