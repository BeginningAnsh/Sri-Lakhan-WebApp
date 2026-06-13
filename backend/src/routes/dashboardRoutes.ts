import { Router } from 'express';
import { getDashboardStats } from '../controllers/dashboardController';
import { protect } from '../middleware/authMiddleware'; // Ensure you protect the stats endpoint

const router = Router();

// Because it's mounted on '/api/dashboard', this matches: GET /api/dashboard/stats
router.get('/stats', protect, getDashboardStats);

export default router;