const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { spawn } = require("child_process");
const fs = require("fs");

// Upload destination
const upload = multer({ dest: "uploads/" });

router.post("/predict", upload.single("image"), (req, res) => {
  try {

    // 🔴 Check image exists
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const imagePath = req.file.path;

    // ⚠️ Change ai → ml if your folder name is ml
    const pythonScript = path.join(__dirname, "../ml/predict.py");

    const pythonProcess = spawn("python", [pythonScript, imagePath]);

    let result = "";
    let errorOutput = "";

    pythonProcess.stdout.on("data", (data) => {
      result += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on("close", (code) => {

      // Delete uploaded file after prediction
      fs.unlink(imagePath, () => {});

      if (errorOutput) {
        console.error("Python Error:", errorOutput);
        return res.status(500).json({ error: "Python prediction failed" });
      }

      if (!result.trim()) {
        return res.status(500).json({ error: "No emotion detected" });
      }

      res.json({ emotion: result.trim() });
    });

  } catch (err) {
    console.error("Server Error:", err);
    res.status(500).json({ error: "Prediction failed" });
  }
});

module.exports = router;
