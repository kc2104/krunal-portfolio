"use client";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="pointer-events-none fixed top-0 left-0 z-50" style={{ transform: `translate(${pos.x - 30}px, ${pos.y - 30}px)` }}>
      <div className="w-16 h-16 rounded-full bg-white opacity-[0.04] blur-xl" />
    </div>
  );
}
