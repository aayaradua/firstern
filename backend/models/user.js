// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
    minlength: 6,
  },

  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },

  educationLevel: {
    type: String,
    enum: ["undergraduate", "graduate", "bootcamp", "self-taught"],
  },

  techTrack: {
    type: String,
    enum: [
      "frontend",
      "backend",
      "fullstack",
      "data science",
      "ai / ml",
      "cybersecurity",
      "ui/ux design",
    ],
  },

  country: {
    type: String,
  },

  graduationYear: {
    type: String,
  },

  interests: {
    type: [String],
  },

  location: {
    type: String,
  },

  isVerified: {
    type: Boolean,
    default: false,
  },

  verificationToken: String,
  verificationTokenExpires: Date,

  resetPasswordToken: String,
  resetPasswordExpires: Date,

  createdAt: {
    type: Date,
    default: Date.now,
  },

  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model("User", userSchema);

export default User;    