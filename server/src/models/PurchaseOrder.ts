import { Schema, model, Types } from "mongoose";

export interface IPurchaseOrderItem {
  productId: Types.ObjectId;
  variantId?: Types.ObjectId;
  orderedQty: number;
  receivedQty: number;
  unitCost: number;
}

export interface IPurchaseOrder {
  poNumber: string;
  supplierId: Types.ObjectId;
  branchId: Types.ObjectId;
  status: "draft" | "ordered" | "partial" | "received" | "cancelled";
  items: IPurchaseOrderItem[];
  notes?: string;
  createdBy: Types.ObjectId;
}

const purchaseOrderSchema = new Schema<IPurchaseOrder>(
  {
    poNumber: { type: String, required: true, unique: true },
    supplierId: { type: Schema.Types.ObjectId, ref: "Supplier", required: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    status: {
      type: String,
      enum: ["draft", "ordered", "partial", "received", "cancelled"],
      default: "draft",
    },
    items: [
      {
        productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        variantId: { type: Schema.Types.ObjectId },
        orderedQty: { type: Number, required: true, min: 1 },
        receivedQty: { type: Number, default: 0 },
        unitCost: { type: Number, required: true, min: 0 },
      },
    ],
    notes: String,
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const PurchaseOrder = model<IPurchaseOrder>("PurchaseOrder", purchaseOrderSchema);
