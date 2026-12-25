import { Schema, model } from "mongoose";

export interface IInvoiceTemplate {
  name: string;
  format: "receipt" | "a4";
  saleType: "cash" | "card" | "credit" | "installment" | "all";
  content: Record<string, unknown>;
  isDefault: boolean;
}

const invoiceTemplateSchema = new Schema<IInvoiceTemplate>(
  {
    name: { type: String, required: true },
    format: { type: String, enum: ["receipt", "a4"], required: true },
    saleType: {
      type: String,
      enum: ["cash", "card", "credit", "installment", "all"],
      default: "all",
    },
    content: { type: Schema.Types.Mixed, default: {} },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const InvoiceTemplate = model<IInvoiceTemplate>(
  "InvoiceTemplate",
  invoiceTemplateSchema
);
