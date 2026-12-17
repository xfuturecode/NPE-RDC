import { useEffect, useRef, useState } from "react";

export function Reveal({
  children,
  delay = 0,
  threshold = 0.15,
}: {
  children: React.ReactNode;
  delay?: number;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  const base = "reveal transition-all duration-700 ease-out";
  const delayCls = delay > 0 ? `reveal-delay-${Math.min(delay, 3)}` : "";
  const cls = revealed ? `${base} revealed ${delayCls}` : base;

  return (
    <div ref={ref} className={cls}>
      {children}
    </div>
  );
}
