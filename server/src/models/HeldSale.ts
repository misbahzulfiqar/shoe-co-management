import { Schema, model, Types } from "mongoose";

export interface IHeldSale {
  holdNumber: string;
  branchId: Types.ObjectId;
  terminalId?: Types.ObjectId;
  cashierId: Types.ObjectId;
  customerId?: Types.ObjectId;
  payload: Record<string, unknown>;
}

const heldSaleSchema = new Schema<IHeldSale>(
  {
    holdNumber: { type: String, required: true, unique: true },
    branchId: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    terminalId: { type: Schema.Types.ObjectId, ref: "Terminal" },
    cashierId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    customerId: { type: Schema.Types.ObjectId, ref: "Customer" },
    payload: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const HeldSale = model<IHeldSale>("HeldSale", heldSaleSchema);
