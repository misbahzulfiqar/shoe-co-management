"use client";

import { useMemo, useState } from "react";
import { completeSales, inProgressSales } from "@/lib/epos/mockData";
import { ORIGINAL_TOP_SELLING, type TopSellingItem } from "@/lib/epos/topSelling";
import { useDebouncedSearch } from "@/lib/epos/useDebouncedSearch";
import { DataGrid } from "./DataGrid";
import { Panel } from "./Panel";
import { SearchResultsFrame } from "./SearchResultsFrame";
import { ResizableSplit } from "./ResizableSplit";
import { TopSellingChart } from "./TopSellingChart";

export function DashboardView({
  topItems = ORIGINAL_TOP_SELLING,
}: {
  topItems?: TopSellingItem[];
}) {
  const [inProgressQuery, setInProgressQuery] = useState("");
  const [completeQuery, setCompleteQuery] = useState("");
  const { debouncedQuery: debouncedInProgressQuery, loading: inProgressSearchLoading } =
    useDebouncedSearch(inProgressQuery);
  const { debouncedQuery: debouncedCompleteQuery, loading: completeSearchLoading } =
    useDebouncedSearch(completeQuery);

  const filteredInProgress = useMemo(
    () =>
      inProgressSales.filter((sale) =>
        `${sale.saleNo} ${sale.customer} ${sale.type}`
          .toLowerCase()
          .includes(debouncedInProgressQuery.toLowerCase()),
      ),
    [debouncedInProgressQuery],
  );

  const filteredComplete = useMemo(
    () =>
      completeSales.filter((sale) =>
        `${sale.saleNo} ${sale.customer} ${sale.type}`
          .toLowerCase()
          .includes(debouncedCompleteQuery.toLowerCase()),
      ),
    [debouncedCompleteQuery],
  );

  return (
    <ResizableSplit
      className="epos-split-dashboard"
      initialLeftWidth={520}
      minLeftWidth={360}
      maxLeftWidth={920}
      left={
        <div className="epos-resizable-split-stack">
          <Panel title="In Progress Sales Transactions" icon="/icons/in-progress-sales.ico">
        <div className="epos-search">
          <span>Search</span>
          <input
            value={inProgressQuery}
            onChange={(event) => setInProgressQuery(event.target.value)}
          />
        </div>
        <SearchResultsFrame loading={inProgressSearchLoading} className="epos-search-scroll">
          <DataGrid
            selectedIndex={0}
            rows={filteredInProgress}
            columns={[
              { key: "saleNo", header: "Sale No" },
              { key: "type", header: "Type" },
              { key: "date", header: "Date" },
              { key: "checkoutBy", header: "Checkout By" },
              { key: "customer", header: "Customer" },
              { key: "amount", header: "Amount", align: "right" },
              { key: "advance", header: "Advance Payment", align: "right" },
              { key: "comments", header: "Comments", align: "right" },
              { key: "action", header: "Action", render: () => "🔒" },
            ]}
          />
        </SearchResultsFrame>
          </Panel>

          <Panel title="Top Ten Selling Inventory Items" icon="/icons/top-selling-items.ico">
            <TopSellingChart items={topItems} />
          </Panel>
        </div>
      }
      right={
        <div className="epos-resizable-split-stack">
          <Panel title="Complete Sales Transactions" icon="/icons/completed-sales.ico">
        <div className="epos-search">
          <span>Search</span>
          <input value={completeQuery} onChange={(event) => setCompleteQuery(event.target.value)} />
        </div>
        <SearchResultsFrame loading={completeSearchLoading} className="epos-search-scroll">
          <DataGrid
            rows={filteredComplete}
            columns={[
              { key: "saleNo", header: "Sale No" },
              { key: "type", header: "Type" },
              { key: "date", header: "Date" },
              { key: "checkoutBy", header: "Checkout By" },
              { key: "customer", header: "Customer" },
              { key: "amount", header: "Amount", align: "right" },
              { key: "comments", header: "Comments" },
            ]}
          />
        </SearchResultsFrame>
          </Panel>

          <Panel title="Sales Summary Total" icon="/icons/sales-summary.ico">
        <div className="epos-summary-scroll">
          <div className="epos-summary">
            <fieldset className="epos-summary-fieldset">
              <legend>Sales Summary Total</legend>
              <div className="epos-summary-grid">
              <div className="epos-summary-col">
                <label className="epos-summary-field">
                  <span>Start of the day cash :</span>
                  <input readOnly defaultValue="1500.00" />
                </label>
                <label className="epos-summary-field">
                  <span>Cash in Hand :</span>
                  <input readOnly defaultValue="11780.00" />
                </label>
                <label className="epos-summary-field">
                  <span>Total Installment :</span>
                  <input readOnly defaultValue="1500.00" />
                </label>
                <label className="epos-summary-field">
                  <span>Total Refund :</span>
                  <input readOnly defaultValue="0.00" />
                </label>
              </div>
              <div className="epos-summary-col">
                <label className="epos-summary-field">
                  <span>Cash Sales :</span>
                  <input readOnly defaultValue="24602.70" />
                </label>
                <label className="epos-summary-field">
                  <span>Credit Sales :</span>
                  <input readOnly defaultValue="20436.04" />
                </label>
                <label className="epos-summary-field">
                  <span>Total Discount :</span>
                  <input readOnly defaultValue="0.00" />
                </label>
                <label className="epos-summary-field">
                  <span>Total Tax :</span>
                  <input readOnly defaultValue="0.00" />
                </label>
              </div>
              </div>
              <div className="epos-summary-actions">
                <button type="button" className="epos-btn">
                  Refresh
                </button>
                <button type="button" className="epos-btn">
                  Print
                </button>
              </div>
            </fieldset>
          </div>
        </div>
          </Panel>
        </div>
      }
    />
  );
}