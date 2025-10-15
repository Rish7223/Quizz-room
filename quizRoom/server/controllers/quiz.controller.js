import Quiz from "../models/quiz.modal.js";

const getAllQuizController = async (req, res) => {
  try {
    const quizzes = await Quiz.aggregate([
      {
        $lookup: {
          from: "questions",
          localField: "_id",
          foreignField: "quiz",
          as: "questions",
        },
      },
      {
        $addFields: {
          questionCount: {
            $size: "$questions",
          },
        },
      },
      {
        $project: {
          questions: 0,
        },
      },
    ]);

    if (!quizzes.length) {
      res.status(200).json({
        status: "success",
        quizzes: [],
      });
    }
    res.status(200).json({
      status: "success",
      quizzes,
    });
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

// Controller to add new quiz
const createQuizController = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;
  try {
    const quiz = new Quiz({
      title,
      description,
      createdBy: userId,
    });
    const savedQuiz = await quiz.save();
    res.status(201).json({
      message: "Quiz added successfully!",
      quiz: savedQuiz, // Send back the saved product document
    });
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

// Controller to get single quiz
const getSingleQuizController = async (req, res) => {
  const { quizId } = req.params;
  try {
    const quiz = await Quiz.findById(quizId).populate(
      "createdBy",
      "name email"
    );
    res.status(201).json({
      message: "success",
      quiz: quiz, // Send back the saved product document
    });
  } catch (err) {
    console.error("Error fetching quiz:", err);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

export { createQuizController, getAllQuizController, getSingleQuizController };
