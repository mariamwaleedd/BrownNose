import { useEffect, useRef } from 'react';
import './CursorGlow.css';

export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;

    let rafId = null;
    let targetX = -999;
    let targetY = -999;

    const update = () => {
      el.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      rafId = null;
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!el.classList.contains('is-visible')) {
        el.classList.add('is-visible');
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onLeave = () => {
      el.classList.remove('is-visible');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={glowRef} className="bn-cursor-glow" aria-hidden="true" />;
}
