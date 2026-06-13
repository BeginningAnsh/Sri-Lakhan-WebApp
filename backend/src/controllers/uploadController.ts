import { Request, Response } from 'express';

/**
 * Handle single image upload to Cloudinary via Multer
 */
export const uploadImageController = async (req: Request, res: Response): Promise<void> => {
  try {
    // Multer-storage-cloudinary appends the uploaded file data to req.file
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: 'No image file provided or invalid file format.',
      });
      return;
    }

    // In multer-storage-cloudinary, the secure Cloudinary asset URL is available in file.path
    res.status(200).json({
    success: true,
    data: {
      url: req.file.path, // The secure URL of the uploaded image on Cloudinary
    },
  });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'An error occurred during the image upload process.',
      error: error.message || error,
    });
  }
};