import { useEffect, useRef, useState } from 'react';
import pineBubbles from '../assets/imgs/vector2.png';
import characterLogo from '../assets/imgs/image 49.png';
import './StorySection.css';

const STORY_HIGHLIGHTS = {
  est: 'Born in Giza in 2019 — roasting small batches daily for Cairo coffee lovers.',
  bakery: 'Every cup is paired with house-baked pastries crafted right alongside our roaster.',
};

export default function StorySection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [sipping, setSipping] = useState(false);
  const [activePill, setActivePill] = useState(null);
  const [storyOpen, setStoryOpen] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sipping) return;
    const timer = setTimeout(() => setSipping(false), 650);
    return () => clearTimeout(timer);
  }, [sipping]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="bn-story"
      aria-labelledby="story-heading"
    >
      <div className="bn-story__bubbles bn-story__bubbles--top" aria-hidden="true">
        <img src={pineBubbles} alt="" className="bn-story__bubbles-img" loading="lazy" decoding="async" />
      </div>

      <div className="bn-story__body">
        <div className={`bn-story__container ${isVisible ? 'is-visible' : ''}`}>
          <div className="bn-story__media">
            <button
              type="button"
              className={`bn-story__circle-btn ${sipping ? 'is-sipping' : ''}`}
              onClick={() => setSipping(true)}
              aria-label="Brown Nose character illustration"
            >
              <span className="bn-story__circle-bg" aria-hidden="true" />
              <span className="bn-story__steam" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <img
                src={characterLogo}
                alt="Brown Nose character"
                className="bn-story__character"
                draggable="false"
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>

          <div className="bn-story__content">
            <span className="bn-story__eyebrow">OUR STORY</span>
            <h2 id="story-heading" className="bn-story__title">
              <span>MEET THE</span>
              <span>NOSE</span>
            </h2>

            <p className="bn-story__copy">
              We roast in giza and treat coffee the way winemakers treat grapes:
              a little science, a lot of care, and zero snobbery. specialty
              coffee should be fun.
            </p>

            <div className="bn-story__pills">
              <button
                type="button"
                className={`bn-story__pill bn-story__pill--coral ${
                  activePill === 'est' ? 'is-active' : ''
                }`}
                onClick={() =>
                  setActivePill((prev) => (prev === 'est' ? null : 'est'))
                }
              >
                Est. 2019
              </button>
              <button
                type="button"
                className={`bn-story__pill bn-story__pill--navy ${
                  activePill === 'bakery' ? 'is-active' : ''
                }`}
                onClick={() =>
                  setActivePill((prev) => (prev === 'bakery' ? null : 'bakery'))
                }
              >
                Bean to bakery
              </button>
            </div>

            {activePill && (
              <p className="bn-story__pill-note" role="status">
                {STORY_HIGHLIGHTS[activePill]}
              </p>
            )}

            <button
              type="button"
              className="bn-story__cta"
              aria-expanded={storyOpen}
              onClick={() => setStoryOpen((prev) => !prev)}
            >
              {storyOpen ? 'Close Our Story' : 'Read Our Story'}
            </button>

            {storyOpen && (
              <div className="bn-story__drawer">
                <p>
                  From dialing in single-origin filter roasts from Rwanda,
                  Ethiopia, Burundi, and Kenya to baking warm pastries each
                  morning, Brown Nose brings approachable specialty coffee
                  culture to every cup.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bn-story__bubbles bn-story__bubbles--bottom" aria-hidden="true">
        <img src={pineBubbles} alt="" className="bn-story__bubbles-img" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}
