import Navbar from "../components/Navbar";
import "../styles/dashboard.css";
import EmotionCalendar from "../components/EmotionCalendar";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

function Dashboard() {
  
  const [data, setData] = useState([]);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem("moodHistory")) || [];

    const formatted = history.slice(-7).map((item, index) => ({
      day: `Day ${index + 1}`,
      mood: item.mood,
      value: item.value,
    }));

    setData(formatted);
  }, []);

  if (data.length === 0) {
    return (
      <>
        <Navbar />
        <div className="dashboard">
          <h2>Your Emotional Trends</h2>
          <p>No mood data yet. Start chatting to see insights.</p>
        </div>
      </>
    );
  }

  const average =
    Math.round(data.reduce((sum, item) => sum + item.value, 0) / data.length);

  const trend =
    data[data.length - 1].value > data[0].value ? "↑" : "↓";

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h2>Your Emotional Trends</h2>

        <div className="average-card">
          <h4>Average Mood Score: {average}%</h4>
          <span className="trend">{trend}</span>
        </div>

        <div className="graph-card">
          <div className="bars">
            {data.map((item, index) => (
              <div key={index} className="bar-wrapper">
                <div className="tooltip">
                  {item.day}: {item.value}%
                </div>

                <motion.div
                  className={`bar ${item.mood}`}
                  initial={{ height: 0 }}
                  animate={{ height: `${item.value}%` }}
                  transition={{ duration: 0.6 }}
                />

                <span className="day-label">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        <EmotionCalendar />
      </div>
    </>
  );
}

export default Dashboard;
