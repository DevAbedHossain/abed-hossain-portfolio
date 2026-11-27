"use client";

import { useEffect, useRef } from "react";

/**
 * Site-wide backdrop: a faint dot grid with soft emerald glows.
 * With a mouse, the dots around the cursor gently light up.
 */
const SiteBackground = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let x = -999;
    let y = -999;
    let frame = 0;

    const update = () => {
      frame = 0;
      root.style.setProperty("--cx", `${x}px`);
      root.style.setProperty("--cy", `${y}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      schedule();
    };
    const onLeave = () => {
      x = -999;
      y = -999;
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="site-bg" aria-hidden="true">
      <div className="site-bg-glow" />
      <div className="site-bg-dots" />
      <div className="site-bg-spot" />
    </div>
  );
};

export default SiteBackground;
