import { Schema, model, Types } from "mongoose";

export interface ICashRegister {
  branchId: Types.ObjectId;
  terminalId: Types.ObjectId;
  openedBy: Types.ObjectId;
  closedBy?: Types.ObjectId;
  openingCash: number;
  closingCash?: number;
  status: "open" | "closed";
  openedAt: Date;
  closedAt?: Date;
}

const cashRegisterSchema = new Schema<ICashRegister>(
  {
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    terminalId: { type: Schema.Types.ObjectId, ref: "Terminal", required: true },
    openedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    closedBy: { type: Schema.Types.ObjectId, ref: "User" },
    openingCash: { type: Number, required: true },
    closingCash: Number,
    status: { type: String, enum: ["open", "closed"], default: "open" },
    openedAt: { type: Date, default: Date.now },
    closedAt: Date,
  },
  { timestamps: true }
);

export const CashRegister = model<ICashRegister>("CashRegister", cashRegisterSchema);
