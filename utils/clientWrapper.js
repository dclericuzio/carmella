"use client";
import { useLayoutEffect } from "react";

function setResponsiveFontSize() {
  const width = Math.max(
    document.documentElement.clientWidth,
    window.innerWidth || 0
  );

  // tune these to taste
  const MIN_W = 375;   // start scaling from this width
  const MAX_W = 1440;  // stop scaling at this width
  const MIN_FZ = 14;   // px at MIN_W (e.g., 14px root)
  const MAX_FZ = 100;  // px at MAX_W (e.g., 100px root)

  const clampedW = Math.min(Math.max(width, MIN_W), MAX_W);
  const t = (clampedW - MIN_W) / (MAX_W - MIN_W);         // 0..1
  const fz = MIN_FZ + (MAX_FZ - MIN_FZ) * t;              // linear interp

  document.documentElement.style.fontSize = `${fz}px`;
}

export default function ClientWrapper() {
  useLayoutEffect(() => {
    setResponsiveFontSize();
    window.addEventListener("resize", setResponsiveFontSize);
    return () => window.removeEventListener("resize", setResponsiveFontSize);
  }, []);
  return null;
}
