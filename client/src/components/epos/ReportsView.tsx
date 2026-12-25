"use client";

import Image from "next/image";
import { inventoryItems, reportTree } from "@/lib/epos/mockData";
import {
  cashCreditRows,
  cashRegisterActivityRows,
  cashRegisterSummaryRow,
  cashReportRows,
  dailySalesRows,
  receivablesRows,
  damageItemRows,
  saleDetailBlocks,
  saleProfitLossRows,
  supplierAccountRows,
  type SaleDetailBlock,
} from "@/lib/epos/reportData";
import { useEffect, useState } from "react";
import { EposDateField } from "./EposDateField";
import { ModalChromeClose } from "./EposChrome";
import { useEposShell } from "./EposShell";
import { Panel } from "./Panel";
import { ResizableReportTable } from "./ResizableReportTable";
import { BlockingBackdrop } from "./ModalBackdrop";
import { ResizableSplit } from "./ResizableSplit";
import { usePointerAxisResize } from "./usePointerAxisResize";

const REPORTS_WITH_PARAMS = new Set([
  "Sale Detail Report",
  "Damage Item Report",
  "Purchase Order Summary Report",
  "Supplier Account Report",
  "Cash Report",
  "Customer's Receivables Report",
  "Customer Sales Detail Report",
  "Cash Register Report",
]);

function reportParamProfile(report: string) {
  if (report === "Purchase Order Summary Report") return "purchase-order";
  if (report === "Damage Item Report") return "damage";
  if (report === "Sale Detail Report") return "sale-detail";
  if (report === "Cash Report" || report === "Cash Register Report") return "cash";
  if (report === "Supplier Account Report") return "supplier-account";
  if (report === "Customer's Receivables Report") return "receivables";
  if (report === "Customer Sales Detail Report") return "customer-sales";
  return "dates-only";
}

function ToolbarIcon({ src, label }: { src: string; label: string }) {
  return (
    <button type="button" className="epos-preview-tool" title={label} aria-label={label}>
      <Image src={src} alt="" width={16} height={16} unoptimized />
    </button>
  );
}

function Barcode({ value }: { value: string }) {
  const bars = value.split("").flatMap((char, index) => {
    const width = (char.charCodeAt(0) % 3) + 1;
    return [
      <rect key={`${index}-b`} x={index * 8} y="0" width={width} height="40" fill="#111" />,
      <rect key={`${index}-s`} x={index * 8 + 4} y="0" width="1" height="40" fill="#111" />,
    ];
  });

  return (
    <svg viewBox="0 0 80 40" preserveAspectRatio="none">
      {bars}
    </svg>
  );
}

function ReportHead({ title, extra }: { title: string; extra?: string }) {
  return (
    <div className="epos-report-head">
      <div>
        <div>Company Name</div>
        <div>Company Address</div>
      </div>
      <h2>{title}</h2>
      {extra ? <div className="epos-report-date">{extra}</div> : <div />}
    </div>
  );
}

