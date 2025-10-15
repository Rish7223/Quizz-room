import express from "express";
import {
  createQuizController,
  getAllQuizController,
  getSingleQuizController,
} from "../controllers/quiz.controller.js";
import { verifyTokenMiddleware } from "../middlewares/authMiddleware.js";
const router = express.Router();

/**
 * @route Get All Quiz
 * Where host can view all its quizzes
 */
router.get("", verifyTokenMiddleware, getAllQuizController);

/**
 * @route Create Quiz
 * Where host can crate quiz and add questions to it.
 */
router.post("", verifyTokenMiddleware, createQuizController);

/**
 * @route Get single quiz
 * Where host can view it's single quiz
 */
router.get("/:quizId", verifyTokenMiddleware, getSingleQuizController);
export default router;
