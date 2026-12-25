import { Schema, model, Types } from "mongoose";

export interface ILedgerEntry {
  partyType: "customer" | "supplier";
  partyId: Types.ObjectId;
  branchId?: Types.ObjectId;
  refType: string;
  refId?: Types.ObjectId;
  debit: number;
  credit: number;
  balanceAfter: number;
  note?: string;
}

const ledgerEntrySchema = new Schema<ILedgerEntry>(
  {
    partyType: { type: String, enum: ["customer", "supplier"], required: true },
    partyId: { type: Schema.Types.ObjectId, required: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch" },
    refType: { type: String, required: true },
    refId: { type: Schema.Types.ObjectId },
    debit: { type: Number, default: 0 },
    credit: { type: Number, default: 0 },
    balanceAfter: { type: Number, required: true },
    note: String,
  },
  { timestamps: true }
);

ledgerEntrySchema.index({ partyType: 1, partyId: 1, createdAt: -1 });

export const LedgerEntry = model<ILedgerEntry>("LedgerEntry", ledgerEntrySchema);
