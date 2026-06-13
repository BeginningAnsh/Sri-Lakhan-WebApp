import { Request, Response } from "express";
import Announcement from "../models/Announcement";

// @desc    Get all active announcements sorted by priority
// @route   GET /announcements
// @access  Public
export const getAnnouncements = async (req: Request, res: Response): Promise<void> => {
  try {
    const announcements = await Announcement.find({ active: true })
      .sort({ displayOrder: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: announcements.length,
      data: announcements,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Server Error fetching announcements",
      error: error.message,
    });
  }
};

/**
 * @desc    Create a new announcement
 * @route   POST /api/announcements
 * @access  Private/Admin
 */
export const createAnnouncement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, message, image, displayOrder, active } = req.body;

    // Strict parameter evaluation matching database constraints
    if (!title || !message || !image) {
      res.status(400).json({
        success: false,
        message: "Please provide all required fields: title, message, and image banner asset path.",
      });
      return;
    }

    const newAnnouncement = new Announcement({
      title: title.trim(),
      message: message.trim(),
      image: image.trim(),
      displayOrder: Number(displayOrder) || 0,
      active: active ?? true,
    });

    await newAnnouncement.save();

    res.status(201).json({
      success: true,
      data: newAnnouncement,
    });
  } catch (error: any) {
    console.error("Error in createAnnouncement controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while creating announcement",
      error: error.message,
    });
  }
};

/**
 * @desc    Update an announcement by ID
 * @route   PUT /api/announcements/:id
 * @access  Private/Admin
 */
export const updateAnnouncement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, message, image, displayOrder, active } = req.body;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Announcement ID is required",
      });
      return;
    }

    const updatedAnnouncement = await Announcement.findByIdAndUpdate(
      id,
      {
        ...(title && { title: title.trim() }),
        ...(message && { message: message.trim() }),
        ...(image && { image: image.trim() }),
        ...(displayOrder !== undefined && { displayOrder: Number(displayOrder) || 0 }),
        ...(active !== undefined && { active }),
      },
      { new: true, runValidators: true }
    );

    if (!updatedAnnouncement) {
      res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: updatedAnnouncement,
    });
  } catch (error: any) {
    console.error("Error in updateAnnouncement controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while updating announcement",
      error: error.message,
    });
  }
};

/**
 * @desc    Delete an announcement by ID
 * @route   DELETE /api/announcements/:id
 * @access  Private/Admin
 */
export const deleteAnnouncement = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Announcement ID is required",
      });
      return;
    }

    const deletedAnnouncement = await Announcement.findByIdAndDelete(id);

    if (!deletedAnnouncement) {
      res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: deletedAnnouncement,
    });
  } catch (error: any) {
    console.error("Error in deleteAnnouncement controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while deleting announcement",
      error: error.message,
    });
  }
};