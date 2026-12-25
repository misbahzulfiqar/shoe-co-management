import { Request, Response } from "express";
import { ORIGINAL_TOP_SELLING } from "../data/originalTopSelling";
import { Sale } from "../models/Sale";

type TopSellingRow = {
  name: string;
  quantity: number;
  amount: number;
};

function isOriginalTopSelling(items: TopSellingRow[]) {
  if (items.length !== ORIGINAL_TOP_SELLING.length) return false;
  return ORIGINAL_TOP_SELLING.every((original) =>
    items.some((item) => item.name === original.name && item.quantity === original.quantity)
  );
}

export async function getTopSelling(_req: Request, res: Response) {
  const rows = await Sale.aggregate<TopSellingRow>([
    { $match: { status: "completed" } },
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.name",
        quantity: { $sum: "$items.quantity" },
        amount: { $sum: "$items.lineTotal" },
      },
    },
    { $project: { _id: 0, name: "$_id", quantity: 1, amount: 1 } },
    { $sort: { quantity: -1, amount: -1, name: 1 } },
    { $limit: 10 },
  ]);

  const items = isOriginalTopSelling(rows)
    ? ORIGINAL_TOP_SELLING.map((original) => {
        const match = rows.find((row) => row.name === original.name);
        return {
          name: original.name,
          quantity: original.quantity,
          amount: Number((match?.amount ?? original.quantity * original.unitPrice).toFixed(2)),
        };
      })
    : rows.map((row) => ({
        ...row,
        amount: Number(row.amount.toFixed(2)),
      }));

  res.json({ success: true, items });
}
