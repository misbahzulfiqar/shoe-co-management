import { useEffect, useRef, useState } from "react";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

type Axis = "horizontal" | "vertical";

type ResizeOptions = {
  axis: Axis;
  initial: number;
  min: number;
  max: number;
  /** When dragging right/down grows size; when false, dragging left/up grows size. */
  growOnPositiveDelta?: boolean;
};

export function usePointerAxisResize({
  axis,
  initial,
  min,
  max,
  growOnPositiveDelta = true,
}: ResizeOptions) {
  const [size, setSize] = useState(initial);
  const [resizing, setResizing] = useState(false);
  const dragRef = useRef<{ startPointer: number; startSize: number } | null>(null);

  function beginResize(clientPointer: number) {
    dragRef.current = { startPointer: clientPointer, startSize: size };
    setResizing(true);
  }

  useEffect(() => {
    if (!resizing) {
      return;
    }
    function onMove(event: MouseEvent) {
      const drag = dragRef.current;
      if (!drag) {
        return;
      }
      const pointer = axis === "horizontal" ? event.clientX : event.clientY;
      const rawDelta = pointer - drag.startPointer;
      const delta = growOnPositiveDelta ? rawDelta : -rawDelta;
      setSize(clamp(drag.startSize + delta, min, max));
    }
    function onUp() {
      dragRef.current = null;
      setResizing(false);
    }
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.body.style.cursor = axis === "horizontal" ? "col-resize" : "ns-resize";
    document.body.style.userSelect = "none";
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [axis, growOnPositiveDelta, max, min, resizing]);

  return { size, resizing, beginResize, setSize };
}