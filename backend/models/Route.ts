import mongoose, { Schema, Document, Model } from "mongoose";

export type TransportMode = "bike" | "bus" | "train" | "electric_car";

export interface IRoute extends Document {
  origin: string;
  destination: string;
  mode: TransportMode;
  distance: number; // km
  co2Estimated: number; // kg
  duration?: number; // minutos
  cost?: number; // euros
  userId?: mongoose.Types.ObjectId;
  createdAt: Date;
}

const routeSchema = new Schema<IRoute>(
  {
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    mode: {
      type: String,
      required: true,
      enum: ["bike", "bus", "train", "electric_car"],
    },
    distance: { type: Number, required: true },
    co2Estimated: { type: Number, required: true },
    duration: { type: Number },
    cost: { type: Number },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export const Route: Model<IRoute> =
  mongoose.models.Route ?? mongoose.model<IRoute>("Route", routeSchema);
