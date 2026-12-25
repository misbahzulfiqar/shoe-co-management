"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { inventoryItems } from "@/lib/epos/mockData";
import { HighlightMatch } from "@/lib/epos/searchHighlight";
import { useDebouncedSearch } from "@/lib/epos/useDebouncedSearch";
import { SearchResultsFrame } from "./SearchResultsFrame";
import { DataGrid } from "./DataGrid";
import { EposDateField } from "./EposDateField";
import { useEposShell, type SaleMode } from "./EposShell";
import { Panel } from "./Panel";
import { ResizableSplit } from "./ResizableSplit";
import { PaymentModal } from "./PaymentModal";
import { CustomerLookup, InProgressHistoryDialog, SaleHistoryDialog } from "./SalesDialogs";

type SaleLine = {
  name: string;
  description: string;
  qty: number;
  price: number;
  discount: number;
  tax: number;
  total: number;
};

function saleTitle(mode: SaleMode) {
  switch (mode) {
    case "cash":
      return "Cash Sale";
    case "customer":
      return "Credit Sale/Customer Sale";
    case "refund":
      return "Inventory Refund";
    case "inprogress":
      return "In Progress Sale";
    case "installment":
      return "Installment Payment";
    default: {
      const exhaustive: never = mode;
      return exhaustive;
    }
  }
}

function saleNoPlaceholder(mode: SaleMode) {
  switch (mode) {
    case "refund":
      return "RF-SAL-xxxxxx";
    case "installment":
      return "INS-SAL-xxxxxx";
    default:
      return "SAL-xxxxxx";
  }
}

