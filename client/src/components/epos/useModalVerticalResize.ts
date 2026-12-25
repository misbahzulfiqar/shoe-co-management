import { useEffect, useRef, useState } from "react";

const DEFAULT_HEIGHT = 480;
const MIN_HEIGHT = 300;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function maxModalHeight() {
  if (typeof window === "undefined") {
    return 720;
  }
  return Math.floor(window.innerHeight * 0.92);
}

export function useModalVerticalResize(initialHeight = DEFAULT_HEIGHT) {
  const [height, setHeight] = useState(initialHeight);
  const [resizing, setResizing] = useState(false);
  const dragRef = useRef<{ startY: number; startHeight: number; edge: "top" | "bottom" } | null>(
    null,
  );

  function beginResize(edge: "top" | "bottom", clientY: number) {
    dragRef.current = { startY: clientY, startHeight: height, edge };
    setResizing(true);
  }

  function resetHeight() {
    setHeight(initialHeight);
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
      const delta =
        drag.edge === "bottom" ? event.clientY - drag.startY : drag.startY - event.clientY;
      setHeight(clamp(drag.startHeight + delta, MIN_HEIGHT, maxModalHeight()));
    }
    function onUp() {
      dragRef.current = null;
      setResizing(false);
    }
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.body.style.cursor = "ns-resize";
    document.body.style.userSelect = "none";
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [resizing]);

  return { height, resizing, beginResize, resetHeight };
}