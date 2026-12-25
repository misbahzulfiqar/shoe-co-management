import type { CustomerRecord } from "./mockData";

export function nextCustomerNumber(records: CustomerRecord[]) {
  const numbers = records
    .map((record) => Number.parseInt(record.no.replace(/\D/g, ""), 10))
    .filter((value) => Number.isFinite(value));
  const next = (numbers.length > 0 ? Math.max(...numbers) : 0) + 1;
  return `CUS-${String(next).padStart(6, "0")}`;
}

export function nextCustomerBarcode(records: CustomerRecord[]) {
  const numbers = records
    .map((record) => Number.parseInt(record.barcode, 10))
    .filter((value) => Number.isFinite(value));
  const next = (numbers.length > 0 ? Math.max(...numbers) : 1000000) + 1;
  return String(next);
}