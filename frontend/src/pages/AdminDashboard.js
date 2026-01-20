import { useEffect, useState } from "react";
import api from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [name, setName] = useState("");
  const [resources, setResources] = useState([]);

  useEffect(() => {
    api.get("/resources").then(res => setResources(res.data));
  }, []);

  const addResource = () => {
    if (!name.trim()) return;
    api.post("/resources", { name }).then(res => {
      setResources([...resources, res.data]);
      setName("");
    });
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Admin Dashboard</h2>

        <input
          className="resource-input"
          placeholder="Enter resource name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <button className="add-btn" onClick={addResource}>
          Add Resource
        </button>

        <h3 className="section-title">Resources</h3>

        <div className="resource-container">
          {resources
            .filter(r => r.name && r.name.trim() !== "")
            .map(r => (
              <div className="resource-item" key={r._id}>
                <span className="resource-name">{r.name}</span>
                <span className={r.allocated ? "allocated" : "available"}>
                  {r.allocated ? "Allocated" : "Available"}
                </span>
              </div>
            ))}
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;
