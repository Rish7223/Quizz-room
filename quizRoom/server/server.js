import cookieParser from "cookie-parser";
import "dotenv/config";
import express from "express";
import http from "http";
import cors from "cors";
import connectDB from "./configs/db.config.js";
import questionRouter from "./routes/question.routes.js";
import quizRouter from "./routes/quiz.routes.js";
import roomRouter from "./routes/room.routes.js";
import userRouter from "./routes/user.routes.js";
import connectSocket from "./configs/socket.config.js";
import attendeeRouter from "./routes/attendee.routes.js";

const app = express();
const httpServer = http.createServer(app);

app.use(
  cors({
    origin: "http://localhost:5173", // Your frontend port
    credentials: true,
  })
);
connectSocket(httpServer);

// DB Connection
connectDB();

app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/quiz", quizRouter);
app.use("/user", userRouter);
app.use("/question", questionRouter);
app.use("/room", roomRouter);
app.use("/attendee", attendeeRouter);

// server started
const port = process.env.PORT || 3000;
httpServer.listen(port, () => {
  console.log(`Server started at ${port}`);
});
