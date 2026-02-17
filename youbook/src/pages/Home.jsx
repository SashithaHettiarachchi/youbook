import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import LifeSignal from "../components/LifeSignal";
import "../styles/home.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  return (
    <>
      <Navbar />

      <div className="home-content">

        {/* 👋 Personalized Greeting */}
        <div className="greeting">
          <h2>{greeting}, Sashitha 👋</h2>
          <p>Let’s take a mindful pause today.</p>
        </div>

        {/* 🔁 Resume Section */}
        <div className="resume-card">
          <div>
            <h4>Resume your last session</h4>
            <p>Last chat: 2 hours ago</p>
          </div>
          <button onClick={() => navigate("/chat")}>
            Continue
          </button>
        </div>

        {/* 😊 Mood Quick Select */}
        <div className="mood-select">
          <p>How are you feeling right now?</p>
          <div className="mood-options">
            <span>😊 Calm</span>
            <span>😔 Sad</span>
            <span>😰 Stressed</span>
            <span>😄 Happy</span>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="cards">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card
              icon="💬"
              title="Talk with AI"
              description="Share your thoughts and feelings safely"
              mood="calm"
              onClick={() => navigate("/chat")}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card
              icon="🎵"
              title="Music Therapy"
              description="Get calming music based on your mood"
              mood="positive"
              onClick={() => alert("Coming soon")}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card
              icon="📊"
              title="Mood History"
              description="View your emotional trends"
              mood="stress"
              onClick={() => navigate("/dashboard")}
            />
          </motion.div>
        </div>

      </div>

      {/* 🌤 Floating Life Signal Banner */}
      <LifeSignal />
    </>
  );
}

export default Home;
