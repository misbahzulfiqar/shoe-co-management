"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { orderCatalog, suppliers, type OrderCatalogItem } from "@/lib/epos/mockData";
import { HighlightMatch } from "@/lib/epos/searchHighlight";
import { useDebouncedSearch } from "@/lib/epos/useDebouncedSearch";
import { SearchResultsFrame } from "./SearchResultsFrame";
import { DataGrid } from "./DataGrid";
import { EposDateField } from "./EposDateField";
import { useEposShell } from "./EposShell";
import { AutoOrderDialog } from "./OrderDialogs";
import { InvoicePreview } from "./InvoicePreview";
import { ModalChromeClose } from "./EposChrome";
import { BlockingBackdrop } from "./ModalBackdrop";
import { Panel } from "./Panel";
import { ResizableSplit } from "./ResizableSplit";
import { CustomerLookup } from "./SalesDialogs";

type OrderLine = {
  invNo: string;
  productName: string;
  qtyOrdered: number;
  qtyReceived: number;
  qtyDamaged: number;
  orderPrice: number;
  salePrice: number;
  discount: number;
};

const receivedOrderDemo: OrderLine[] = [
  {
    invNo: "INV-025245",
    productName: "PANADOL DROPS 15ML",
    qtyOrdered: 0,
    qtyReceived: 10,
    qtyDamaged: 0,
    orderPrice: 21.25,
    salePrice: 25,
    discount: 0,
  },
];

function resetReceivedOrderState(setters: {
  setQuery: (value: string) => void;
  setQty: (value: string) => void;
  setPrice: (value: string) => void;
  setSelectedInventory: (value: number) => void;
  setLines: (value: OrderLine[]) => void;
  setStatus: (value: string) => void;
  setSupplier: (value: string) => void;
  setPurchaseOrderNo: (value: string) => void;
  setOrderDate: (value: string) => void;
  setDeliveryDate: (value: string) => void;
  setLineQuery: (value: string) => void;
}) {
  setters.setQuery("panad");
  setters.setQty("1");
  setters.setPrice("21.25");
  setters.setSelectedInventory(0);
  setters.setLines(receivedOrderDemo);
  setters.setStatus("Received");
  setters.setSupplier("Supplier-2");
  setters.setPurchaseOrderNo("");
  setters.setOrderDate("18/03/2015");
  setters.setDeliveryDate("25/03/2015");
  setters.setLineQuery("");
}

