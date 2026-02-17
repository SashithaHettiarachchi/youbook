import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/modal.css";

function VoiceModal({ onClose, onSave }) {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");

  const handleRecord = () => {
    setRecording(true);

    setTimeout(() => {
      setRecording(false);
      setTranscript("I feel stressed and tired today");
    }, 2000);
  };

  const detectMood = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes("stress") || lower.includes("tired")) return "stress";
    if (lower.includes("happy")) return "positive";
    return "calm";
  };

  const handleSubmit = () => {
    const mood = detectMood(transcript);
    onSave(mood);
    onClose();
  };

  return (
    <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="modal-card" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
        <h3>Voice Reflection</h3>

        <div className={`mic-circle ${recording ? "recording" : ""}`} onClick={handleRecord}>
          🎤
        </div>

        {transcript && (
          <div className="transcript-box">
            {transcript}
          </div>
        )}

        <div className="modal-footer">
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={handleSubmit} disabled={!transcript}>
            Save
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default VoiceModal;
