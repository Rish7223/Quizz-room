import express from "express";
import { verifyTokenMiddleware } from "../middlewares/authMiddleware.js";
import {
  createQuestionController,
  deleteQuestionController,
  getAllQuestionsController,
} from "../controllers/question.controller.js";
const questionRouter = express.Router();

/**
 * @route create question for quiz
 */
questionRouter.post("/", verifyTokenMiddleware, createQuestionController);

/**
 * @route Get all questions as per quiz id
 */
questionRouter.get("/", verifyTokenMiddleware, getAllQuestionsController);

/**
 * @route Delete one question
 */

questionRouter.delete(
  "/:questionId",
  verifyTokenMiddleware,
  deleteQuestionController
);

export default questionRouter;
