import Navbar from "../components/Navbar";
import "../styles/chat.css";
import "../styles/theme.css";
import { FiMic, FiCamera, FiSend } from "react-icons/fi";
import { motion } from "framer-motion";
import { useState } from "react";
import VoiceModal from "../components/VoiceModal";
import ImageModal from "../components/ImageModal";

function Chat() {

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi 👋 I’m here to listen. How are you feeling today?",
      mood: "neutral",
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [showVoice, setShowVoice] = useState(false);
  const [showImage, setShowImage] = useState(false);

  // 🔎 Detect Mood from text
  const detectMood = (text) => {
    const lower = text.toLowerCase();

    if (lower.includes("angry") || lower.includes("mad")) return "angry";
    if (lower.includes("fear") || lower.includes("scared")) return "fear";
    if (lower.includes("sad") || lower.includes("tired")) return "sad";
    if (lower.includes("happy") || lower.includes("great")) return "happy";

    return "neutral";
  };

  // 📊 Emotion → Percentage Mapping
  const getMoodValue = (mood) => {
    switch (mood) {
      case "angry":
        return 30;
      case "fear":
        return 40;
      case "sad":
        return 35;
      case "happy":
        return 85;
      case "neutral":
      default:
        return 60;
    }
  };

  // 💾 Save Mood History
  const saveMood = (mood) => {
    const history = JSON.parse(localStorage.getItem("moodHistory")) || [];

    const newEntry = {
      mood,
      value: getMoodValue(mood),
      date: new Date().toISOString(),
    };

    localStorage.setItem("moodHistory", JSON.stringify([...history, newEntry]));
  };

  // 🤖 Bot Reply System
  const addBotReply = (mood) => {
    setIsTyping(true);

    const responses = {
      angry: "😡 I can sense the anger. Let’s pause and breathe slowly together.",
      fear: "😨 It’s okay to feel afraid. You’re safe here.",
      happy: "😄 That’s wonderful energy! Keep shining.",
      sad: "😢 I’m here with you. You don’t have to carry it alone.",
      neutral: "😐 Let’s stay grounded in this moment.",
    };

    setTimeout(() => {
      setIsTyping(false);

      const botMessage = {
        sender: "bot",
        mood,
        text: responses[mood] || responses.neutral,
      };

      setMessages((prev) => [...prev, botMessage]);
      saveMood(mood);
    }, 1200);
  };

  // 💬 Text Send
  const handleSend = () => {
    if (!input.trim()) return;

    const mood = detectMood(input);

    const userMessage = {
      sender: "user",
      text: input,
      mood,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    addBotReply(mood);
  };

  // 🎤 Voice Modal Save
  const handleVoiceSave = (mood) => {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: "🎤 Voice message sent", mood },
    ]);

    addBotReply(mood);
  };

  // 🖼 Image Modal Save
  const handleImageSave = (mood) => {
    setMessages((prev) => [
      ...prev,
      { sender: "user",
        text: `🖼 Image shared (Detected: ${mood.toUpperCase()})`,
        mood },
    ]);

    addBotReply(mood);
  };

  return (
    <>
      <Navbar />

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              className={`message ${msg.sender} ${msg.mood}`}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {msg.text}
            </motion.div>
          ))}

          {isTyping && (
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="chat-input-bar glass">
          <button
            className="icon-btn"
            onClick={() => setShowImage(true)}
          >
            <FiCamera />
          </button>

          <button
            className="icon-btn"
            onClick={() => setShowVoice(true)}
          >
            <FiMic />
          </button>

          <input
            placeholder="Type how you feel..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button className="send-btn" onClick={handleSend}>
            <FiSend />
          </button>
        </div>
      </div>

      {/* Voice Modal */}
      {showVoice && (
        <VoiceModal
          onClose={() => setShowVoice(false)}
          onSave={handleVoiceSave}
        />
      )}

      {/* Image Modal */}
      {showImage && (
        <ImageModal
          onClose={() => setShowImage(false)}
          onSave={handleImageSave}
        />
      )}
    </>
  );
}

export default Chat;
