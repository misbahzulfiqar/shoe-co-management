"use client";

import { useState } from "react";
import { orderCompanies, suppliers } from "@/lib/epos/mockData";
import { ModalChromeClose } from "./EposChrome";
import { ModalBackdrop } from "./ModalBackdrop";
import { useEposShell } from "./EposShell";

export function AutoOrderDialog() {
  const { orderAutoOrderOpen, setOrderAutoOrderOpen, submitAutoOrder } = useEposShell();
  const [company, setCompany] = useState("");
  const [supplier, setSupplier] = useState("");

  if (!orderAutoOrderOpen) return null;

  function close() {
    setOrderAutoOrderOpen(false);
  }

  function process() {
    submitAutoOrder({ company, supplier });
    setCompany("");
    setSupplier("");
  }

  return (
    <ModalBackdrop onDismiss={close}>
      <div className="epos-modal epos-auto-order-modal" role="dialog" aria-labelledby="auto-order-title">
        <div className="epos-modal-title epos-modal-title-centered">
          <span className="epos-modal-brand" id="auto-order-title">
            Auto Order
          </span>
          <ModalChromeClose onClick={close} />
        </div>
        <hr className="epos-auto-order-rule" />
        <p className="epos-auto-order-lead">
          Please select a company and supplier to auto populate the order cart
        </p>
        <div className="epos-auto-order-fields">
          <label className="epos-auto-order-field">
            <span>Company:</span>
            <div className="epos-auto-order-combo">
              <select value={company} onChange={(event) => setCompany(event.target.value)}>
                <option value=""> </option>
                {orderCompanies.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <span className="epos-field-dropdown epos-auto-order-dropdown" aria-hidden />
            </div>
          </label>
          <label className="epos-auto-order-field">
            <span>Supplier:</span>
            <div className="epos-auto-order-combo">
              <select value={supplier} onChange={(event) => setSupplier(event.target.value)}>
                <option value=""> </option>
                {suppliers.map((row) => (
                  <option key={row.no} value={row.company}>
                    {row.company}
                  </option>
                ))}
              </select>
              <span className="epos-field-dropdown epos-auto-order-dropdown" aria-hidden />
            </div>
          </label>
        </div>
        <p className="epos-auto-order-note">
          <strong>Note:</strong> This will fill the order cart with inventories from selected supplier where
          stock is less than the minimum Stock Quantity. You can modify the order quantity once we prefill
          the cart with list of inventories.
        </p>
        <div className="epos-actions epos-auto-order-actions">
          <button type="button" className="epos-btn" onClick={process}>
            Process
          </button>
          <button type="button" className="epos-btn" onClick={close}>
            Cancel
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}