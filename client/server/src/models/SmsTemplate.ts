import { Schema, model } from "mongoose";

export interface ISmsTemplate {
  name: string;
  type: "sale" | "marketing" | "custom";
  body: string;
  isActive: boolean;
}

const smsTemplateSchema = new Schema<ISmsTemplate>(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["sale", "marketing", "custom"], required: true },
    body: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const SmsTemplate = model<ISmsTemplate>("SmsTemplate", smsTemplateSchema);
