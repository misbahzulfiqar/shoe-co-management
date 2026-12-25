"use client";

import { useMemo, useState } from "react";
import { useDebouncedSearch } from "@/lib/epos/useDebouncedSearch";
import { SearchResultsFrame } from "./SearchResultsFrame";
import { orderItems, supplierOrders, suppliers } from "@/lib/epos/mockData";
import { DataGrid } from "./DataGrid";
import { Panel } from "./Panel";
import { ResizableSplit } from "./ResizableSplit";
import { SupplierFormDialog, SupplierHistoryDialog, SupplierPaymentDialog } from "./SupplierDialogs";

export function SuppliersView() {
  const [selectedSupplier, setSelectedSupplier] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState(0);
  const [supplierQuery, setSupplierQuery] = useState("");
  const [orderQuery, setOrderQuery] = useState("");
  const [itemQuery, setItemQuery] = useState("");
  const { debouncedQuery: debouncedSupplierQuery, loading: supplierSearchLoading } =
    useDebouncedSearch(supplierQuery);
  const { debouncedQuery: debouncedOrderQuery, loading: orderSearchLoading } =
    useDebouncedSearch(orderQuery);
  const { debouncedQuery: debouncedItemQuery, loading: itemSearchLoading } =
    useDebouncedSearch(itemQuery);

  const filteredSuppliers = useMemo(
    () =>
      suppliers.filter((row) =>
        `${row.no} ${row.company} ${row.contactNo} ${row.address}`
          .toLowerCase()
          .includes(debouncedSupplierQuery.toLowerCase()),
      ),
    [debouncedSupplierQuery],
  );

  const filteredOrders = useMemo(
    () =>
      supplierOrders.filter((row) =>
        `${row.orderNo} ${row.supplier} ${row.status}`
          .toLowerCase()
          .includes(debouncedOrderQuery.toLowerCase()),
      ),
    [debouncedOrderQuery],
  );

  const filteredItems = useMemo(
    () =>
      orderItems.filter((row) =>
        `${row.invNo} ${row.product}`.toLowerCase().includes(debouncedItemQuery.toLowerCase()),
      ),
    [debouncedItemQuery],
  );

  return (
    <>
      <ResizableSplit
        className="epos-split-supplier"
        initialLeftWidth={540}
        minLeftWidth={360}
        maxLeftWidth={860}
        left={
          <Panel title="Suppliers">
          <div className="epos-search">
            <span>Search</span>
            <input value={supplierQuery} onChange={(event) => setSupplierQuery(event.target.value)} />
          </div>
          <SearchResultsFrame loading={supplierSearchLoading} className="epos-search-scroll">
          <DataGrid
            selectedIndex={selectedSupplier}
            onSelect={setSelectedSupplier}
            rows={filteredSuppliers}
            columns={[
              { key: "no", header: "Supplier No" },
              { key: "barcode", header: "Barcode" },
              { key: "company", header: "Company Name" },
              { key: "contactPerson", header: "Contact Person" },
              { key: "contactNo", header: "Contact No" },
              { key: "email", header: "Email" },
              { key: "outstanding", header: "Outstanding Amount", align: "right" },
              { key: "address", header: "Address" },
            ]}
          />
          </SearchResultsFrame>
          </Panel>
        }
        right={
          <div className="epos-resizable-split-stack">
          <Panel title="Supplier Orders">
            <div className="epos-search">
              <span>Search</span>
              <input value={orderQuery} onChange={(event) => setOrderQuery(event.target.value)} />
            </div>
            <SearchResultsFrame loading={orderSearchLoading} className="epos-search-scroll">
            <DataGrid
              selectedIndex={selectedOrder}
              onSelect={setSelectedOrder}
              rows={filteredOrders}
              columns={[
                { key: "orderNo", header: "Order No" },
                { key: "orderDate", header: "Order Date" },
                { key: "description", header: "Description" },
                { key: "supplier", header: "Supplier" },
                { key: "status", header: "Status" },
                { key: "delivery", header: "Delivery Date" },
              ]}
            />
            </SearchResultsFrame>
          </Panel>
          <Panel title="Orders Items">
            <div className="epos-search">
              <span>Search</span>
              <input value={itemQuery} onChange={(event) => setItemQuery(event.target.value)} />
            </div>
            <SearchResultsFrame loading={itemSearchLoading} className="epos-search-scroll">
            <DataGrid
              rows={filteredItems}
              columns={[
                { key: "invNo", header: "Inv No" },
                { key: "product", header: "Product Name" },
                { key: "qtyOrdered", header: "Qty Ordered", align: "right" },
                { key: "qtyReceived", header: "Qty Received", align: "right" },
                { key: "orderPrice", header: "Order Price", align: "right" },
                { key: "total", header: "Total", align: "right" },
              ]}
            />
            </SearchResultsFrame>
          </Panel>
          </div>
        }
      />
      <SupplierFormDialog />
      <SupplierPaymentDialog />
      <SupplierHistoryDialog />
    </>
  );
}
