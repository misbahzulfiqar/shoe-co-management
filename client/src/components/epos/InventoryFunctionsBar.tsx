"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

type InventoryFunctionsBarProps = {
  className?: string;
  style?: CSSProperties;
  onAttachImage: () => void;
  onInventoryKit: () => void;
  onDamage: () => void;
  onStockAdjust: () => void;
  onImportExport: () => void;
  onBatchInfo: () => void;
};

const ITEMS = [
  {
    label: "Attach Inventory Image",
    icon: "/icons/inventory-attach-image.ico",
    lines: ["Attach", "Inventory", "Image"],
    action: "attach" as const,
  },
  {
    label: "Inventory Kit",
    icon: "/icons/inventory-kit.ico",
    lines: ["Inventory", "Kit"],
    action: "kit" as const,
  },
  {
    label: "Damage Inventory",
    icon: "/icons/inventory-damage.ico",
    lines: ["Damage", "Inventory"],
    action: "damage" as const,
  },
  {
    label: "Stock Adjust",
    icon: "/icons/inventory-stock-adjust.ico",
    lines: ["Stock", "Adjust"],
    action: "adjust" as const,
  },
  {
    label: "Import / Export Inventory",
    icon: "/icons/inventory-import-export.ico",
    lines: ["Import /", "Export", "Inventory"],
    action: "import" as const,
  },
  {
    label: "Batch Info",
    icon: "/icons/inventory-batch-info.ico",
    lines: ["Batch", "Info"],
    action: "batch" as const,
  },
] as const;

export function InventoryFunctionsBar({
  className,
  style,
  onAttachImage,
  onInventoryKit,
  onDamage,
  onStockAdjust,
  onImportExport,
  onBatchInfo,
}: InventoryFunctionsBarProps) {
  function run(action: (typeof ITEMS)[number]["action"]) {
    switch (action) {
      case "attach":
        onAttachImage();
        break;
      case "kit":
        onInventoryKit();
        break;
      case "damage":
        onDamage();
        break;
      case "adjust":
        onStockAdjust();
        break;
      case "import":
        onImportExport();
        break;
      case "batch":
        onBatchInfo();
        break;
      default: {
        const exhaustive: never = action;
        return exhaustive;
      }
    }
  }

  const rootClass = ["epos-inventory-functions-bar", className].filter(Boolean).join(" ");

  return (
    <div className={rootClass} style={style}>
      <div className="epos-inventory-functions-body">
        {ITEMS.map((item) => (
          <button
            key={item.label}
            type="button"
            className="epos-ribbon-btn epos-inventory-functions-btn"
            title={item.label}
            onClick={() => run(item.action)}
          >
            <span className="icon">
              <Image src={item.icon} alt="" width={32} height={32} unoptimized />
            </span>
            <span className="label">
              {item.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
          </button>
        ))}
      </div>
      <div className="epos-inventory-functions-caption">Inventory Functions</div>
    </div>
  );
}