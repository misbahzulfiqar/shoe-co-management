import { Schema, model } from "mongoose";

export interface IBusinessSettings {
  businessName: string;
  businessType: string;
  currency: string;
  taxPercent: number;
  features: Record<string, boolean>;
  accountingIntegration: {
    enabled: boolean;
    provider?: string;
  };
}

const businessSettingsSchema = new Schema<IBusinessSettings>(
  {
    businessName: { type: String, default: "Shoe Co" },
    businessType: { type: String, default: "footwear_retail" },
    currency: { type: String, default: "PKR" },
    taxPercent: { type: Number, default: 0 },
    features: { type: Schema.Types.Mixed, default: {} },
    accountingIntegration: {
      enabled: { type: Boolean, default: false },
      provider: String,
    },
  },
  { timestamps: true }
);

export const BusinessSettings = model<IBusinessSettings>(
  "BusinessSettings",
  businessSettingsSchema
);