export function OrdersView() {
  const {
    openInvoice,
    orderNewTick,
    orderSupplierLookupOpen,
    setOrderSupplierLookupOpen,
    orderOutOfStock,
    orderAutoOrderTick,
    orderAutoOrderPayload,
  } = useEposShell();
  const [query, setQuery] = useState("panad");
  const { debouncedQuery, loading: inventorySearchLoading } = useDebouncedSearch(query);
  const [qty, setQty] = useState("1");
  const [price, setPrice] = useState("21.25");
  const [selectedInventory, setSelectedInventory] = useState(0);
  const [lines, setLines] = useState<OrderLine[]>(receivedOrderDemo);
  const [lineQuery, setLineQuery] = useState("");
  const { debouncedQuery: debouncedLineQuery, loading: lineSearchLoading } =
    useDebouncedSearch(lineQuery);
  const [detailTab, setDetailTab] = useState<"Discount Fixed" | "Discount %Age">("Discount Fixed");
  const [status, setStatus] = useState("Received");
  const [supplier, setSupplier] = useState("Supplier-2");
  const [purchaseOrderNo, setPurchaseOrderNo] = useState("");
  const [appliedNewTick, setAppliedNewTick] = useState(0);
  const [appliedAutoOrderTick, setAppliedAutoOrderTick] = useState(0);
  const [supplierOpen, setSupplierOpen] = useState(false);
  const [orderDate, setOrderDate] = useState("18/03/2015");
  const [deliveryDate, setDeliveryDate] = useState("25/03/2015");
  const [selectedLine, setSelectedLine] = useState(0);

  const filtered = useMemo(() => {
    const source = orderOutOfStock
      ? orderCatalog.filter((item) => Number(item.inStock) <= 4)
      : orderCatalog;
    const lower = debouncedQuery.trim().toLowerCase();
    const base = lower
      ? source.filter((item) => item.name.toLowerCase().includes(lower))
      : source;
    return [...base].sort((a, b) => a.name.localeCompare(b.name));
  }, [orderOutOfStock, debouncedQuery]);

  const current = filtered[selectedInventory] ?? filtered[0];
  const searchText = debouncedQuery.trim();

  if (orderNewTick !== appliedNewTick) {
    setAppliedNewTick(orderNewTick);
    if (orderNewTick) {
      if (orderOutOfStock) {
        setLines([]);
        setQuery("");
        setQty("1");
        setPrice("33.41");
        setSelectedInventory(0);
        setStatus("Placed");
        setSupplier("");
        setPurchaseOrderNo("");
        setLineQuery("");
        setOrderDate("18/03/2015");
        setDeliveryDate("25/03/2015");
      } else {
        resetReceivedOrderState({
          setQuery,
          setQty,
          setPrice,
          setSelectedInventory,
          setLines,
          setStatus,
          setSupplier,
          setPurchaseOrderNo,
          setOrderDate,
          setDeliveryDate,
          setLineQuery,
        });
      }
      setSupplierOpen(false);
    }
  }

  if (orderAutoOrderTick !== appliedAutoOrderTick) {
    setAppliedAutoOrderTick(orderAutoOrderTick);
    if (orderAutoOrderTick) {
      const { supplier: autoSupplier } = orderAutoOrderPayload;
      if (autoSupplier) {
        setSupplier(autoSupplier);
      }
      setStatus("Placed");
      setPurchaseOrderNo("");
      const lowStock = orderCatalog
        .filter((item) => Number(item.inStock) < 50)
        .slice(0, 8)
        .map((item) => ({
          invNo: item.invNo,
          productName: item.name,
          qtyOrdered: 1,
          qtyReceived: 0,
          qtyDamaged: 0,
          orderPrice: Number(item.orderPrice),
          salePrice: Number(item.salePrice),
          discount: 0,
        }));
      setLines(lowStock);
      setQuery("");
      setLineQuery("");
      setSelectedInventory(0);
      if (lowStock[0]) {
        setPrice(lowStock[0].orderPrice.toFixed(2));
      }
      setSupplierOpen(false);
    }
  }

  useEffect(() => {
    if (orderSupplierLookupOpen) {
      setSupplierOpen(true);
    }
  }, [orderSupplierLookupOpen]);

  function openSupplierLookup() {
    setSupplierOpen(true);
  }

  const visibleLines = useMemo(() => {
    const lower = debouncedLineQuery.trim().toLowerCase();
    if (!lower) return lines;
    return lines.filter(
      (line) =>
        line.productName.toLowerCase().includes(lower) ||
        line.invNo.toLowerCase().includes(lower),
    );
  }, [debouncedLineQuery, lines]);

  const totals = useMemo(() => {
    const received = lines.reduce((sum, line) => sum + line.qtyReceived, 0);
    const ordered = lines.reduce((sum, line) => sum + line.qtyOrdered, 0);
    const damaged = lines.reduce((sum, line) => sum + line.qtyDamaged, 0);
    const amount = lines.reduce(
      (sum, line) => sum + (line.qtyReceived || line.qtyOrdered) * line.orderPrice - line.discount,
      0,
    );
    return { received, ordered, damaged, amount };
  }, [lines]);

  function addProduct(item: OrderCatalogItem, quantity: number, orderPrice: number) {
    const received = status === "Received" ? quantity : 0;
    const ordered = status === "Received" ? 0 : quantity;
    setLines((existing) => {
      const found = existing.find((line) => line.invNo === item.invNo);
      if (found) {
        return existing.map((line) =>
          line.invNo === item.invNo
            ? {
                ...line,
                qtyOrdered: line.qtyOrdered + ordered,
                qtyReceived: line.qtyReceived + received,
                orderPrice,
                salePrice: Number(item.salePrice) || line.salePrice,
              }
            : line,
        );
      }
      return [
        ...existing,
        {
          invNo: item.invNo,
          productName: item.name,
          qtyOrdered: ordered,
          qtyReceived: received,
          qtyDamaged: 0,
          orderPrice,
          salePrice: Number(item.salePrice),
          discount: 0,
        },
      ];
    });
  }

  function closeSupplierLookup() {
    setSupplierOpen(false);
    setOrderSupplierLookupOpen(false);
  }

  const qtyHeader = (top: string, bottom: string) => (
    <span className="epos-order-line-th-stack">
      {top}
      <br />
      {bottom}
    </span>
  );

  const lineColumns = orderOutOfStock
    ? [
        { key: "productName", header: "Product Name", width: "220px", minWidth: "220px" },
        { key: "description", header: "Description", width: "130px", minWidth: "130px" },
        {
          key: "qtyOrdered",
          header: qtyHeader("Qty", "Ordered"),
          align: "right" as const,
          width: "92px",
          minWidth: "92px",
          headerClassName: "epos-order-line-th-center",
        },
        {
          key: "orderPrice",
          header: qtyHeader("Ordered", "Price"),
          align: "right" as const,
          width: "100px",
          minWidth: "100px",
          headerClassName: "epos-order-line-th-center",
        },
        {
          key: "salePrice",
          header: qtyHeader("Sale", "Price"),
          align: "right" as const,
          width: "92px",
          minWidth: "92px",
          headerClassName: "epos-order-line-th-center",
        },
        { key: "discount", header: "Discount", align: "right" as const, width: "84px", minWidth: "84px" },
        { key: "tax", header: "Tax", align: "right" as const, width: "76px", minWidth: "76px" },
        {
          key: "profit",
          header: qtyHeader("Profit", "Margin"),
          align: "right" as const,
          width: "100px",
          minWidth: "100px",
          headerClassName: "epos-order-line-th-center",
        },
        { key: "total", header: "Total", align: "right" as const, width: "92px", minWidth: "92px" },
        { key: "action", header: "Action", width: "68px", minWidth: "68px" },
      ]
    : [
        { key: "productName", header: "Product Name", width: "220px", minWidth: "220px" },
        { key: "description", header: "Description", width: "130px", minWidth: "130px" },
        {
          key: "qtyOrdered",
          header: qtyHeader("Qty", "Ordered"),
          align: "right" as const,
          width: "92px",
          minWidth: "92px",
          headerClassName: "epos-order-line-th-center",
        },
        {
          key: "qtyReceived",
          header: qtyHeader("Qty", "Received"),
          align: "right" as const,
          width: "92px",
          minWidth: "92px",
          headerClassName: "epos-order-line-th-center",
        },
        {
          key: "qtyDamaged",
          header: qtyHeader("Qty", "Damaged"),
          align: "right" as const,
          width: "92px",
          minWidth: "92px",
          headerClassName: "epos-order-line-th-center",
        },
        {
          key: "orderPrice",
          header: qtyHeader("Ordered", "Price"),
          align: "right" as const,
          width: "100px",
          minWidth: "100px",
          headerClassName: "epos-order-line-th-center",
        },
        {
          key: "salePrice",
          header: qtyHeader("Sale", "Price"),
          align: "right" as const,
          width: "92px",
          minWidth: "92px",
          headerClassName: "epos-order-line-th-center",
        },
        {
          key: "prevReceived",
          header: qtyHeader("Prev Recvd", "Qty"),
          align: "right" as const,
          width: "108px",
          minWidth: "108px",
          headerClassName: "epos-order-line-th-center",
        },
        { key: "discount", header: "Discount", align: "right" as const, width: "84px", minWidth: "84px" },
        { key: "tax", header: "Tax", align: "right" as const, width: "76px", minWidth: "76px" },
        {
          key: "profit",
          header: qtyHeader("Profit", "Margin"),
          align: "right" as const,
          width: "100px",
          minWidth: "100px",
          headerClassName: "epos-order-line-th-center",
        },
        { key: "total", header: "Total", align: "right" as const, width: "92px", minWidth: "92px" },
        { key: "action", header: "Action", width: "68px", minWidth: "68px" },
      ];

  return (
    <>
      <ResizableSplit
        className="epos-split-order"
        initialLeftWidth={480}
        minLeftWidth={360}
        maxLeftWidth={820}
        left={
          <Panel title="Inventories" className="epos-order-inventories-panel">
          <div className="epos-search epos-order-search">
            <OrderSearchField
              value={query}
              onChange={(value) => {
                setQuery(value);
                setSelectedInventory(0);
              }}
            />
            <span className="epos-order-field-label">Qty</span>
            <input
              className="epos-order-qty-input"
              value={qty}
              onChange={(event) => setQty(event.target.value)}
            />
            <span className="epos-order-field-label">Price</span>
            <input
              className="epos-order-price-input"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
            <button
              type="button"
              className="epos-search-add epos-order-cart-btn"
              title="Add to order"
              aria-label="Add to order"
              onClick={() => {
                if (!current) return;
                addProduct(current, Number(qty) || 1, Number(price) || Number(current.orderPrice));
              }}
            >
              <Image src="/icons/order-inventory.ico" alt="" width={18} height={18} unoptimized />
            </button>
          </div>
          <SearchResultsFrame loading={inventorySearchLoading} className="epos-order-inventory-results">
            <DataGrid
              tableClassName="epos-inventory-search"
              selectedIndex={filtered.length > 0 ? selectedInventory : undefined}
              onSelect={(index) => {
                setSelectedInventory(index);
                const item = filtered[index];
                if (!item) return;
                setPrice(item.orderPrice);
              }}
              onDoubleClick={(index) => {
                const item = filtered[index];
                if (!item) return;
                addProduct(item, Number(qty) || 1, Number(item.orderPrice));
              }}
              rows={filtered.map((item) => ({
                name: item.name,
                inStock: item.inStock,
                orderPrice: item.orderPrice,
              }))}
              columns={[
                {
                  key: "name",
                  header: "Product Name",
                  render: (row) => <HighlightMatch text={String(row.name)} query={searchText} />,
                },
                { key: "inStock", header: "In Stock", align: "right" },
                { key: "orderPrice", header: "Order Price", align: "right" },
              ]}
            />
          </SearchResultsFrame>
          </Panel>
        }
        right={
          <Panel title="Order Detail" className="epos-order-panel">
          <div className="epos-sale-tabs">
            {(["Discount Fixed", "Discount %Age"] as const).map((tab) => (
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
          <div className="epos-sale-detail-title">Order Detail</div>
          <div className="epos-form-grid order-form-grid">
            <span>Order No:</span>
            <input readOnly value="ORD-xxxxxx" />
            <span>Order Date:</span>
            <EposDateField value={orderDate} onChange={setOrderDate} />
            <span>Delivery Date:</span>
            <EposDateField value={deliveryDate} onChange={setDeliveryDate} />
            <span>Order Status:</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option>Placed</option>
              <option>Received</option>
            </select>
            <span className="epos-required-label">* Supplier:</span>
            <div className="epos-order-supplier-field">
              <input
                readOnly
                value={supplier}
                className={`epos-order-supplier-input ${!supplier ? "required" : ""}`}
                onClick={openSupplierLookup}
                onFocus={openSupplierLookup}
              />
              <button
                type="button"
                className="epos-field-dropdown"
                aria-label="Choose supplier"
                onClick={openSupplierLookup}
              />
              {supplierOpen ? (
                <>
                  <BlockingBackdrop onDismiss={closeSupplierLookup} />
                  <div className="epos-supplier-lookup epos-order-supplier-lookup">
                    <div className="epos-supplier-lookup-head">
                      <ModalChromeClose onClick={closeSupplierLookup} />
                    </div>
                    <DataGrid
                      selectedIndex={Math.max(
                        0,
                        suppliers.findIndex((row) => row.company === supplier),
                      )}
                      onSelect={(index) => {
                        const row = suppliers[index];
                        if (row) setSupplier(row.company);
                        closeSupplierLookup();
                      }}
                      onDoubleClick={(index) => {
                        const row = suppliers[index];
                        if (row) setSupplier(row.company);
                        closeSupplierLookup();
                      }}
                      rows={suppliers.map((row) => ({
                        no: row.no,
                        barcode: row.barcode,
                        company: row.company,
                        contactPerson: row.contactPerson,
                      }))}
                      columns={[
                        { key: "no", header: "Supplier No" },
                        { key: "barcode", header: "Barcode" },
                        { key: "company", header: "Company Name" },
                        { key: "contactPerson", header: "Contact Person" },
                      ]}
                    />
                  </div>
                </>
              ) : null}
            </div>
            <span>Purchase Order No:</span>
            <input value={purchaseOrderNo} onChange={(event) => setPurchaseOrderNo(event.target.value)} />
            <span />
            <button type="button" className="epos-btn epos-order-search-btn">
              Search
            </button>
          </div>
          <div className="epos-order-line-search">
            <span>Search</span>
            <input
              value={lineQuery}
              onChange={(event) => setLineQuery(event.target.value)}
              placeholder=""
            />
          </div>
          <SearchResultsFrame loading={lineSearchLoading} className="epos-order-lines">
            <div className="epos-order-lines-scroll">
              <DataGrid
                tableClassName={`epos-order-lines-grid${orderOutOfStock ? " epos-order-lines-grid-outofstock" : ""}`}
                selectedIndex={visibleLines.length > 0 ? Math.min(selectedLine, visibleLines.length - 1) : undefined}
                onSelect={setSelectedLine}
                rows={visibleLines.map((line, index) => {
                  const qtyValue = line.qtyReceived || line.qtyOrdered;
                  const total = qtyValue * line.orderPrice - line.discount;
                  const margin = line.salePrice
                    ? ((line.salePrice - line.orderPrice) / line.salePrice) * 100
                    : 0;
                  return {
                    productName: line.productName,
                    description: "",
                    qtyOrdered: line.qtyOrdered.toFixed(2),
                    qtyReceived: line.qtyReceived.toFixed(2),
                    qtyDamaged: line.qtyDamaged.toFixed(2),
                    orderPrice: line.orderPrice.toFixed(2),
                    salePrice: line.salePrice.toFixed(2),
                    prevReceived: "0.00",
                    discount: line.discount.toFixed(2),
                    tax: "0.00",
                    profit: `${margin.toFixed(2)}%`,
                    total: total.toFixed(2),
                    action:
                      selectedLine === index ? (
                        <span className="epos-order-line-action" aria-hidden>
                          ✎
                        </span>
                      ) : (
                        ""
                      ),
                  };
                })}
                columns={lineColumns}
              />
              {!orderOutOfStock ? (
                <div className="epos-order-grid-totals">
                  <span />
                  <span className="epos-order-grid-totals-label">Total</span>
                  <span />
                  <span className="num">{totals.ordered.toFixed(2)}</span>
                  <span className="num">{totals.received.toFixed(2)}</span>
                  <span className="num">{totals.damaged.toFixed(2)}</span>
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              ) : (
                <div className="epos-order-grid-totals epos-order-grid-totals-outofstock">
                  <span />
                  <span className="epos-order-grid-totals-label">Total</span>
                  <span />
                  <span className="num">{totals.ordered.toFixed(2)}</span>
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>
          </SearchResultsFrame>
          <div className="epos-sale-footer epos-order-footer">
            <div className="epos-order-footer-left">
              <div className="epos-order-comments-label">Comments</div>
              <textarea className="epos-order-comments" />
              <div className="epos-actions epos-order-actions">
                <button type="button" className="epos-btn" onClick={openInvoice}>
                  Save Order
                </button>
                <button
                  type="button"
                  className="epos-btn"
                  onClick={() => {
                    if (orderOutOfStock) {
                      setLines([]);
                    } else {
                      resetReceivedOrderState({
                        setQuery,
                        setQty,
                        setPrice,
                        setSelectedInventory,
                        setLines,
                        setStatus,
                        setSupplier,
                        setPurchaseOrderNo,
                        setOrderDate,
                        setDeliveryDate,
                        setLineQuery,
                      });
                    }
                    closeSupplierLookup();
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
            <div className="epos-totals epos-order-totals">
              <div className="epos-order-summary-grid">
                <span>Total Tax:</span>
                <input defaultValue="0" readOnly />
                <span>Total Discount:</span>
                <input defaultValue="0" readOnly />
              </div>
              <div className="epos-order-subtotal-label">Sub Total</div>
              <div className="sub">{totals.amount.toFixed(2)}</div>
              <div className="epos-order-total-label">Total</div>
              <div className="grand">{totals.amount.toFixed(2)}</div>
            </div>
          </div>
          </Panel>
        }
      />
      <AutoOrderDialog />
      <InvoicePreview />
      <CustomerLookup />
    </>
  );
}

function OrderSearchField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="epos-search-input-wrap">
      <input
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {value ? (
        <button
          type="button"
          className="epos-search-clear"
          aria-label="Clear search"
          onClick={() => onChange("")}
        >
          ×
        </button>
      ) : null}
    </div>
  );
}