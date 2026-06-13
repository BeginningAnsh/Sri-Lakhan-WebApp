import { Router } from "express";
import { 
  getCollections, 
  createCollection, 
  updateCollection, 
  deleteCollection 
} from "../controllers/collectionController";

const router = Router();

// Line 14: Successfully bound using structured controller callbacks
router.route("/")
  .get(getCollections)
  .post(createCollection);

router.route("/:id")
  .put(updateCollection)
  .delete(deleteCollection);

export default router;