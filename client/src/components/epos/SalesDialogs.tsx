"use client";

import { useMemo, useState } from "react";
import { useDebouncedSearch } from "@/lib/epos/useDebouncedSearch";
import { SearchResultsFrame } from "./SearchResultsFrame";
import { allSales, inProgressSales } from "@/lib/epos/mockData";
import { DataGrid } from "./DataGrid";
import { ModalChromeClose } from "./EposChrome";
import { BlockingBackdrop, ModalBackdrop } from "./ModalBackdrop";
import { useEposShell } from "./EposShell";

export function CustomerLookup() {
  const { customerLookupOpen, setCustomerLookupOpen, setSelectedCustomer, customerRecords } =
    useEposShell();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const { debouncedQuery, loading: searchLoading } = useDebouncedSearch(query);

  const rows = useMemo(
    () =>
      customerRecords.filter((customer) =>
        `${customer.no} ${customer.firstName} ${customer.lastName} ${customer.barcode}`
          .toLowerCase()
          .includes(debouncedQuery.toLowerCase()),
      ),
    [customerRecords, debouncedQuery],
  );

  if (!customerLookupOpen) {
    return null;
  }

  return (
    <>
      <BlockingBackdrop onDismiss={() => setCustomerLookupOpen(false)} />
      <div className="epos-lookup epos-customer-lookup" role="dialog" aria-label="Customer lookup">
        <div className="epos-lookup-header">
          <span>Customer Lookup</span>
          <ModalChromeClose onClick={() => setCustomerLookupOpen(false)} />
        </div>
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(0);
          }}
          placeholder=""
        />
        <SearchResultsFrame loading={searchLoading} className="epos-lookup-grid">
          <DataGrid
            selectedIndex={selected}
            onSelect={(index) => {
              setSelected(index);
              const row = rows[index];
              if (row) {
                setSelectedCustomer(row.firstName);
              }
              setCustomerLookupOpen(false);
            }}
            rows={rows}
            columns={[
              { key: "no", header: "Customer No" },
              { key: "firstName", header: "First Name" },
              { key: "lastName", header: "Last Name" },
            ]}
          />
        </SearchResultsFrame>
        <div className="epos-lookup-actions">
          <button
            type="button"
            className="epos-btn"
            onClick={() => {
              setSelectedCustomer("");
              setCustomerLookupOpen(false);
            }}
          >
            Clear
          </button>
        </div>
      </div>
    </>
  );
}

export function SaleHistoryDialog() {
  const { saleHistoryOpen, setSaleHistoryOpen } = useEposShell();
  const [query, setQuery] = useState("");
  const { debouncedQuery, loading: searchLoading } = useDebouncedSearch(query);
  const rows = allSales.filter((sale) =>
    `${sale.saleNo} ${sale.customer} ${sale.saleType}`
      .toLowerCase()
      .includes(debouncedQuery.toLowerCase()),
  );

  if (!saleHistoryOpen) return null;

  return (
    <ModalBackdrop onDismiss={() => setSaleHistoryOpen(false)}>
      <div className="epos-modal wide">
        <div className="epos-modal-title">
          <span>Shoe Co</span>
          <ModalChromeClose onClick={() => setSaleHistoryOpen(false)} />
        </div>
        <div className="epos-panel-title">All Sales</div>
        <div className="epos-search">
          <span>Search</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <SearchResultsFrame loading={searchLoading} className="epos-search-scroll">
          <DataGrid
            rows={rows}
            columns={[
              { key: "saleNo", header: "Sale No" },
              { key: "saleDate", header: "Sale Date" },
              { key: "totalAmount", header: "Total Amount", align: "right" },
              { key: "totalPayment", header: "Total Payment", align: "right" },
              { key: "balance", header: "Balance Amount", align: "right" },
              { key: "saleType", header: "Sale Type" },
              { key: "customer", header: "Customer" },
              { key: "checkoutBy", header: "Checkout By" },
            ]}
          />
        </SearchResultsFrame>
      </div>
    </ModalBackdrop>
  );
}

export function InProgressHistoryDialog() {
  const { inProgressHistoryOpen, setInProgressHistoryOpen } = useEposShell();
  if (!inProgressHistoryOpen) return null;

  return (
    <ModalBackdrop onDismiss={() => setInProgressHistoryOpen(false)}>
      <div className="epos-modal wide">
        <div className="epos-modal-title">
          <span>In Progress Sales</span>
          <ModalChromeClose onClick={() => setInProgressHistoryOpen(false)} />
        </div>
        <DataGrid
          rows={inProgressSales}
          columns={[
            { key: "saleNo", header: "Sale No" },
            { key: "type", header: "Type" },
            { key: "date", header: "Date" },
            { key: "customer", header: "Customer" },
            { key: "amount", header: "Amount", align: "right" },
          ]}
        />
      </div>
    </ModalBackdrop>
  );
}