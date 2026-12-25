export const completeSales = [
  { saleNo: "SAL-000011", type: "Customer", date: "04/11/2015", checkoutBy: "admin", customer: "Customer-7", amount: "2209.99", comments: "" },
  { saleNo: "SAL-000010", type: "Cash", date: "04/11/2015", checkoutBy: "admin", customer: "", amount: "1264.98", comments: "" },
  { saleNo: "SAL-000016", type: "Cash", date: "02/11/2015", checkoutBy: "admin", customer: "", amount: "6998.00", comments: "" },
  { saleNo: "SAL-000015", type: "Cash", date: "02/11/2015", checkoutBy: "admin", customer: "", amount: "10999.78", comments: "" },
  { saleNo: "SAL-000014", type: "Cash", date: "02/11/2015", checkoutBy: "admin", customer: "", amount: "14999.75", comments: "" },
  { saleNo: "SAL-000013", type: "Cash", date: "02/11/2015", checkoutBy: "admin", customer: "", amount: "8500.00", comments: "" },
  { saleNo: "SAL-000006", type: "Customer", date: "02/11/2015", checkoutBy: "admin", customer: "Customer-1", amount: "1850.00", comments: "" },
  { saleNo: "SAL-000007", type: "Customer", date: "01/11/2015", checkoutBy: "admin", customer: "Customer-9", amount: "115.00", comments: "" },
  { saleNo: "SAL-000008", type: "Customer", date: "01/11/2015", checkoutBy: "admin", customer: "", amount: "710.00", comments: "" },
];

export const inProgressSales = [
  { saleNo: "SAL-000008", type: "Customer", date: "02/11/2015", checkoutBy: "admin", customer: "Customer-4", amount: "260.00", advance: "0.00", comments: "0.00" },
];

export type CustomerRecord = {
  no: string;
  barcode: string;
  firstName: string;
  lastName: string;
  mobile: string;
  phone?: string;
  address?: string;
  notes?: string;
  category: string;
  discountRate?: string;
  creditLimit?: string;
  outstanding: string;
  active?: boolean;
};

export const customers: CustomerRecord[] = [
  { no: "CUS-000001", barcode: "1000001", firstName: "Customer-1", lastName: "", mobile: "", category: "Regular", outstanding: "5432.00", active: true },
  { no: "CUS-000002", barcode: "1000002", firstName: "Customer-2", lastName: "", mobile: "", category: "Regular", outstanding: "460.00", active: true },
  { no: "CUS-000003", barcode: "1000003", firstName: "Customer-3", lastName: "", mobile: "", category: "Regular", outstanding: "0.00", active: true },
  { no: "CUS-000004", barcode: "1000004", firstName: "Customer-4", lastName: "", mobile: "", category: "Regular", outstanding: "1416.00", active: true },
  { no: "CUS-000005", barcode: "1000005", firstName: "Customer-5", lastName: "", mobile: "", category: "Regular", outstanding: "0.00", active: true },
  { no: "CUS-000006", barcode: "1000006", firstName: "Customer-6", lastName: "", mobile: "", category: "Regular", outstanding: "280.00", active: true },
  { no: "CUS-000007", barcode: "1000007", firstName: "Customer-7", lastName: "", mobile: "", category: "Regular", outstanding: "0.00", active: true },
  { no: "CUS-000008", barcode: "1000008", firstName: "Customer-8", lastName: "", mobile: "", category: "Regular", outstanding: "0.00", active: true },
  { no: "CUS-000009", barcode: "1000009", firstName: "Customer-9", lastName: "", mobile: "", category: "Regular", outstanding: "4035.00", active: true },
  { no: "CUS-000011", barcode: "", firstName: "Customer-11", lastName: "", mobile: "03001234567", category: "Regular", outstanding: "0.00", active: true },
];

export type OrderCatalogItem = {
  invNo: string;
  name: string;
  inStock: string;
  orderPrice: string;
  salePrice: string;
};

