import { Schema, model, Types } from "mongoose";

export interface IStockAlert {
  productId: Types.ObjectId;
  branchId: Types.ObjectId;
  type: "out_of_stock" | "low_stock" | "kit_shortage" | "expiry";
  message: string;
  isResolved: boolean;
}

const stockAlertSchema = new Schema<IStockAlert>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    type: {
      type: String,
      enum: ["out_of_stock", "low_stock", "kit_shortage", "expiry"],
      required: true,
    },
    message: { type: String, required: true },
    isResolved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const StockAlert = model<IStockAlert>("StockAlert", stockAlertSchema);
