import { Router } from "express";
import {
  getGallery,
  createGallery,
  updateGallery,
  deleteGallery,
} from "../controllers/galleryController";
import { protect } from "../middleware/authMiddleware";

const router: Router = Router();

// Public route to fetch active gallery items
router.get("/", getGallery);

// Protected administrative routes
router.post("/", protect, createGallery);
router.put("/:id", protect, updateGallery);
router.delete("/:id", protect, deleteGallery);

export default router;