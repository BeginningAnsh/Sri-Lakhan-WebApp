import { Request, Response } from "express";
import Collection from "../models/Collection";
import Design from "../models/Design";
import Gallery from "../models/Gallery"; // Adjust model path matching your tree layout
import Announcement from "../models/Announcement";
import Inquiry from "../models/Inquiry";

/**
 * @desc    Fetch dynamic counts and system stats for the Admin Dashboard V2 KPI Strip
 * @route   GET /api/dashboard/stats
 * @access  Private/Admin
 */
export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  try {
    // Run highly-efficient concurrent MongoDB counts across core application collections
    const [
      collections,
      designs,
      gallery,
      announcements,
      inquiries,
      newInquiries
    ] = await Promise.all([
      Collection.countDocuments(),
      Design.countDocuments(),
      Gallery.countDocuments().catch(() => 0), // Graceful fallback fallback array safe verification
      Announcement.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: { $ne: "contacted" } }) // Treats both 'new' and missing status parameters correctly
    ]);

    res.status(200).json({
      success: true,
      data: {
        collections,
        designs,
        gallery,
        announcements,
        inquiries,
        newInquiries
      }
    });
  } catch (error: any) {
    console.error("Error in getDashboardStats execution controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal configuration server error while compiling dashboard statistics summary context mapping.",
      error: error.message
    });
  }
};