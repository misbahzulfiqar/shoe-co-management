"use client";

import { invoiceLines } from "@/lib/epos/mockData";
import { ModalChromeClose } from "./EposChrome";
import { ModalBackdrop } from "./ModalBackdrop";
import { useEposShell } from "./EposShell";

function ToolbarSep() {
  return <span className="epos-preview-toolbar-sep" aria-hidden />;
}

function ToolbarIcon({ src, label }: { src: string; label: string }) {
  return (
    <button type="button" className="epos-preview-tool" title={label} aria-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="epos-preview-tool-icon" draggable={false} />
    </button>
  );
}

function ZoomDropdown() {
  return (
    <span className="epos-preview-zoom">
      100%
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/zoom-dropdown.ico" alt="" className="epos-preview-zoom-caret" draggable={false} />
    </span>
  );
}

export function InvoicePreview() {
  const { invoiceOpen, closeInvoice } = useEposShell();
  if (!invoiceOpen) return null;

  return (
    <ModalBackdrop onDismiss={closeInvoice}>
      <div className="epos-modal wide epos-invoice-modal">
        <div className="epos-modal-title epos-modal-title-centered">
          <span className="epos-modal-brand">ePos Live</span>
          <ModalChromeClose onClick={closeInvoice} />
        </div>
        <div className="epos-preview-toolbar epos-preview-toolbar-invoice">
          <ToolbarIcon src="/icons/quick-print.ico" label="Quick Print" />
          <ToolbarIcon src="/icons/preview-print.ico" label="Print" />
          <ToolbarIcon src="/icons/page-setup.ico" label="Page Setup" />
          <ToolbarIcon src="/icons/preview-page-control.ico" label="Page Layout" />
          <ToolbarSep />
          <ToolbarIcon src="/icons/zoom-out.ico" label="Zoom Out" />
          <ZoomDropdown />
          <ToolbarIcon src="/icons/zoom-in.ico" label="Zoom In" />
          <ToolbarSep />
          <ToolbarIcon src="/icons/first-page.ico" label="First Page" />
          <ToolbarIcon src="/icons/previous-page.ico" label="Previous Page" />
          <ToolbarIcon src="/icons/next-page.ico" label="Next Page" />
          <ToolbarIcon src="/icons/last-page.ico" label="Last Page" />
          <ToolbarSep />
          <ToolbarIcon src="/icons/export-document.ico" label="Export Document" />
          <ToolbarIcon src="/icons/export-dropdown.ico" label="Export Options" />
          <ToolbarIcon src="/icons/watermark.ico" label="Watermark" />
        </div>
        <div className="epos-invoice epos-invoice-canvas">
          <div className="epos-invoice-page">
            <h2 className="epos-invoice-title">Order Invoice</h2>
            <div className="epos-invoice-company">
              <div>Company Name</div>
              <div>Company Address</div>
            </div>
            <div className="epos-invoice-meta-row">
              <table className="epos-grid epos-invoice-meta">
                <tbody>
                  <tr>
                    <td>Order No</td>
                    <td>ORD-000007</td>
                  </tr>
                  <tr>
                    <td>Order Date</td>
                    <td>18/03/2015</td>
                  </tr>
                  <tr>
                    <td>Order Status</td>
                    <td>Received</td>
                  </tr>
                </tbody>
              </table>
              <table className="epos-grid epos-invoice-meta">
                <tbody>
                  <tr>
                    <td>Supplier Name</td>
                    <td>Supplier-2</td>
                  </tr>
                  <tr>
                    <td>Delivery Date</td>
                    <td>18/03/2015</td>
                  </tr>
                  <tr>
                    <td>Received By</td>
                    <td>admin</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <table className="epos-grid epos-invoice-lines">
              <thead>
                <tr>
                  <th>Inventory No</th>
                  <th>Product Name</th>
                  <th className="num">Qty Ordered</th>
                  <th className="num">Qty Received</th>
                  <th className="num">Qty Damaged</th>
                  <th className="num">Qty Returned</th>
                  <th className="num">Order Price</th>
                  <th className="num">Tax</th>
                  <th className="num">Discount</th>
                  <th className="num">Total</th>
                </tr>
              </thead>
              <tbody>
                {invoiceLines.map((line) => (
                  <tr key={line.inv}>
                    <td>{line.inv}</td>
                    <td>{line.product}</td>
                    <td className="num">{line.ordered}</td>
                    <td className="num">{line.received}</td>
                    <td className="num">{line.damaged}</td>
                    <td className="num">{line.returned}</td>
                    <td className="num">{line.price}</td>
                    <td className="num">{line.tax}</td>
                    <td className="num">{line.discount}</td>
                    <td className="num">{line.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="epos-invoice-totals">
              <div>
                <span>Sub Total</span>
                <span>5948.54</span>
              </div>
              <div>
                <span>Tax</span>
                <span>0.00</span>
              </div>
              <div>
                <span>Discount</span>
                <span>0.00</span>
              </div>
              <div className="epos-invoice-totals-grand">
                <span>Total</span>
                <span>5948.54</span>
              </div>
            </div>
          </div>
        </div>
        <div className="epos-status epos-invoice-status">
          <span>Page: [ 1 ] / 1</span>
          <span>Zoom: 100%</span>
        </div>
      </div>
    </ModalBackdrop>
  );
}