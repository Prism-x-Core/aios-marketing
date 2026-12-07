"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

function CustomCursorInner() {
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isPointerTarget, setIsPointerTarget] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const lastLabelRef = useRef<string | null>(null);
  const lastPointerRef = useRef(false);

  const sx = useSpring(-100, { stiffness: 450, damping: 32 });
  const sy = useSpring(-100, { stiffness: 450, damping: 32 });
  const rx = useSpring(-100, { stiffness: 180, damping: 24 });
  const ry = useSpring(-100, { stiffness: 180, damping: 24 });

  useEffect(() => {
    document.documentElement.classList.add("custom-cursor-active");

    const checkModal = () => {
      setModalOpen(Boolean(document.querySelector('[aria-modal="true"], [role="dialog"]')));
    };
    const observer = new MutationObserver(checkModal);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    checkModal();

    const onMove = (e: MouseEvent) => {
      sx.set(e.clientX);
      sy.set(e.clientY);
      rx.set(e.clientX);
      ry.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest("[data-cursor]") as HTMLElement | null;
      const nextLabel = labelled?.getAttribute("data-cursor") || null;
      const nextPointer = Boolean(target?.closest("a,button,input,select,textarea,[role='button']"));

      if (nextLabel !== lastLabelRef.current) {
        lastLabelRef.current = nextLabel;
        setHoverLabel(nextLabel);
      }
      if (nextPointer !== lastPointerRef.current) {
        lastPointerRef.current = nextPointer;
        setIsPointerTarget(nextPointer);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      observer.disconnect();
      window.removeEventListener("mousemove", onMove);
    };
  }, [rx, ry, sx, sy]);

  useEffect(() => {
    if (modalOpen) {
      document.documentElement.classList.remove("custom-cursor-active");
    } else {
      document.documentElement.classList.add("custom-cursor-active");
    }
  }, [modalOpen]);

  if (modalOpen) return null;

  const ringScale = hoverLabel ? 2.4 : isPointerTarget ? 1.5 : 1;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        style={{ x: sx, y: sy }}
        className="fixed -ml-1 -mt-1 h-2 w-2 rounded-full bg-neon shadow-[0_0_10px_#00FF6A]"
      />
      <motion.div
        style={{ x: rx, y: ry }}
        animate={{ scale: ringScale }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        className="fixed -ml-3.5 -mt-3.5 flex h-7 w-7 items-center justify-center rounded-full border border-neon/60 bg-neon/5"
      >
        {hoverLabel && (
          <span className="font-mono text-[6px] uppercase tracking-wider text-neon">
            {hoverLabel}
          </span>
        )}
      </motion.div>
    </div>
  );
}

export function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    if (!isTouch && window.innerWidth >= 1024) {
      setEnabled(true);
    }
  }, [reduced]);

  if (!enabled) return null;
  return <CustomCursorInner />;
}
