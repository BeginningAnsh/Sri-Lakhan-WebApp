import mongoose, { Schema, Model } from "mongoose";

export interface IInquiry {
  name: string;
  phone: string;
  message: string;
  status: "new" | "contacted";
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema: Schema<IInquiry> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["new", "contacted"],
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

const Inquiry: Model<IInquiry> = 
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);

export default Inquiry;