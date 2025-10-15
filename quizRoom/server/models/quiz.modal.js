import mongoose from "mongoose";
const schema = new mongoose.Schema({
  title: String,
  description: String,
  questionCount: Number,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Quiz", schema);
