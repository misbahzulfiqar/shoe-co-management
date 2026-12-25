"use client";

import { useMemo, useState } from "react";
import { useDebouncedSearch } from "@/lib/epos/useDebouncedSearch";
import { SearchResultsFrame } from "./SearchResultsFrame";
import { CustomerFormDialog, CustomerPaymentsDialog } from "./CustomerDialogs";
import { DataGrid } from "./DataGrid";
import { useEposShell } from "./EposShell";
import { Panel } from "./Panel";
import { CustomerLookup } from "./SalesDialogs";

export function CustomersView() {
  const {
    customerRecords,
    setCustomerFormMode,
    setCustomerFormOpen,
    setSelectedCustomerNo,
  } = useEposShell();
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState("");
  const { debouncedQuery, loading: searchLoading } = useDebouncedSearch(query);

  const rows = useMemo(
    () =>
      customerRecords.filter((customer) =>
        `${customer.no} ${customer.barcode} ${customer.firstName} ${customer.mobile}`
          .toLowerCase()
          .includes(debouncedQuery.toLowerCase()),
      ),
    [customerRecords, debouncedQuery],
  );

  function selectRow(index: number) {
    setSelected(index);
    setSelectedCustomerNo(rows[index]?.no ?? "");
  }

  function openModify() {
    if (rows[selected]) {
      setCustomerFormMode("modify");
      setCustomerFormOpen(true);
    }
  }

  return (
    <>
      <Panel title="All Customers" className="h-full">
        <div className="epos-search">
          <span>Search</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <SearchResultsFrame loading={searchLoading} className="epos-search-scroll">
        <DataGrid
          selectedIndex={selected}
          onSelect={selectRow}
          onDoubleClick={openModify}
          rows={rows}
          columns={[
            { key: "no", header: "Customer No" },
            { key: "barcode", header: "Barcode" },
            { key: "firstName", header: "First Name" },
            { key: "lastName", header: "Last Name" },
            { key: "mobile", header: "Mobile No" },
            { key: "category", header: "Category" },
            { key: "outstanding", header: "Outstanding Amount", align: "right" },
          ]}
        />
        </SearchResultsFrame>
      </Panel>
      <CustomerFormDialog />
      <CustomerPaymentsDialog />
      <CustomerLookup />
    </>
  );
}