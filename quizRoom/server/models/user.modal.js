import mongoose from "mongoose";

const schema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("User", schema);
