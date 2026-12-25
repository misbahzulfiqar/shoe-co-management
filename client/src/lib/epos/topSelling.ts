export type TopSellingItem = {
  name: string;
  quantity: number;
  amount: number;
};

export const TOP_SELLING_COLORS = [
  "#4f81bd",
  "#c0504d",
  "#9bbb59",
  "#8064a2",
  "#4bacc6",
  "#f79646",
  "#5b9bd5",
  "#c0504d",
  "#a3a86b",
  "#8064a2",
];

export const ORIGINAL_TOP_SELLING: TopSellingItem[] = [
  { name: "DISPRIN CV TAB", quantity: 16, amount: 326.4 },
  { name: "DISPRIN C N F TAB", quantity: 15, amount: 1275 },
  { name: "BEASY 4 MG TAB", quantity: 10, amount: 120 },
  { name: "PANADOL EXTRA 8", quantity: 9, amount: 2070 },
  { name: "100% EDP FOR WOMEN 50ML", quantity: 6, amount: 1368 },
  { name: "10 CC SYRINGE", quantity: 6, amount: 60 },
  { name: "DISPRIN MAX TAB", quantity: 5, amount: 862.5 },
  { name: "1 TOKA 4", quantity: 5, amount: 862.5 },
  { name: "1/5 D W WITH N S 500ML PAKSOL", quantity: 6, amount: 180 },
  { name: "BEASY 5 MG TAB", quantity: 5, amount: 70 },
];

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function fetchTopSellingItems(): Promise<TopSellingItem[]> {
  try {
    const response = await fetch(`${API_URL}/dashboard/top-selling`, {
      cache: "no-store",
    });
    if (!response.ok) return ORIGINAL_TOP_SELLING;
    const data = (await response.json()) as { items?: TopSellingItem[] };
    return data.items && data.items.length > 0 ? data.items : ORIGINAL_TOP_SELLING;
  } catch {
    return ORIGINAL_TOP_SELLING;
  }
}
