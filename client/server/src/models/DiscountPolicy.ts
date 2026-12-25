import { Schema, model } from "mongoose";

export interface IDiscountPolicy {
  maxInvoiceDiscountPercent: number;
  maxInvoiceDiscountAmount: number;
  maxItemDiscountPercent: number;
  maxItemDiscountAmount: number;
}

const discountPolicySchema = new Schema<IDiscountPolicy>(
  {
    maxInvoiceDiscountPercent: { type: Number, default: 0 },
    maxInvoiceDiscountAmount: { type: Number, default: 0 },
    maxItemDiscountPercent: { type: Number, default: 0 },
    maxItemDiscountAmount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const DiscountPolicy = model<IDiscountPolicy>(
  "DiscountPolicy",
  discountPolicySchema
);
