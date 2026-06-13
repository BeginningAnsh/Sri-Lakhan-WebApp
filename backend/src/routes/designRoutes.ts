import { Router } from "express";
import {
  getDesigns,
  getFeaturedDesigns,
  getDesignBySlug,
  createDesign,
  updateDesign,
  deleteDesign,
} from "../controllers/designController";
import protect from "../middleware/authMiddleware";

const router: Router = Router();

router.get("/", getDesigns); 
router.get("/featured", getFeaturedDesigns);
router.get("/:slug", getDesignBySlug); 

router.post("/", protect, createDesign); 
router.put("/:id", protect, updateDesign); 
router.delete("/:id", protect, deleteDesign); 

export default router; 