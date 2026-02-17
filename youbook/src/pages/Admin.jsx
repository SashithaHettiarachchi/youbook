import Navbar from "../components/Navbar";
import "../styles/admin.css";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Admin() {

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMoods: 0,
    highStressUsers: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("No admin token found.");
          setLoading(false);
          return;
        }

        const res = await fetch("http://localhost:5000/api/admin/stats", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch stats");
        }

        setStats(data);
        setLoading(false);

      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <>
      <Navbar />

      <div className="admin-layout">

        {/* Sidebar */}
        <div className="admin-sidebar glass">
          <h3>YouBook Admin</h3>
          <ul>
            <li>Dashboard</li>
            <li>Users</li>
            <li>Analytics</li>
            <li>Settings</li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="admin-main">

          <h2>Admin Dashboard</h2>

          {loading && <p>Loading statistics...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}

          {!loading && !error && (
            <>
              {/* Stats Cards */}
              <div className="admin-stats">

                <motion.div
                  className="admin-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h4>Total Users</h4>
                  <p>{stats.totalUsers}</p>
                </motion.div>

                <motion.div
                  className="admin-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h4>Total Moods Logged</h4>
                  <p>{stats.totalMoods}</p>
                </motion.div>

                <motion.div
                  className="admin-card stress"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h4>High Stress Users</h4>
                  <p>{stats.highStressUsers}</p>
                </motion.div>

              </div>

              {/* Graph */}
              <div className="admin-graph glass">
                <h4>Weekly Emotion Distribution</h4>

                <div className="fake-graph">
                  <div style={{ height: "60%" }}></div>
                  <div style={{ height: "30%" }}></div>
                  <div style={{ height: "80%" }}></div>
                  <div style={{ height: "50%" }}></div>
                  <div style={{ height: "70%" }}></div>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </>
  );
}

export default Admin;
