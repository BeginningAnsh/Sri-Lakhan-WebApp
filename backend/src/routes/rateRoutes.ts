import { Router } from "express";
import { getRates, updateRates } from "../controllers/rateController";
import protect from "../middleware/authMiddleware";

const router: Router = Router();

// Public route to get the current live rates
router.get("/", getRates);

// Protected route to update live rates, restricted by authentication middleware
router.put("/", protect, updateRates);

export default router;