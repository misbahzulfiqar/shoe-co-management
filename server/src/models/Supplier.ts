import { Schema, model } from "mongoose";

export interface ISupplier {
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  balance: number;
  isActive: boolean;
}

const supplierSchema = new Schema<ISupplier>(
  {
    name: { type: String, required: true, trim: true },
    phone: String,
    email: String,
    address: String,
    balance: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Supplier = model<ISupplier>("Supplier", supplierSchema);