export function SalesView() {
  const {
    saleMode,
    selectedCustomer,
    openPayment,
    setPrinterWarning,
    setCustomerLookupOpen,
    setSaleLines,
    saleResetTick,
  } = useEposShell();
  const [query, setQuery] = useState("");
  const { debouncedQuery, loading: searchLoading } = useDebouncedSearch(query);
  const [qty, setQty] = useState("1");
  const [unitPrice, setUnitPrice] = useState("8.00");
  const [selectedInventory, setSelectedInventory] = useState(0);
  const [selectedLine, setSelectedLine] = useState(0);
  const [lines, setLines] = useState<SaleLine[]>([]);
  const [detailTab, setDetailTab] = useState("Sale Detail");
  const [appliedSaleResetTick, setAppliedSaleResetTick] = useState(0);
  const [appliedSaleMode, setAppliedSaleMode] = useState(saleMode);
  const [saleDate, setSaleDate] = useState("18/03/2015");

  if (saleResetTick !== appliedSaleResetTick) {
    setAppliedSaleResetTick(saleResetTick);
    setLines([]);
    setSelectedLine(0);
  }

  if (saleMode !== appliedSaleMode) {
    setAppliedSaleMode(saleMode);
    setLines([]);
    setSelectedLine(0);
    setSaleLines([]);
  }

  const searchText = debouncedQuery.trim();

  const filtered = useMemo(() => {
    const lower = searchText.toLowerCase();
    const base = searchText
      ? inventoryItems.filter((item) => {
          const haystack = item.name.toLowerCase();
          return haystack.includes(lower);
        })
      : inventoryItems;
    return [...base].sort((a, b) => a.name.localeCompare(b.name));
  }, [searchText]);

  useEffect(() => {
    setSelectedInventory(0);
    if (filtered[0]) {
      setUnitPrice(filtered[0].unitPrice.toFixed(2));
    }
  }, [searchText, filtered]);

  const totals = useMemo(() => {
    const quantity = lines.reduce((sum, line) => sum + line.qty, 0);
    const amount = lines.reduce((sum, line) => sum + line.total, 0);
    return { quantity, amount };
  }, [lines]);

  function addProduct(index: number, useTypedPrice = false) {
    const item = filtered[index];
    if (!item) return;
    const quantity = Number(qty) || 1;
    const price = useTypedPrice ? Number(unitPrice) || item.unitPrice : item.unitPrice;
    setSelectedInventory(index);
    setUnitPrice(item.unitPrice.toFixed(2));
    const existing = lines.find((line) => line.name === item.name);
    const next = existing
      ? lines.map((line) =>
          line.name === item.name
            ? {
                ...line,
                qty: line.qty + quantity,
                total: (line.qty + quantity) * line.price,
              }
            : line
        )
      : [
          ...lines,
          {
            name: item.name,
            description: "",
            qty: quantity,
            price,
            discount: 0,
            tax: 0,
            total: quantity * price,
          },
        ];
    setLines(next);
    setSaleLines(next.map((line) => ({ name: line.name, qty: line.qty, price: line.price, total: line.total })));
    const lineIndex = next.findIndex((line) => line.name === item.name);
    setSelectedLine(lineIndex >= 0 ? lineIndex : 0);
  }

  return (
    <>
      <ResizableSplit
        className="epos-split-sales"
        initialLeftWidth={340}
        minLeftWidth={280}
        maxLeftWidth={640}
        left={
          <Panel title="Inventory Search">
          <div className="epos-search">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              style={{ flex: 1 }}
            />
            <span>Qty</span>
            <input value={qty} onChange={(event) => setQty(event.target.value)} style={{ width: 42 }} />
            <span>Unit Price</span>
            <input value={unitPrice} onChange={(event) => setUnitPrice(event.target.value)} style={{ width: 70 }} />
            <button
              type="button"
              className="epos-search-add"
              title="Add to sale"
              aria-label="Add to sale"
              onClick={() => addProduct(selectedInventory, true)}
            >
              <Image src="/icons/sale-new.ico" alt="" width={18} height={18} unoptimized />
            </button>
          </div>
          <SearchResultsFrame loading={searchLoading} className="epos-inventory-results">
            <DataGrid
              tableClassName="epos-inventory-search"
              selectedIndex={filtered.length > 0 ? selectedInventory : undefined}
              onSelect={(index) => {
                setSelectedInventory(index);
                setUnitPrice(filtered[index]?.unitPrice.toFixed(2) ?? "0.00");
                addProduct(index);
              }}
              rows={filtered.map((item) => ({
                name: item.name,
                inStock: item.inStock.toFixed(2),
                unitPrice: item.unitPrice.toFixed(2),
              }))}
              columns={[
                {
                  key: "name",
                  header: "Product Name",
                  render: (row) => (
                    <HighlightMatch text={String(row.name)} query={searchText} />
                  ),
                },
                { key: "inStock", header: "In Stock", align: "right" },
                { key: "unitPrice", header: "Unit Price", align: "right" },
              ]}
            />
          </SearchResultsFrame>
          </Panel>
        }
        right={
          <Panel title={saleTitle(saleMode)} titleVariant="sale" className="epos-sale-panel">
          <div className="epos-sale-tabs">
            {["Comment", "Discount Fixed", "Discount %Age", "Unit Price", "Wholesale"].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`epos-btn ${detailTab === tab ? "active" : ""}`}
                onClick={() => setDetailTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="epos-sale-detail-title">Sale Detail</div>
          <div className="epos-form-grid">
            <span>Sale No:</span>
            <input key={saleMode} readOnly defaultValue={saleNoPlaceholder(saleMode)} />
            <span>Checkout By:</span>
            <select defaultValue="admin">
              <option>admin</option>
            </select>
            <span>Date:</span>
            <EposDateField value={saleDate} onChange={setSaleDate} />
            <span>Customer:</span>
            <div className="epos-customer-field">
              <input
                readOnly
                value={selectedCustomer}
                className="epos-customer-input"
                onClick={() => setCustomerLookupOpen(true)}
                onFocus={() => setCustomerLookupOpen(true)}
              />
              <button
                type="button"
                className="epos-field-dropdown"
                aria-label="Choose customer"
                onClick={() => setCustomerLookupOpen(true)}
              />
            </div>
            <span />
            <input placeholder="Search" />
            <span />
            <span />
          </div>
          <DataGrid
            tableClassName="epos-sale-lines"
            selectedIndex={lines.length > 0 ? selectedLine : undefined}
            onSelect={setSelectedLine}
            rows={lines.map((line) => ({
              name: line.name,
              description: line.description,
              qty: line.qty.toFixed(2),
              price: line.price.toFixed(2),
              discount: line.discount.toFixed(2),
              tax: line.tax.toFixed(2),
              total: line.total.toFixed(2),
            }))}
            columns={[
              { key: "name", header: "Prod Name" },
              { key: "description", header: "Description" },
              { key: "qty", header: "Qty", align: "right" },
              { key: "price", header: "Price", align: "right" },
              { key: "discount", header: "Discount", align: "right" },
              { key: "tax", header: "Tax", align: "right" },
              { key: "total", header: "Total", align: "right" },
            ]}
          />
          <div className="epos-sale-footer">
            <div>
              <div>
                Total &nbsp;&nbsp; {totals.quantity.toFixed(2)} &nbsp;&nbsp; 0.00 &nbsp;&nbsp; 0.00
              </div>
              <div style={{ marginTop: 8 }}>Comments</div>
              <textarea style={{ width: "100%", height: 48 }} />
              <div className="epos-actions" style={{ paddingLeft: 0 }}>
                <button
                  type="button"
                  className="epos-btn"
                  onClick={() => {
                    setLines([]);
                    setSaleLines([]);
                  }}
                >
                  Cancel
                </button>
                <button type="button" className="epos-btn">
                  Hold Sale
                </button>
                <button
                  type="button"
                  className="epos-btn"
                  disabled={lines.length === 0}
                  onClick={openPayment}
                >
                  Payment
                </button>
              </div>
            </div>
            <div className="epos-totals">
              <div className="epos-form-grid" style={{ gridTemplateColumns: "90px 1fr", padding: 0 }}>
                <span>Total Tax:</span>
                <input defaultValue="0" />
                <span>Total Discount:</span>
                <input defaultValue="0" />
              </div>
              <div>Sub Total</div>
              <div className="sub">{totals.amount.toFixed(2)}</div>
              <div>Total</div>
              <div className="grand">{totals.amount.toFixed(2)}</div>
              <button
                type="button"
                className="epos-btn"
                style={{ marginTop: 8 }}
                onClick={() => setPrinterWarning(true)}
              >
                Save
              </button>
            </div>
          </div>
          </Panel>
        }
      />
      <CustomerLookup />
      <PaymentModal amount={totals.amount} />
      <SaleHistoryDialog />
      <InProgressHistoryDialog />
    </>
  );
}
