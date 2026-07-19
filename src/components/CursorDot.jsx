import React, { useEffect, useState } from "react";

export default function CursorDot() {
  const [cursor, setCursor] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      className="cursor-dot"
      style={{ transform: `translate(${cursor.x}px, ${cursor.y}px) translate(-50%,-50%)` }}
    />
  );
}
