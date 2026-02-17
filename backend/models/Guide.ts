import mongoose, { Schema, Document, Model } from "mongoose";

export interface IGuide extends Document {
  slug: string;
  category: string;
  title: Record<string, string>;
  content: Record<string, string>;
  icon?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const guideSchema = new Schema<IGuide>(
  {
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true, index: true },
    title: { type: Schema.Types.Mixed, required: true },
    content: { type: Schema.Types.Mixed, required: true },
    icon: { type: String },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Guide: Model<IGuide> =
  mongoose.models.Guide ?? mongoose.model<IGuide>("Guide", guideSchema);
