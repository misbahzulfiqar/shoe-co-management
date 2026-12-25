"use client";

import { useEffect, useRef, useState } from "react";
import {
  inventoryCategories,
  inventoryTypes,
  type InventoryRecord,
} from "@/lib/epos/mockData";
import { EposDateField } from "./EposDateField";
import { ModalChromeClose } from "./EposChrome";
import { ModalBackdrop } from "./ModalBackdrop";
import { useEposShell } from "./EposShell";
import { useModalVerticalResize } from "./useModalVerticalResize";

function InventoryActionHeader({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="epos-inventory-action-head">
      <h2>{title}</h2>
      <ModalChromeClose onClick={onClose} />
    </div>
  );
}

function InventoryActionBody({
  invNo,
  qtyLabel,
  qty,
  qtyInvalid,
  onQtyChange,
  description,
  onDescriptionChange,
  saveDisabled,
  onSave,
  onCancel,
}: {
  invNo: string;
  qtyLabel: string;
  qty: string;
  qtyInvalid: boolean;
  onQtyChange: (value: string) => void;
  description: string;
  onDescriptionChange: (value: string) => void;
  saveDisabled: boolean;
  onSave: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="epos-inventory-action-body">
      <div className="epos-inventory-action-row">
        <span className="epos-inventory-action-label">Selected Inventory</span>
        <span className="epos-inventory-action-value">{invNo}</span>
      </div>
      <div className="epos-inventory-action-row epos-inventory-action-row-field">
        <label className="epos-inventory-action-label" htmlFor="inventory-adjust-qty">
          {qtyLabel}
        </label>
        <div className={`epos-inventory-qty-field${qtyInvalid ? " invalid" : ""}`}>
          {qtyInvalid ? <span className="epos-field-error-icon" aria-hidden="true" /> : null}
          <input
            id="inventory-adjust-qty"
            className="required"
            value={qty}
            onChange={(event) => onQtyChange(event.target.value)}
          />
        </div>
      </div>
      <div className="epos-inventory-action-row epos-inventory-action-row-field">
        <label className="epos-inventory-action-label" htmlFor="inventory-adjust-description">
          Description
        </label>
        <textarea
          id="inventory-adjust-description"
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
        />
      </div>
      <div className="epos-actions epos-inventory-action-actions">
        <button type="button" className="epos-btn" disabled={saveDisabled} onClick={onSave}>
          Save
        </button>
        <button type="button" className="epos-btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

function ModalVerticalResizeGrip({
  edge,
  onBegin,
}: {
  edge: "top" | "bottom";
  onBegin: (edge: "top" | "bottom", clientY: number) => void;
}) {
  return (
    <button
      type="button"
      className={`epos-modal-resize-grip epos-modal-resize-grip-${edge}`}
      aria-label="Resize window height"
      onMouseDown={(event) => {
        event.preventDefault();
        onBegin(edge, event.clientY);
      }}
    />
  );
}

function emptyRecord(): InventoryRecord {
  return {
    invNo: "INV-xxxxxx",
    barcode: "",
    productName: "",
    description: "",
    type: "",
    category: "",
    inStock: "0",
    unitPrice: "0",
    damagedQty: "",
    supplier: "",
    company: "",
    orderPrice: "0",
    retail: "0",
  };
}

export function InventoryFormDialog({
  record,
  onSaved,
}: {
  record?: InventoryRecord;
  onSaved: (record: InventoryRecord) => void;
}) {
  const {
    inventoryFormOpen,
    inventoryFormMode,
    inventoryFormTab,
    setInventoryFormOpen,
    setInventoryFormTab,
  } = useEposShell();
  const formRef = useRef<HTMLFormElement>(null);
  const [tab, setTab] = useState<"Inventory" | "Batches">("Inventory");

  useEffect(() => {
    if (inventoryFormOpen) {
      setTab(inventoryFormTab);
    }
  }, [inventoryFormOpen, inventoryFormTab]);
  const [success, setSuccess] = useState(false);
  const [availableFrom, setAvailableFrom] = useState("18/12/2015");
  const [availableTo, setAvailableTo] = useState("");
  const { height, resizing, beginResize, resetHeight } = useModalVerticalResize(480);
  const isAdd = inventoryFormMode === "add";
  const initial = isAdd ? emptyRecord() : (record ?? emptyRecord());

  if (!inventoryFormOpen) return null;

  function closeForm() {
    setSuccess(false);
    setTab("Inventory");
    resetHeight();
    setInventoryFormOpen(false);
  }

  function save() {
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const productName = String(data.get("productName") ?? "").trim() || "Test Product";
    const retail = String(data.get("retail") ?? "0");
    onSaved({
      ...initial,
      invNo: isAdd ? `INV-${String(Date.now()).slice(-6)}` : initial.invNo,
      barcode: String(data.get("barcode") ?? ""),
      productName,
      type: String(data.get("type") ?? ""),
      category: String(data.get("category") ?? ""),
      inStock: String(data.get("total") ?? initial.inStock),
      unitPrice: retail,
      supplier: String(data.get("supplier") ?? ""),
      company: String(data.get("company") ?? ""),
      orderPrice: String(data.get("orderPrice") ?? "0"),
      retail,
    });
    setSuccess(true);
  }

  return (
    <ModalBackdrop onDismiss={closeForm}>
      <form
        key={`${inventoryFormMode}-${initial.invNo}`}
        ref={formRef}
        className={`epos-modal inventory-form${resizing ? " is-resizing" : ""}`}
        style={{ height }}
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <ModalVerticalResizeGrip edge="top" onBegin={beginResize} />
        <ModalVerticalResizeGrip edge="bottom" onBegin={beginResize} />
        <div className="epos-modal-title">
          <span>Shoe Co</span>
          <ModalChromeClose onClick={closeForm} />
        </div>
        <h2>Inventory</h2>
        <div className="epos-sale-tabs inventory-form-tabs">
          <button
            type="button"
            className={`epos-btn ${tab === "Inventory" ? "active" : ""}`}
            onClick={() => {
              setTab("Inventory");
              setInventoryFormTab("Inventory");
            }}
          >
            Inventory
          </button>
          <button
            type="button"
            className={`epos-btn ${tab === "Batches" ? "active" : ""}`}
            onClick={() => {
              setTab("Batches");
              setInventoryFormTab("Batches");
            }}
          >
            Batches
          </button>
        </div>
        <div className="inventory-form-body">
          {tab === "Inventory" ? (
            <div className="inventory-form-grid epos-win-scrollbar">
              <div>
                <div className="section-head">Identification/Barcodes</div>
                <label>Inventory No: <input readOnly value={isAdd ? "INV-xxxxxx" : initial.invNo} /></label>
                <label>Barcode: <input name="barcode" defaultValue={initial.barcode} /></label>
                <label>PE: <input name="pe" /></label>
                <label>* Product Name: <input name="productName" className={isAdd ? "required" : ""} defaultValue={initial.productName} /></label>
                <label>Supplier Code: <input name="supplierCode" /></label>
                <div className="section-head">Organization</div>
                <label>Supplier: <select name="supplier" defaultValue={initial.supplier}><option value=""> </option><option>Supplier-1</option><option>Supplier-2</option></select></label>
                <label>Company: <select name="company" defaultValue={initial.company}><option value=""> </option><option>BEECHAM PAKISTAN</option><option>A J & COMPANY</option></select></label>
                <div className="section-head">Qty Details</div>
                <label>Total: <input name="total" defaultValue={isAdd ? "0" : initial.inStock} /></label>
                <label>In Stock: <input readOnly defaultValue={isAdd ? "" : initial.inStock} /></label>
                <label>Minimum: <input defaultValue="0" /></label>
                <label>Maximum: <input defaultValue="0" /></label>
                <label>Box: <input defaultValue="1.00" /></label>
                <label>Order Qty: <input defaultValue="1" /></label>
              </div>
              <div>
                <div className="section-head">Pricing/Cost</div>
                <div className="inventory-pricing-grid">
                  <label>Unit: <input defaultValue="1.00" /></label>
                  <label>Order: <input name="orderPrice" defaultValue={initial.orderPrice ?? "0"} /></label>
                  <label>Retail: <input name="retail" defaultValue={initial.retail ?? initial.unitPrice} /></label>
                  <label>Tax: <input defaultValue="0" /></label>
                  <label>Wholesale: <input defaultValue="0" /></label>
                  <label>Fixed Unit Price: <input defaultValue="0" /></label>
                </div>
                <div className="section-head">Organization</div>
                <label>* Inventory Type:
                  <select name="type" className={isAdd ? "required" : ""} defaultValue={initial.type}>
                    <option value=""> </option>
                    {inventoryTypes.map((type) => <option key={type}>{type}</option>)}
                  </select>
                </label>
                <label>* Category:
                  <select name="category" className={isAdd ? "required" : ""} defaultValue={initial.category}>
                    <option value=""> </option>
                    {inventoryCategories.map((category) => <option key={category}>{category}</option>)}
                  </select>
                </label>
                <label>
                  Available From:{" "}
                  <EposDateField value={availableFrom} onChange={setAvailableFrom} />
                </label>
                <label>
                  Available To: <EposDateField value={availableTo} onChange={setAvailableTo} />
                </label>
                <div className="section-head">Geometry</div>
                <div className="inventory-pricing-grid">
                  <label>Width: <input defaultValue="0" /></label>
                  <label>Length: <input defaultValue="0" /></label>
                  <label>Height: <input defaultValue="0" /></label>
                  <label>Area: <input defaultValue="0" /></label>
                </div>
              </div>
            </div>
          ) : (
            <div className="inventory-form-batch-empty">No batches recorded for this item.</div>
          )}
        </div>
        <div className="epos-actions inventory-form-actions">
          <button type="submit" className="epos-btn">Save</button>
          <button type="button" className="epos-btn" onClick={closeForm}>Cancel</button>
        </div>
      </form>
      {success ? (
        <div className="epos-success">
          <div className="epos-modal-title">
            <span>Success</span>
            <ModalChromeClose onClick={closeForm} />
          </div>
          <div className="epos-success-body">
            <span className="epos-success-icon">i</span>
            Record saved successfully.
          </div>
          <div className="epos-actions" style={{ justifyContent: "center" }}>
            <button type="button" className="epos-btn" onClick={closeForm}>OK</button>
          </div>
        </div>
      ) : null}
    </ModalBackdrop>
  );
}

export function AdjustInventoryDialog({
  invNo,
  onSaved,
}: {
  invNo: string;
  onSaved: (qty: number, description: string) => void;
}) {
  const { inventoryAdjustOpen, setInventoryAdjustOpen } = useEposShell();
  const [qty, setQty] = useState("");
  const [description, setDescription] = useState("");
  const qtyInvalid = qty.trim() === "" || Number.isNaN(Number(qty));

  if (!inventoryAdjustOpen) return null;

  function closeAdjust() {
    setQty("");
    setDescription("");
    setInventoryAdjustOpen(false);
  }

  return (
    <ModalBackdrop onDismiss={closeAdjust}>
      <div className="epos-modal epos-inventory-action-modal">
        <InventoryActionHeader title="Adjust Inventory" onClose={closeAdjust} />
        <InventoryActionBody
          invNo={invNo}
          qtyLabel="* Adjust Qty:"
          qty={qty}
          qtyInvalid={qtyInvalid}
          onQtyChange={setQty}
          description={description}
          onDescriptionChange={setDescription}
          onCancel={closeAdjust}
          onSave={() => {
            if (qtyInvalid) return;
            onSaved(Number(qty), description);
            closeAdjust();
          }}
          saveDisabled={qtyInvalid}
        />
      </div>
    </ModalBackdrop>
  );
}

export function DamageInventoryDialog({
  invNo,
  onSaved,
}: {
  invNo: string;
  onSaved: (qty: number, description: string) => void;
}) {
  const { inventoryDamageOpen, setInventoryDamageOpen } = useEposShell();
  const [qty, setQty] = useState("5");
  const [description, setDescription] = useState("");
  const qtyInvalid = qty.trim() === "" || Number.isNaN(Number(qty)) || Number(qty) <= 0;

  if (!inventoryDamageOpen) return null;

  function closeDamage() {
    setQty("5");
    setDescription("");
    setInventoryDamageOpen(false);
  }

  return (
    <ModalBackdrop onDismiss={closeDamage}>
      <div className="epos-modal epos-inventory-action-modal">
        <InventoryActionHeader title="Damage Inventory" onClose={closeDamage} />
        <InventoryActionBody
          invNo={invNo}
          qtyLabel="* Damage Qty:"
          qty={qty}
          qtyInvalid={qtyInvalid}
          onQtyChange={setQty}
          description={description}
          onDescriptionChange={setDescription}
          onCancel={closeDamage}
          onSave={() => {
            if (qtyInvalid) return;
            onSaved(Number(qty), description);
            closeDamage();
          }}
          saveDisabled={qtyInvalid}
        />
      </div>
    </ModalBackdrop>
  );
}

export function InventoryImportDialog() {
  const { inventoryImportOpen, setInventoryImportOpen } = useEposShell();
  const [fileName, setFileName] = useState("");
  const [log, setLog] = useState("");
  const [progress, setProgress] = useState("0.00");
  const { height, resizing, beginResize, resetHeight } = useModalVerticalResize(520);

  if (!inventoryImportOpen) return null;

  function closeImport() {
    setFileName("");
    setLog("");
    setProgress("0.00");
    resetHeight();
    setInventoryImportOpen(false);
  }

  function downloadTemplate() {
    const csv = "Inventory No,Barcode,Product Name,Inventory Type,Category,Order Price,Retail,In Stock\n";
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "inventory-template.csv";
    link.click();
    URL.revokeObjectURL(url);
    setLog("Template downloaded.\n");
  }

  function exportInventories() {
    setLog("Export complete.\n");
    setProgress("100.00");
  }

  return (
    <ModalBackdrop onDismiss={closeImport}>
      <InventoryImportForm
        height={height}
        resizing={resizing}
        beginResize={beginResize}
        closeImport={closeImport}
        downloadTemplate={downloadTemplate}
        exportInventories={exportInventories}
        progress={progress}
        log={log}
        fileName={fileName}
        setFileName={setFileName}
        setProgress={setProgress}
        setLog={setLog}
      />
    </ModalBackdrop>
  );
}

function InventoryImportForm({
  height,
  resizing,
  beginResize,
  closeImport,
  downloadTemplate,
  exportInventories,
  progress,
  log,
  fileName,
  setFileName,
  setProgress,
  setLog,
}: {
  height: number;
  resizing: boolean;
  beginResize: (edge: "top" | "bottom", clientY: number) => void;
  closeImport: () => void;
  downloadTemplate: () => void;
  exportInventories: () => void;
  progress: string;
  log: string;
  fileName: string;
  setFileName: (value: string) => void;
  setProgress: (value: string) => void;
  setLog: (value: string) => void;
}) {
  return (
    <div
      className={`epos-modal inventory-import${resizing ? " is-resizing" : ""}`}
      style={{ height }}
    >
      <ModalVerticalResizeGrip edge="top" onBegin={beginResize} />
      <ModalVerticalResizeGrip edge="bottom" onBegin={beginResize} />
      <div className="epos-import-title-row">
        <div className="epos-import-head">Inventory Import Guidelines</div>
        <ModalChromeClose onClick={closeImport} />
      </div>
      <div className="inventory-import-body epos-win-scrollbar">
        <ol className="epos-import-list">
          <li>Inventory import is designed to work with predefined template in CSV format.</li>
          <li>Serial barcode is an optional field.</li>
          <li>
            If an Inventory record with same Barcode No exists it will be updated otherwise a new
            Inventory record will be added.
          </li>
          <li>If no error found, user is notified with success message.</li>
          <li>Please download a sample template by click on download button.</li>
          <li>Please export list of inventories to update existing stock by click on export button.</li>
          <li>If you are ready please select a file for import.</li>
        </ol>
        <div className="epos-import-actions">
          <button type="button" className="epos-btn" onClick={downloadTemplate}>
            Download
          </button>
          <button type="button" className="epos-btn" onClick={exportInventories}>
            Export
          </button>
          <label className="epos-btn epos-file-btn">
            Select File
            <input
              type="file"
              accept=".csv"
              hidden
              onChange={(event) => {
                const file = event.target.files?.[0];
                setFileName(file?.name ?? "");
                if (file) {
                  setProgress("100.00");
                  setLog(`Selected file: ${file.name}\nImport ready.\n`);
                } else {
                  setProgress("0.00");
                }
              }}
            />
          </label>
        </div>
        <div className="epos-import-progress">Progress: {progress} %</div>
        <textarea
          className="epos-import-log epos-win-scrollbar"
          readOnly
          value={log || (fileName ? `Selected file: ${fileName}` : "")}
        />
      </div>
      <div className="epos-actions inventory-import-footer">
        <button type="button" className="epos-btn" onClick={closeImport}>
          Close
        </button>
      </div>
    </div>
  );
}

export function highlightMatch(text: string, query: string) {
  if (!query) return text;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + query.length)}</mark>
      {text.slice(index + query.length)}
    </>
  );
}
