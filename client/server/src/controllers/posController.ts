import { Request, Response } from "express";
import { Types } from "mongoose";
import { Branch } from "../models/Branch";
import { Product } from "../models/Product";
import { Sale } from "../models/Sale";
import { User } from "../models/User";
import { ApiError } from "../utils/ApiError";

type CheckoutItem = {
  name?: string;
  quantity?: number;
  unitPrice?: number;
  lineTotal?: number;
};

function slugSku(name: string) {
  return name
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
}

async function ensureProduct(name: string, unitPrice: number) {
  const existing = await Product.findOne({ name });
  if (existing) return existing;

  const skuBase = slugSku(name) || "ITEM";
  let sku = skuBase;
  let suffix = 1;
  while (await Product.findOne({ sku })) {
    sku = `${skuBase}-${suffix}`;
    suffix += 1;
  }

  const barcode = `9${Date.now()}${suffix}`.slice(0, 18);
  return Product.create({
    name,
    sku,
    barcode,
    images: [],
    variants: [],
    retailPrice: unitPrice,
    costPrice: unitPrice,
    maxDiscountPercent: 0,
    maxDiscountAmount: 0,
    trackSerial: false,
    trackBatch: false,
    trackExpiry: false,
    isKit: false,
    unitsPerBox: 1,
    reorderLevel: 0,
    isActive: true,
  });
}

export async function checkout(req: Request, res: Response) {
  const items = Array.isArray(req.body?.items) ? (req.body.items as CheckoutItem[]) : [];
  if (items.length === 0) {
    throw new ApiError(400, "Sale items are required");
  }

  const branch = (await Branch.findOne({ code: "MAIN" })) ?? (await Branch.findOne());
  const cashier = (await User.findOne({ email: "admin@shoeco.local" })) ?? (await User.findOne());
  if (!branch || !cashier) {
    throw new ApiError(500, "Store setup is incomplete");
  }

  const saleItems = [];
  for (const item of items) {
    const name = String(item.name ?? "").trim();
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice);
    if (!name || !Number.isFinite(quantity) || quantity <= 0 || !Number.isFinite(unitPrice)) {
      throw new ApiError(400, "Each sale item needs a name, quantity, and price");
    }
    const product = await ensureProduct(name, unitPrice);
    const lineTotal = Number.isFinite(Number(item.lineTotal))
      ? Number(item.lineTotal)
      : quantity * unitPrice;
    saleItems.push({
      productId: product._id as Types.ObjectId,
      name,
      quantity,
      unitPrice,
      discountAmount: 0,
      serials: [] as string[],
      lineTotal,
    });
  }

  const grandTotal = saleItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const saleCount = await Sale.countDocuments();
  const requestedType = req.body?.saleType;
  let saleType: "cash" | "credit" | "installment" = "cash";
  if (requestedType === "customer") {
    saleType = "credit";
  } else if (requestedType === "installment") {
    saleType = "installment";
  }
  const invoicePrefix = saleType === "installment" ? "INS-SAL" : "SAL";
  const invoiceNumber = `${invoicePrefix}-${String(saleCount + 1).padStart(6, "0")}`;

  const sale = await Sale.create({
    invoiceNumber,
    branchId: branch._id,
    cashierId: cashier._id,
    saleType,
    status: "completed",
    items: saleItems,
    subtotal: grandTotal,
    invoiceDiscountAmount: 0,
    invoiceDiscountPercent: 0,
    taxAmount: 0,
    grandTotal,
    paidAmount: grandTotal,
    dueAmount: 0,
  });

  res.status(201).json({ success: true, saleId: sale._id, invoiceNumber });
}
