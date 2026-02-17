import mongoose, { Schema, Document, Model } from "mongoose";

export interface IChallenge extends Document {
  title: string;
  description: string;
  rewardPoints: number;
  premiumOnly: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const challengeSchema = new Schema<IChallenge>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    rewardPoints: { type: Number, required: true, default: 0 },
    premiumOnly: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Challenge: Model<IChallenge> =
  mongoose.models.Challenge ??
  mongoose.model<IChallenge>("Challenge", challengeSchema);
