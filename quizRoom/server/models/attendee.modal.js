import mongoose from "mongoose";

const schema = new mongoose.Schema({
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
  },
  name: String,
  socketId: String,
  answers: [
    {
      question: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question",
      },
      answer: String,
      points: Number,
      isCorrect: Boolean,
    },
  ],
  joinedAt: Date,
});

export default mongoose.model("Attendee", schema);
