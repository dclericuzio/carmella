"use client";
import { useEffect, useRef, useState } from "react";

export default function CursorFollower() {
    const [enabled, setEnabled] = useState(false); // only true on md+
    const dotRef = useRef(null);
    const target = useRef({ x: -100, y: -100 });
    const current = useRef({ x: -100, y: -100 });
    const rafId = useRef(null);
    const [isPointer, setIsPointer] = useState(false);

    // watch breakpoint (md = 768px)
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 768px)");
        const update = () => setEnabled(mq.matches);
        update();
        // add/remove for old/new browsers
        mq.addEventListener?.("change", update) ?? mq.addListener(update);
        return () =>
            mq.removeEventListener?.("change", update) ??
            mq.removeListener(update);
    }, []);

    // only attach listeners/animation when enabled
    useEffect(() => {
        if (!enabled) {
            if (rafId.current) cancelAnimationFrame(rafId.current);
            return;
        }
        const handleMove = (e) => {
            target.current.x = e.clientX;
            target.current.y = e.clientY;
            const c = window.getComputedStyle(e.target).cursor || "";
            setIsPointer(c.includes("pointer"));
        };
        window.addEventListener("mousemove", handleMove, { passive: true });

        const ease = 0.12;
        const animate = () => {
            const dx = target.current.x - current.current.x;
            const dy = target.current.y - current.current.y;
            current.current.x += dx * ease;
            current.current.y += dy * ease;
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`;
            }
            rafId.current = requestAnimationFrame(animate);
        };
        rafId.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", handleMove);
            if (rafId.current) cancelAnimationFrame(rafId.current);
        };
    }, [enabled]);

    if (!enabled) return null; // don’t render on small screens

    return (
        <div
            ref={dotRef}
            style={{
                position: "fixed",
                left: 0,
                top: 0,
                width: isPointer ? "50px" : "25px",
                height: isPointer ? "50px" : "25px",
                borderRadius: "50%",
                background: "#fff",
                pointerEvents: "none",
                zIndex: 100000,
                mixBlendMode: "difference",
                transition: "width 0.3s ease, height 0.3s ease",
                willChange: "transform",
                transform:
                    "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
            }}
        />
    );
}
