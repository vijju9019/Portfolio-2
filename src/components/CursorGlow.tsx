import { useEffect, useRef } from "react";

export const CursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || reduced) return;

    const el = glowRef.current;
    if (!el) return;
    el.style.opacity = "0";

    const half = 450 / 2;
    const lerp = 0.35;
    let cx = -1000;
    let cy = -1000;
    let tx = -1000;
    let ty = -1000;
    let raf = 0;
    let started = false;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!started) {
        cx = tx;
        cy = ty;
        el.style.opacity = "1";
        started = true;
      }
    };

    const loop = () => {
      cx += (tx - cx) * lerp;
      cy += (ty - cy) * lerp;
      el.style.transform = `translate3d(${cx - half}px, ${cy - half}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 pointer-events-none z-30"
      aria-hidden="true"
      style={{
        width: "450px",
        height: "450px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(200,25,45,0.55) 0%, rgba(139,13,26,0.25) 40%, transparent 70%)",
        willChange: "transform",
        opacity: 0,
      }}
    />
  );
};
