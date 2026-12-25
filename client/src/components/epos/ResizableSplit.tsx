"use client";

import type { ReactNode } from "react";
import { usePointerAxisResize } from "./usePointerAxisResize";

export type ResizableSplitProps = {
  left: ReactNode;
  right: ReactNode;
  className?: string;
  initialLeftWidth?: number;
  minLeftWidth?: number;
  maxLeftWidth?: number;
  handleLabel?: string;
};

export function ResizableSplit({
  left,
  right,
  className = "",
  initialLeftWidth = 360,
  minLeftWidth = 240,
  maxLeftWidth = 760,
  handleLabel = "Resize panels",
}: ResizableSplitProps) {
  const split = usePointerAxisResize({
    axis: "horizontal",
    initial: initialLeftWidth,
    min: minLeftWidth,
    max: maxLeftWidth,
  });

  return (
    <div
      className={`epos-resizable-split${split.resizing ? " is-split-resizing" : ""}${
        className ? ` ${className}` : ""
      }`}
    >
      <div className="epos-resizable-split-left" style={{ width: split.size }}>
        {left}
      </div>
      <p
        role="separator"
        aria-orientation="vertical"
        aria-label={handleLabel}
        className="epos-split-handle"
        onMouseDown={(event) => {
          event.preventDefault();
          split.beginResize(event.clientX);
        }}
      />
      <div className="epos-resizable-split-right">{right}</div>
    </div>
  );
}