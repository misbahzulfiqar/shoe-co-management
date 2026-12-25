"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { customers as initialCustomers, type CustomerRecord } from "@/lib/epos/mockData";
import { InventoryFunctionsBar } from "./InventoryFunctionsBar";
import { BlockingBackdrop } from "./ModalBackdrop";
import { RIBBONS, TABS, tabFromPath, type RibbonButton } from "./ribbonConfig";

function isSelectAllColumnLabel(label: string) {
  return label === "(Select All)" || label === "Select All";
}

function defaultRibbonCheckChecked(check: string, activeTab: string) {
  if (isSelectAllColumnLabel(check)) {
    return false;
  }
  return (
    check.startsWith("All") ||
    check === "Restore Layout" ||
    check === "Product Name" ||
    check === "Customer No" ||
    check === "Supplier No" ||
    check === "Order No" ||
    ((activeTab === "sales" || activeTab === "customers") && check === "Barcode") ||
    (activeTab === "customers" && check === "First Name")
  );
}

function RibbonColumnList({
  checks,
  checkIcons,
  activeTab,
}: {
  checks: string[];
  checkIcons?: string[];
  activeTab: string;
}) {
  const selectAllRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const selectAll = selectAllRef.current;
    if (!selectAll) {
      return;
    }
    const columnChecks = checks.filter((label) => !isSelectAllColumnLabel(label));
    if (columnChecks.length === 0) {
      selectAll.indeterminate = false;
      return;
    }
    const checkedCount = columnChecks.filter((label) =>
      defaultRibbonCheckChecked(label, activeTab),
    ).length;
    selectAll.checked = checkedCount === columnChecks.length;
    selectAll.indeterminate = checkedCount > 0 && checkedCount < columnChecks.length;
  }, [activeTab, checks]);

  return (
    <div className="epos-ribbon-column-list epos-win-scrollbar">
      {checks.map((check, checkIndex) => (
        <label className="epos-check" key={`${check}-${checkIndex}`}>
          <input
            ref={isSelectAllColumnLabel(check) ? selectAllRef : undefined}
            type="checkbox"
            defaultChecked={defaultRibbonCheckChecked(check, activeTab)}
          />
          {checkIcons?.[checkIndex] ? (
            <Image src={checkIcons[checkIndex]} alt="" width={16} height={16} unoptimized />
          ) : null}
          {check}
        </label>
      ))}
    </div>
  );
}

