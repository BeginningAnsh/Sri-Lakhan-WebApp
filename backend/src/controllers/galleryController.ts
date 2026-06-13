import { Request, Response } from "express";
import Gallery from "../models/Gallery";

/**
 * @desc    Get all active gallery items sorted by displayOrder ascending
 * @route   GET /api/gallery
 * @access  Public
 */
export const getGallery = async (req: Request, res: Response): Promise<void> => {
  try {
    const galleryItems = await Gallery.find({ active: true }).sort({ displayOrder: 1 });

    res.status(200).json({
      success: true,
      data: galleryItems,
    });
  } catch (error) {
    console.error("Error in getGallery controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching gallery items",
    });
  }
};

/**
 * @desc    Create a new gallery item
 * @route   POST /api/gallery
 * @access  Private/Admin
 */
export const createGallery = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, image, displayOrder, active } = req.body;

    if (!title || !image) {
      res.status(400).json({
        success: false,
        message: "Please provide both title and image fields",
      });
      return;
    }

    const newGalleryItem = new Gallery({
      title: title.trim(),
      image,
      displayOrder: displayOrder ?? 0,
      active: active ?? true,
    });

    await newGalleryItem.save();

    res.status(201).json({
      success: true,
      message: "Gallery item created successfully",
      data: newGalleryItem,
    });
  } catch (error) {
    console.error("Error in createGallery controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while creating gallery item",
    });
  }
};

/**
 * @desc    Update an existing gallery item by ID
 * @route   PUT /api/gallery/:id
 * @access  Private/Admin
 */
export const updateGallery = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, image, displayOrder, active } = req.body;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Gallery item ID is required",
      });
      return;
    }

    const updatedGalleryItem = await Gallery.findByIdAndUpdate(
      id,
      {
        ...(title && { title: title.trim() }),
        ...(image && { image }),
        ...(displayOrder !== undefined && { displayOrder }),
        ...(active !== undefined && { active }),
      },
      { new: true, runValidators: true }
    );

    if (!updatedGalleryItem) {
      res.status(404).json({
        success: false,
        message: "Gallery item not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Gallery item updated successfully",
      data: updatedGalleryItem,
    });
  } catch (error) {
    console.error("Error in updateGallery controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while updating gallery item",
    });
  }
};

/**
 * @desc    Delete a gallery item by ID
 * @route   DELETE /api/gallery/:id
 * @access  Private/Admin
 */
export const deleteGallery = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Gallery item ID is required",
      });
      return;
    }

    const deletedGalleryItem = await Gallery.findByIdAndDelete(id);

    if (!deletedGalleryItem) {
      res.status(404).json({
        success: false,
        message: "Gallery item not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Gallery item deleted successfully",
      data: deletedGalleryItem,
    });
  } catch (error) {
    console.error("Error in deleteGallery controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while deleting gallery item",
    });
  }
};