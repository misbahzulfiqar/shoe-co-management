import { Schema, model } from "mongoose";

export interface ICustomer {
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  creditLimit: number;
  balance: number;
  isActive: boolean;
}

const customerSchema = new Schema<ICustomer>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, index: true },
    email: String,
    address: String,
    creditLimit: { type: Number, default: 0 },
    balance: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Customer = model<ICustomer>("Customer", customerSchema);