function RibbonCategoryGrid({ items }: { items: string[] }) {
  return (
    <div className="epos-ribbon-category-panel">
      <div className="epos-ribbon-category-list epos-win-scrollbar epos-win-scrollbar-extended">
        <div className="epos-ribbon-category-grid">
          {items.map((name) => {
            const isAll = name === "All Inventories" || name === "All Customers";
            return (
              <label className="epos-category-item" key={name}>
                <input type="checkbox" defaultChecked={isAll} />
                <span className="epos-category-swatch" aria-hidden="true" />
                <span className={`epos-category-text${isAll ? " epos-category-text-all" : ""}`}>
                  {name}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export type SaleMode = "cash" | "customer" | "refund" | "inprogress" | "installment";

export type SaleDraftLine = {
  name: string;
  qty: number;
  price: number;
  total: number;
};

type ShellContextValue = {
  paymentOpen: boolean;
  invoiceOpen: boolean;
  saleMode: SaleMode;
  saleHistoryOpen: boolean;
  inProgressHistoryOpen: boolean;
  customerLookupOpen: boolean;
  customerFormOpen: boolean;
  customerFormMode: "add" | "modify";
  customerPaymentsOpen: boolean;
  customerRecords: CustomerRecord[];
  selectedCustomerNo: string;
  printerWarning: boolean;
  selectedCustomer: string;
  inventoryFormOpen: boolean;
  inventoryFormMode: "add" | "modify";
  inventoryFormTab: "Inventory" | "Batches";
  inventoryAdjustOpen: boolean;
  inventoryDamageOpen: boolean;
  inventoryImportOpen: boolean;
  inventoryFunctionsOpen: boolean;
  inventoryDeleteTick: number;
  selectedInventoryNo: string;
  orderNewTick: number;
  orderSupplierLookupOpen: boolean;
  orderOutOfStock: boolean;
  orderAutoOrderOpen: boolean;
  orderAutoOrderTick: number;
  orderAutoOrderPayload: { company: string; supplier: string };
  supplierFormOpen: boolean;
  supplierFormMode: "add" | "modify";
  supplierPaymentOpen: boolean;
  supplierHistoryOpen: boolean;
  activeReport: string;
  saleLines: SaleDraftLine[];
  saleResetTick: number;
  setSaleLines: (lines: SaleDraftLine[]) => void;
  resetSaleDraft: () => void;
  openPayment: () => void;
  closePayment: () => void;
  openInvoice: () => void;
  closeInvoice: () => void;
  setSaleMode: (mode: SaleMode) => void;
  setSaleHistoryOpen: (open: boolean) => void;
  setInProgressHistoryOpen: (open: boolean) => void;
  setCustomerLookupOpen: (open: boolean) => void;
  setCustomerFormOpen: (open: boolean) => void;
  setCustomerFormMode: (mode: "add" | "modify") => void;
  setCustomerPaymentsOpen: (open: boolean) => void;
  setCustomerRecords: Dispatch<SetStateAction<CustomerRecord[]>>;
  setSelectedCustomerNo: (customerNo: string) => void;
  setPrinterWarning: (open: boolean) => void;
  setSelectedCustomer: (name: string) => void;
  setInventoryFormOpen: (open: boolean) => void;
  setInventoryFormMode: (mode: "add" | "modify") => void;
  setInventoryFormTab: (tab: "Inventory" | "Batches") => void;
  setInventoryAdjustOpen: (open: boolean) => void;
  setInventoryDamageOpen: (open: boolean) => void;
  setInventoryImportOpen: (open: boolean) => void;
  setInventoryFunctionsOpen: (open: boolean) => void;
  setInventoryDeleteTick: (tick: number) => void;
  setSelectedInventoryNo: (invNo: string) => void;
  setOrderSupplierLookupOpen: (open: boolean) => void;
  setOrderOutOfStock: (open: boolean) => void;
  setOrderAutoOrderOpen: (open: boolean) => void;
  submitAutoOrder: (payload: { company: string; supplier: string }) => void;
  setSupplierFormOpen: (open: boolean) => void;
  setSupplierFormMode: (mode: "add" | "modify") => void;
  setSupplierPaymentOpen: (open: boolean) => void;
  setSupplierHistoryOpen: (open: boolean) => void;
  setActiveReport: (report: string) => void;
};

const ShellContext = createContext<ShellContextValue | null>(null);

export function useEposShell() {
  const value = useContext(ShellContext);
  if (!value) {
    throw new Error("useEposShell must be used inside EposShell");
  }
  return value;
}

export function EposShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const activeTab = tabFromPath(pathname);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [saleMode, setSaleMode] = useState<SaleMode>("cash");
  const [saleHistoryOpen, setSaleHistoryOpen] = useState(false);
  const [inProgressHistoryOpen, setInProgressHistoryOpen] = useState(false);
  const [customerLookupOpen, setCustomerLookupOpen] = useState(false);
  const [customerFormOpen, setCustomerFormOpen] = useState(false);
  const [customerFormMode, setCustomerFormMode] = useState<"add" | "modify">("add");
  const [customerPaymentsOpen, setCustomerPaymentsOpen] = useState(false);
  const [customerRecords, setCustomerRecords] = useState<CustomerRecord[]>(initialCustomers);
  const [selectedCustomerNo, setSelectedCustomerNo] = useState("");
  const [printerWarning, setPrinterWarning] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [inventoryFormOpen, setInventoryFormOpen] = useState(false);
  const [inventoryFormMode, setInventoryFormMode] = useState<"add" | "modify">("add");
  const [inventoryFormTab, setInventoryFormTab] = useState<"Inventory" | "Batches">("Inventory");
  const [inventoryAdjustOpen, setInventoryAdjustOpen] = useState(false);
  const [inventoryDamageOpen, setInventoryDamageOpen] = useState(false);
  const [inventoryImportOpen, setInventoryImportOpen] = useState(false);
  const [inventoryFunctionsOpen, setInventoryFunctionsOpen] = useState(false);
  const inventoryFunctionsGroupRef = useRef<HTMLDivElement>(null);
  const [inventoryFunctionsPos, setInventoryFunctionsPos] = useState<{ top: number; left: number } | null>(
    null,
  );
  const [inventoryDeleteTick, setInventoryDeleteTick] = useState(0);
  const [selectedInventoryNo, setSelectedInventoryNo] = useState("INV-000009");
  const [orderNewTick, setOrderNewTick] = useState(0);
  const [orderSupplierLookupOpen, setOrderSupplierLookupOpen] = useState(false);
  const [orderOutOfStock, setOrderOutOfStock] = useState(false);
  const [orderAutoOrderOpen, setOrderAutoOrderOpen] = useState(false);
  const [orderAutoOrderTick, setOrderAutoOrderTick] = useState(0);
  const [orderAutoOrderPayload, setOrderAutoOrderPayload] = useState({ company: "", supplier: "" });
  const [supplierFormOpen, setSupplierFormOpen] = useState(false);
  const [supplierFormMode, setSupplierFormMode] = useState<"add" | "modify">("add");
  const [supplierPaymentOpen, setSupplierPaymentOpen] = useState(false);
  const [supplierHistoryOpen, setSupplierHistoryOpen] = useState(false);
  const [activeReport, setActiveReport] = useState("Inventory 40 Barcode Labels Report");
  const [saleLines, setSaleLines] = useState<SaleDraftLine[]>([]);
  const [saleResetTick, setSaleResetTick] = useState(0);

  const context = useMemo(
    () => ({
      paymentOpen,
      invoiceOpen,
      saleMode,
      saleHistoryOpen,
      inProgressHistoryOpen,
      customerLookupOpen,
      customerFormOpen,
      customerFormMode,
      customerPaymentsOpen,
      customerRecords,
      selectedCustomerNo,
      printerWarning,
      selectedCustomer,
      inventoryFormOpen,
      inventoryFormMode,
      inventoryFormTab,
      inventoryAdjustOpen,
      inventoryDamageOpen,
      inventoryImportOpen,
      inventoryFunctionsOpen,
      inventoryDeleteTick,
      selectedInventoryNo,
      orderNewTick,
      orderSupplierLookupOpen,
      orderOutOfStock,
      orderAutoOrderOpen,
      orderAutoOrderTick,
      orderAutoOrderPayload,
      supplierFormOpen,
      supplierFormMode,
      supplierPaymentOpen,
      supplierHistoryOpen,
      activeReport,
      saleLines,
      saleResetTick,
      setSaleLines,
      resetSaleDraft: () => {
        setSaleLines([]);
        setSaleResetTick((tick) => tick + 1);
      },
      openPayment: () => setPaymentOpen(true),
      closePayment: () => setPaymentOpen(false),
      openInvoice: () => setInvoiceOpen(true),
      closeInvoice: () => setInvoiceOpen(false),
      setSaleMode,
      setSaleHistoryOpen,
      setInProgressHistoryOpen,
      setCustomerLookupOpen,
      setCustomerFormOpen,
      setCustomerFormMode,
      setCustomerPaymentsOpen,
      setCustomerRecords,
      setSelectedCustomerNo,
      setPrinterWarning,
      setSelectedCustomer,
      setInventoryFormOpen,
      setInventoryFormMode,
      setInventoryFormTab,
      setInventoryAdjustOpen,
      setInventoryDamageOpen,
      setInventoryImportOpen,
      setInventoryFunctionsOpen,
      setInventoryDeleteTick,
      setSelectedInventoryNo,
      setOrderSupplierLookupOpen,
      setOrderOutOfStock,
      setOrderAutoOrderOpen,
      submitAutoOrder: (payload: { company: string; supplier: string }) => {
        setOrderAutoOrderPayload(payload);
        setOrderAutoOrderTick((tick) => tick + 1);
        setOrderAutoOrderOpen(false);
      },
      setSupplierFormOpen,
      setSupplierFormMode,
      setSupplierPaymentOpen,
      setSupplierHistoryOpen,
      setActiveReport,
    }),
    [
      paymentOpen,
      invoiceOpen,
      saleMode,
      saleHistoryOpen,
      inProgressHistoryOpen,
      customerLookupOpen,
      customerFormOpen,
      customerFormMode,
      customerPaymentsOpen,
      customerRecords,
      selectedCustomerNo,
      printerWarning,
      selectedCustomer,
      inventoryFormOpen,
      inventoryFormMode,
      inventoryFormTab,
      inventoryAdjustOpen,
      inventoryDamageOpen,
      inventoryImportOpen,
      inventoryFunctionsOpen,
      inventoryDeleteTick,
      selectedInventoryNo,
      orderNewTick,
      orderSupplierLookupOpen,
      orderOutOfStock,
      orderAutoOrderOpen,
      orderAutoOrderTick,
      orderAutoOrderPayload,
      supplierFormOpen,
      supplierFormMode,
      supplierPaymentOpen,
      supplierHistoryOpen,
      activeReport,
      saleLines,
      saleResetTick,
    ],
  );

  function handleRibbon(button: RibbonButton) {
    if (button.report) {
      setActiveReport(button.report);
      router.push("/reports");
      return;
    }

    const action = button.action;
    if (!action) return;

    switch (action) {
      case "new-sale":
        setSaleMode("cash");
        setSelectedCustomer("");
        router.push("/pos");
        break;
      case "payment":
        router.push("/pos");
        setPaymentOpen(true);
        break;
      case "cash-sale":
        setSaleMode("cash");
        setSelectedCustomer("");
        router.push("/pos");
        break;
      case "customer-sale":
        setSaleMode("customer");
        router.push("/pos");
        break;
      case "refund":
        setSaleMode("refund");
        router.push("/pos");
        break;
      case "inprogress":
        setSaleMode("inprogress");
        router.push("/pos");
        break;
      case "installment":
        setSaleMode("installment");
        router.push("/pos");
        break;
      case "sale-history":
        setSaleHistoryOpen(true);
        router.push("/pos");
        break;
      case "inprogress-history":
        setInProgressHistoryOpen(true);
        router.push("/pos");
        break;
      case "cash-register":
        router.push("/cash");
        break;
      case "customer-add":
        setCustomerFormMode("add");
        setCustomerFormOpen(true);
        router.push("/customers");
        break;
      case "customer-modify":
        setCustomerFormMode("modify");
        setCustomerFormOpen(true);
        router.push("/customers");
        break;
      case "customer-accounts":
      case "customer-history":
        setCustomerPaymentsOpen(true);
        router.push("/customers");
        break;
      case "customer-lookup":
        setCustomerLookupOpen(true);
        router.push("/customers");
        break;
      case "order":
        router.push("/purchases");
        break;
      case "print-order":
        router.push("/purchases");
        setInvoiceOpen(true);
        break;
      case "order-new":
        setOrderNewTick((tick) => tick + 1);
        setOrderSupplierLookupOpen(false);
        setOrderOutOfStock(false);
        router.push("/purchases");
        break;
      case "order-find-supplier":
        setOrderSupplierLookupOpen(true);
        router.push("/purchases");
        break;
      case "order-find-customer":
        setCustomerLookupOpen(true);
        router.push("/purchases");
        break;
      case "order-out-of-stock":
        setOrderOutOfStock(true);
        setOrderNewTick((tick) => tick + 1);
        router.push("/purchases");
        break;
      case "order-save":
        router.push("/purchases");
        setInvoiceOpen(true);
        break;
      case "order-auto-order":
        setOrderAutoOrderOpen(true);
        router.push("/purchases");
        break;
      case "supplier-add":
        setSupplierFormMode("add");
        setSupplierFormOpen(true);
        router.push("/suppliers");
        break;
      case "supplier-modify":
        setSupplierFormMode("modify");
        setSupplierFormOpen(true);
        router.push("/suppliers");
        break;
      case "supplier-payment":
        setSupplierPaymentOpen(true);
        router.push("/suppliers");
        break;
      case "supplier-history":
        setSupplierHistoryOpen(true);
        router.push("/suppliers");
        break;
      case "inventory-add":
        setInventoryFormMode("add");
        setInventoryFormTab("Inventory");
        setInventoryFormOpen(true);
        router.push("/inventory");
        break;
      case "inventory-modify":
        setInventoryFormMode("modify");
        setInventoryFormTab("Inventory");
        setInventoryFormOpen(true);
        router.push("/inventory");
        break;
      case "inventory-delete":
        setInventoryDeleteTick((tick) => tick + 1);
        router.push("/inventory");
        break;
      case "inventory-functions":
        setInventoryFunctionsOpen(!inventoryFunctionsOpen);
        router.push("/inventory");
        break;
      case "inventory-adjust":
        setInventoryFunctionsOpen(false);
        setInventoryAdjustOpen(true);
        router.push("/inventory");
        break;
      case "inventory-history":
        setSaleHistoryOpen(true);
        router.push("/inventory");
        break;
      default: {
        const exhaustive: never = action;
        return exhaustive;
      }
    }
  }

  useLayoutEffect(() => {
    if (!inventoryFunctionsOpen || activeTab !== "inventory") {
      setInventoryFunctionsPos(null);
      return;
    }

    const anchor = inventoryFunctionsGroupRef.current;
    if (!anchor) return;

    const updatePosition = () => {
      const rect = anchor.getBoundingClientRect();
      setInventoryFunctionsPos({ top: rect.bottom, left: rect.left });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [inventoryFunctionsOpen, activeTab]);

  return (
    <ShellContext.Provider value={context}>
      <div className="epos-app">
        <div className="epos-titlebar">
          <div className="epos-title-left">
            <div className="epos-brand">
              <Image src="/shoe-co-logo.png" alt="Shoe Co" width={102} height={60} className="epos-brand-logo" unoptimized />
            </div>
            <div className="epos-tabs">
              {TABS.map((tab) => (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={`epos-tab ${activeTab === tab.id ? "active" : ""}`}
                >
                  {tab.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="epos-title-right">
            <span className="epos-live-logo">
              Shoe <span>Co</span>
            </span>
            <span className="epos-lang">English</span>
            <div className="epos-winbtns">
              <button type="button">_</button>
              <button type="button">□</button>
              <button type="button" className="close">
                ×
              </button>
            </div>
          </div>
        </div>

        {printerWarning ? (
          <div className="epos-printer-warning">
            Printer is not attached. Please attach printer to configured USB port and try again.
          </div>
        ) : null}

        <div className="epos-ribbon-region">
          <div className={`epos-ribbon${activeTab === "reports" ? " epos-ribbon-reports" : ""}`}>
          {RIBBONS[activeTab].map((group, index) => (
            <div
              className="epos-ribbon-group"
              key={index}
              ref={group.caption === "Inventory Functions" ? inventoryFunctionsGroupRef : undefined}
            >
              <div className="epos-ribbon-group-body">
                {group.buttons?.map((button) => (
                  <button
                    key={button.label}
                    type="button"
                    className={`epos-ribbon-btn${
                      button.action === "inventory-functions" && inventoryFunctionsOpen
                        ? " epos-ribbon-btn-active"
                        : ""
                    }`}
                    onClick={() => handleRibbon(button)}
                  >
                    <span className="icon">{button.icon}</span>
                    <span className="label">{button.label}</span>
                  </button>
                ))}
                {group.categoryGrid && group.checks ? (
                  <RibbonCategoryGrid items={group.checks} />
                ) : null}
                {group.checks && !group.categoryGrid ? (
                  <div
                    className={`epos-ribbon-stack${
                      group.caption === "Search Columns" ? " epos-ribbon-search-columns" : ""
                    }`}
                  >
                    {group.caption === "Search Columns" || group.checks.length > 3 ? (
                      <RibbonColumnList
                        checks={group.checks}
                        checkIcons={group.checkIcons}
                        activeTab={activeTab}
                      />
                    ) : (
                      group.checks.map((check, checkIndex) => (
                        <label className="epos-check" key={`${check}-${checkIndex}`}>
                          <input
                            type="checkbox"
                            defaultChecked={defaultRibbonCheckChecked(check, activeTab)}
                          />
                          {group.checkIcons?.[checkIndex] ? (
                            <Image
                              src={group.checkIcons[checkIndex]}
                              alt=""
                              width={16}
                              height={16}
                              unoptimized
                            />
                          ) : null}
                          {check}
                        </label>
                      ))
                    )}
                  </div>
                ) : null}
                {group.checksRight && !group.categoryGrid ? (
                  <div className="epos-ribbon-stack">
                    {group.checksRight.map((check) => (
                      <label className="epos-check" key={check}>
                        <input type="checkbox" />
                        {check}
                      </label>
                    ))}
                  </div>
                ) : null}
              </div>
              {group.caption ? <div className="epos-ribbon-caption">{group.caption}</div> : null}
            </div>
          ))}
          </div>
        </div>

        {inventoryFunctionsOpen && activeTab === "inventory" && inventoryFunctionsPos ? (
          <>
            <BlockingBackdrop
              className="epos-inventory-functions-backdrop"
              label="Close inventory functions"
              onDismiss={() => setInventoryFunctionsOpen(false)}
            />
            <InventoryFunctionsBar
              className="epos-inventory-functions-overlay"
              style={{ top: inventoryFunctionsPos.top, left: inventoryFunctionsPos.left }}
              onAttachImage={() => {
                setInventoryFunctionsOpen(false);
                const input = document.createElement("input");
                input.type = "file";
                input.accept = "image/*";
                input.click();
              }}
              onInventoryKit={() => {
                setInventoryFunctionsOpen(false);
                router.push("/inventory/kits");
              }}
              onDamage={() => {
                setInventoryFunctionsOpen(false);
                setInventoryDamageOpen(true);
              }}
              onStockAdjust={() => {
                setInventoryFunctionsOpen(false);
                setInventoryAdjustOpen(true);
              }}
              onImportExport={() => {
                setInventoryFunctionsOpen(false);
                setInventoryImportOpen(true);
              }}
              onBatchInfo={() => {
                setInventoryFunctionsOpen(false);
                setInventoryFormMode("modify");
                setInventoryFormTab("Batches");
                setInventoryFormOpen(true);
              }}
            />
          </>
        ) : null}

        <div className="epos-main">{children}</div>

        <div className="epos-status">
          <span>Shoe Co &nbsp; Copyright © 2026 Shoe Co</span>
          <span>Terminal No : HDM &nbsp; | &nbsp; Version 7.0.16.103</span>
        </div>
      </div>
    </ShellContext.Provider>
  );
}
