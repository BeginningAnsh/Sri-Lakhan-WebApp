import { Request, Response } from "express";
import Inquiry from "../models/Inquiry";

/**
 * @desc    Get all customer showroom inquiries with aggregate counts
 * @route   GET /api/inquiries (or /api/inquiry)
 * @access  Private/Admin
 */
export const getInquiries = async (req: Request, res: Response): Promise<void> => {
  try {
    const rawInquiries = await Inquiry.find({}).sort({ createdAt: -1 });

    // Normalize document schemas on-the-fly to handle legacy entries safely
    const normalizedInquiries = rawInquiries.map((inquiry: any) => {
      const obj = inquiry.toObject();
      return {
        ...obj,
        status: obj.status || "new" // Schema fallback definition
      };
    });

    // Compute metrics accurately over normalized sets
    const total = normalizedInquiries.length;
    const newCount = normalizedInquiries.filter(item => item.status === "new").length;
    const contactedCount = normalizedInquiries.filter(item => item.status === "contacted").length;

    res.status(200).json({
      success: true,
      count: total,
      counts: {
        total,
        new: newCount,
        contacted: contactedCount
      },
      data: normalizedInquiries
    });
  } catch (error: any) {
    console.error("Error inside getInquiries controller pipeline:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while compiling inquiries register matrix.",
      error: error.message
    });
  }
};

/**
 * @desc    Update inquiry operational review milestone status parameters
 * @route   PUT /api/inquiries/:id/status
 * @access  Private/Admin
 */
export const updateInquiryStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !["new", "contacted"].includes(status)) {
      res.status(400).json({
        success: false,
        message: "Please pass a verified target validation status value ('new' or 'contacted')."
      });
      return;
    }

    const updatedInquiry = await Inquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedInquiry) {
      res.status(404).json({
        success: false,
        message: "Inquiry item instance reference could not be found."
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: {
        ...updatedInquiry.toObject(),
        status: updatedInquiry.status || "new"
      }
    });
  } catch (error: any) {
    console.error("Error inside updateInquiryStatus backend method loop:", error);
    res.status(500).json({
      success: false,
      message: "Server exception dropped during status persistence mapping.",
      error: error.message
    });
  }
};