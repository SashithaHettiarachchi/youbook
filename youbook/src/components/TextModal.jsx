import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../styles/modal.css";

function TextModal({ onClose }) {
  const [text, setText] = useState("");
  const [mood, setMood] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const lower = text.toLowerCase();

    if (lower.includes("stress") || lower.includes("tired"))
      setMood("stress");
    else if (lower.includes("happy") || lower.includes("excited"))
      setMood("positive");
    else if (lower.includes("sad") || lower.includes("down"))
      setMood("sad");
    else if (text.length > 5)
      setMood("calm");
    else
      setMood(null);
  }, [text]);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const moodEmoji = {
    stress: "😰",
    positive: "😄",
    sad: "😔",
    calm: "😊",
  };

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className={`modal-card ${mood}`}
        initial={{ scale: 0.85 }}
        animate={{ scale: 1 }}
      >
        <h3>Share what’s on your mind</h3>
        <p className="helper">
          Take your time. There’s no rush here.
        </p>

        <textarea
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your thoughts..."
          maxLength={300}
        />

        {/* Live Mood Preview */}
        {mood && !submitted && (
          <div className="live-mood">
            Mood detected: {moodEmoji[mood]} {mood}
          </div>
        )}

        <div className="modal-footer">
          <span>{text.length}/300</span>
          <div>
            <button onClick={onClose}>Cancel</button>
            <button
              className="primary"
              onClick={handleSubmit}
              disabled={!text}
            >
              Reflect
            </button>
          </div>
        </div>

        {/* AI Response */}
        {submitted && (
          <motion.div
            className="ai-response"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p>
              {mood === "stress" &&
                "It sounds like today felt heavy. Try slowing your breathing for a moment."}
              {mood === "positive" &&
                "That’s beautiful energy. Hold onto that feeling."}
              {mood === "sad" &&
                "It’s okay to feel this way. You don’t have to rush out of it."}
              {mood === "calm" &&
                "There’s a quiet strength in steadiness."}
            </p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default TextModal;
