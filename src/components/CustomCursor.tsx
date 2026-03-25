import { useEffect, useRef, useCallback } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const glowPos = useRef({ x: -100, y: -100 });
  const visible = useRef(false);
  const rafId = useRef(0);

  const animate = useCallback(() => {
    // Dot follows mouse tightly
    dotPos.current.x += (mouse.current.x - dotPos.current.x) * 0.35;
    dotPos.current.y += (mouse.current.y - dotPos.current.y) * 0.35;

    // Glow trails behind with more lag
    glowPos.current.x += (mouse.current.x - glowPos.current.x) * 0.12;
    glowPos.current.y += (mouse.current.y - glowPos.current.y) * 0.12;

    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${dotPos.current.x - 6}px, ${dotPos.current.y - 6}px, 0)`;
      dotRef.current.style.opacity = visible.current ? "1" : "0";
    }
    if (glowRef.current) {
      glowRef.current.style.transform = `translate3d(${glowPos.current.x - 150}px, ${glowPos.current.y - 150}px, 0)`;
      glowRef.current.style.opacity = visible.current ? "1" : "0";
    }

    rafId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      visible.current = true;
    };
    const leave = () => { visible.current = false; };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseleave", leave);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(rafId.current);
    };
  }, [animate]);

  return (
    <>
      <div
        ref={glowRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full hidden md:block will-change-transform"
        style={{
          width: 300,
          height: 300,
          background: "radial-gradient(circle, hsl(270 100% 50% / 0.07) 0%, transparent 70%)",
          opacity: 0,
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-3 h-3 rounded-full hidden md:block will-change-transform"
        style={{
          background: "hsl(270 100% 50%)",
          boxShadow: "0 0 10px hsl(270 100% 50% / 0.6), 0 0 20px hsl(270 100% 50% / 0.3)",
          opacity: 0,
        }}
      />
    </>
  );
}
