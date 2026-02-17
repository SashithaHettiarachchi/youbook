const express = require("express");
const router = express.Router();
const { saveMood } = require("../controllers/moodController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, saveMood);

module.exports = router;
