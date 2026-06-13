import mongoose, { Schema, Document, Model } from "mongoose";

export interface IDesign {
  name: string;
  slug: string;
  description: string;
  collectionId: mongoose.Schema.Types.ObjectId;
  images: string[];
  weight: number;
  purity: string;
  featured: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DesignSchema: Schema<IDesign> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    collectionId: {
      type: Schema.Types.ObjectId,
      ref: "Collection",
      required: true,
    },
    images: {
      type: [String],
      required: true,
      default: [],
    },
    weight: {
      type: Number,
      required: true,
      min: 0,
    },
    purity: {
      type: String,
      required: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Design: Model<IDesign> = mongoose.models.Design || mongoose.model<IDesign>("Design", DesignSchema);

export default Design;