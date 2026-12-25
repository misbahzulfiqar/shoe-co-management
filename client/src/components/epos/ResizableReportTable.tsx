"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const MIN_COL = 52;
const MAX_COL = 520;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

type ResizableReportTableProps = {
  className?: string;
  children: ReactNode;
};

export function ResizableReportTable({ className = "", children }: ResizableReportTableProps) {
  const tableRef = useRef<HTMLTableElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [colWidths, setColWidths] = useState<number[]>([]);
  const [resizing, setResizing] = useState(false);
  const dragRef = useRef<{ index: number; startX: number; startW: number } | null>(null);

  useEffect(() => {
    const table = tableRef.current;
    if (!table) {
      return;
    }
    const bodyRow =
      table.querySelector("tbody tr:not(.epos-report-meta-row)") ?? table.querySelector("tbody tr");
    let measured: number[] = [];
    if (bodyRow && bodyRow.children.length > 0) {
      measured = Array.from(bodyRow.children).map((cell) =>
        Math.ceil(cell.getBoundingClientRect().width),
      );
    } else {
      const headRows = Array.from(table.querySelectorAll("thead tr"));
      let columnCount = 0;
      headRows.forEach((row) => {
        let rowSpan = 0;
        row.querySelectorAll("th").forEach((th) => {
          rowSpan += Number(th.colSpan || 1);
        });
        columnCount = Math.max(columnCount, rowSpan);
      });
      measured = Array.from({ length: columnCount }, () => 100);
    }
    setColWidths((prev) => (prev.length === measured.length ? prev : measured));
  }, [children, className]);

  useEffect(() => {
    const table = tableRef.current;
    if (!table || colWidths.length === 0) {
      return;
    }
    const attachGrip = (th: HTMLTableCellElement, index: number) => {
      if (Number(th.colSpan || 1) !== 1) {
        return;
      }
      th.classList.add("epos-report-th-resizable");
      let grip = th.querySelector<HTMLElement>(".epos-col-resize");
      if (!grip) {
        grip = document.createElement("span");
        grip.className = "epos-col-resize";
        grip.setAttribute("role", "separator");
        grip.setAttribute("aria-orientation", "vertical");
        grip.setAttribute("aria-label", "Resize column");
        th.appendChild(grip);
      }
      const onMouseDown = (event: MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        dragRef.current = {
          index,
          startX: event.clientX,
          startW: colWidths[index] ?? th.getBoundingClientRect().width,
        };
        setResizing(true);
      };
      grip.onmousedown = onMouseDown;
    };

    const headerRows = Array.from(table.querySelectorAll("thead tr"));
    const lastRow = headerRows[headerRows.length - 1];
    if (!lastRow) {
      return;
    }

    let colIndex = 0;
    Array.from(lastRow.querySelectorAll("th")).forEach((cell) => {
      const th = cell as HTMLTableCellElement;
      const span = Number(th.colSpan || 1);
      if (span !== 1) {
        colIndex += span;
        return;
      }
      attachGrip(th, colIndex);
      colIndex += 1;
    });

    if (headerRows.length > 1) {
      const firstRow = headerRows[0];
      Array.from(firstRow.querySelectorAll("th[rowspan]")).forEach((cell) => {
        const th = cell as HTMLTableCellElement;
        if (Number(th.colSpan || 1) !== 1) {
          return;
        }
        attachGrip(th, colIndex);
        colIndex += 1;
      });
    }
  }, [colWidths, children, className]);

  useEffect(() => {
    if (!resizing) {
      return;
    }
    function onMove(event: MouseEvent) {
      const drag = dragRef.current;
      if (!drag) {
        return;
      }
      const next = clamp(drag.startW + event.clientX - drag.startX, MIN_COL, MAX_COL);
      setColWidths((prev) => {
        if (drag.index >= prev.length) {
          return prev;
        }
        const copy = [...prev];
        copy[drag.index] = next;
        return copy;
      });
    }
    function onUp() {
      dragRef.current = null;
      setResizing(false);
    }
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [resizing]);

  const tableWidth =
    colWidths.length > 0 ? colWidths.reduce((sum, width) => sum + width, 0) : undefined;

  return (
    <div
      ref={wrapRef}
      className={`epos-report-table-wrap${resizing ? " is-col-resizing" : ""}`}
    >
      <table
        ref={tableRef}
        className={className}
        style={tableWidth ? { tableLayout: "fixed", width: tableWidth } : undefined}
      >
        {colWidths.length > 0 ? (
          <colgroup>
            {colWidths.map((width, index) => (
              <col key={index} style={{ width }} />
            ))}
          </colgroup>
        ) : null}
        {children}
      </table>
    </div>
  );
}