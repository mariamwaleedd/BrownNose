import { useEffect, useState } from 'react';
import './ScrollEnhancer.css';

const SECTIONS = [
  { id: 'hero', label: 'Top' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'merchandise', label: 'Merch' },
  { id: 'story', label: 'Story' },
  { id: 'winter-signatures', label: 'Winter' },
  { id: 'subscription', label: 'Subscribe' },
  { id: 'partners', label: 'Wholesale' },
  { id: 'social', label: 'Social' },
];

export default function ScrollEnhancer() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      setProgress(ratio);
      setShowTop(scrollTop > 420);

      const triggerY = scrollTop + window.innerHeight * 0.42;
      let current = 'hero';
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= triggerY) {
          current = section.id;
        }
      }
      setActiveId(current);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToSection = (id) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="bn-scroll-bar" aria-hidden="true">
        <div
          className="bn-scroll-bar__fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <nav className="bn-section-dots" aria-label="Section quick navigation">
        {SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className={`bn-section-dot ${activeId === sec.id ? 'is-active' : ''}`}
            onClick={() => scrollToSection(sec.id)}
            aria-label={`Jump to ${sec.label}`}
          >
            <span className="bn-section-dot__label">{sec.label}</span>
            <span className="bn-section-dot__pip" aria-hidden="true" />
          </button>
        ))}
      </nav>

      <button
        type="button"
        className={`bn-back-top ${showTop ? 'is-visible' : ''}`}
        onClick={() => scrollToSection('hero')}
        aria-label="Scroll back to top"
      >
        ↑
      </button>
    </>
  );
}
