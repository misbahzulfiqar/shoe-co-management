import { Schema, model, Types } from "mongoose";

export interface ICategory {
  name: string;
  type: "category" | "type" | "brand";
  parentId?: Types.ObjectId;
  isActive: boolean;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["category", "type", "brand"],
      default: "category",
    },
    parentId: { type: Schema.Types.ObjectId, ref: "Category" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Category = model<ICategory>("Category", categorySchema);
