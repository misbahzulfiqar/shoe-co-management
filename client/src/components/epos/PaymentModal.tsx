"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "@/lib/api";
import { ModalChromeClose } from "./EposChrome";
import { ModalBackdrop } from "./ModalBackdrop";
import { useEposShell } from "./EposShell";

function parseMoney(value: string) {
  const parsed = Number.parseFloat(value.replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function PaymentModal({ amount = 0 }: { amount?: number }) {
  const router = useRouter();
  const {
    paymentOpen,
    closePayment,
    saleMode,
    saleLines,
    selectedCustomer,
    customerRecords,
    resetSaleDraft,
  } = useEposShell();
  const [cash, setCash] = useState("0");
  const [creditCard, setCreditCard] = useState("0");
  const [other, setOther] = useState("0");
  const [outstandingPayment, setOutstandingPayment] = useState("0");
  const [referenceNo, setReferenceNo] = useState("");

  const isCustomerSale = saleMode === "customer";
  const isInstallmentSale = saleMode === "installment";
  const isAccountPayment = isCustomerSale || isInstallmentSale;
  const due = amount;

  const customerRecord = useMemo(
    () => customerRecords.find((customer) => customer.firstName === selectedCustomer),
    [customerRecords, selectedCustomer],
  );
  const previousOutstanding = customerRecord?.outstanding ?? "";

  useEffect(() => {
    if (paymentOpen) {
      setCash("0");
      setCreditCard("0");
      setOther("0");
      setOutstandingPayment("0");
      setReferenceNo("");
    }
  }, [paymentOpen, due]);

  const paid = useMemo(
    () =>
      parseMoney(cash) +
      parseMoney(creditCard) +
      parseMoney(other) +
      (isAccountPayment ? parseMoney(outstandingPayment) : 0),
    [cash, creditCard, other, outstandingPayment, isAccountPayment],
  );
  const cashReturn = paid > due ? paid - due : 0;
  const stillOutstanding = Math.max(due - paid, 0);
  const canSave = saleLines.length > 0 && due > 0;

  const saveDisabled = !canSave || paid < due;

  if (!paymentOpen) {
    return null;
  }

  async function saveAndClose() {
    if (saveDisabled) {
      return;
    }
    if (saleLines.length > 0) {
      try {
        const checkoutType =
          saleMode === "customer"
            ? "customer"
            : saleMode === "installment"
              ? "installment"
              : "cash";
        await apiPost("/pos/checkout", {
          saleType: checkoutType,
          items: saleLines.map((line) => ({
            name: line.name,
            quantity: line.qty,
            unitPrice: line.price,
            lineTotal: line.total,
          })),
        });
        resetSaleDraft();
        router.refresh();
      } catch {
        // Keep the payment dialog usable if the API is unavailable.
      }
    }
    closePayment();
  }

  const titleRight = isInstallmentSale ? (
    <>
      Installment Payment &nbsp;
      <ModalChromeClose onClick={closePayment} />
    </>
  ) : isCustomerSale ? (
    <>
      Credit &nbsp; Customer Sale &nbsp;
      <ModalChromeClose onClick={closePayment} />
    </>
  ) : (
    <>
      Cash Sale &nbsp;
      <ModalChromeClose onClick={closePayment} />
    </>
  );

  return (
    <ModalBackdrop onDismiss={closePayment}>
      <div className="epos-modal epos-payment-modal">
        <div className="epos-modal-title epos-modal-title-centered">
          <span className="epos-modal-brand">Shoe Co</span>
          <span className="epos-modal-title-right">{titleRight}</span>
        </div>
        <div className="epos-pay-head">Payment Details</div>
        <div className="epos-pay-body">
          <div className="epos-pay-row epos-pay-due">
            <span className="epos-pay-label-muted">Total Invoice Due:</span>
            <input readOnly className="epos-pay-amount" value={due.toFixed(2)} />
          </div>
          {isAccountPayment ? (
            <div className="epos-pay-row epos-pay-readonly">
              <span>Previous Outstanding:</span>
              <input readOnly className="epos-pay-amount" value={previousOutstanding} />
            </div>
          ) : null}
          <div className="epos-pay-row">
            <span>Cash:</span>
            <input value={cash} onChange={(event) => setCash(event.target.value)} autoFocus />
          </div>
          <div className="epos-pay-row">
            <span>Credit Card:</span>
            <input value={creditCard} onChange={(event) => setCreditCard(event.target.value)} />
          </div>
          <div className="epos-pay-row">
            <span>Other:</span>
            <input value={other} onChange={(event) => setOther(event.target.value)} />
          </div>
          {isAccountPayment ? (
            <div className="epos-pay-row">
              <span>Outstanding Payment:</span>
              <input
                value={outstandingPayment}
                onChange={(event) => setOutstandingPayment(event.target.value)}
              />
            </div>
          ) : null}
          <div className="epos-pay-row epos-pay-return">
            <span className="epos-pay-return-label">Cash Return:</span>
            <input readOnly value={cashReturn.toFixed(2)} />
          </div>
          {isAccountPayment ? (
            <div className="epos-pay-row epos-pay-due">
              <span>Still Outstanding:</span>
              <input readOnly className="epos-pay-amount" value={stillOutstanding.toFixed(2)} />
            </div>
          ) : null}
          <div className="epos-pay-row">
            <span>Payment Reference No:</span>
            <input value={referenceNo} onChange={(event) => setReferenceNo(event.target.value)} />
          </div>
          {isAccountPayment ? (
            <div className="epos-pay-actions-customer">
              <div className="epos-pay-actions-row">
                <button
                  type="button"
                  className="epos-btn"
                  disabled={saveDisabled}
                  onClick={() => void saveAndClose()}
                >
                  Save And Close
                </button>
                <button type="button" className="epos-btn" onClick={closePayment}>
                  Close
                </button>
              </div>
              <button type="button" className="epos-btn epos-pay-accounts-btn">
                Customer Accounts
              </button>
            </div>
          ) : (
            <div className="epos-actions epos-pay-actions">
              <button
                type="button"
                className="epos-btn"
                disabled={saveDisabled}
                onClick={() => void saveAndClose()}
              >
                Save And Close
              </button>
              <button type="button" className="epos-btn" onClick={closePayment}>
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </ModalBackdrop>
  );
}