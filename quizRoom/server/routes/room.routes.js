import express from "express";
import { verifyTokenMiddleware } from "../middlewares/authMiddleware.js";
import {
  createRoomController,
  getSingleRoomDetailsController,
  updateRoomController,
} from "../controllers/room.controller.js";
const roomRouter = express.Router();

/**
 * @routes Get room by id
 */

roomRouter.get(
  "/:roomId",
  verifyTokenMiddleware,
  getSingleRoomDetailsController
);

/**
 * @routes update room
 */

roomRouter.patch("/:roomId", verifyTokenMiddleware, updateRoomController);

/**
 * @routes create room
 */
roomRouter.post("/", verifyTokenMiddleware, createRoomController);

export default roomRouter;
