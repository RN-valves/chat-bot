import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  phone: {
    type: String,
    unique: true,
    required: true,
    trim: true,
  },
  step: {
    type: String,
    enum: ["language", "menu", "done"],
    default: "language",
  },
  language: {
    type: String,
    enum: ["en", "hi"],
    default: "en",
  },
  lastActivity: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Session", sessionSchema);
