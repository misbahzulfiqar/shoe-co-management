import { Schema, model, Types } from "mongoose";

export interface IStockTransfer {
  transferNumber: string;
  fromBranchId: Types.ObjectId;
  toBranchId: Types.ObjectId;
  status: "draft" | "in_transit" | "received" | "cancelled";
  items: Array<{
    productId: Types.ObjectId;
    variantId?: Types.ObjectId;
    quantity: number;
  }>;
  createdBy: Types.ObjectId;
}

const stockTransferSchema = new Schema<IStockTransfer>(
  {
    transferNumber: { type: String, required: true, unique: true },
    fromBranchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    toBranchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    status: {
      type: String,
      enum: ["draft", "in_transit", "received", "cancelled"],
      default: "draft",
    },
    items: [
      {
        productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        variantId: { type: Schema.Types.ObjectId },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const StockTransfer = model<IStockTransfer>("StockTransfer", stockTransferSchema);
