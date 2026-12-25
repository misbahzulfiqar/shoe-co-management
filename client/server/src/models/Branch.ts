import { Schema, model } from "mongoose";

export interface IBranch {
  name: string;
  code: string;
  address?: string;
  phone?: string;
  isActive: boolean;
}

const branchSchema = new Schema<IBranch>(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, uppercase: true },
    address: { type: String },
    phone: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Branch = model<IBranch>("Branch", branchSchema);
