import { Server } from "socket.io";
import Room from "../models/room.modal.js";
import Attendee from "../models/attendee.modal.js";
import Question from "../models/question.modal.js";

const connectSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true,
    },
  });

  // First socket connection
  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    // When any attendee disconnect this lister runs and remove the attendee from db
    socket.on("disconnect", async () => {
      try {
        const attendee = await Attendee.findOne({
          socketId: socket.id,
        }).populate("room");
        if (attendee && attendee.room.status === "waiting") {
          await attendee.deleteOne();
          const allAttendees = await Attendee.find();
          console.log("Client disconnect and removed from db", attendee);
          io.to(attendee.room.roomCode).emit("attendee-list", allAttendees);
        }
        console.log("Client disconnect", socket.id);
      } catch (err) {
        console.log(err);
      }
    });

    // This listener is for host connect
    socket.on("host-join-room", ({ roomCode }) => {
      socket.join(roomCode);
      console.log(`Host joined room ${roomCode}`);
    });

    // This is listener is when attendee joins and we will save it in our db
    socket.on("join-room", async (data) => {
      try {
        const { roomDetails } = data;
        socket.join(roomDetails.roomCode);
        const allAttendees = await Attendee.find({
          room: roomDetails._id,
        });
        console.log(allAttendees);
        io.to(roomDetails.roomCode).emit("attendee-list", allAttendees);
      } catch (err) {
        console.log(err);
      }
    });

    // This listener is when host start the meeting
    socket.on("host-start-game", async (data) => {
      try {
        const { roomId } = data;
        const currentRoom = await Room.findById(roomId);
        io.to(currentRoom?.roomCode).emit("game-started", { roomId });
      } catch (err) {
        console.log(err);
      }
    });

    // This listener is help to change the question
    socket.on("change-question", async (data) => {
      try {
        const { questionId, roomCode } = data;
        const questionDetails = await Question.findById(questionId);
        if (!questionDetails) {
          console.log("no question Available");
        }
        io.to(roomCode).emit("question-change", { questionDetails });
      } catch (error) {
        console.log(error);
      }
    });

    // This listener is to when
    socket.on("refresh-answers", (data) => {
      try {
        io.to(data.roomCode).emit("answers-refreshed");
      } catch (error) {
        console.log(error);
      }
    });
  });
};

export default connectSocket;
