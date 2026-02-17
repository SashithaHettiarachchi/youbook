const mongoose = require("mongoose");

const moodSchema = new mongoose.Schema({
  mood: String,
  value: Number,
  date: {
    type: Date,
    default: Date.now
  }
});

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  moods: [moodSchema]
});

module.exports = mongoose.model("User", userSchema);
