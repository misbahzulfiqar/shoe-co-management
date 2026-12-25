"use client";

import { useEffect, useMemo, useState } from "react";
import { inventoryCatalog, type InventoryRecord } from "@/lib/epos/mockData";
import { useDebouncedSearch } from "@/lib/epos/useDebouncedSearch";
import { SearchResultsFrame } from "./SearchResultsFrame";
import { DataGrid } from "./DataGrid";
import { useEposShell } from "./EposShell";
import {
  AdjustInventoryDialog,
  DamageInventoryDialog,
  highlightMatch,
  InventoryFormDialog,
  InventoryImportDialog,
} from "./InventoryDialogs";
import { Panel } from "./Panel";
import { SaleHistoryDialog } from "./SalesDialogs";

export function InventoryView() {
  const {
    inventoryDeleteTick,
    selectedInventoryNo,
    setSelectedInventoryNo,
    setInventoryFormMode,
    setInventoryFormOpen,
  } = useEposShell();
  const [rows, setRows] = useState<InventoryRecord[]>(inventoryCatalog);
  const [query, setQuery] = useState("");
  const { debouncedQuery, loading: searchLoading } = useDebouncedSearch(query);
  const [selected, setSelected] = useState(0);
  const [appliedDeleteTick, setAppliedDeleteTick] = useState(0);

  const filtered = useMemo(
    () =>
      rows.filter((row) =>
        `${row.invNo} ${row.barcode} ${row.productName} ${row.company}`
          .toLowerCase()
          .includes(debouncedQuery.toLowerCase())
      ),
    [rows, debouncedQuery]
  );

  const current = filtered[selected] ?? filtered[0];

  useEffect(() => {
    if (current) setSelectedInventoryNo(current.invNo);
  }, [current, setSelectedInventoryNo]);

  if (inventoryDeleteTick !== appliedDeleteTick) {
    setAppliedDeleteTick(inventoryDeleteTick);
    if (inventoryDeleteTick && selectedInventoryNo) {
      setRows((existing) => existing.filter((row) => row.invNo !== selectedInventoryNo));
      setSelected(0);
    }
  }

  return (
    <>
      <Panel title="Inventories" className="h-full">
        <div className="epos-search">
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            style={{ width: 220 }}
          />
        </div>
        <SearchResultsFrame loading={searchLoading} className="epos-search-scroll">
        <DataGrid
          selectedIndex={selected}
          onSelect={(index) => {
            setSelected(index);
            if (filtered[index]) setSelectedInventoryNo(filtered[index].invNo);
          }}
          onDoubleClick={() => {
            setInventoryFormMode("modify");
            setInventoryFormOpen(true);
          }}
          rows={filtered.map((row) => ({
            invNo: row.invNo,
            barcode: row.barcode,
            productName: row.productName,
            description: row.description,
            type: row.type,
            category: row.category,
            inStock: row.inStock,
            unitPrice: row.unitPrice,
            damagedQty: row.damagedQty,
            supplier: row.supplier,
            company: row.company,
          }))}
          columns={[
            { key: "invNo", header: "Inv No" },
            { key: "barcode", header: "Barcode" },
            {
              key: "productName",
              header: "Product Name",
              render: (row) => highlightMatch(String(row.productName), debouncedQuery),
            },
            { key: "description", header: "Description" },
            { key: "type", header: "Type" },
            { key: "category", header: "Category" },
            { key: "inStock", header: "In Stock", align: "right" },
            { key: "unitPrice", header: "Unit Price", align: "right" },
            { key: "damagedQty", header: "Damaged Qty", align: "right" },
            { key: "supplier", header: "Supplier" },
            { key: "company", header: "Company" },
          ]}
        />
        </SearchResultsFrame>
      </Panel>
      <InventoryFormDialog
        record={current}
        onSaved={(record) => {
          setRows((existing) => {
            const index = existing.findIndex((row) => row.invNo === record.invNo);
            if (index >= 0) {
              return existing.map((row) => (row.invNo === record.invNo ? { ...row, ...record } : row));
            }
            return [record, ...existing];
          });
        }}
      />
      <AdjustInventoryDialog
        invNo={selectedInventoryNo}
        onSaved={(qty) => {
          setRows((existing) =>
            existing.map((row) =>
              row.invNo === selectedInventoryNo
                ? { ...row, inStock: (Number(row.inStock) + qty).toFixed(2) }
                : row
            )
          );
        }}
      />
      <DamageInventoryDialog
        invNo={selectedInventoryNo}
        onSaved={(qty) => {
          setRows((existing) =>
            existing.map((row) =>
              row.invNo === selectedInventoryNo
                ? {
                    ...row,
                    inStock: Math.max(0, Number(row.inStock) - qty).toFixed(2),
                    damagedQty: ((Number(row.damagedQty) || 0) + qty).toFixed(2),
                  }
                : row
            )
          );
        }}
      />
      <InventoryImportDialog />
      <SaleHistoryDialog />
    </>
  );
}
