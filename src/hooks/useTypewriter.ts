import { useEffect, useState } from "react";

export function useTypewriter(roles: string[], reducedMotion: boolean) {
  const [display, setDisplay] = useState(reducedMotion ? roles[0] : "");
  const [showCaret, setShowCaret] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(roles[0]);
      return;
    }

    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let pausing = false;
    let timer: ReturnType<typeof setTimeout>;

    const typeSpeed = 70;
    const deleteSpeed = 40;
    const pauseFull = 1800;
    const pauseEmpty = 300;

    const tick = () => {
      const current = roles[roleIdx];
      if (pausing) {
        pausing = false;
        deleting = true;
        timer = setTimeout(tick, pauseEmpty);
        return;
      }

      if (deleting) {
        charIdx--;
        setDisplay(current.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          timer = setTimeout(tick, typeSpeed);
        } else {
          timer = setTimeout(tick, deleteSpeed);
        }
      } else {
        charIdx++;
        setDisplay(current.slice(0, charIdx));
        if (charIdx === current.length) {
          pausing = true;
          timer = setTimeout(tick, pauseFull);
        } else {
          timer = setTimeout(tick, typeSpeed);
        }
      }
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [roles, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => setShowCaret((v) => !v), 530);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  return { display, showCaret };
}
