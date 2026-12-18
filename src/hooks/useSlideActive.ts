import { useEffect, useState, type RefObject } from "react";

export function useSlideActive(ref: RefObject<HTMLElement | null>): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) {
          setActive(true);
        } else if (entry.intersectionRatio === 0) {
          setActive(false);
        }
      },
      { threshold: [0, 0.35] }
    );

    observer.observe(el);

    const timer = window.setTimeout(() => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setActive(true);
        }
      }
    }, 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [ref]);

  return active;
}
