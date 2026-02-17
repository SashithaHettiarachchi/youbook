import Navbar from "../components/Navbar";
import "../styles/profile.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

function Profile() {
  const navigate = useNavigate();
  const [showEdit, setShowEdit] = useState(false);
  const [name, setName] = useState("Sashitha");

  const moodStats = {
    calm: 45,
    stress: 25,
    positive: 30,
  };

  const streak = 5;

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      <Navbar />

      <div className="profile">
        <div className="profile-layout">

          {/* LEFT PANEL */}
          <motion.div
            className="profile-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="avatar">😊</div>
            <h2>{name}</h2>
            <p className="email">user@youb00k.com</p>

            <button
              className="edit-btn"
              onClick={() => setShowEdit(true)}
            >
              Edit Profile
            </button>

            <div className="streak">
              🔥 {streak} Day Check-in Streak
            </div>
          </motion.div>

          {/* RIGHT PANEL */}
          <motion.div
            className="profile-right"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >

            {/* Mood Distribution */}
            <div className="section">
              <h4>Your Emotional Pattern</h4>

              {Object.entries(moodStats).map(([key, value]) => (
                <div key={key} className="dist-item">
                  <span>{key}</span>
                  <div className="progress-bar">
                    <div
                      className={`progress ${key}`}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                  <span>{value}%</span>
                </div>
              ))}
            </div>

            {/* AI Insight */}
            <div className="section insight-box">
              <h4>AI Insight</h4>
              <p>
                You tend to feel slightly stressed mid-week.
                Try taking a 5-minute mindful break on Wednesdays.
              </p>
            </div>

            {/* Timeline */}
            <div className="section timeline">
              <h4>Recent Activity</h4>
              <ul>
                <li>😊 Logged Calm mood today</li>
                <li>💬 Chat session yesterday</li>
                <li>🎵 Used Music Therapy 2 days ago</li>
              </ul>
            </div>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Log Out
            </button>

          </motion.div>

        </div>
      </div>

      {/* EDIT MODAL */}
      {showEdit && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="modal"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            <h3>Edit Profile</h3>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <div className="modal-buttons">
              <button onClick={() => setShowEdit(false)}>
                Save
              </button>
              <button onClick={() => setShowEdit(false)}>
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}

export default Profile;
