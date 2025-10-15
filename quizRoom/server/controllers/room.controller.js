import Quiz from "../models/quiz.modal.js";
import Room from "../models/room.modal.js";
import { generateNumericCode } from "../utilities/nanoId.js";

const getSingleRoomDetailsController = async (req, res) => {
  try {
    const { roomId } = req.params;
    const roomDetails = await Room.findById(roomId)
      .populate("host", "name email")
      .populate("quiz", "title description");

    if (!roomDetails) {
      res.status(404).json({
        status: "success",
        message: "No room details found!",
      });
    }
    res.status(200).json({
      status: "success",
      room: roomDetails,
    });
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

const updateRoomController = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { status } = req.body;
    console.log(status);
    const currentQuiz = await Room.findByIdAndUpdate(
      roomId,
      {
        status,
      },
      {
        new: true,
      }
    );
    res.status(201).json({
      status: "success",
      room: currentQuiz,
    });
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

// Controller that will
const createRoomController = async (req, res) => {
  try {
    const { quizId } = req.body;
    const currentQuiz = await Quiz.findById(quizId);
    const newRoom = new Room({
      host: currentQuiz.createdBy,
      quiz: currentQuiz.id,
      roomCode: generateNumericCode(),
    });

    const savedRoom = await newRoom.save();
    const roomObject = await Room.findById(savedRoom.id)
      .populate("quiz", "title description")
      .populate("host", "name email");
    if (!savedRoom) {
      res.status(500).json({
        message: "Error while creating room",
      });
    }
    res.status(201).json({
      status: "success",
      room: roomObject,
    });
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

export {
  createRoomController,
  getSingleRoomDetailsController,
  updateRoomController,
};
