import Question from "../models/question.modal.js";

const createQuestionController = async (req, res) => {
  try {
    const { text, options, correctOption, timeLimit, pointes, quiz } = req.body;
    const question = new Question({
      text,
      options,
      correctOption,
      timeLimit,
      pointes,
      quiz,
    });
    const savedQuestion = await question.save();
    if (savedQuestion) {
      res.status(201).json({
        status: "success",
        question: savedQuestion,
      });
    }
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

// Get all Questions controller
const getAllQuestionsController = async (req, res) => {
  try {
    const quizId = req.query["quiz-id"];
    const questions = await Question.find({ quiz: quizId })
      .sort({ createdAt: -1 })
      .populate("quiz", "title description");

    res.status(200).json({
      message: "success",
      questions: questions,
    });
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

// Delete question controller
const deleteQuestionController = async (req, res) => {
  try {
    const { questionId } = req.params;
    const deleteQuestion = await Question.findByIdAndDelete(questionId);
    res.status(200).json({
      status: "successful",
      question: deleteQuestion,
      message: "Question deleted successfully",
    });
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({
      message: "Server error!",
    });
  }
};

export {
  createQuestionController,
  getAllQuestionsController,
  deleteQuestionController,
};
