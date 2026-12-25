import { Schema, model, Types } from "mongoose";

export interface ICashTransaction {
  registerId: Types.ObjectId;
  branchId: Types.ObjectId;
  terminalId: Types.ObjectId;
  type: "in" | "out";
  amount: number;
  reason: string;
  refType?: string;
  refId?: Types.ObjectId;
  createdBy: Types.ObjectId;
}

const cashTransactionSchema = new Schema<ICashTransaction>(
  {
    registerId: { type: Schema.Types.ObjectId, ref: "CashRegister", required: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    terminalId: { type: Schema.Types.ObjectId, ref: "Terminal", required: true },
    type: { type: String, enum: ["in", "out"], required: true },
    amount: { type: Number, required: true, min: 0 },
    reason: { type: String, required: true },
    refType: String,
    refId: { type: Schema.Types.ObjectId },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const CashTransaction = model<ICashTransaction>(
  "CashTransaction",
  cashTransactionSchema
);
