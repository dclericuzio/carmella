"use client";
import { useEffect, useRef, useState } from "react";

export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false); // md+
  const dotRef = useRef(null);
  const target = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });
  const rafId = useRef(null);
  const lastT = useRef(0);

  const [isPointer, setIsPointer] = useState(false);
  const [isCopy, setIsCopy] = useState(false);

  // breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener?.("change", update) ?? mq.addListener(update);
    return () =>
      mq.removeEventListener?.("change", update) ?? mq.removeListener(update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      return;
    }

    const handleMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;

      // normalize node
      let node = e.target;
      if (node && node.nodeType !== 1) node = node.parentElement;

      const pointerSelector =
        '[data-cursor="pointer"], a[href], button, [role="button"], ' +
        'input:not([disabled]), textarea:not([disabled]), select:not([disabled])';
      setIsPointer(!!(node && node.closest && node.closest(pointerSelector)));

      const copySelector = '[data-cursor="copy"], #copy, #copy-email';
      setIsCopy(!!(node && node.closest && node.closest(copySelector)));
    };

    // pointermove is generally more responsive than mousemove
    window.addEventListener("pointermove", handleMove, { passive: true });

    // animation loop with frame-rate independent easing
    const animate = (t) => {
      if (!lastT.current) lastT.current = t;
      const dt = Math.min((t - lastT.current) / 1000, 0.05); // clamp dt (s)
      lastT.current = t;

      const dx = target.current.x - current.current.x;
      const dy = target.current.y - current.current.y;
      const dist = Math.hypot(dx, dy);

      // Base smoothing per 60fps frame; higher = snappier.
      let smoothing = 0.45;

      // Speed up when far away
      if (dist > 60) smoothing = 0.65;
      if (dist > 140) smoothing = 0.85;

      // Extra snap in copy mode
      if (isCopy) smoothing = Math.max(smoothing, 0.9);

      // Convert to frame-rate independent alpha
      const alpha = 1 - Math.pow(1 - smoothing, dt * 60);

      current.current.x += dx * alpha;
      current.current.y += dy * alpha;

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      lastT.current = 0;
    };
  }, [enabled, isCopy]);

  if (!enabled) return null;

  const size = isCopy ? 60 : isPointer ? 50 : 25;

  return (
    <div
      ref={dotRef}
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        background: isCopy ? "#000" : "#fff",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: isCopy ? "12px" : "0px",
        letterSpacing: "0.06em",
        pointerEvents: "none",
        zIndex: 100000,
        mixBlendMode: isCopy ? "normal" : "difference",
        // Shorter transitions → snappier feel
        transition:
          "width 120ms ease, height 120ms ease, background 120ms ease, font-size 100ms ease",
        willChange: "transform",
        transform:
          "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
      }}
    >
      {isCopy ? "COPY" : null}
    </div>
  );
}
