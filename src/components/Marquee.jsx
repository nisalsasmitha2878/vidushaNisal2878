import React from "react";
import { MousePointer2 } from "lucide-react";
import { tools } from "../data";

export default function Marquee() {
  const items = [...tools, ...tools];
  return (
    <div className="marquee-strip mono">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i} className={i % 3 === 0 ? "accent" : ""}>
            {t}
            <MousePointer2 size={11} style={{ display: "inline", marginLeft: 8, opacity: 0.5 }} />
          </span>
        ))}
      </div>
    </div>
  );
}
