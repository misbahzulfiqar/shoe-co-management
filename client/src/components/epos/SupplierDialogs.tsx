"use client";

import { useEffect, useMemo, useState } from "react";
import { supplierOrdersPayments, suppliers } from "@/lib/epos/mockData";
import { useDebouncedSearch } from "@/lib/epos/useDebouncedSearch";
import { DataGrid } from "./DataGrid";
import { SearchResultsFrame } from "./SearchResultsFrame";
import { EposDateField } from "./EposDateField";
import { ModalChromeClose } from "./EposChrome";
import { ModalBackdrop } from "./ModalBackdrop";
import { useEposShell } from "./EposShell";

const SUPPLIER_OPENING_BALANCE = 8000.1;
const SUPPLIER_ORDER_AMOUNT = 0;

function parseMoney(value: string) {
  const parsed = Number.parseFloat(value.replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function SupplierFormDialog() {
  const { supplierFormOpen, supplierFormMode, setSupplierFormOpen } = useEposShell();
  if (!supplierFormOpen) return null;

  const current = suppliers[0];

  return (
    <ModalBackdrop onDismiss={() => setSupplierFormOpen(false)}>
      <div className="epos-modal customer-form">
        <div className="epos-modal-title">
          <span>Shoe Co</span>
          <ModalChromeClose onClick={() => setSupplierFormOpen(false)} />
        </div>
        <h2>Supplier</h2>
        <div className="customer-form-grid">
          <div>
            <div className="section-head">Personal Information</div>
            <label>Supplier No : <input readOnly value={supplierFormMode === "add" ? "SUP-xxxxxx" : current.no} /></label>
            <label>Barcode : <input defaultValue={supplierFormMode === "add" ? "" : current.barcode} /></label>
            <label>* Company Name : <input className="required" defaultValue={supplierFormMode === "add" ? "" : current.company} /></label>
            <label>Address : <input defaultValue={supplierFormMode === "add" ? "" : current.address} /></label>
            <div className="section-head">Notes</div>
            <label>Description : <textarea /></label>
          </div>
          <div>
            <div className="section-head">Contact Information</div>
            <label>Contact Person : <input defaultValue={supplierFormMode === "add" ? "" : current.contactPerson} /></label>
            <label>Contact No : <input defaultValue={supplierFormMode === "add" ? "" : current.contactNo} /></label>
            <label>Address : <input defaultValue={supplierFormMode === "add" ? "" : current.address} /></label>
            <div className="section-head">Status</div>
            <label>Outstanding Amount : <input readOnly defaultValue="0" /></label>
            <label><input type="checkbox" defaultChecked /> Active</label>
          </div>
        </div>
        <div className="epos-actions" style={{ justifyContent: "flex-end" }}>
          <button type="button" className="epos-btn" onClick={() => setSupplierFormOpen(false)}>Save</button>
          <button type="button" className="epos-btn" onClick={() => setSupplierFormOpen(false)}>Cancel</button>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function SupplierPaymentDialog() {
  const { supplierPaymentOpen, setSupplierPaymentOpen } = useEposShell();
  const [cash, setCash] = useState("0");
  const [creditCard, setCreditCard] = useState("0");
  const [other, setOther] = useState("0");
  const [referenceNo, setReferenceNo] = useState("");

  const totalPaid = useMemo(
    () => parseMoney(cash) + parseMoney(creditCard) + parseMoney(other),
    [cash, creditCard, other],
  );
  const cashReturn = 0;
  const newBalance = useMemo(
    () => Math.max(0, SUPPLIER_OPENING_BALANCE - totalPaid + cashReturn),
    [totalPaid],
  );

  useEffect(() => {
    if (!supplierPaymentOpen) return;
    setCash("0");
    setCreditCard("0");
    setOther("0");
    setReferenceNo("");
  }, [supplierPaymentOpen]);

  if (!supplierPaymentOpen) return null;

  function close() {
    setSupplierPaymentOpen(false);
  }

  return (
    <ModalBackdrop onDismiss={close}>
      <div className="epos-modal epos-payment-modal epos-supplier-payment-modal">
        <div className="epos-modal-title epos-modal-title-centered">
          <span className="epos-modal-brand">ePos Live</span>
          <ModalChromeClose onClick={close} />
        </div>
        <div className="epos-pay-head">Supplier Payment Details</div>
        <div className="epos-pay-body">
          <div className="epos-pay-row epos-pay-due">
            <span className="epos-supplier-pay-label">Order Amount:</span>
            <input readOnly className="epos-pay-amount" value={SUPPLIER_ORDER_AMOUNT.toFixed(0)} />
          </div>
          <div className="epos-pay-row epos-pay-readonly">
            <span className="epos-supplier-pay-label">Current Balance:</span>
            <input readOnly className="epos-pay-amount" value={SUPPLIER_OPENING_BALANCE.toFixed(2)} />
          </div>
          <div className="epos-pay-row">
            <span className="epos-supplier-pay-label">Cash:</span>
            <input
              className="epos-supplier-pay-input"
              value={cash}
              onChange={(event) => setCash(event.target.value)}
              autoFocus
            />
          </div>
          <div className="epos-pay-row">
            <span className="epos-supplier-pay-label">Credit Card:</span>
            <input
              className="epos-supplier-pay-input"
              value={creditCard}
              onChange={(event) => setCreditCard(event.target.value)}
            />
          </div>
          <div className="epos-pay-row">
            <span className="epos-supplier-pay-label">Other:</span>
            <input
              className="epos-supplier-pay-input"
              value={other}
              onChange={(event) => setOther(event.target.value)}
            />
          </div>
          <div className="epos-pay-row epos-pay-return">
            <span className="epos-supplier-pay-label epos-pay-return-label">Cash Return:</span>
            <input readOnly value={cashReturn.toFixed(0)} />
          </div>
          <div className="epos-pay-row epos-pay-due">
            <span className="epos-supplier-pay-label">New Balance:</span>
            <input readOnly className="epos-pay-amount" value={newBalance.toFixed(2)} />
          </div>
          <div className="epos-pay-row epos-supplier-pay-reference">
            <span className="epos-supplier-pay-label">Payment Reference No:</span>
            <textarea
              className="epos-supplier-pay-reference-field"
              value={referenceNo}
              onChange={(event) => setReferenceNo(event.target.value)}
            />
          </div>
          <div className="epos-actions epos-pay-actions">
            <button type="button" className="epos-btn" onClick={close}>
              Save And Close
            </button>
            <button type="button" className="epos-btn" onClick={close}>
              Close
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function SupplierHistoryDialog() {
  const { supplierHistoryOpen, setSupplierHistoryOpen } = useEposShell();
  const [query, setQuery] = useState("");
  const { debouncedQuery, loading: searchLoading } = useDebouncedSearch(query);
  const [startDate, setStartDate] = useState("16/02/2015");
  const [endDate, setEndDate] = useState("18/03/2015");
  if (!supplierHistoryOpen) return null;

  const rows = supplierOrdersPayments.filter((row) =>
    `${row.supplier} ${row.entryType} ${row.orderNo}`
      .toLowerCase()
      .includes(debouncedQuery.toLowerCase()),
  );

  return (
    <ModalBackdrop onDismiss={() => setSupplierHistoryOpen(false)}>
      <div className="epos-modal wide">
        <div className="epos-modal-title">
          <span>Shoe Co</span>
          <ModalChromeClose onClick={() => setSupplierHistoryOpen(false)} />
        </div>
        <div className="epos-panel-title">Supplier Orders and Payments</div>
        <div className="epos-search">
          <span>Start Date :</span>
          <EposDateField value={startDate} onChange={setStartDate} />
          <span>End Date :</span>
          <EposDateField value={endDate} onChange={setEndDate} />
          <button
            type="button"
            className="epos-btn"
            onClick={() => {
              if (startDate === "16/02/2015") setStartDate("01/08/2014");
            }}
          >
            Refresh
          </button>
        </div>
        <div className="epos-search">
          <span>Search</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <SearchResultsFrame loading={searchLoading} className="epos-search-scroll">
          <DataGrid
            rows={
              startDate === "16/02/2015"
                ? rows.filter((row) => row.entryType === "Payment")
                : rows
            }
            columns={[
              { key: "supplier", header: "Supplier" },
              { key: "entryType", header: "Entry Type" },
              { key: "date", header: "Date" },
              { key: "totalAmount", header: "Total Amount", align: "right" },
              { key: "prevBalance", header: "Prev Balance", align: "right" },
              { key: "totalPaid", header: "Total Paid", align: "right" },
              { key: "newBalance", header: "New Balance", align: "right" },
              { key: "transactionBy", header: "Transaction By" },
              { key: "orderNo", header: "Order No" },
            ]}
          />
        </SearchResultsFrame>
      </div>
    </ModalBackdrop>
  );
}