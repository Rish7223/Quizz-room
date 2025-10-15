import Attendee from "../models/attendee.modal.js";
import Room from "../models/room.modal.js";
import Question from "../models/question.modal.js";

const getAllRoomAttendeeController = async (req, res) => {
  try {
    const roomId = req.query["room-id"];
    const allRoomAttendee = await Attendee.find({
      room: roomId,
    }).populate("room");
    if (!allRoomAttendee || !allRoomAttendee.length) {
      res.status(200).json({
        message: "No attendee present right now!",
      });
    }
    res.status(200).json({
      message: "success",
      attendee: allRoomAttendee,
    });
  } catch (error) {
    console.error("Server error:", error.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

const getSingleAttendeeController = async (req, res) => {
  try {
    const { attendeeId } = req.params;
    const attendee = await Attendee.findById(attendeeId).populate("room");
    if (!attendee) {
      res.status(200).json({
        message: "Attendee not available!!",
      });
    }
    res.status(200).json({
      message: "success",
      attendee: attendee,
    });
  } catch (error) {
    console.error("Server error:", error.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

const updateAttendeeController = async (req, res) => {
  try {
    const { attendeeId } = req.params;
    const { questionId, answerOption, points } = req.body;
    const quiz = await Question.findById(questionId);
    const attendee = await Attendee.findByIdAndUpdate(
      attendeeId,
      {
        $push: {
          answers: {
            question: questionId,
            answer: answerOption,
            points,
            isCorrect: quiz.correctOption === answerOption,
          },
        },
      },
      {
        new: true,
      }
    );

    if (!attendee) {
      res.status(200).json({
        message: "Attendee not available!!",
      });
    }

    res.status(200).json({ status: "success", attendee });
  } catch (error) {
    console.error("Server error:", error.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

// Controller that handles create attendee
const createAttendeeController = async (req, res) => {
  try {
    const { roomCode, playerName, socketId } = req.body;

    const room = await Room.findOne({
      status: "waiting",
      roomCode,
    });
    const attendee = new Attendee({
      room: room.id,
      name: playerName,
      socketId,
    });
    const savedAttendee = await attendee.save();
    const populatedAttendee = await Attendee.findById(
      savedAttendee.id
    ).populate("room");
    if (!savedAttendee) {
      res.status(200).json({
        message: "Attendee not saved",
      });
    }
    res.status(200).json({
      success: "success",
      attendee: populatedAttendee,
    });
  } catch (error) {
    console.error("Server error:", error.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

export {
  getAllRoomAttendeeController,
  createAttendeeController,
  getSingleAttendeeController,
  updateAttendeeController,
};
