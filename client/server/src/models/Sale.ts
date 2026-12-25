import { Schema, model, Types } from "mongoose";

export interface ISaleItem {
  productId: Types.ObjectId;
  variantId?: Types.ObjectId;
  name: string;
  quantity: number;
  unitPrice: number;
  discountAmount: number;
  serials: string[];
  batchNumber?: string;
  lineTotal: number;
}

export interface ISale {
  invoiceNumber: string;
  branchId: Types.ObjectId;
  terminalId?: Types.ObjectId;
  cashierId: Types.ObjectId;
  customerId?: Types.ObjectId;
  saleType: "cash" | "card" | "credit" | "installment" | "mixed";
  status: "completed" | "held" | "voided" | "returned";
  items: ISaleItem[];
  subtotal: number;
  invoiceDiscountAmount: number;
  invoiceDiscountPercent: number;
  taxAmount: number;
  grandTotal: number;
  paidAmount: number;
  dueAmount: number;
  notes?: string;
}

const saleItemSchema = new Schema<ISaleItem>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    variantId: { type: Schema.Types.ObjectId },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    serials: [{ type: String }],
    batchNumber: String,
    lineTotal: { type: Number, required: true },
  },
  { _id: false }
);

const saleSchema = new Schema<ISale>(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    terminalId: { type: Schema.Types.ObjectId, ref: "Terminal" },
    cashierId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    customerId: { type: Schema.Types.ObjectId, ref: "Customer" },
    saleType: {
      type: String,
      enum: ["cash", "card", "credit", "installment", "mixed"],
      required: true,
    },
    status: {
      type: String,
      enum: ["completed", "held", "voided", "returned"],
      default: "completed",
    },
    items: [saleItemSchema],
    subtotal: { type: Number, required: true },
    invoiceDiscountAmount: { type: Number, default: 0 },
    invoiceDiscountPercent: { type: Number, default: 0 },
    taxAmount: { type: Number, default: 0 },
    grandTotal: { type: Number, required: true },
    paidAmount: { type: Number, default: 0 },
    dueAmount: { type: Number, default: 0 },
    notes: String,
  },
  { timestamps: true }
);

export const Sale = model<ISale>("Sale", saleSchema);
