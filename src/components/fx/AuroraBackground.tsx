"use client";

import { useEffect, useRef } from "react";

export function AuroraBackground() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * -12;
      targetY = (e.clientY / window.innerHeight - 0.5) * -12;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          if (gridRef.current) {
            gridRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
          }
          raf = 0;
        });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
      <div
        className="absolute -top-48 left-1/2 hidden h-[680px] w-[1040px] -translate-x-1/2 rounded-full opacity-70 lg:block"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(11, 61, 31, 0.45) 0%, rgba(0, 255, 106, 0.08) 40%, transparent 72%)",
        }}
      />
      <div
        className="absolute bottom-[-120px] right-[-8%] hidden h-[520px] w-[620px] rounded-full opacity-45 lg:block"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0, 255, 106, 0.14) 0%, rgba(11, 61, 31, 0.18) 42%, transparent 72%)",
        }}
      />
      <div
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 45% at 50% 0%, rgba(11, 61, 31, 0.4) 0%, transparent 70%)",
        }}
      />
      <div className="dot-grid-mask absolute inset-0">
        <div ref={gridRef} className="dot-grid absolute -inset-4 opacity-45 will-change-transform" />
      </div>
    </div>
  );
}
