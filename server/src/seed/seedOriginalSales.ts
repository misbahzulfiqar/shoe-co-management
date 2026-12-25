import { Types } from "mongoose";
import { ORIGINAL_TOP_SELLING } from "../data/originalTopSelling";
import { Branch } from "../models/Branch";
import { Inventory } from "../models/Inventory";
import { Product } from "../models/Product";
import { Sale } from "../models/Sale";
import { User } from "../models/User";

async function ensureBranch() {
  const existing = await Branch.findOne({ code: "MAIN" });
  if (existing) return existing;
  return Branch.create({
    name: "Main Branch",
    code: "MAIN",
    isActive: true,
  });
}

async function ensureAdmin(branchId: Types.ObjectId) {
  const existing = await User.findOne({ email: "admin@shoeco.local" });
  if (existing) return existing;
  return User.create({
    name: "admin",
    email: "admin@shoeco.local",
    passwordHash: "seed-admin",
    role: "admin",
    permissions: [],
    branchIds: [branchId],
    allowedCategoryIds: [],
    commissionRate: 0,
    maxInvoiceDiscountPercent: 0,
    maxItemDiscountPercent: 0,
    isActive: true,
  });
}

async function ensureProduct(item: (typeof ORIGINAL_TOP_SELLING)[number]) {
  const existing = await Product.findOne({ name: item.name });
  if (existing) return existing;
  return Product.create({
    name: item.name,
    sku: item.sku,
    barcode: item.barcode,
    images: [],
    variants: [],
    retailPrice: item.unitPrice,
    costPrice: item.unitPrice,
    maxDiscountPercent: 0,
    maxDiscountAmount: 0,
    trackSerial: false,
    trackBatch: false,
    trackExpiry: false,
    isKit: false,
    unitsPerBox: 1,
    reorderLevel: 5,
    isActive: true,
  });
}

export async function seedOriginalSales() {
  const saleCount = await Sale.countDocuments();
  if (saleCount > 0) return;

  const branch = await ensureBranch();
  const admin = await ensureAdmin(branch._id);

  for (const [index, item] of ORIGINAL_TOP_SELLING.entries()) {
    const product = await ensureProduct(item);
    await Inventory.findOneAndUpdate(
      { productId: product._id, branchId: branch._id },
      {
        $setOnInsert: {
          productId: product._id,
          branchId: branch._id,
          quantity: 50,
          reservedQuantity: 0,
          damagedQuantity: 0,
        },
      },
      { upsert: true }
    );

    const lineTotal = item.quantity * item.unitPrice;
    await Sale.create({
      invoiceNumber: `SAL-ORIG-${String(index + 1).padStart(4, "0")}`,
      branchId: branch._id,
      cashierId: admin._id,
      saleType: "cash",
      status: "completed",
      items: [
        {
          productId: product._id,
          name: item.name,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          discountAmount: 0,
          serials: [],
          lineTotal,
        },
      ],
      subtotal: lineTotal,
      invoiceDiscountAmount: 0,
      invoiceDiscountPercent: 0,
      taxAmount: 0,
      grandTotal: lineTotal,
      paidAmount: lineTotal,
      dueAmount: 0,
    });
  }

  console.log("Seeded original top-selling sales");
}
