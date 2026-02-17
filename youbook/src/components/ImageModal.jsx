import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/modal.css";

function ImageModal({ onClose, onSave }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleSubmit = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("http://localhost:5000/api/emotion/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.emotion) {
        onSave(data.emotion); // 👈 send predicted emotion to Chat.jsx
      } else {
        onSave("neutral");
      }

      onClose();
    } catch (err) {
      console.error(err);
      onSave("neutral");
      onClose();
    }

    setLoading(false);
  };

  return (
    <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="modal-card" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
        <h3>Upload an Image</h3>

        <input type="file" onChange={handleUpload} />

        {preview && <img src={preview} alt="preview" className="image-preview" />}

        <div className="modal-footer">
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={handleSubmit} disabled={!file || loading}>
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default ImageModal;
