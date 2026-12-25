import { Schema, model, Types } from "mongoose";

export interface IInventory {
  productId: Types.ObjectId;
  variantId?: Types.ObjectId;
  branchId: Types.ObjectId;
  quantity: number;
  reservedQuantity: number;
  damagedQuantity: number;
}

const inventorySchema = new Schema<IInventory>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    variantId: { type: Schema.Types.ObjectId },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    quantity: { type: Number, default: 0 },
    reservedQuantity: { type: Number, default: 0 },
    damagedQuantity: { type: Number, default: 0 },
  },
  { timestamps: true }
);

inventorySchema.index({ productId: 1, variantId: 1, branchId: 1 }, { unique: true });

export const Inventory = model<IInventory>("Inventory", inventorySchema);
