import mongoose, { Schema, Document, Model } from "mongoose";

export interface IRate extends Document {
  gold24k: number;
  gold22k: number;
  gold18k: number;
  silver: number;
  createdAt: Date;
  updatedAt: Date;
}

const RateSchema: Schema<IRate> = new Schema(
  {
    gold24k: {
      type: Number,
      required: true,
      default: 0,
    },
    gold22k: {
      type: Number,
      required: true,
      default: 0,
    },
    gold18k: {
      type: Number,
      required: true,
      default: 0, // Migration safety default
    },
    silver: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Rate: Model<IRate> = 
  mongoose.models.Rate || mongoose.model<IRate>("Rate", RateSchema);

export default Rate;