export const orderCompanies = [
  "BEECHAM PAKISTAN",
  "A J & COMPANY",
  "MISOTHER",
  "GENERAL ITEM",
  "COW & GATE",
  "WYETH LAB PAKISTAN",
] as const;

export const orderCatalog: OrderCatalogItem[] = [
  { invNo: "INV-000101", name: "1 CC SYRINGE", inStock: "50.00", orderPrice: "5.25", salePrice: "8.00" },
  { invNo: "INV-000102", name: "1 STEP KIT", inStock: "50.00", orderPrice: "50.00", salePrice: "65.00" },
  { invNo: "INV-000103", name: "1 STEP SOLUTION", inStock: "49.00", orderPrice: "155.00", salePrice: "175.00" },
  { invNo: "INV-000104", name: "1 TABLET DAILY", inStock: "47.00", orderPrice: "5.00", salePrice: "5.00" },
  { invNo: "INV-000105", name: "1 TOKA 4", inStock: "46.00", orderPrice: "150.00", salePrice: "172.50" },
  { invNo: "INV-000106", name: "1/5 D W WITH N S 500ML PAKSOL", inStock: "45.00", orderPrice: "18.00", salePrice: "30.00" },
  { invNo: "INV-000107", name: "1/5N S WITH DEXTROSE 500ML", inStock: "45.00", orderPrice: "18.00", salePrice: "36.00" },
  { invNo: "INV-000108", name: "10 CC SYRINGE", inStock: "43.00", orderPrice: "5.00", salePrice: "10.00" },
  { invNo: "INV-000109", name: "100% EDP FOR WOMEN 50ML", inStock: "43.00", orderPrice: "190.00", salePrice: "228.00" },
  { invNo: "INV-000110", name: "100% EDT MEN 100ML", inStock: "45.00", orderPrice: "400.00", salePrice: "480.00" },
  { invNo: "INV-000111", name: "100% MASCARA 001", inStock: "47.00", orderPrice: "280.00", salePrice: "322.00" },
  { invNo: "INV-000112", name: "100% RIDER", inStock: "50.00", orderPrice: "105.00", salePrice: "115.50" },
  { invNo: "INV-000113", name: "100% WHEY PROTEIN 3LB", inStock: "46.00", orderPrice: "1875.00", salePrice: "2250.00" },
  { invNo: "INV-000114", name: "100% WHEY PROTEIN 4X4 GRM", inStock: "46.00", orderPrice: "1850.00", salePrice: "6850.00" },
  { invNo: "INV-000115", name: "100% WHEY PROTEIN 5LB", inStock: "49.00", orderPrice: "5500.00", salePrice: "3935.00" },
  { invNo: "INV-000116", name: "100% WHEY PROTEIN 6LB", inStock: "49.00", orderPrice: "3280.00", salePrice: "3935.00" },
  { invNo: "INV-000117", name: "1000 CARESSSS FOUNDATION", inStock: "50.00", orderPrice: "200.00", salePrice: "255.00" },
  { invNo: "INV-000118", name: "1000 CARESSSS STAY ON POWDER", inStock: "50.00", orderPrice: "180.00", salePrice: "215.00" },
  { invNo: "INV-024447", name: "PANADOL CF IMP", inStock: "49.00", orderPrice: "320.00", salePrice: "450.00" },
  { invNo: "INV-025245", name: "PANADOL DROPS 15ML", inStock: "50.00", orderPrice: "21.25", salePrice: "25.00" },
  { invNo: "INV-025422", name: "PANADOL EXTRA 8", inStock: "42.00", orderPrice: "200.00", salePrice: "230.00" },
  { invNo: "INV-018139", name: "PANADOL EXTRA IMP", inStock: "45.00", orderPrice: "339.84", salePrice: "9.00" },
  { invNo: "INV-024087", name: "PANADOL EXTRA(100)", inStock: "100.00", orderPrice: "92.00", salePrice: "1.00" },
  { invNo: "INV-020677", name: "PANADOL LIQUID 100ML", inStock: "49.00", orderPrice: "34.00", salePrice: "51.00" },
  { invNo: "INV-022452", name: "PANADOL TAB (20X5)", inStock: "49.00", orderPrice: "0.89", salePrice: "1.00" },
  { invNo: "INV-010429", name: "DISPRIN CV TAB", inStock: "48.00", orderPrice: "20.40", salePrice: "20.40" },
  { invNo: "INV-010431", name: "DISPRIN TAB (100:S)", inStock: "47.00", orderPrice: "85.00", salePrice: "85.00" },
  { invNo: "INV-030001", name: "7 UP 500ML", inStock: "4.00", orderPrice: "33.41", salePrice: "40.00" },
  { invNo: "INV-030002", name: "7 UP TIN 1.5", inStock: "4.00", orderPrice: "48.00", salePrice: "55.00" },
];

