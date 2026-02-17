const User = require("../models/User");

exports.saveMood = async (req, res) => {
  try {
    const { mood, value } = req.body;
    const userId = req.user.id; // from token

    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ message: "User not found" });

    user.moods.push({
      mood,
      value,
      date: new Date()
    });

    await user.save();

    res.json({ message: "Mood saved successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
