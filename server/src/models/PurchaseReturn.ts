import { Schema, model, Types } from "mongoose";

export interface IPurchaseReturn {
  returnNumber: string;
  purchaseOrderId: Types.ObjectId;
  supplierId: Types.ObjectId;
  branchId: Types.ObjectId;
  items: Array<{
    productId: Types.ObjectId;
    variantId?: Types.ObjectId;
    quantity: number;
    unitCost: number;
  }>;
  reason?: string;
  createdBy: Types.ObjectId;
}

const purchaseReturnSchema = new Schema<IPurchaseReturn>(
  {
    returnNumber: { type: String, required: true, unique: true },
    purchaseOrderId: { type: Schema.Types.ObjectId, ref: "PurchaseOrder", required: true },
    supplierId: { type: Schema.Types.ObjectId, ref: "Supplier", required: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    items: [
      {
        productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        variantId: { type: Schema.Types.ObjectId },
        quantity: { type: Number, required: true, min: 1 },
        unitCost: { type: Number, required: true },
      },
    ],
    reason: String,
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const PurchaseReturn = model<IPurchaseReturn>(
  "PurchaseReturn",
  purchaseReturnSchema
);
