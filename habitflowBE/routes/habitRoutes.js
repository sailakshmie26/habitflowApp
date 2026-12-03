import express from "express";
import {
  getHabits,
  createHabit,
  updateHabit,
  deleteHabit,
  toggleHabitLog,
  getHabitStats,
} from "../controllers/habitController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getHabits);
router.post("/", createHabit);
router.get("/stats", getHabitStats);
router.put("/:id", updateHabit);
router.delete("/:id", deleteHabit);
router.patch("/:id/toggle", toggleHabitLog);

export default router;
