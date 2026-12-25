import { Schema, model, Types } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: "admin" | "manager" | "cashier" | "inventory" | "accountant";
  permissions: string[];
  branchIds: Types.ObjectId[];
  allowedCategoryIds: Types.ObjectId[];
  commissionRate: number;
  maxInvoiceDiscountPercent: number;
  maxItemDiscountPercent: number;
  isActive: boolean;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ["admin", "manager", "cashier", "inventory", "accountant"],
      default: "cashier",
    },
    permissions: [{ type: String }],
    branchIds: [{ type: Schema.Types.ObjectId, ref: "Branch" }],
    allowedCategoryIds: [{ type: Schema.Types.ObjectId, ref: "Category" }],
    commissionRate: { type: Number, default: 0 },
    maxInvoiceDiscountPercent: { type: Number, default: 0 },
    maxItemDiscountPercent: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const User = model<IUser>("User", userSchema);