export const inventoryItems = [
  { name: "DISPRIN CV TAB", inStock: 48, unitPrice: 20.4 },
  { name: "DISPRIN C N F TAB", inStock: 47, unitPrice: 85.0 },
  { name: "BEASY 4 MG TAB", inStock: 50, unitPrice: 12.0 },
  { name: "BEASY 5 MG TAB", inStock: 50, unitPrice: 14.0 },
  { name: "1 CC SYRINGE", inStock: 50, unitPrice: 8.0 },
  { name: "1 STEP KIT", inStock: 50, unitPrice: 65.0 },
  { name: "1 STEP SOLUTION", inStock: 49, unitPrice: 175.0 },
  { name: "1 TABLET DAILY", inStock: 47, unitPrice: 5.0 },
  { name: "1 TOKA 4", inStock: 46, unitPrice: 172.5 },
  { name: "1/5 D W WITH N S 500ML PAKSOL", inStock: 45, unitPrice: 30.0 },
  { name: "1/5N S WITH DEXTROSE 500ML", inStock: 45, unitPrice: 36.0 },
  { name: "10 CC SYRINGE", inStock: 43, unitPrice: 10.0 },
  { name: "100% EDP FOR WOMEN 50ML", inStock: 43, unitPrice: 228.0 },
  { name: "100% EDT MEN 100ML", inStock: 45, unitPrice: 480.0 },
  { name: "100% MASCARA 001", inStock: 47, unitPrice: 322.0 },
  { name: "100% RIDER", inStock: 50, unitPrice: 115.5 },
  { name: "100% WHEY PROTEIN 3LB", inStock: 46, unitPrice: 2250.0 },
  { name: "100% WHEY PROTEIN 4X4 GRM", inStock: 46, unitPrice: 6850.0 },
  { name: "100% WHEY PROTEIN 5LB", inStock: 49, unitPrice: 3935.0 },
  { name: "100% WHEY PROTEIN 6LB", inStock: 49, unitPrice: 3935.0 },
  { name: "1000 CARESSSS FOUNDATION", inStock: 50, unitPrice: 255.0 },
  { name: "1000 CARESSSS STAY ON POWDER", inStock: 50, unitPrice: 215.0 },
  { name: "PANADOL CF IMP", inStock: 49, unitPrice: 450.0 },
  { name: "PANADOL DROPS 15ML", inStock: 45, unitPrice: 25.0 },
  { name: "PANADOL EXTRA 8", inStock: 44, unitPrice: 230.0 },
  { name: "PANADOL EXTRA IMP", inStock: 45, unitPrice: 9.0 },
  { name: "PANADOL EXTRA 100", inStock: 50, unitPrice: 1.0 },
  { name: "PANADOL LIQUID 100ML", inStock: 49, unitPrice: 51.0 },
  { name: "PANADOL TAB (20X5)", inStock: 49, unitPrice: 1.0 },
  { name: "DISPRIN MAX TAB", inStock: 40, unitPrice: 172.5 },
];

