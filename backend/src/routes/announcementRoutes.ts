import { Router } from "express";
import {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../controllers/announcementController";
import { protect } from "../middleware/authMiddleware";

const router: Router = Router();

// Public route to retrieve all active announcements
router.get("/", getAnnouncements);

// Protected administrative routes
router.post("/", protect, createAnnouncement);
router.put("/:id", protect, updateAnnouncement);
router.delete("/:id", protect, deleteAnnouncement);

export default router;