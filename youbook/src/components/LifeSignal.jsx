import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "../styles/lifeSignal.css";

const signals = [
  "Today doesn’t need to be perfect. Just real.",
  "You are allowed to grow at your own pace.",
  "Pause. Breathe. You are not behind in life.",
  "Whatever happened today, you survived it.",
  "Consistency beats intensity.",
  "Even slow progress is still progress.",
  "You don’t have to carry everything alone.",
  "Some days are quiet victories.",
  "Your mind deserves kindness too.",
];

function LifeSignal() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const dayIndex = new Date().getDate() % signals.length;
    setMessage(signals[dayIndex]);
  }, []);

  return (
    <motion.div
      className="life-signal-floating"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="life-signal-inner"
        animate={{ scale: [1, 1.02, 1] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <span className="signal-label">
          🌤 Today’s Life Signal
        </span>
        <p>{message}</p>
      </motion.div>
    </motion.div>
  );
}

export default LifeSignal;
