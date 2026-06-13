import { Request, Response } from "express";
import Collection from "../models/Collection";

/**
 * @desc    Get all active collections sorted by displayOrder priority
 * @route   GET /api/collections
 * @access  Public
 */
export const getCollections = async (req: Request, res: Response): Promise<void> => {
  try {
    const collections = await Collection.find({ active: true })
      .sort({ displayOrder: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: collections.length,
      data: collections,
    });
  } catch (error: any) {
    console.error("Error in getCollections controller:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching collections listings.",
      error: error.message,
    });
  }
};

/**
 * @desc    Create a new collection
 * @route   POST /api/collections
 * @access  Private/Admin
 */
export const createCollection = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, name, slug, description, image, displayOrder, active } = req.body;
    const resolvedTitle = title || name;

    if (!resolvedTitle || !slug || !image) {
      res.status(400).json({
        success: false,
        message: "Please provide all required parameters: title/name, slug, and an image path.",
      });
      return;
    }

    const newCollection = new Collection({
      title: resolvedTitle.trim(),
      slug: slug.trim().toLowerCase(),
      description: description ? description.trim() : "",
      image: image.trim(),
      displayOrder: Number(displayOrder) || 0,
      active: active ?? true,
    });

    await newCollection.save();

    res.status(201).json({
      success: true,
      data: newCollection,
    });
  } catch (error: any) {
    console.error("Error in createCollection controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while initializing collection record.",
      error: error.message,
    });
  }
};

/**
 * @desc    Update a collection by ID
 * @route   PUT /api/collections/:id
 * @access  Private/Admin
 */
export const updateCollection = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, name, slug, description, image, displayOrder, active } = req.body;
    const resolvedTitle = title || name;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Collection identifier token ID is required.",
      });
      return;
    }

    const updatedCollection = await Collection.findByIdAndUpdate(
      id,
      {
        ...(resolvedTitle && { title: resolvedTitle.trim() }),
        ...(slug && { slug: slug.trim().toLowerCase() }),
        ...(description !== undefined && { description: description.trim() }),
        ...(image && { image: image.trim() }),
        ...(displayOrder !== undefined && { displayOrder: Number(displayOrder) || 0 }),
        ...(active !== undefined && { active }),
      },
      { new: true, runValidators: true }
    );

    if (!updatedCollection) {
      res.status(404).json({
        success: false,
        message: "Target collection record not found inside storage system arrays.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: updatedCollection,
    });
  } catch (error: any) {
    console.error("Error in updateCollection controller:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while processing modification adjustments.",
      error: error.message,
    });
  }
};

/**
 * @desc    Delete a showroom collection by ID with absolute system security verification mapping
 * @route   DELETE /api/collections/:id
 * @access  Private/Admin
 */
export const deleteCollection = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Target collection verification ID token parameters are required.",
      });
      return;
    }

    // Pull the document properties beforehand to verify identity protection bounds[cite: 9]
    const collectionToProcess = await Collection.findById(id);

    if (!collectionToProcess) {
      res.status(404).json({
        success: false,
        message: "Collection not found in showroom storage structures.",
      });
      return;
    }

    // Protected permanent slug system collection whitelist index array mapping checks[cite: 9]
    const PROTECTED_SYSTEM_SLUGS = [
      "bridal-collection",
      "gold-jewellery",
      "diamond-collection",
      "silver-collection"
    ];

    if (PROTECTED_SYSTEM_SLUGS.includes(collectionToProcess.slug)) {
      res.status(403).json({
        success: false,
        message: "System collections cannot be deleted.",
      });
      return;
    }

    // Executing deletion only after structural security clearances validate[cite: 9]
    await Collection.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Custom storefront collection resource purged successfully from live arrays.",
      data: {
        id: collectionToProcess._id,
        slug: collectionToProcess.slug,
      },
    });
  } catch (error: any) {
    console.error("Critical error in deleteCollection architecture flow interceptor loop:", error);
    res.status(500).json({
      success: false,
      message: "Internal configuration server error while processing collection resource termination.",
      error: error.message,
    });
  }
};