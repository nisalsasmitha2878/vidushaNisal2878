import React from "react";

export default function RulerTop() {
  const marks = Array.from({ length: 40 });
  return (
    <div className="ruler-top" aria-hidden="true">
      {marks.map((_, i) => (
        <span key={i} className={i % 5 === 0 ? "tick tick-major" : "tick"} />
      ))}
    </div>
  );
}
