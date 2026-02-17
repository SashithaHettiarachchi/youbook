const express = require("express");
const router = express.Router();
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/stats", authMiddleware, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const users = await User.find();

    let totalMoods = 0;
    let highStressUsers = 0;

    users.forEach(user => {
      totalMoods += user.moods.length;

      const stressCount = user.moods.filter(
        mood => mood.mood === "stress"
      ).length;

      if (stressCount >= 3) highStressUsers++;
    });

    res.json({
      totalUsers,
      totalMoods,
      highStressUsers
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