function DailySalesReport() {
  return (
    <div className="epos-invoice-page epos-report-page">
      <ReportHead title="Daily Sales Report" extra="Date: 18/03/2015" />
      <ResizableReportTable className="epos-grid epos-report-table">
        <thead>
          <tr>
            <th>Sale No</th>
            <th>Checkout By</th>
            <th>Terminal No</th>
            <th>Customer Name</th>
            <th>Sale Type</th>
            <th>Items Count</th>
            <th>SubTotal</th>
            <th>Discount</th>
            <th>Tax</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {dailySalesRows.map((row) => (
            <tr key={row.saleNo}>
              <td>{row.saleNo}</td>
              <td>{row.checkoutBy}</td>
              <td>{row.terminal}</td>
              <td>{row.customer}</td>
              <td>{row.saleType}</td>
              <td>{row.items}</td>
              <td>{row.subTotal}</td>
              <td>{row.discount}</td>
              <td>{row.tax}</td>
              <td>{row.total}</td>
            </tr>
          ))}
          <tr>
            <td colSpan={5}><strong>Total</strong></td>
            <td>64.00</td>
            <td>13641.50</td>
            <td>0.00</td>
            <td>0.00</td>
            <td>13641.50</td>
          </tr>
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function SaleDetailTotals({ block }: { block: SaleDetailBlock }) {
  return (
    <div className="epos-invoice-totals epos-sale-detail-totals">
      <div>
        <span>Sub Total</span>
        <span>{block.subTotal}</span>
      </div>
      <div>
        <span>Tax</span>
        <span>{block.tax}</span>
      </div>
      <div>
        <span>Discount</span>
        <span>{block.discount}</span>
      </div>
      <div>
        <strong>Total Amount</strong>
        <strong>{block.total}</strong>
      </div>
    </div>
  );
}

function SaleDetailBlockSection({ block }: { block: SaleDetailBlock }) {
  return (
    <section className="epos-sale-detail-block">
      <ResizableReportTable className="epos-grid epos-report-table epos-sale-detail-meta">
        <thead>
          <tr>
            <th>Date</th>
            <th>Sale No</th>
            <th>Terminal No</th>
            <th>Customer Name</th>
            <th>Sale Type</th>
            <th>Checkout By</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{block.date}</td>
            <td>{block.saleNo}</td>
            <td>{block.terminal}</td>
            <td>{block.customer}</td>
            <td>{block.saleType}</td>
            <td>{block.checkoutBy}</td>
          </tr>
        </tbody>
      </ResizableReportTable>
      <div className="epos-sale-detail-lines-wrap">
        <ResizableReportTable className="epos-grid epos-report-table epos-report-sub">
          <thead>
            <tr>
              <th>Product Name</th>
              <th className="num">Qty</th>
              <th className="num">Unit Price</th>
              <th className="num">Discount</th>
              <th className="num">Tax</th>
              <th className="num">Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {block.lines.map((line) => (
              <tr key={`${block.saleNo}-${line.productName}`}>
                <td>{line.productName}</td>
                <td className="num">{line.qty}</td>
                <td className="num">{line.unitPrice}</td>
                <td className="num">{line.discount}</td>
                <td className="num">{line.tax}</td>
                <td className="num">{line.total}</td>
              </tr>
            ))}
          </tbody>
        </ResizableReportTable>
        <SaleDetailTotals block={block} />
      </div>
    </section>
  );
}

function SaleDetailReport() {
  return (
    <div className="epos-invoice-page epos-report-page epos-sale-detail-report">
      <ReportHead title="Sale Detail Report" />
      {saleDetailBlocks.map((block) => (
        <SaleDetailBlockSection key={block.saleNo} block={block} />
      ))}
    </div>
  );
}

function CashCreditReport() {
  return (
    <div className="epos-invoice-page epos-report-page">
      <ReportHead title="Cash/Credit Card Sales Report" />
      <ResizableReportTable className="epos-grid epos-report-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Sale No</th>
            <th>Checkout By</th>
            <th>Terminal No</th>
            <th>Customer Name</th>
            <th>Sale Type</th>
            <th>SubTotal</th>
            <th>Discount</th>
            <th>Tax</th>
            <th>Cash</th>
            <th>Credit Card</th>
            <th>Other</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {cashCreditRows.map((row) => (
            <tr key={row.saleNo}>
              <td>{row.date}</td>
              <td>{row.saleNo}</td>
              <td>{row.checkoutBy}</td>
              <td>{row.terminal}</td>
              <td>{row.customer}</td>
              <td>{row.saleType}</td>
              <td>{row.subTotal}</td>
              <td>{row.discount}</td>
              <td>{row.tax}</td>
              <td>{row.cash}</td>
              <td>{row.credit}</td>
              <td>{row.other}</td>
              <td>{row.total}</td>
            </tr>
          ))}
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function PurchaseOrderSummaryReport() {
  return (
    <div className="epos-invoice-page epos-report-page">
      <ReportHead title="Purchase Order Summary Report" />
      <ResizableReportTable className="epos-grid epos-report-table">
        <thead>
          <tr>
            <th>Order Date</th>
            <th>Order No</th>
            <th>Supplier</th>
            <th>Ordered By</th>
            <th>Received By</th>
            <th>Order Status</th>
            <th>Delivery Date</th>
            <th>Total Amount</th>
            <th>Barcode</th>
            <th>Product Name</th>
            <th>Qty Ordered</th>
            <th>Qty Received</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>19/02/2015</td>
            <td>ORD-000003</td>
            <td>Supplier-2</td>
            <td>admin</td>
            <td>admin</td>
            <td>Placed</td>
            <td>26/02/2015</td>
            <td>975.00</td>
            <td>52436533300</td>
            <td>100% EDP FOR WOMEN 50ML</td>
            <td>1.00</td>
            <td>0.00</td>
            <td>190</td>
          </tr>
          <tr>
            <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
            <td>36597</td>
            <td>1 TOKA 4</td>
            <td>1.00</td>
            <td>0.00</td>
            <td>0.0</td>
          </tr>
          <tr>
            <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
            <td>501287411309</td>
            <td>100% MASCARA 001</td>
            <td>1.00</td>
            <td>0.00</td>
            <td>280</td>
          </tr>
          <tr>
            <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
            <td>m9634</td>
            <td>100% RIDER</td>
            <td>1.00</td>
            <td>0.00</td>
            <td>105</td>
          </tr>
          <tr>
            <td>19/02/2015</td>
            <td>ORD-000004</td>
            <td>Supplier-2</td>
            <td>admin</td>
            <td>admin</td>
            <td>Received</td>
            <td>23/02/2015</td>
            <td>875.00</td>
            <td>52436533300</td>
            <td>100% EDP FOR WOMEN 50ML</td>
            <td>1.00</td>
            <td>1.00</td>
            <td>190</td>
          </tr>
          <tr>
            <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
            <td>36597</td>
            <td>1 TOKA 4</td>
            <td>1.00</td>
            <td>2.00</td>
            <td>150</td>
          </tr>
          <tr>
            <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
            <td>501287411309</td>
            <td>100% MASCARA 001</td>
            <td>1.00</td>
            <td>1.00</td>
            <td>280</td>
          </tr>
          <tr>
            <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
            <td>m9634</td>
            <td>100% RIDER</td>
            <td>1.00</td>
            <td>1.00</td>
            <td>105</td>
          </tr>
          <tr>
            <td>03/03/2015</td>
            <td>ORD-000005</td>
            <td>Supplier-2</td>
            <td>admin</td>
            <td>admin</td>
            <td>Received</td>
            <td>10/03/2015</td>
            <td>3600.00</td>
            <td>AB 1002</td>
            <td>Demo Product</td>
            <td>50.00</td>
            <td>45.00</td>
            <td>80.0</td>
          </tr>
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function SupplierAccountReport() {
  return (
    <div className="epos-invoice-page epos-report-page epos-supplier-account-report">
      <ReportHead title="Supplier Account Report" extra="From 16/02/2015 To 18/03/2015" />
      <ResizableReportTable className="epos-grid epos-report-table">
        <thead>
          <tr>
            <th>Supplier Name</th>
            <th>Entry Type</th>
            <th>Transaction Date</th>
            <th>Purchase Order</th>
            <th>Order No</th>
            <th>Payment Reference No</th>
            <th>Prev Balance</th>
            <th>Amount</th>
            <th>New Balance</th>
            <th>Entered By</th>
          </tr>
        </thead>
        <tbody>
          {supplierAccountRows.map((row, index) => (
            <tr key={`${row.orderNo}-${index}`}>
              <td>{row.supplier}</td>
              <td>{row.entryType}</td>
              <td>{row.date}</td>
              <td>{row.paid}</td>
              <td>{row.orderNo}</td>
              <td>{row.reference}</td>
              <td>{row.prev}</td>
              <td>{row.amount}</td>
              <td>{row.next}</td>
              <td>{row.by}</td>
            </tr>
          ))}
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function ReceivablesReport() {
  return (
    <div className="epos-invoice-page epos-report-page epos-receivables-report">
      <ReportHead title="Customer's Receivables Report" />
      <ResizableReportTable className="epos-grid epos-report-table">
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Customer Category</th>
            <th>Phone No</th>
            <th>Mobile No</th>
            <th>Address</th>
            <th>Last Installment Paid On</th>
            <th>Last Amount Paid</th>
            <th>Outstanding Amount</th>
          </tr>
        </thead>
        <tbody>
          {receivablesRows.map((row) => (
            <tr key={row.customer}>
              <td>{row.customer}</td>
              <td>{row.category}</td>
              <td>{row.phone}</td>
              <td>{row.mobile}</td>
              <td>{row.address}</td>
              <td>{row.lastPaidOn}</td>
              <td>{row.lastPaid}</td>
              <td>{row.outstanding}</td>
            </tr>
          ))}
          <tr>
            <td colSpan={6}><strong>Total</strong></td>
            <td>12700.00</td>
            <td>11623.00</td>
          </tr>
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function CashReport() {
  return (
    <div className="epos-invoice-page epos-report-page epos-cash-report-page">
      <ReportHead title="Cash Report" extra="From 18/03/2015 To 18/03/2015" />
      <ResizableReportTable className="epos-grid epos-report-table">
        <thead>
          <tr>
            <th>Terminal No</th>
            <th>Activity No</th>
            <th>Checkout By</th>
            <th>Contact Name</th>
            <th>Cash Sale</th>
            <th>Customer Installment</th>
            <th>Sale Refunded</th>
            <th>Supplier Payment</th>
            <th>Net Cash</th>
          </tr>
        </thead>
        <tbody>
          {cashReportRows.map((row, index) => (
            <tr key={`${row.activity}-${index}`}>
              <td>{row.terminal}</td>
              <td>{row.activity}</td>
              <td>{row.checkoutBy}</td>
              <td>{row.contact}</td>
              <td>{row.cashSale}</td>
              <td>{row.installment}</td>
              <td>{row.refund}</td>
              <td>{row.supplier}</td>
              <td>{row.net}</td>
            </tr>
          ))}
          <tr>
            <td colSpan={4}><strong>Total</strong></td>
            <td>11524.00</td>
            <td>1700.00</td>
            <td>250.00</td>
            <td>200.00</td>
            <td>12774.00</td>
          </tr>
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function CustomerSalesDetailReport() {
  return (
    <div className="epos-invoice-page epos-report-page epos-customer-sales-detail-report">
      <ReportHead title="Customer's Sales Detail Report" extra="From 16/02/2015 To 18/03/2015" />
      <ResizableReportTable className="epos-grid epos-report-table">
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Sale No</th>
            <th>Sale Date</th>
            <th>Sale Type</th>
            <th>Checkout By</th>
            <th>Comments</th>
            <th>Payment Reference No</th>
            <th>Previous Outstanding</th>
            <th>Total Amount</th>
            <th>Paid</th>
            <th>Remaining</th>
          </tr>
        </thead>
        <tbody>
          <tr className="epos-report-group"><td colSpan={11}>Customer-2</td></tr>
          <tr>
            <td></td><td>SAL-000020</td><td>03/03/2015</td><td>Customer</td><td>admin</td><td></td><td></td><td>220.00</td><td>6740.00</td><td>5500.00</td><td>1460.00</td>
          </tr>
          <tr>
            <td></td><td>INS-SAL-000003</td><td>03/03/2015</td><td>Installment</td><td>admin</td><td></td><td></td><td>1460.00</td><td>0.00</td><td>1000.00</td><td>460.00</td>
          </tr>
          <tr>
            <td></td><td></td><td></td><td></td><td></td><td></td><td>Customer Total</td><td>1460.00</td><td>6740.00</td><td>6500.00</td><td>460.00</td>
          </tr>
          <tr className="epos-report-group"><td colSpan={11}>Customer-4</td></tr>
          <tr>
            <td></td><td>SAL-000016</td><td>20/02/2015</td><td>Customer</td><td>admin</td><td></td><td></td><td>0.00</td><td>2916.00</td><td>0.00</td><td>2916.00</td>
          </tr>
          <tr>
            <td></td><td>INS-SAL-000004</td><td>18/03/2015</td><td>Installment</td><td>admin</td><td></td><td></td><td>2916.00</td><td>0.00</td><td>1500.00</td><td>1416.00</td>
          </tr>
          <tr>
            <td></td><td></td><td></td><td></td><td></td><td></td><td>Customer Total</td><td>2916.00</td><td>2916.00</td><td>1500.00</td><td>1416.00</td>
          </tr>
          <tr className="epos-report-group"><td colSpan={11}>Customer-9</td></tr>
          <tr>
            <td></td><td>SAL-000013</td><td>19/02/2015</td><td>Customer</td><td>admin</td><td></td><td></td><td>0.00</td><td>9035.00</td><td>0.00</td><td>9035.00</td>
          </tr>
          <tr>
            <td></td><td>INS-SAL-000002</td><td>19/02/2015</td><td>Installment</td><td>admin</td><td></td><td></td><td>9035.00</td><td>0.00</td><td>5000.00</td><td>4035.00</td>
          </tr>
          <tr>
            <td></td><td></td><td></td><td></td><td></td><td></td><td>Customer Total</td><td>9035.00</td><td>9035.00</td><td>5000.00</td><td>4035.00</td>
          </tr>
          <tr className="epos-report-group"><td colSpan={11}>Customer-6</td></tr>
          <tr>
            <td></td><td>SAL-000030</td><td>18/03/2015</td><td>Customer</td><td>admin</td><td></td><td></td><td>0.00</td><td>480.00</td><td>0.00</td><td>480.00</td>
          </tr>
          <tr>
            <td></td><td>INS-SAL-000005</td><td>18/03/2015</td><td>Installment</td><td>admin</td><td></td><td></td><td>480.00</td><td>0.00</td><td>200.00</td><td>280.00</td>
          </tr>
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function CashRegisterReport() {
  const row = cashRegisterSummaryRow;
  return (
    <div className="epos-invoice-page epos-report-page epos-cash-register-report">
      <ReportHead title="Cash Register Report" extra="From 18/03/2015 To 18/03/2015" />
      <ResizableReportTable className="epos-grid epos-report-table">
        <thead>
          <tr>
            <th>Terminal No</th>
            <th>Cashier</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Cash Drawer Start</th>
            <th>Cash Added</th>
            <th>Cash Removed</th>
            <th>Cash Sales</th>
            <th>Cash Installment</th>
            <th>Cash Refunded</th>
            <th>Total Cash</th>
            <th>Balance After Counting</th>
            <th>Difference</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{row.terminal}</td>
            <td>{row.cashier}</td>
            <td>{row.startTime}</td>
            <td>{row.endTime}</td>
            <td className="num">{row.drawerStart}</td>
            <td className="num">{row.cashAdded}</td>
            <td className="num">{row.cashRemoved}</td>
            <td className="num">{row.cashSales}</td>
            <td className="num">{row.cashInstallment}</td>
            <td className="num">{row.cashRefunded}</td>
            <td className="num">{row.totalCash}</td>
            <td className="num">{row.balanceAfter}</td>
            <td className="num">{row.difference}</td>
          </tr>
        </tbody>
      </ResizableReportTable>
      <ResizableReportTable className="epos-grid epos-report-table epos-report-sub epos-cash-register-activity">
        <thead>
          <tr>
            <th>Cashier</th>
            <th>Amount</th>
            <th>Activity Type</th>
            <th>Comments</th>
          </tr>
        </thead>
        <tbody>
          {cashRegisterActivityRows.map((activity) => (
            <tr key={`${activity.activityType}-${activity.comments}`}>
              <td>{activity.cashier}</td>
              <td className="num">{activity.amount}</td>
              <td>{activity.activityType}</td>
              <td>{activity.comments}</td>
            </tr>
          ))}
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function BarcodeReport() {
  const [fromDate, setFromDate] = useState("03/10/2015");
  const [toDate, setToDate] = useState("02/11/2015");

  return (
    <ResizableSplit
      className="epos-split-barcode"
      initialLeftWidth={240}
      minLeftWidth={180}
      maxLeftWidth={380}
      handleLabel="Resize parameters"
      left={
        <div className="epos-params">
        <strong>Parameters</strong>
        <div className="row"><span>Barcode List:</span><input /></div>
        <div className="row"><span>Product Name:</span><input /></div>
        <div className="row"><span>Barcode:</span><input /></div>
        <div className="row">
          <span>Inventory Repeat:</span>
          <select defaultValue=""><option /></select>
        </div>
        <div className="row">
          <span>Category:</span>
          <select defaultValue=""><option /></select>
        </div>
        <div className="row">
          <span>Type:</span>
          <select defaultValue=""><option /></select>
        </div>
        <div className="row">
          <span>From Date:</span>
          <EposDateField value={fromDate} onChange={setFromDate} />
        </div>
        <div className="row">
          <span>To Date:</span>
          <EposDateField value={toDate} onChange={setToDate} />
        </div>
        <div className="epos-actions">
          <button type="button" className="epos-btn">Reset</button>
          <button type="button" className="epos-btn">Submit</button>
        </div>
        </div>
      }
      right={
        <div className="epos-barcode-grid">
        {inventoryItems.concat(inventoryItems).slice(0, 16).map((item, index) => (
          <div className="epos-barcode-card" key={`${item.name}-${index}`}>
            <div>Company Name</div>
            <Barcode value={item.name} />
            <div>{item.name}</div>
            <div>Rs. {item.unitPrice.toFixed(2)}</div>
          </div>
        ))}
        </div>
      }
    />
  );
}

function ReportParametersForm({ report, onClose }: { report: string; onClose: () => void }) {
  const [fromDate, setFromDate] = useState("18/03/2015");
  const [toDate, setToDate] = useState("18/03/2015");
  const profile = reportParamProfile(report);

  return (
    <div className="epos-params epos-sale-detail-params">
      <div className="epos-report-params-float-head">
        <span className="epos-params-title">Parameters</span>
        <ModalChromeClose onClick={onClose} />
      </div>
      {profile === "purchase-order" ? (
        <>
          <div className="row">
            <span>Supplier Name:</span>
            <input />
          </div>
          <div className="row">
            <span>Order No:</span>
            <input />
          </div>
          <div className="row">
            <span>Order Received by:</span>
            <select defaultValue="">
              <option value=""> </option>
            </select>
          </div>
        </>
      ) : null}
      {profile === "supplier-account" ? (
        <div className="row">
          <span>Supplier Name:</span>
          <input />
        </div>
      ) : null}
      {profile === "receivables" ? (
        <>
          <div className="row">
            <span>Customer Name:</span>
            <input />
          </div>
          <div className="row">
            <span>Customer Category:</span>
            <select defaultValue="">
              <option value=""> </option>
            </select>
          </div>
        </>
      ) : null}
      {profile === "customer-sales" ? (
        <div className="row">
          <span>Customer Name:</span>
          <input />
        </div>
      ) : null}
      {profile === "sale-detail" ? (
        <>
          <div className="row">
            <span>Product Name:</span>
            <input />
          </div>
          <div className="row">
            <span>Sale Type:</span>
            <select defaultValue="">
              <option value=""> </option>
            </select>
          </div>
          <div className="row">
            <span>Customer Name:</span>
            <input />
          </div>
          <div className="row">
            <span>Checkout by:</span>
            <select defaultValue="">
              <option value=""> </option>
            </select>
          </div>
          <div className="row">
            <span>Terminal No:</span>
            <select defaultValue="">
              <option value=""> </option>
            </select>
          </div>
        </>
      ) : null}
      {profile === "cash" ? (
        <>
          <div className="row">
            <span>Sale Type:</span>
            <select defaultValue="">
              <option value=""> </option>
            </select>
          </div>
          <div className="row">
            <span>Contact Name:</span>
            <input />
          </div>
          <div className="row">
            <span>Checkout by:</span>
            <select defaultValue="admin">
              <option value="admin">admin</option>
            </select>
          </div>
          <div className="row">
            <span>Terminal No:</span>
            <select defaultValue="HOM">
              <option value="HOM">HOM</option>
            </select>
          </div>
        </>
      ) : null}
      {profile === "damage" ? (
        <div className="row">
          <span>Product Name:</span>
          <input />
        </div>
      ) : null}
      <div className="row">
        <span>From Date:</span>
        <EposDateField value={fromDate} onChange={setFromDate} />
      </div>
      <div className="row">
        <span>To Date:</span>
        <EposDateField value={toDate} onChange={setToDate} />
      </div>
      <div className="epos-actions epos-params-actions">
        <button type="button" className="epos-btn">
          Reset
        </button>
        <button type="button" className="epos-btn">
          Submit
        </button>
      </div>
    </div>
  );
}

function SaleProfitLossReport() {
  return (
    <div className="epos-invoice-page epos-report-page epos-profit-loss-report">
      <ReportHead title="Sale Profit/Loss Report" extra="Date: 16/02/2015 To 18/03/2015" />
      <ResizableReportTable className="epos-grid epos-report-table epos-report-table-grouped">
        <thead>
          <tr className="epos-report-group-row">
            <th colSpan={6} />
            <th colSpan={4}>Sale</th>
            <th rowSpan={2}>Total Cost</th>
            <th rowSpan={2}>Profit/Loss</th>
          </tr>
          <tr>
            <th>Sale No</th>
            <th>Date</th>
            <th>Sale Type</th>
            <th>Checkout By</th>
            <th>Terminal No</th>
            <th>Customer Name</th>
            <th className="num">Sub Total</th>
            <th className="num">Discount</th>
            <th className="num">Tax</th>
            <th className="num">Net Sale Amount</th>
          </tr>
        </thead>
        <tbody>
          {saleProfitLossRows.map((row) => (
            <tr key={row.saleNo + row.date}>
              <td>{row.saleNo}</td>
              <td>{row.date}</td>
              <td>{row.saleType}</td>
              <td>{row.checkoutBy}</td>
              <td>{row.terminal}</td>
              <td>{row.customer}</td>
              <td className="num">{row.subTotal}</td>
              <td className="num">{row.discount}</td>
              <td className="num">{row.tax}</td>
              <td className="num">{row.netSale}</td>
              <td className="num">{row.totalCost}</td>
              <td className="num">{row.profitLoss}</td>
            </tr>
          ))}
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function DamageItemReport() {
  return (
    <div className="epos-invoice-page epos-report-page epos-damage-item-report">
      <ReportHead title="Damage Items Report" />
      <ResizableReportTable className="epos-grid epos-report-table">
        <thead>
          <tr>
            <th>Date Created</th>
            <th>Barcode</th>
            <th>Product Name</th>
            <th>Inventory Type</th>
            <th>Category</th>
            <th className="num">Damage Qty</th>
            <th>Processed By</th>
            <th>Comments</th>
          </tr>
        </thead>
        <tbody>
          {damageItemRows.map((row) => (
            <tr key={`${row.barcode}-${row.dateCreated}`}>
              <td>{row.dateCreated}</td>
              <td>{row.barcode}</td>
              <td>{row.productName}</td>
              <td>{row.inventoryType}</td>
              <td>{row.category}</td>
              <td className="num">{row.damageQty}</td>
              <td>{row.processedBy}</td>
              <td>{row.comments}</td>
            </tr>
          ))}
        </tbody>
      </ResizableReportTable>
    </div>
  );
}

function GenericReport({ title }: { title: string }) {
  return (
    <div className="epos-invoice-page epos-report-page">
      <ReportHead title={title} extra="Date: 18/03/2015" />
      <p>No records to display.</p>
    </div>
  );
}

function renderReport(active: string) {
  switch (active) {
    case "Daily Sales Report":
      return <DailySalesReport />;
    case "Sale Detail Report":
      return <SaleDetailReport />;
    case "Sale Profit/Loss Report":
      return <SaleProfitLossReport />;
    case "Damage Item Report":
      return <DamageItemReport />;
    case "Cash/Credit Card Sales Report":
      return <CashCreditReport />;
    case "Purchase Order Summary Report":
      return <PurchaseOrderSummaryReport />;
    case "Supplier Account Report":
      return <SupplierAccountReport />;
    case "Customer's Receivables Report":
      return <ReceivablesReport />;
    case "Cash Report":
      return <CashReport />;
    case "Customer Sales Detail Report":
      return <CustomerSalesDetailReport />;
    case "Cash Register Report":
      return <CashRegisterReport />;
    case "Inventory Barcode Report":
    case "Inventory Single Barcode Report":
    case "Inventory Double Barcode Report":
    case "Inventory 40 Barcode Labels Report":
    case "Inventory 50 Barcode Labels Report":
      return <BarcodeReport />;
    default:
      return <GenericReport title={active} />;
  }
}

export function ReportsView() {
  const { activeReport, setActiveReport } = useEposShell();
  const active = activeReport;
  const usesParams = REPORTS_WITH_PARAMS.has(active);
  const [paramsOpen, setParamsOpen] = useState(false);
  const preview = renderReport(active);
  const framed = !active.includes("Barcode");

  const paramsSplit = usePointerAxisResize({
    axis: "horizontal",
    initial: 300,
    min: 220,
    max: 460,
  });

  useEffect(() => {
    setParamsOpen(REPORTS_WITH_PARAMS.has(active));
  }, [active]);

  return (
    <ResizableSplit
      className="epos-split-reports"
      initialLeftWidth={280}
      minLeftWidth={200}
      maxLeftWidth={520}
      handleLabel="Resize reports list"
      left={
        <Panel title="Reports">
          <div className="epos-reports-tree-scroll epos-win-scrollbar">
          <ul className="epos-tree">
            {reportTree.map((group) => (
              <li key={group.group}>
                <div className="group">▾ {group.group}</div>
                <ul className="epos-tree">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={active === item ? "active" : ""}
                      onClick={() => setActiveReport(item)}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          </div>
        </Panel>
      }
      right={
        <Panel title="Preview" className="epos-reports-preview-panel">
        <div className="epos-preview-toolbar epos-reports-preview-toolbar">
          <ToolbarIcon src="/icons/report-quick-print.ico" label="Quick Print" />
          <ToolbarIcon src="/icons/report-print.ico" label="Print" />
          <ToolbarIcon src="/icons/report-page-setup.ico" label="Page Setup" />
          <ToolbarIcon src="/icons/report-zoom-out.ico" label="Zoom Out" />
          <span className="epos-preview-zoom">
            100%
            <Image src="/icons/report-zoom-dropdown.ico" alt="" width={12} height={12} unoptimized />
          </span>
          <ToolbarIcon src="/icons/report-zoom-in.ico" label="Zoom In" />
          <ToolbarIcon src="/icons/report-first-page.ico" label="First Page" />
          <ToolbarIcon src="/icons/report-previous-page.ico" label="Previous Page" />
          <ToolbarIcon src="/icons/report-next-page.ico" label="Next Page" />
          <ToolbarIcon src="/icons/report-last-page.ico" label="Last Page" />
          <ToolbarIcon src="/icons/report-export.ico" label="Export" />
          <ToolbarIcon src="/icons/report-watermark.ico" label="Watermark" />
        </div>
        {usesParams ? (
          <button
            type="button"
            className="epos-report-params-tab"
            onClick={() => setParamsOpen(true)}
          >
            Parameters
          </button>
        ) : null}
        {usesParams && paramsOpen ? (
          <>
            <BlockingBackdrop
              className="epos-report-params-backdrop"
              label="Close parameters"
              onDismiss={() => setParamsOpen(false)}
            />
            <div
              className={`epos-report-params-float${paramsSplit.resizing ? " is-resizing" : ""}`}
              style={{ width: paramsSplit.size }}
            >
              <ReportParametersForm report={active} onClose={() => setParamsOpen(false)} />
              <span
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize parameters panel"
                className="epos-panel-resize-edge epos-panel-resize-edge-right"
                onMouseDown={(event) => {
                  event.preventDefault();
                  paramsSplit.beginResize(event.clientX);
                }}
              />
            </div>
          </>
        ) : null}
        <div className="epos-report-preview-scroll">
          {framed ? <div className="epos-invoice epos-report-preview-canvas">{preview}</div> : preview}
        </div>
        <div className="epos-status epos-report-preview-status">
          <span>Page: [ 1 ] / 1</span>
          <span>Zoom: 100%</span>
        </div>
        </Panel>
      }
    />
  );
}
