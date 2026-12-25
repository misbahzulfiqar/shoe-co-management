"use client";

import { useEffect, useState } from "react";
import { nextCustomerBarcode, nextCustomerNumber } from "@/lib/epos/customers";
import type { CustomerRecord } from "@/lib/epos/mockData";
import { customerSalesPayments } from "@/lib/epos/mockData";
import { useDebouncedSearch } from "@/lib/epos/useDebouncedSearch";
import { DataGrid } from "./DataGrid";
import { SearchResultsFrame } from "./SearchResultsFrame";
import { EposDateField } from "./EposDateField";
import { ModalChromeClose } from "./EposChrome";
import { ModalBackdrop } from "./ModalBackdrop";
import { useEposShell } from "./EposShell";

type CustomerFormState = {
  no: string;
  barcode: string;
  firstName: string;
  lastName: string;
  phone: string;
  mobile: string;
  address: string;
  notes: string;
  category: string;
  discountRate: string;
  creditLimit: string;
  outstanding: string;
  active: boolean;
};

const emptyForm = (no = "CUS-xxxxxx", barcode = ""): CustomerFormState => ({
  no,
  barcode,
  firstName: "",
  lastName: "",
  phone: "",
  mobile: "",
  address: "",
  notes: "",
  category: "Regular",
  discountRate: "0",
  creditLimit: "0",
  outstanding: "0",
  active: true,
});

function recordToForm(record: CustomerRecord): CustomerFormState {
  return {
    no: record.no,
    barcode: record.barcode,
    firstName: record.firstName,
    lastName: record.lastName,
    phone: record.phone ?? "",
    mobile: record.mobile,
    address: record.address ?? "",
    notes: record.notes ?? "",
    category: record.category,
    discountRate: record.discountRate ?? "0",
    creditLimit: record.creditLimit ?? "0",
    outstanding: record.outstanding,
    active: record.active ?? true,
  };
}

function formToRecord(form: CustomerFormState): CustomerRecord {
  return {
    no: form.no,
    barcode: form.barcode,
    firstName: form.firstName.trim(),
    lastName: form.lastName.trim(),
    phone: form.phone,
    mobile: form.mobile,
    address: form.address,
    notes: form.notes,
    category: form.category,
    discountRate: form.discountRate,
    creditLimit: form.creditLimit,
    outstanding: form.outstanding,
    active: form.active,
  };
}

