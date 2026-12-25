import { Schema, model, Types } from "mongoose";

export interface ITerminal {
  name: string;
  code: string;
  branchId: Types.ObjectId;
  layout: Record<string, unknown>;
  isActive: boolean;
}

const terminalSchema = new Schema<ITerminal>(
  {
    name: { type: String, required: true },
    code: { type: String, required: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    layout: { type: Schema.Types.Mixed, default: {} },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

terminalSchema.index({ branchId: 1, code: 1 }, { unique: true });

export const Terminal = model<ITerminal>("Terminal", terminalSchema);
