import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import ScrollEnhancer from '../components/ScrollEnhancer.jsx';
import CoffeeSection from '../components/CoffeeSection.jsx';
import MerchSection from '../components/MerchSection.jsx';
import StorySection from '../components/StorySection.jsx';
import WinterSection from '../components/WinterSection.jsx';
import SubscriptionSection from '../components/SubscriptionSection.jsx';
import PartnersSection from '../components/PartnersSection.jsx';
import SocialSection from '../components/SocialSection.jsx';
import Footer from '../components/Footer.jsx';
import heroBg from '../assets/imgs/image 46.png';
import characterLogo from '../assets/imgs/image 49.png';
import wordmarkLogo from '../assets/imgs/logo.png';
import './Home.css';

const TITLE_LINES = ['BROWN', 'NOSE', 'COFFEE'];

const ROAST_NOTES = [
  'Specialty Coffee Roasters',
  'Small Batch · Freshly Brewed',
];

export default function Home({
  cartItems = [],
  cartCount = 0,
  onUpdateQuantity,
}) {
  const heroRef = useRef(null);
  const [sipping, setSipping] = useState(false);
  const [noteIndex, setNoteIndex] = useState(-1);

  useEffect(() => {
    if (!sipping) return;
    const timer = setTimeout(() => setSipping(false), 650);
    return () => clearTimeout(timer);
  }, [sipping]);

  const handlePointerMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    const yRatio = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--px', (xRatio - 0.5).toFixed(3));
    el.style.setProperty('--py', (yRatio - 0.5).toFixed(3));
    el.style.setProperty('--sx', `${(xRatio * 100).toFixed(1)}%`);
    el.style.setProperty('--sy', `${(yRatio * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
    el.style.setProperty('--sx', '50%');
    el.style.setProperty('--sy', '50%');
  };

  const handleLogoInteract = () => {
    setSipping(true);
    setNoteIndex((prev) => (prev + 1) % ROAST_NOTES.length);
  };

  const scrollToCoffee = () => {
    document.getElementById('coffee')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="bn-home">
      <ScrollEnhancer />

      <Navbar
        variant="overlay"
        cartItems={cartItems}
        cartCount={cartCount}
        onUpdateQuantity={onUpdateQuantity}
      />

      <section
        id="hero"
        ref={heroRef}
        className="bn-hero"
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
      >
        <div className="bn-hero__bg-wrap" aria-hidden="true">
          <img
            src={heroBg}
            alt=""
            className="bn-hero__bg"
            fetchPriority="high"
            decoding="async"
          />
          <div className="bn-hero__overlay" />
          <div className="bn-hero__spotlight" />
        </div>

        <div className="bn-hero__stage">
          <div className="bn-hero__wordmark-wrap">
            <img
              src={wordmarkLogo}
              alt="Brown Nose"
              className="bn-hero__wordmark"
              draggable="false"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="bn-hero__lockup">
            <h1 className="bn-hero__title" aria-label="Brown Nose Coffee">
              {TITLE_LINES.map((line, idx) => (
                <span
                  key={line}
                  className="bn-hero__line"
                  style={{ '--line-delay': `${140 + idx * 110}ms` }}
                >
                  {line}
                </span>
              ))}
            </h1>

            <button
              type="button"
              className={`bn-hero__character-btn ${sipping ? 'is-sipping' : ''}`}
              onClick={handleLogoInteract}
              aria-label="Brown Nose character logo — click for roast note"
            >
              <span className="bn-hero__steam" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="bn-hero__character-float">
                <img
                  src={characterLogo}
                  alt="Brown Nose Coffee Character"
                  className="bn-hero__character"
                  draggable="false"
                  fetchPriority="high"
                  decoding="async"
                />
              </span>
              {noteIndex >= 0 && (
                <span key={noteIndex} className="bn-hero__note" role="status">
                  {ROAST_NOTES[noteIndex]}
                </span>
              )}
            </button>
          </div>

          <button
            type="button"
            className="bn-hero__scroll-cue"
            onClick={scrollToCoffee}
            aria-label="Scroll to coffee collection"
          >
            <span>Explore Coffee</span>
            <span className="bn-hero__scroll-arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 3V12.5M8 12.5L4 8.5M8 12.5L12 8.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </section>

      <CoffeeSection
        cartItems={cartItems}
        onUpdateQuantity={onUpdateQuantity}
      />

      <MerchSection
        cartItems={cartItems}
        onUpdateQuantity={onUpdateQuantity}
      />

      <StorySection />

      <WinterSection
        cartItems={cartItems}
        onUpdateQuantity={onUpdateQuantity}
      />

      <SubscriptionSection
        cartItems={cartItems}
        onUpdateQuantity={onUpdateQuantity}
      />

      <PartnersSection />

      <SocialSection />

      <Footer />
    </main>
  );
}