export type InventoryRecord = {
  invNo: string;
  barcode: string;
  productName: string;
  description: string;
  type: string;
  category: string;
  inStock: string;
  unitPrice: string;
  damagedQty: string;
  supplier: string;
  company: string;
  orderPrice?: string;
  retail?: string;
};

export const inventoryCatalog: InventoryRecord[] = [
  { invNo: "INV-000009", barcode: "900000009", productName: "PR-9-CD-9", description: "", type: "Type 2", category: "Category 2", inStock: "50.00", unitPrice: "32.00", damagedQty: "", supplier: "", company: "" },
  { invNo: "INV-000010", barcode: "52102", productName: "ULTRA SLIM PLUS...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "1500.00", damagedQty: "", supplier: "", company: "MISOTHER" },
  { invNo: "INV-000011", barcode: "52696", productName: "BIO MAMA 400GM", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "550.00", damagedQty: "", supplier: "", company: "GENERAL ITEM" },
  { invNo: "INV-000012", barcode: "50078172", productName: "COW & GATE FO...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "90.00", damagedQty: "", supplier: "", company: "COW & GATE" },
  { invNo: "INV-000013", barcode: "48840", productName: "ORY SURE SUPLIM...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "220.00", damagedQty: "", supplier: "", company: "GENERAL ITEM" },
  { invNo: "INV-000014", barcode: "5051594001992", productName: "COW & GATE SER...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "365.00", damagedQty: "", supplier: "", company: "COW & GATE" },
  { invNo: "INV-000015", barcode: "5900852997426", productName: "COW & GATE SU...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "90.00", damagedQty: "", supplier: "", company: "COW & GATE" },
  { invNo: "INV-000016", barcode: "26891", productName: "PROMIL GOLD", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "450.00", damagedQty: "", supplier: "", company: "WYETH LAB PAKIS..." },
  { invNo: "INV-000017", barcode: "85942875", productName: "COW & GATE PER...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "85.00", damagedQty: "", supplier: "", company: "COW & GATE" },
  { invNo: "INV-000018", barcode: "5000378998478", productName: "COW & GATE FRU...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "225.00", damagedQty: "", supplier: "", company: "COW & GATE" },
  { invNo: "INV-000019", barcode: "36105", productName: "MELLOW MILK PO...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "780.00", damagedQty: "", supplier: "", company: "NUZZER PHARMA..." },
  { invNo: "INV-000020", barcode: "m9013", productName: "PROMOD MILK 27...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "633.00", damagedQty: "", supplier: "", company: "ABBOTT LABORAT..." },
  { invNo: "INV-000021", barcode: "34759", productName: "ULTRA SLIM TAB", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "900.00", damagedQty: "", supplier: "", company: "MISOTHER" },
  { invNo: "INV-000022", barcode: "5000378999185", productName: "COW & GATE BAB...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "375.00", damagedQty: "", supplier: "", company: "COW & GATE" },
  { invNo: "INV-000023", barcode: "m7821", productName: "MAMA SUSTAGE...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "400.00", damagedQty: "", supplier: "", company: "MEAD JOHNSON..." },
  { invNo: "INV-000024", barcode: "5000378999901", productName: "COW&GATE CERE...", description: "", type: "FOOD SUPPLEMENT", category: "FOOD SUPPLEMENT", inStock: "50.00", unitPrice: "360.00", damagedQty: "", supplier: "", company: "COW & GATE" },
  { invNo: "INV-000025", barcode: "1025", productName: "ISMO", description: "", type: "Type 2", category: "Category 2", inStock: "50.00", unitPrice: "345.00", damagedQty: "", supplier: "Supplier-2", company: "COW & GATE" },
  { invNo: "INV-000026", barcode: "763905008686", productName: "AEROSOL DISPEN...", description: "", type: "COSMETICS", category: "COSMETICS", inStock: "50.00", unitPrice: "990.00", damagedQty: "", supplier: "Supplier-1", company: "JOHNSONS" },
  { invNo: "INV-018139", barcode: "39495", productName: "PANADOL EXT...", description: "", type: "MEDICINE", category: "MEDICINE", inStock: "50.00", unitPrice: "32.00", damagedQty: "", supplier: "", company: "BEECHAM PAKIST..." },
  { invNo: "INV-020677", barcode: "m5156", productName: "PANADOL LIQ...", description: "", type: "MEDICINE", category: "MEDICINE", inStock: "50.00", unitPrice: "51.00", damagedQty: "", supplier: "", company: "BEECHAM PAKIST..." },
  { invNo: "INV-022452", barcode: "5155", productName: "PANADOL TAB...", description: "", type: "MEDICINE", category: "MEDICINE", inStock: "50.00", unitPrice: "1.00", damagedQty: "", supplier: "", company: "BEECHAM PAKIST..." },
  { invNo: "INV-024087", barcode: "fE", productName: "PANADOL EXTRA(100)", description: "", type: "MEDICINE", category: "MEDICINE", inStock: "100.00", unitPrice: "1.00", damagedQty: "", supplier: "", company: "BEECHAM PAKISTAN", orderPrice: "0.92", retail: "1.00" },
  { invNo: "INV-024447", barcode: "55614", productName: "PANADOL CF ...", description: "", type: "MEDICINE", category: "MEDICINE", inStock: "50.00", unitPrice: "450.00", damagedQty: "", supplier: "", company: "BEECHAM PAKIST..." },
  { invNo: "INV-025245", barcode: "m5137", productName: "PANADOL DRO...", description: "", type: "MEDICINE", category: "MEDICINE", inStock: "50.00", unitPrice: "25.00", damagedQty: "", supplier: "", company: "BEECHAM PAKIST..." },
  { invNo: "INV-025422", barcode: "5000347023170", productName: "PANADOL EXT...", description: "", type: "MEDICINE", category: "MEDICINE", inStock: "50.00", unitPrice: "9.00", damagedQty: "", supplier: "", company: "BEECHAM PAKIST..." },
  { invNo: "INV-026826", barcode: "100003", productName: "Test Product", description: "", type: "COSMETICS", category: "Category 5", inStock: "100.00", unitPrice: "100.00", damagedQty: "", supplier: "Supplier-1", company: "A J & COMPANY", orderPrice: "80", retail: "100" },
];

export const inventoryTypes = [
  '"30"',
  "1TWO KA 4",
  "ADULTS DIAPERS",
  "ANTI CANCER",
  "BABY WIPES",
  "BODY BUILDING",
  "COSMETICS",
  "ELECTRONICS",
  "FOOD SUPPLEMENT",
  "FRIDGE ITEM",
  "GENERAL ITEM",
  "MEDICINE",
];

export const inventoryCategories = [
  "BABY WIPES",
  "BODY BUILDING",
  "Category 5",
  "COLD DRINKS",
  "COSMETICS",
  "ELECTRONICS",
  "FOOD SUPPLEMENT",
  "FRIDGE ITEM",
  "MEDICINE",
];

export const saleLines: Array<{
  name: string;
  description: string;
  qty: number;
  price: number;
  discount: number;
  tax: number;
  total: number;
}> = [];

export const allSales = [
  { saleNo: "SAL-000002", saleDate: "11/02/2015", totalAmount: "796.00", totalPayment: "800.00", balance: "0.00", saleType: "Cash Sale", customer: "", checkoutBy: "admin" },
  { saleNo: "SAL-000003", saleDate: "11/02/2015", totalAmount: "270.00", totalPayment: "50.00", balance: "220.00", saleType: "Credit Sale/Cu...", customer: "Customer-2", checkoutBy: "admin" },
  { saleNo: "SAL-000004", saleDate: "13/02/2015", totalAmount: "721.00", totalPayment: "800.00", balance: "0.00", saleType: "Cash Sale", customer: "Customer-4", checkoutBy: "admin" },
  { saleNo: "SAL-000007", saleDate: "13/02/2015", totalAmount: "4700.00", totalPayment: "0.00", balance: "0.00", saleType: "Cash Sale", customer: "", checkoutBy: "admin" },
  { saleNo: "SAL-000008", saleDate: "13/02/2015", totalAmount: "1900.00", totalPayment: "0.00", balance: "0.00", saleType: "Cash Sale", customer: "Customer-1", checkoutBy: "admin" },
  { saleNo: "SAL-000009", saleDate: "13/02/2015", totalAmount: "6310.00", totalPayment: "0.00", balance: "0.00", saleType: "Cash Sale", customer: "Customer-4", checkoutBy: "admin" },
  { saleNo: "SAL-000010", saleDate: "13/02/2015", totalAmount: "502.00", totalPayment: "502.00", balance: "0.00", saleType: "Credit Sale/Cu...", customer: "Customer-1", checkoutBy: "admin" },
  { saleNo: "SAL-000011", saleDate: "13/02/2015", totalAmount: "9930.00", totalPayment: "10432.00", balance: "0.00", saleType: "Credit Sale/Cu...", customer: "Customer-1", checkoutBy: "admin" },
  { saleNo: "INS-SAL-00001", saleDate: "13/02/2015", totalAmount: "0.00", totalPayment: "5000.00", balance: "5432.00", saleType: "Installment Pa...", customer: "Customer-1", checkoutBy: "admin" },
  { saleNo: "SAL-000012", saleDate: "19/02/2015", totalAmount: "1470.00", totalPayment: "1500.00", balance: "0.00", saleType: "Cash Sale", customer: "", checkoutBy: "admin" },
  { saleNo: "SAL-000013", saleDate: "19/02/2015", totalAmount: "9035.00", totalPayment: "0.00", balance: "9035.00", saleType: "Credit Sale/Cu...", customer: "Customer-9", checkoutBy: "admin" },
  { saleNo: "INS-SAL-000002", saleDate: "19/02/2015", totalAmount: "0.00", totalPayment: "5000.00", balance: "4035.00", saleType: "Installment Pa...", customer: "Customer-9", checkoutBy: "admin" },
  { saleNo: "SAL-000014", saleDate: "20/02/2015", totalAmount: "1367.00", totalPayment: "1600.00", balance: "0.00", saleType: "Cash Sale", customer: "", checkoutBy: "admin" },
  { saleNo: "SAL-000015", saleDate: "20/02/2015", totalAmount: "8260.00", totalPayment: "10000.00", balance: "0.00", saleType: "Cash Sale", customer: "", checkoutBy: "admin" },
  { saleNo: "SAL-000016", saleDate: "20/02/2015", totalAmount: "2916.00", totalPayment: "0.00", balance: "2916.00", saleType: "Credit Sale/Cu...", customer: "Customer-4", checkoutBy: "admin" },
  { saleNo: "SAL-000017", saleDate: "21/02/2015", totalAmount: "3026.00", totalPayment: "3500.00", balance: "0.00", saleType: "Cash Sale", customer: "", checkoutBy: "admin" },
  { saleNo: "SAL-000018", saleDate: "03/03/2015", totalAmount: "1180.00", totalPayment: "1200.00", balance: "0.00", saleType: "Cash Sale", customer: "", checkoutBy: "admin" },
];

export const customerSalesPayments = [
  { customerName: "Customer-6", saleType: "Installment", date: "18/03/2015", totalAmount: "0.00", preBalance: "480.00", cashPayment: "200.00", creditCardPayment: "0.00", otherPayment: "0.00", newBalance: "280.00", transactionBy: "admin", saleNo: "INS-SAL-00..." },
  { customerName: "Customer-6", saleType: "Customer", date: "18/03/2015", totalAmount: "480.00", preBalance: "0.00", cashPayment: "0.00", creditCardPayment: "0.00", otherPayment: "0.00", newBalance: "480.00", transactionBy: "admin", saleNo: "SAL-000030" },
];

export const suppliers = [
  { no: "SUP-000001", barcode: "", company: "Supplier-1", contactPerson: "", contactNo: "", email: "", outstanding: "7800.10", address: "" },
  { no: "SUP-000002", barcode: "", company: "Supplier-2", contactPerson: "", contactNo: "", email: "", outstanding: "4254.25", address: "" },
  { no: "SUP-000003", barcode: "", company: "Supplier-3", contactPerson: "", contactNo: "", email: "", outstanding: "0.00", address: "" },
  { no: "SUP-000004", barcode: "", company: "Supplier-4", contactPerson: "", contactNo: "", email: "", outstanding: "0.00", address: "" },
  { no: "SUP-000005", barcode: "", company: "Supplier-5", contactPerson: "", contactNo: "", email: "", outstanding: "0.00", address: "" },
  { no: "SUP-000006", barcode: "", company: "Supplier-6", contactPerson: "", contactNo: "0300-1234...", email: "", outstanding: "0.00", address: "Address..." },
];

export const supplierOrders = [
  { orderNo: "ORD-000001", orderDate: "01/02/2015", description: "", supplier: "Supplier-1", status: "Received", delivery: "05/02/2015" },
  { orderNo: "ORD-000002", orderDate: "01/02/2015", description: "", supplier: "Supplier-1", status: "Received", delivery: "05/02/2015" },
];

export const orderItems = [
  { invNo: "INV-021007", product: "KETACON 200M...", qtyOrdered: "1.00", qtyReceived: "0.00", orderPrice: "131.70", total: "0.00" },
  { invNo: "INV-021008", product: "KETAGESIC 75M...", qtyOrdered: "1.00", qtyReceived: "0.00", orderPrice: "93.40", total: "0.00" },
  { invNo: "INV-021010", product: "KETAMAX 500M...", qtyOrdered: "0.00", qtyReceived: "1.00", orderPrice: "95.00", total: "95.00" },
  { invNo: "INV-021013", product: "KETOCONAZOL...", qtyOrdered: "1.00", qtyReceived: "0.00", orderPrice: "495.00", total: "0.00" },
  { invNo: "INV-021016", product: "KETOPIKE SOLU...", qtyOrdered: "1.00", qtyReceived: "0.00", orderPrice: "168.30", total: "0.00" },
  { invNo: "INV-021017", product: "KETOSTERIL TAB", qtyOrdered: "1.00", qtyReceived: "0.00", orderPrice: "2912.00", total: "0.00" },
];

export const supplierOrdersPayments = [
  { supplier: "Supplier-1", entryType: "Payment", date: "18/03/2015", totalAmount: "8000.10", prevBalance: "8000.10", totalPaid: "200.00", newBalance: "7800.10", transactionBy: "admin", orderNo: "" },
  { supplier: "Supplier-1", entryType: "Order", date: "13/02/2015", totalAmount: "7805.10", prevBalance: "95.00", totalPaid: "0.00", newBalance: "8000.10", transactionBy: "admin", orderNo: "ORD-000002" },
  { supplier: "Supplier-1", entryType: "Order", date: "13/02/2015", totalAmount: "95.00", prevBalance: "0.00", totalPaid: "0.00", newBalance: "95.00", transactionBy: "admin", orderNo: "ORD-000001" },
];

export const purchaseOrders = [
  { orderNo: "ORD-000001", orderDate: "25/10/20...", supplier: "Supplier-1", status: "Placed", delivery: "01/11/20..." },
  { orderNo: "ORD-000002", orderDate: "02/11/20...", supplier: "Supplier-3", status: "Placed", delivery: "09/11/20..." },
];

export const purchaseLines = [
  { invNo: "INV-000002", product: "PR-2-CD-2", qty: "1.00", ordered: "1.00", salePrice: "500.00", price: "450.00", discount: "0.00", tax: "0.00", profit: "11.11", total: "450.00" },
  { invNo: "INV-000001", product: "PR-1-CD-1", qty: "1.00", ordered: "1.00", salePrice: "100.00", price: "50.00", discount: "0.00", tax: "0.00", profit: "11.11", total: "50.00" },
  { invNo: "INV-000004", product: "PR-4-CD-4", qty: "1.00", ordered: "1.00", salePrice: "450.00", price: "300.00", discount: "0.00", tax: "0.00", profit: "50.00", total: "300.00" },
  { invNo: "INV-000003", product: "PR-3-CD-3", qty: "1.00", ordered: "1.00", salePrice: "600.00", price: "550.00", discount: "0.00", tax: "0.00", profit: "9.09", total: "550.00" },
];

export const invoiceLines = [
  { inv: "INV-025245", product: "PANADOL DROPS 15ML", ordered: "0.00", received: "10.00", damaged: "0.00", returned: "0.00", price: "21.25", tax: "0.00", discount: "0.00", total: "212.50" },
  { inv: "INV-024087", product: "PANADOL EXTRA(100)", ordered: "0.00", received: "6.00", damaged: "0.00", returned: "0.00", price: "92.00", tax: "0.00", discount: "0.00", total: "552.00" },
  { inv: "INV-010431", product: "DISPRIN TAB (100:S)", ordered: "0.00", received: "25.00", damaged: "0.00", returned: "0.00", price: "85.00", tax: "0.00", discount: "0.00", total: "2125.00" },
  { inv: "INV-018139", product: "PANADOL EXTRA IMP", ordered: "0.00", received: "6.00", damaged: "0.00", returned: "0.00", price: "339.84", tax: "0.00", discount: "0.00", total: "2039.04" },
  { inv: "INV-010429", product: "DISPRIN CV TAB", ordered: "0.00", received: "50.00", damaged: "0.00", returned: "0.00", price: "20.40", tax: "0.00", discount: "0.00", total: "1020.00" },
];

export const reportTree = [
  {
    group: "Sales Reports",
    items: [
      "Daily Sales Report",
      "Weekly/Monthly Sales Summary Report",
      "Sales Return Report",
      "Top Selling Items Report",
      "Sale Detail Report",
      "Sale Profit/Loss Report",
      "Customer Order Status Report",
      "Customer Receivable Detail Report",
      "Cash/Credit Card Sales Report",
    ],
  },
  {
    group: "Inventory Reports",
    items: [
      "Inventory List Report",
      "Inventory Activity Report",
      "Out Of Stock Inventory Report",
      "Damage Item Report",
      "Stock Take Report",
      "Item Kits Report",
      "Slow Moving Items Report",
      "Items Expiry Alert Report",
      "Inventory Barcode Report",
      "Inventory Single Barcode Report",
      "Inventory Double Barcode Report",
      "Inventory Cost Report",
      "Inventory Sale History Report",
      "Inventory 40 Barcode Labels Report",
      "Inventory 50 Barcode Labels Report",
      "Inventory By Batch Report",
      "Item Level Profit/Loss Report",
    ],
  },
  {
    group: "Order Reports",
    items: [
      "Purchase Order Summary Report",
      "Supplier Account Report",
      "Supplier Payable Report",
      "Print Order Report",
    ],
  },
  {
    group: "Cash Reports",
    items: [
      "Cash Report",
      "Customer's Receivables Report",
      "Customer Sales Detail Report",
      "Cash Register Report",
    ],
  },
  {
    group: "Contractor Reports",
    items: ["Contractor Account Report", "Contractor Order Status Report"],
  },
];
