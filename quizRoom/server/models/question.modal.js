import mongoose from "mongoose";

const schema = new mongoose.Schema({
  text: String,
  options: [String],
  correctOption: Number,
  timeLimit: Number,
  pointes: Number,
  quiz: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz",
  },
});

export default mongoose.model("Question", schema);
