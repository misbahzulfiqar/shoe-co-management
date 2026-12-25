import { Schema, model, Types } from "mongoose";

export interface IBatch {
  productId: Types.ObjectId;
  variantId?: Types.ObjectId;
  branchId: Types.ObjectId;
  batchNumber: string;
  quantity: number;
  expiryDate?: Date;
  receivedAt: Date;
}

const batchSchema = new Schema<IBatch>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    variantId: { type: Schema.Types.ObjectId },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    batchNumber: { type: String, required: true },
    quantity: { type: Number, default: 0 },
    expiryDate: Date,
    receivedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Batch = model<IBatch>("Batch", batchSchema);
