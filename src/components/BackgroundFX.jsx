import { useEffect, useRef } from "react";

export default function BackgroundFX() {
  const ref = useRef(null);

  // Pasa la posición del cursor al CSS (--mx, --my) para el spotlight y la grilla.
  // Se actualiza como máximo una vez por frame.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;

    const aplicar = () => {
      frame = 0;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    const mover = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(aplicar);
    };

    aplicar();
    window.addEventListener("pointermove", mover, { passive: true });
    return () => {
      window.removeEventListener("pointermove", mover);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="bg-fx pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="orb orb-4" />
      <div className="grid-overlay" />
      <div className="grid-spotlight" />
      <div className="cursor-glow" />
      <div className="noise-overlay" />
    </div>
  );
}
