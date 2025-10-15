import express from "express";
import {
  createUserController,
  getUserController,
  loginController,
} from "../controllers/user.controller.js";
import { verifyTokenMiddleware } from "../middlewares/authMiddleware.js";
const userRouter = express.Router();

/**
 * @route Sign-up User
 * This route will be used for creating a user
 *
 */
userRouter.post("/", createUserController);

/**
 * @route Get User
 * This route will be used for getting a user
 *
 */
userRouter.post("/login", loginController);

/**
 * @route Get User
 * This route will be used for getting a user
 *
 */
userRouter.get("/", verifyTokenMiddleware, getUserController);

export default userRouter;
