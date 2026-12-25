import { Schema, model, Types } from "mongoose";

export interface IDamagedStock {
  productId: Types.ObjectId;
  variantId?: Types.ObjectId;
  branchId: Types.ObjectId;
  quantity: number;
  reason: string;
  recordedBy: Types.ObjectId;
}

const damagedStockSchema = new Schema<IDamagedStock>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    variantId: { type: Schema.Types.ObjectId },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    quantity: { type: Number, required: true, min: 1 },
    reason: { type: String, required: true },
    recordedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const DamagedStock = model<IDamagedStock>("DamagedStock", damagedStockSchema);
