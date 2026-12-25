import { Schema, model, Types } from "mongoose";

export interface IInstallment {
  dueDate: Date;
  amount: number;
  paidAmount: number;
  status: "pending" | "partial" | "paid" | "overdue";
}

export interface IInstallmentPlan {
  saleId: Types.ObjectId;
  customerId: Types.ObjectId;
  totalAmount: number;
  downPayment: number;
  installments: IInstallment[];
}

const installmentPlanSchema = new Schema<IInstallmentPlan>(
  {
    saleId: { type: Schema.Types.ObjectId, ref: "Sale", required: true, unique: true },
    customerId: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
    totalAmount: { type: Number, required: true },
    downPayment: { type: Number, default: 0 },
    installments: [
      {
        dueDate: { type: Date, required: true },
        amount: { type: Number, required: true },
        paidAmount: { type: Number, default: 0 },
        status: {
          type: String,
          enum: ["pending", "partial", "paid", "overdue"],
          default: "pending",
        },
      },
    ],
  },
  { timestamps: true }
);

export const InstallmentPlan = model<IInstallmentPlan>(
  "InstallmentPlan",
  installmentPlanSchema
);
