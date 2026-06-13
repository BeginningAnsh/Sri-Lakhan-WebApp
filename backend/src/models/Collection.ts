import { Schema, model, Document, Model } from 'mongoose';

export interface ICollection extends Document {
  title: string;
  slug: string;
  description: string;
  image: string;
  displayOrder: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const collectionSchema: Schema<ICollection> = new Schema(
  {
    title: {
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
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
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

const Collection: Model<ICollection> = model<ICollection>('Collection', collectionSchema);

export default Collection;