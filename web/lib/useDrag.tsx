"use client";
import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

type DragState = { id: string; x: number; y: number; ghost: ReactNode; moved: boolean };

/**
 * Pointer-based drag & drop that works with mouse AND touch.
 * - Drop targets: any element with data-drop="<targetId>".
 * - A press that doesn't move is reported as a tap (onTap).
 */
export function useDrag(handlers: {
  onDrop: (id: string, target: string | null) => void;
  onTap: (id: string) => void;
}) {
  const [drag, setDrag] = useState<DragState | null>(null);
  const h = useRef(handlers);
  useEffect(() => {
    h.current = handlers;
  });
  const origin = useRef({ x: 0, y: 0 });
  const active = drag !== null;

  useEffect(() => {
    if (!active) return;
    const move = (ev: globalThis.PointerEvent) => {
      const far = Math.hypot(ev.clientX - origin.current.x, ev.clientY - origin.current.y) > 10;
      setDrag((d) => (d ? { ...d, x: ev.clientX, y: ev.clientY, moved: d.moved || far } : d));
    };
    const up = (ev: globalThis.PointerEvent) => {
      setDrag((d) => {
        if (d) {
          if (!d.moved) h.current.onTap(d.id);
          else {
            const el = document.elementFromPoint(ev.clientX, ev.clientY);
            const target = el?.closest("[data-drop]")?.getAttribute("data-drop") ?? null;
            h.current.onDrop(d.id, target);
          }
        }
        return null;
      });
    };
    const cancel = () => setDrag(null);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
  }, [active]);

  const bind = useCallback(
    (id: string, ghost: ReactNode) => ({
      onPointerDown: (e: PointerEvent) => {
        if (e.button > 0) return;
        origin.current = { x: e.clientX, y: e.clientY };
        setDrag({ id, x: e.clientX, y: e.clientY, ghost, moved: false });
      },
      style: { touchAction: "none" as const },
    }),
    [],
  );

  const ghost = drag?.moved ? (
    <div className="ghost" style={{ left: drag.x, top: drag.y }}>
      {drag.ghost}
    </div>
  ) : null;

  return { bind, ghost, draggingId: drag?.moved ? drag.id : null };
}
