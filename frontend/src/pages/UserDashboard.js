import { useEffect, useState } from "react";
import api from "../services/api";
import "./UserDashboard.css";

function UserDashboard() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    api.get("/resources").then(res => setResources(res.data));
  }, []);

  const requestResource = (id) => {
    api.post("/allocations", { resource: id })
      .then(() => alert("Resource requested"))
      .catch(err => alert(err.response?.data?.message));
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="page">
      <div className="card">
        <h2>User Dashboard</h2>
        <p className="subtitle">Available Resources</p>

        <div className="resource-container">
          {resources.map(r => (
            <div className="resource-row" key={r._id}>
              <span className="resource-name">{r.name}</span>

              {r.allocated ? (
                <span className="allocated">Allocated</span>
              ) : (
                <button
                  className="request-btn"
                  onClick={() => requestResource(r._id)}
                >
                  Request
                </button>
              )}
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

export default UserDashboard;
