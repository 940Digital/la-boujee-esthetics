"use client";

import { useRef, useState, type ReactNode } from "react";

/**
 * Drag the handle (or tap anywhere, or use the arrow keys) to wipe between a
 * before and an after photo. The two photos must be cropped to line up exactly.
 * The images arrive already rendered, so the blur previews stay on the server.
 */
export function BeforeAfterSlider({
  before,
  after,
  aspect,
}: {
  before: ReactNode;
  after: ReactNode;
  aspect: string;
}) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // A ref, so pointer moves right after the press count before React re-renders.
  const held = useRef(false);

  const moveTo = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.round(Math.min(100, Math.max(0, p)) * 10) / 10);
  };

  return (
    <div
      ref={box}
      className="group relative cursor-ew-resize touch-pan-y select-none overflow-hidden"
      // Images never take the pointer: no native image drag, no long-press save menu.
      style={{ aspectRatio: aspect, WebkitTouchCallout: "none", WebkitUserSelect: "none" }}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        held.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // No active pointer to capture (synthetic events); dragging still works inside the photo.
        }
        setDragging(true);
        moveTo(e.clientX);
      }}
      onPointerMove={(e) => {
        if (held.current) moveTo(e.clientX);
      }}
      onPointerUp={(e) => {
        if (held.current) moveTo(e.clientX);
        held.current = false;
        setDragging(false);
      }}
      onPointerCancel={() => {
        held.current = false;
        setDragging(false);
      }}
    >
      <div className="pointer-events-none absolute inset-0 [&_img]:[-webkit-user-drag:none]">{after}</div>
      <div
        className="pointer-events-none absolute inset-0 [&_img]:[-webkit-user-drag:none]"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {before}
      </div>

      {/* Corner labels fade out when their photo is wiped away */}
      <span
        aria-hidden
        className="kicker pointer-events-none absolute left-2 top-2 bg-ink/70 px-2 py-1 text-pearl md:left-3 md:top-3 md:px-3 md:py-1.5 transition-opacity duration-300"
        style={{ opacity: pos < 18 ? 0 : 1 }}
      >
        Before
      </span>
      <span
        aria-hidden
        className="kicker pointer-events-none absolute right-2 top-2 bg-ink/70 px-2 py-1 text-pearl md:right-3 md:top-3 md:px-3 md:py-1.5 transition-opacity duration-300"
        style={{ opacity: pos > 82 ? 0 : 1 }}
      >
        After
      </span>

      {/* Handle: a hairline with a round grip */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-[2px] bg-pearl shadow-[0_0_6px_rgba(0,0,0,0.35)]" />
        <div
          className={`absolute left-0 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-rose bg-pearl text-ink shadow-[0_2px_10px_rgba(0,0,0,0.3)] transition-transform duration-200 group-has-[input:focus-visible]:ring-2 group-has-[input:focus-visible]:ring-rose group-has-[input:focus-visible]:ring-offset-2 ${dragging ? "scale-110" : ""}`}
        >
          <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6 1 1 6l5 5M16 1l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Keyboard and screen reader control */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after"
        aria-valuetext={`${Math.round(pos)}% before photo showing`}
        className="sr-only"
      />
    </div>
  );
}
