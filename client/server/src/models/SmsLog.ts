import { Schema, model, Types } from "mongoose";

export interface ISmsLog {
  to: string;
  body: string;
  templateId?: Types.ObjectId;
  customerId?: Types.ObjectId;
  saleId?: Types.ObjectId;
  status: "queued" | "sent" | "failed";
}

const smsLogSchema = new Schema<ISmsLog>(
  {
    to: { type: String, required: true },
    body: { type: String, required: true },
    templateId: { type: Schema.Types.ObjectId, ref: "SmsTemplate" },
    customerId: { type: Schema.Types.ObjectId, ref: "Customer" },
    saleId: { type: Schema.Types.ObjectId, ref: "Sale" },
    status: { type: String, enum: ["queued", "sent", "failed"], default: "queued" },
  },
  { timestamps: true }
);

export const SmsLog = model<ISmsLog>("SmsLog", smsLogSchema);
