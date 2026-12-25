"use client";

import type { ReactNode } from "react";

type Column<T> = {
  key: keyof T | string;
  header: ReactNode;
  width?: string;
  minWidth?: string;
  align?: "left" | "right";
  headerClassName?: string;
  render?: (row: T, index: number) => React.ReactNode;
};

export function DataGrid<T extends Record<string, unknown>>({
  columns,
  rows,
  selectedIndex,
  onSelect,
  onDoubleClick,
  showIndex = true,
  tableClassName = "",
}: {
  columns: Column<T>[];
  rows: T[];
  selectedIndex?: number;
  onSelect?: (index: number) => void;
  onDoubleClick?: (index: number) => void;
  showIndex?: boolean;
  tableClassName?: string;
}) {
  return (
    <table className={`epos-grid${tableClassName ? ` ${tableClassName}` : ""}`}>
      <thead>
        <tr>
          {showIndex ? <th style={{ width: 28 }} /> : null}
          {columns.map((column) => (
            <th
              key={String(column.key)}
              className={[column.align === "right" ? "num" : "", column.headerClassName]
                .filter(Boolean)
                .join(" ")}
              style={{
                width: column.width,
                minWidth: column.minWidth ?? column.width,
              }}
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr
            key={index}
            className={selectedIndex === index ? "selected" : ""}
            onClick={() => onSelect?.(index)}
            onDoubleClick={() => onDoubleClick?.(index)}
          >
            {showIndex ? (
              <td className="epos-grid-index">
                {selectedIndex === index ? (
                  <span className="epos-grid-row-marker" aria-hidden="true">
                    ▶
                  </span>
                ) : (
                  index + 1
                )}
              </td>
            ) : null}
            {columns.map((column) => (
              <td
                key={String(column.key)}
                className={column.align === "right" ? "num" : ""}
              >
                {column.render
                  ? column.render(row, index)
                  : String(row[column.key as keyof T] ?? "")}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
