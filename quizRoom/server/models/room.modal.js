import mongoose from "mongoose";

const schema = new mongoose.Schema({
  host: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  quiz: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz",
  },
  roomCode: String,
  status: {
    type: String,
    enum: ["waiting", "started", "ended"],
    default: "waiting",
  },
  currentQuestionIndex: {
    type: Number,
    default: 0,
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Room", schema);
