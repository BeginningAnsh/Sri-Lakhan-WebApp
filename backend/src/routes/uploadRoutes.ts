import { Router } from 'express';
import upload from '../middleware/uploadMiddleware';
import { uploadImageController } from '../controllers/uploadController'; // Assuming controller name based on standard patterns
import authMiddleware from '../middleware/authMiddleware';

const router = Router();

// POST / - Protected single file upload route
router.post(
  '/',
  authMiddleware,
  upload.single('image'),
  uploadImageController
);

export default router;