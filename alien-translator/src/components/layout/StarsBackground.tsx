"use client";

import { useEffect, useRef } from "react";

export function StarsBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";
    const count = 180;

    for (let i = 0; i < count; i++) {
      const star = document.createElement("div");
      star.className = "star";

      const size = Math.random() * 2.5 + 0.5;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = Math.random() * 4 + 2;
      const delay = Math.random() * 5;

      star.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}%;
        top: ${y}%;
        --duration: ${duration}s;
        --delay: ${delay}s;
        opacity: ${Math.random() * 0.7 + 0.1};
      `;

      container.appendChild(star);
    }

    // Add a few colored stars
    const colors = ["#b545ff", "#00d4ff", "#00ffea", "#ff2d78"];
    for (let i = 0; i < 20; i++) {
      const star = document.createElement("div");
      star.className = "star";
      const size = Math.random() * 2 + 1;
      star.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        --duration: ${Math.random() * 4 + 2}s;
        --delay: ${Math.random() * 5}s;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        box-shadow: 0 0 ${size * 3}px currentColor;
      `;
      container.appendChild(star);
    }
  }, []);

  return (
    <div ref={containerRef} className="stars-bg" aria-hidden="true" />
  );
}
