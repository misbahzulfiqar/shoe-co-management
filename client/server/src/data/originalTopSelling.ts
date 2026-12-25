export type OriginalTopSellingItem = {
  name: string;
  quantity: number;
  unitPrice: number;
  sku: string;
  barcode: string;
};

export const ORIGINAL_TOP_SELLING: OriginalTopSellingItem[] = [
  { name: "DISPRIN CV TAB", quantity: 16, unitPrice: 20.4, sku: "DISPRIN-CV-TAB", barcode: "100010001" },
  { name: "DISPRIN C N F TAB", quantity: 15, unitPrice: 85, sku: "DISPRIN-CNF-TAB", barcode: "100010002" },
  { name: "BEASY 4 MG TAB", quantity: 10, unitPrice: 12, sku: "BEASY-4-MG-TAB", barcode: "100010003" },
  { name: "PANADOL EXTRA 8", quantity: 9, unitPrice: 230, sku: "PANADOL-EXTRA-8", barcode: "100010004" },
  { name: "100% EDP FOR WOMEN 50ML", quantity: 6, unitPrice: 228, sku: "EDP-WOMEN-50ML", barcode: "100010005" },
  { name: "10 CC SYRINGE", quantity: 6, unitPrice: 10, sku: "SYRINGE-10-CC", barcode: "100010006" },
  { name: "DISPRIN MAX TAB", quantity: 5, unitPrice: 172.5, sku: "DISPRIN-MAX-TAB", barcode: "100010007" },
  { name: "1 TOKA 4", quantity: 5, unitPrice: 172.5, sku: "TOKA-4", barcode: "100010008" },
  { name: "1/5 D W WITH N S 500ML PAKSOL", quantity: 6, unitPrice: 30, sku: "PAKSOL-500ML", barcode: "100010009" },
  { name: "BEASY 5 MG TAB", quantity: 5, unitPrice: 14, sku: "BEASY-5-MG-TAB", barcode: "100010010" },
];
