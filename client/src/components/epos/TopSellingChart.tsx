"use client";

import { useMemo, useState } from "react";
import {
  TOP_SELLING_COLORS,
  type TopSellingItem,
} from "@/lib/epos/topSelling";

function niceMax(value: number) {
  if (value <= 10) return 10;
  if (value <= 16) return 18;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  return Math.ceil((value * 1.12) / magnitude) * magnitude;
}

export function TopSellingChart({ items }: { items: TopSellingItem[] }) {
  const [hover, setHover] = useState<{
    name: string;
    quantity: number;
    color: string;
    x: number;
    y: number;
  } | null>(null);

  const maxQuantity = Math.max(...items.map((item) => item.quantity), 0);
  const yMax = niceMax(maxQuantity);
  const ticks = useMemo(() => {
    if (yMax === 18) return [0, 6, 10];
    const mid = Math.round(yMax / 2);
    return [0, Math.round(yMax / 3), mid].filter(
      (tick, index, list) => list.indexOf(tick) === index
    );
  }, [yMax]);
  const highlightTick = ticks.includes(6) ? 6 : ticks[1] ?? 0;

  return (
    <div className="epos-chart">
      <h3>Top Ten Selling Inventory Items</h3>
      <div className="epos-top-chart">
        <div className="epos-top-yaxis">
          {ticks
            .slice()
            .reverse()
            .map((tick) => (
              <span
                key={tick}
                className={tick === highlightTick ? "highlight" : ""}
                style={{ bottom: `calc(${tick / yMax} * (100% - 16px))` }}
              >
                {tick}
              </span>
            ))}
        </div>
        <div className="epos-top-main">
          <div className="epos-top-plot">
            {ticks.map((tick) => (
              <div
                key={tick}
                className={`epos-top-grid ${tick === highlightTick ? "highlight" : ""}`}
                style={{ bottom: `calc(${tick / yMax} * (100% - 16px))` }}
              />
            ))}
            <div className="epos-top-bars">
              {items.map((item, index) => {
                const color = TOP_SELLING_COLORS[index % TOP_SELLING_COLORS.length];
                const height = yMax === 0 ? 0 : (item.quantity / yMax) * 100;
                return (
                  <div
                    className="epos-top-col"
                    key={item.name}
                    onMouseMove={(event) => {
                      const plot = event.currentTarget.parentElement?.parentElement;
                      const rect = plot?.getBoundingClientRect();
                      if (!rect) return;
                      setHover({
                        name: item.name,
                        quantity: item.quantity,
                        color,
                        x: event.clientX - rect.left + 12,
                        y: event.clientY - rect.top - 28,
                      });
                    }}
                    onMouseLeave={() => setHover(null)}
                  >
                    <div
                      className="epos-top-bar"
                      style={{ height: `${height}%`, ["--bar" as string]: color }}
                    >
                      <span className="epos-top-value">{item.quantity}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            {hover ? (
              <div
                className="epos-top-tooltip"
                style={{ left: hover.x, top: Math.max(8, hover.y) }}
              >
                <i style={{ background: hover.color }} />
                <span>
                  {hover.name} : {hover.quantity}
                </span>
              </div>
            ) : null}
          </div>
          <div className="epos-top-labels">
            {items.map((item) => (
              <small key={item.name}>{item.name}</small>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
