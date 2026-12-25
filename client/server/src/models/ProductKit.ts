import { Schema, model, Types } from "mongoose";

export interface IKitItem {
  productId: Types.ObjectId;
  variantId?: Types.ObjectId;
  quantity: number;
}

export interface IProductKit {
  productId: Types.ObjectId;
  items: IKitItem[];
}

const productKitSchema = new Schema<IProductKit>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true, unique: true },
    items: [
      {
        productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        variantId: { type: Schema.Types.ObjectId },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
  },
  { timestamps: true }
);

export const ProductKit = model<IProductKit>("ProductKit", productKitSchema);
