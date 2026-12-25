"use client";

import type { ReactNode } from "react";

/** Full-screen modal shell: click the dimmed area to dismiss when `onDismiss` is set. */
export function ModalBackdrop({
  children,
  onDismiss,
}: {
  children: ReactNode;
  onDismiss?: () => void;
}) {
  return (
    <div className="epos-modal-backdrop" role="dialog" aria-modal="true">
      {onDismiss ? (
        <button
          type="button"
          className="epos-modal-backdrop-hit"
          aria-label="Close dialog"
          onClick={(event) => {
            event.stopPropagation();
            onDismiss();
          }}
        />
      ) : null}
      <div className="epos-modal-backdrop-content">{children}</div>
    </div>
  );
}

/** Dimmed overlay; click outside the panel to dismiss when `onDismiss` is set. */
export function BlockingBackdrop({
  className = "epos-lookup-backdrop",
  label = "Close",
  onDismiss,
}: {
  className?: string;
  label?: string;
  onDismiss?: () => void;
}) {
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      tabIndex={-1}
      onClick={(event) => {
        event.stopPropagation();
        onDismiss?.();
      }}
    />
  );
}