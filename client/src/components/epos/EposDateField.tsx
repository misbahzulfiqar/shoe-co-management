"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  buildCalendarGrid,
  defaultEposDate,
  formatEposDate,
  formatEposDateLong,
  formatMonthYear,
  parseEposDate,
  shiftMonth,
  shiftYear,
} from "@/lib/epos/eposDate";

type EposDateFieldProps = {
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export function EposDateField({ value, onChange, className = "" }: EposDateFieldProps) {
  const parsed = parseEposDate(value) ?? defaultEposDate();
  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(parsed.month);
  const [viewYear, setViewYear] = useState(parsed.year);
  const fieldRef = useRef<HTMLSpanElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [calendarPos, setCalendarPos] = useState({ top: 0, left: 0 });

  const calendarHeight = 268;
  const calendarWidth = 232;

  function syncViewToValue() {
    const current = parseEposDate(value);
    if (current) {
      setViewMonth(current.month);
      setViewYear(current.year);
    }
  }

  function placeCalendar() {
    const anchor = fieldRef.current;
    if (!anchor) {
      return;
    }
    const rect = anchor.getBoundingClientRect();
    let top = rect.bottom + 2;
    let left = rect.left;
    if (top + calendarHeight > window.innerHeight - 8) {
      top = Math.max(8, rect.top - calendarHeight - 2);
    }
    if (left + calendarWidth > window.innerWidth - 8) {
      left = Math.max(8, window.innerWidth - calendarWidth - 8);
    }
    setCalendarPos({ top, left });
  }

  function openCalendar() {
    syncViewToValue();
    placeCalendar();
    setOpen(true);
  }

  useEffect(() => {
    if (!open) {
      return;
    }
    placeCalendar();
    function handleReposition() {
      placeCalendar();
    }
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);
    return () => {
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [open, viewMonth, viewYear]);

  useEffect(() => {
    if (!open) {
      return;
    }
    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (fieldRef.current?.contains(target) || calendarRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    }
    window.addEventListener("mousedown", handlePointerDown);
    return () => window.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  const cells = useMemo(() => buildCalendarGrid(viewMonth, viewYear), [viewMonth, viewYear]);
  const yearOptions = useMemo(
    () => Array.from({ length: 21 }, (_, index) => viewYear - 10 + index),
    [viewYear],
  );
  const selected = parseEposDate(value) ?? parsed;
  const caption = formatEposDateLong(selected);

  function selectCell(day: number, month: number, year: number) {
    onChange(formatEposDate({ day, month, year }));
    setOpen(false);
  }

  function goPrevMonth() {
    const next = shiftMonth(viewMonth, viewYear, -1);
    setViewMonth(next.month);
    setViewYear(next.year);
  }

  function goNextMonth() {
    const next = shiftMonth(viewMonth, viewYear, 1);
    setViewMonth(next.month);
    setViewYear(next.year);
  }

  function goPrevYear() {
    const next = shiftYear(viewMonth, viewYear, -1);
    setViewYear(next.year);
  }

  function goNextYear() {
    const next = shiftYear(viewMonth, viewYear, 1);
    setViewYear(next.year);
  }

  const calendarPanel = open ? (
    <div
      ref={calendarRef}
      className="epos-calendar epos-calendar-portal"
      role="dialog"
      aria-label="Choose date"
      style={{ top: calendarPos.top, left: calendarPos.left }}
    >
      <div className="epos-calendar-caption">{caption}</div>
      <div className="epos-calendar-head">
        <button type="button" className="epos-calendar-nav" onClick={goPrevYear} aria-label="Previous year">
          «
        </button>
        <button type="button" className="epos-calendar-nav" onClick={goPrevMonth} aria-label="Previous month">
          ‹
        </button>
        <div className="epos-calendar-month">
          <select
            className="epos-calendar-month-select"
            value={viewMonth}
            onChange={(event) => setViewMonth(Number(event.target.value))}
          >
            {Array.from({ length: 12 }, (_, index) => index + 1).map((month) => (
              <option key={month} value={month}>
                {formatMonthYear(month, viewYear).split(" ")[0]}
              </option>
            ))}
          </select>
          <select
            className="epos-calendar-year-select"
            value={viewYear}
            onChange={(event) => setViewYear(Number(event.target.value))}
          >
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <button type="button" className="epos-calendar-nav" onClick={goNextMonth} aria-label="Next month">
          ›
        </button>
        <button type="button" className="epos-calendar-nav" onClick={goNextYear} aria-label="Next year">
          »
        </button>
      </div>
      <div className="epos-calendar-weekdays">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="epos-calendar-grid">
        {cells.map((cell) => {
          const isSelected =
            cell.day === selected.day && cell.month === selected.month && cell.year === selected.year;
          return (
            <button
              key={`${cell.year}-${cell.month}-${cell.day}-${cell.outside ? "o" : "i"}`}
              type="button"
              className={`${isSelected ? "active" : ""}${cell.outside ? " outside" : ""}`}
              onClick={() => selectCell(cell.day, cell.month, cell.year)}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  ) : null;

  return (
    <span className={`epos-date-field ${className}`.trim()} ref={fieldRef}>
      <input value={value} onChange={(event) => onChange(event.target.value)} />
      <button
        type="button"
        className="epos-date-dropdown"
        aria-label="Open calendar"
        aria-expanded={open}
        onMouseDown={(event) => event.preventDefault()}
        onClick={(event) => {
          event.preventDefault();
          if (open) {
            setOpen(false);
          } else {
            openCalendar();
          }
        }}
      />
      {typeof document !== "undefined" && calendarPanel
        ? createPortal(calendarPanel, document.body)
        : null}
    </span>
  );
}