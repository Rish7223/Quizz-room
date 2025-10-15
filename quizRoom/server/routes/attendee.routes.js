import express from "express";
import { verifyTokenMiddleware } from "../middlewares/authMiddleware.js";
import {
  createAttendeeController,
  getAllRoomAttendeeController,
  getSingleAttendeeController,
  updateAttendeeController,
} from "../controllers/attendee.controller.js";
const attendeeRouter = express.Router();

/**
 * @route Get all attendee on the room-id
 */
attendeeRouter.get("/", verifyTokenMiddleware, getAllRoomAttendeeController);

/**
 * @route Get all attendee on the room-id
 */
attendeeRouter.get(
  "/:attendeeId",
  verifyTokenMiddleware,
  getSingleAttendeeController
);

/**
 * @route create attendee
 */
attendeeRouter.post("/", verifyTokenMiddleware, createAttendeeController);

/**
 * @route update attendee
 */
attendeeRouter.patch(
  "/:attendeeId",
  verifyTokenMiddleware,
  updateAttendeeController
);

export default attendeeRouter;
