import { Schema, model, Types } from "mongoose";

export interface ISerialNumber {
  productId: Types.ObjectId;
  variantId?: Types.ObjectId;
  branchId: Types.ObjectId;
  serial: string;
  status: "in_stock" | "sold" | "returned" | "damaged";
}

const serialNumberSchema = new Schema<ISerialNumber>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    variantId: { type: Schema.Types.ObjectId },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    serial: { type: String, required: true, unique: true },
    status: {
      type: String,
      enum: ["in_stock", "sold", "returned", "damaged"],
      default: "in_stock",
    },
  },
  { timestamps: true }
);

export const SerialNumber = model<ISerialNumber>("SerialNumber", serialNumberSchema);
