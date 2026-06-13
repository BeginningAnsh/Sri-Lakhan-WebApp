import { Request, Response } from "express";
import Rate from "../models/Rate";

/**
 * @desc    Get live precious metal rates
 * @route   GET /api/rates
 * @access  Public
 */
export const getRates = async (req: Request, res: Response): Promise<void> => {
  try {
    // Find the latest rates document or return zero fallback object
    let rates = await Rate.findOne().sort({ updatedAt: -1 });
    
    if (!rates) {
      rates = new Rate({ gold24k: 0, gold22k: 0, gold18k: 0, silver: 0 });
    }

    res.status(200).json({
      success: true,
      data: {
        gold24k: rates.gold24k,
        gold22k: rates.gold22k,
        gold18k: rates.gold18k,
        silver: rates.silver
      }
    });
  } catch (error: any) {
    console.error("Error in getRates controller:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching live commodity rates",
      error: error.message
    });
  }
};

/**
 * @desc    Upsert / Update live showroom rates
 * @route   PUT /api/rates (or POST depending on registration mount)
 * @access  Private/Admin
 */
export const updateRates = async (req: Request, res: Response): Promise<void> => {
  try {
    const { gold24k, gold22k, gold18k, silver } = req.body;

    if (gold24k === undefined || gold22k === undefined || gold18k === undefined || silver === undefined) {
      res.status(400).json({
        success: false,
        message: "Please provide valid values for all fields: gold24k, gold22k, gold18k, and silver."
      });
      return;
    }

    // Upsert directly into the single source document tracking block
    let rates = await Rate.findOne();

    if (rates) {
      rates.gold24k = Number(gold24k);
      rates.gold22k = Number(gold22k);
      rates.gold18k = Number(gold18k);
      rates.silver = Number(silver);
      await rates.save();
    } else {
      rates = await Rate.create({
        gold24k: Number(gold24k),
        gold22k: Number(gold22k),
        gold18k: Number(gold18k),
        silver: Number(silver)
      });
    }

    res.status(200).json({
      success: true,
      message: "Showroom indices updated live successfully.",
      data: {
        gold24k: rates.gold24k,
        gold22k: rates.gold22k,
        gold18k: rates.gold18k,
        silver: rates.silver
      }
    });
  } catch (error: any) {
    console.error("Critical error in updateRates controller pipeline:", error);
    res.status(500).json({
      success: false,
      message: "Internal configuration server error while persisting metal rates.",
      error: error.message
    });
  }
};