import { Request, Response } from "express";
import Design from "../models/Design";

/**
 * @desc    Get all active designs (with populated collectionId data)
 * @route   GET /api/designs
 * @access  Public
 */
export const getDesigns = async (req: Request, res: Response): Promise<void> => {
  try {
    const designs = await Design.find({ active: true }).populate("collectionId");

    res.status(200).json({
      success: true,
      data: designs,
    });
  } catch (error) {
    console.error("Error in getDesigns controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching designs",
    });
  }
};

/**
 * @desc    Get featured and active designs (with populated collectionId data)
 * @route   GET /api/designs/featured
 * @access  Public
 */
export const getFeaturedDesigns = async (req: Request, res: Response): Promise<void> => {
  try {
    const featuredDesigns = await Design.find({ featured: true, active: true }).populate("collectionId");

    res.status(200).json({
      success: true,
      data: featuredDesigns,
    });
  } catch (error) {
    console.error("Error in getFeaturedDesigns controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching featured designs",
    });
  }
};

/**
 * @desc    Get a single design by its slug (with populated collectionId data)
 * @route   GET /api/designs/slug/:slug
 * @access  Public
 */
export const getDesignBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;

    if (!slug) {
      res.status(400).json({
        success: false,
        message: "Design slug is required",
      });
      return;
    }

    const design = await Design.findOne({ slug: slug.toLowerCase().trim() }).populate("collectionId");

    if (!design) {
      res.status(404).json({
        success: false,
        message: "Design not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: design,
    });
  } catch (error) {
    console.error("Error in getDesignBySlug controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while fetching the design",
    });
  }
};

/**
 * @desc    Create a new design
 * @route   POST /api/designs
 * @access  Private/Admin
 */
export const createDesign = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, slug, collectionId, images, weight, purity, featured, active } = req.body;

    if (!name || !slug || !collectionId || !images || weight === undefined || !purity) {
      res.status(400).json({
        success: false,
        message: "Please provide all required fields: name, slug, collectionId, images, weight, and purity",
      });
      return;
    }

    const formattedSlug = slug.toLowerCase().trim();
    const existingDesign = await Design.findOne({ slug: formattedSlug });
    if (existingDesign) {
      res.status(400).json({
        success: false,
        message: "A design with this slug already exists",
      });
      return;
    }

    const newDesign = new Design({
      name: name.trim(),
      slug: formattedSlug,
      collectionId,
      images,
      weight,
      purity: purity.trim(),
      featured: featured ?? false,
      active: active ?? true,
    });

    await newDesign.save();
    
    // Populate collectionId field before returning response
    await newDesign.populate("collectionId");

    res.status(201).json({
      success: true,
      message: "Design created successfully",
      data: newDesign,
    });
  } catch (error) {
    console.error("Error in createDesign controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while creating design",
    });
  }
};

/**
 * @desc    Update an existing design by ID
 * @route   PUT /api/designs/:id
 * @access  Private/Admin
 */
export const updateDesign = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, slug, collectionId, images, weight, purity, featured, active } = req.body;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Design ID is required",
      });
      return;
    }

    if (slug) {
      const formattedSlug = slug.toLowerCase().trim();
      const existingDesign = await Design.findOne({ 
        slug: formattedSlug, 
        _id: { $ne: id } 
      });
      
      if (existingDesign) {
        res.status(400).json({
          success: false,
          message: "A design with this slug already exists",
        });
        return;
      }
    }

    const updatedDesign = await Design.findByIdAndUpdate(
      id,
      {
        ...(name && { name: name.trim() }),
        ...(slug && { slug: slug.toLowerCase().trim() }),
        ...(collectionId && { collectionId }),
        ...(images && { images }),
        ...(weight !== undefined && { weight }),
        ...(purity && { purity: purity.trim() }),
        ...(featured !== undefined && { featured }),
        ...(active !== undefined && { active }),
      },
      { new: true, runValidators: true }
    ).populate("collectionId");

    if (!updatedDesign) {
      res.status(404).json({
        success: false,
        message: "Design not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Design updated successfully",
      data: updatedDesign,
    });
  } catch (error) {
    console.error("Error in updateDesign controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while updating design",
    });
  }
};

/**
 * @desc    Delete a design by ID
 * @route   DELETE /api/designs/:id
 * @access  Private/Admin
 */
export const deleteDesign = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Design ID is required",
      });
      return;
    }

    const deletedDesign = await Design.findByIdAndDelete(id).populate("collectionId");

    if (!deletedDesign) {
      res.status(404).json({
        success: false,
        message: "Design not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Design deleted successfully",
      data: deletedDesign,
    });
  } catch (error) {
    console.error("Error in deleteDesign controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while deleting design",
    });
  }
};