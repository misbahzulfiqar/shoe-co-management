import { Schema, model, Types } from "mongoose";

export interface IProductVariant {
  size?: string;
  color?: string;
  sku: string;
  barcode: string;
  retailPrice: number;
  costPrice: number;
}

export interface IProduct {
  name: string;
  sku: string;
  barcode: string;
  categoryId?: Types.ObjectId;
  typeId?: Types.ObjectId;
  brandId?: Types.ObjectId;
  description?: string;
  images: string[];
  variants: IProductVariant[];
  retailPrice: number;
  costPrice: number;
  maxDiscountPercent: number;
  maxDiscountAmount: number;
  trackSerial: boolean;
  trackBatch: boolean;
  trackExpiry: boolean;
  isKit: boolean;
  unitsPerBox: number;
  reorderLevel: number;
  isActive: boolean;
}

const variantSchema = new Schema<IProductVariant>(
  {
    size: String,
    color: String,
    sku: { type: String, required: true },
    barcode: { type: String, required: true },
    retailPrice: { type: Number, required: true, min: 0 },
    costPrice: { type: Number, default: 0, min: 0 },
  },
  { _id: true }
);

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true },
    barcode: { type: String, required: true, unique: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
    typeId: { type: Schema.Types.ObjectId, ref: "Category" },
    brandId: { type: Schema.Types.ObjectId, ref: "Category" },
    description: String,
    images: [{ type: String }],
    variants: [variantSchema],
    retailPrice: { type: Number, required: true, min: 0 },
    costPrice: { type: Number, default: 0, min: 0 },
    maxDiscountPercent: { type: Number, default: 0 },
    maxDiscountAmount: { type: Number, default: 0 },
    trackSerial: { type: Boolean, default: false },
    trackBatch: { type: Boolean, default: false },
    trackExpiry: { type: Boolean, default: false },
    isKit: { type: Boolean, default: false },
    unitsPerBox: { type: Number, default: 1 },
    reorderLevel: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Product = model<IProduct>("Product", productSchema);