export function CustomerFormDialog() {
  const {
    customerFormOpen,
    customerFormMode,
    setCustomerFormOpen,
    customerRecords,
    setCustomerRecords,
    selectedCustomerNo,
    setSelectedCustomerNo,
  } = useEposShell();
  const [form, setForm] = useState<CustomerFormState>(emptyForm());

  useEffect(() => {
    if (!customerFormOpen) {
      return;
    }
    if (customerFormMode === "modify") {
      const existing = customerRecords.find((record) => record.no === selectedCustomerNo);
      setForm(existing ? recordToForm(existing) : emptyForm());
      return;
    }
    setForm(
      emptyForm(nextCustomerNumber(customerRecords), nextCustomerBarcode(customerRecords)),
    );
  }, [customerFormOpen, customerFormMode, customerRecords, selectedCustomerNo]);

  if (!customerFormOpen) {
    return null;
  }

  function updateField<K extends keyof CustomerFormState>(key: K, value: CustomerFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function saveCustomer() {
    if (!form.firstName.trim()) {
      return;
    }
    const record = formToRecord(form);
    if (customerFormMode === "add") {
      const no = nextCustomerNumber(customerRecords);
      const barcode = form.barcode || nextCustomerBarcode(customerRecords);
      const created = { ...record, no, barcode };
      setCustomerRecords((existing) => [...existing, created]);
      setSelectedCustomerNo(no);
    } else {
      setCustomerRecords((existing) =>
        existing.map((row) => (row.no === record.no ? record : row)),
      );
    }
    setCustomerFormOpen(false);
  }

  return (
    <ModalBackdrop onDismiss={() => setCustomerFormOpen(false)}>
      <div className="epos-modal customer-form">
        <div className="epos-modal-title">
          <span>Shoe Co</span>
          <ModalChromeClose onClick={() => setCustomerFormOpen(false)} />
        </div>
        <h2>Customer</h2>
        <div className="epos-panel-title">Customer Information</div>
        <div className="customer-form-grid">
          <div>
            <div className="section-head">Personal Information</div>
            <label>
              Customer No :
              <input
                readOnly
                value={customerFormMode === "add" ? "CUS-xxxxxx" : form.no}
              />
            </label>
            <label>
              Barcode :
              <input
                value={form.barcode}
                onChange={(event) => updateField("barcode", event.target.value)}
              />
            </label>
            <label>
              * First Name :
              <input
                className="required"
                value={form.firstName}
                onChange={(event) => updateField("firstName", event.target.value)}
              />
            </label>
            <label>
              Last Name :
              <input
                value={form.lastName}
                onChange={(event) => updateField("lastName", event.target.value)}
              />
            </label>
            <div className="section-head">Category</div>
            <label>
              * Customer Category :
              <select
                value={form.category}
                onChange={(event) => updateField("category", event.target.value)}
              >
                <option>Regular</option>
                <option>Default</option>
                <option>Loyal</option>
                <option>Permanent</option>
              </select>
            </label>
            <div className="section-head">Miscellaneous</div>
            <label>
              Discount Rate :
              <input
                value={form.discountRate}
                onChange={(event) => updateField("discountRate", event.target.value)}
              />
            </label>
            <label>
              Credit Limit :
              <input
                value={form.creditLimit}
                onChange={(event) => updateField("creditLimit", event.target.value)}
              />
            </label>
            <label>
              Outstanding Amount :
              <input readOnly value={form.outstanding} />
            </label>
          </div>
          <div>
            <div className="section-head">Contact Information</div>
            <label>
              Phone No :
              <input
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
              />
            </label>
            <label>
              Mobile No :
              <input
                value={form.mobile}
                onChange={(event) => updateField("mobile", event.target.value)}
              />
            </label>
            <label>
              Address :
              <textarea
                value={form.address}
                onChange={(event) => updateField("address", event.target.value)}
              />
            </label>
            <div className="section-head">Notes</div>
            <label>
              Notes :
              <textarea
                value={form.notes}
                onChange={(event) => updateField("notes", event.target.value)}
              />
            </label>
            <div className="section-head">Status</div>
            <label className="customer-active-check">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(event) => updateField("active", event.target.checked)}
              />
              Active
            </label>
          </div>
        </div>
        <div className="epos-actions customer-form-actions">
          <button type="button" className="epos-btn" onClick={saveCustomer}>
            Save
          </button>
          <button type="button" className="epos-btn" onClick={() => setCustomerFormOpen(false)}>
            Cancel
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function CustomerPaymentsDialog() {
  const { customerPaymentsOpen, setCustomerPaymentsOpen } = useEposShell();
  const [query, setQuery] = useState("");
  const { debouncedQuery, loading: searchLoading } = useDebouncedSearch(query);
  const [startDate, setStartDate] = useState("16/02/2015");
  const [endDate, setEndDate] = useState("18/03/2015");
  if (!customerPaymentsOpen) return null;

  const rows = customerSalesPayments.filter((row) =>
    `${row.customerName} ${row.saleNo}`.toLowerCase().includes(debouncedQuery.toLowerCase()),
  );

  return (
    <ModalBackdrop onDismiss={() => setCustomerPaymentsOpen(false)}>
      <div className="epos-modal wide">
        <div className="epos-modal-title">
          <span>Shoe Co</span>
          <ModalChromeClose onClick={() => setCustomerPaymentsOpen(false)} />
        </div>
        <div className="epos-panel-title">Customer Sales and Payments</div>
        <div className="epos-search">
          <span>Start Date :</span>
          <EposDateField value={startDate} onChange={setStartDate} />
          <span>End Date :</span>
          <EposDateField value={endDate} onChange={setEndDate} />
          <button type="button" className="epos-btn">
            Refresh
          </button>
        </div>
        <div className="epos-search">
          <span>Search</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <SearchResultsFrame loading={searchLoading} className="epos-search-scroll">
          <DataGrid
            rows={rows}
            columns={[
              { key: "customerName", header: "Customer Name" },
              { key: "saleType", header: "Sale Type" },
              { key: "date", header: "Date" },
              { key: "totalAmount", header: "Total Amount", align: "right" },
              { key: "preBalance", header: "Pre Balance", align: "right" },
              { key: "cashPayment", header: "Cash Payment", align: "right" },
              { key: "creditCardPayment", header: "Credit Card Payment", align: "right" },
              { key: "otherPayment", header: "Other Payment", align: "right" },
              { key: "newBalance", header: "New Balance", align: "right" },
              { key: "transactionBy", header: "Transaction By" },
              { key: "saleNo", header: "Sale No" },
            ]}
          />
        </SearchResultsFrame>
      </div>
    </ModalBackdrop>
  );
}