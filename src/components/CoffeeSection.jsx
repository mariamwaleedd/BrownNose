import { useEffect, useRef, useState } from 'react';
import AddToCartControl from './AddToCartControl.jsx';
import scallopVector from '../assets/imgs/Vector.png';
import rwandaBag from '../assets/imgs/Group 138.png';
import ethiopiaBag from '../assets/imgs/Group 69.png';
import burundiBag from '../assets/imgs/Group 140.png';
import kenyaBag from '../assets/imgs/Group 139.png';
import ribbonIcon from '../assets/imgs/image 49.png';
import './CoffeeSection.css';

const COFFEE_PRODUCTS = [
  {
    id: 'rwanda',
    name: 'Rwanda Nyakizu',
    image: rwandaBag,
    aura: 'rgba(0, 70, 166, 0.28)',
    tagLeft: '85.6%',
    tagTop: '7.8%',
    tagAngle: '-9.8deg',
    variants: [
      { label: '200 GM / Whole Bean', price: 600 },
      { label: '200 GM / Filter', price: 600 },
      { label: '200 GM / Espresso', price: 600 },
      { label: '500 GM / Whole Bean', price: 1350 },
    ],
  },
  {
    id: 'ethiopia',
    name: 'Ethiopia Daanisa',
    image: ethiopiaBag,
    aura: 'rgba(255, 253, 83, 0.46)',
    tagLeft: '87.7%',
    tagTop: '7.9%',
    tagAngle: '-10deg',
    variants: [
      { label: '200 GM / Whole Bean', price: 650 },
      { label: '200 GM / Filter', price: 650 },
      { label: '200 GM / Espresso', price: 650 },
      { label: '500 GM / Whole Bean', price: 1450 },
    ],
  },
  {
    id: 'burundi',
    name: 'Burundi Yandaro',
    image: burundiBag,
    aura: 'rgba(228, 107, 102, 0.34)',
    tagLeft: '86.6%',
    tagTop: '8%',
    tagAngle: '-9.8deg',
    variants: [
      { label: '200 GM / Whole Bean', price: 650 },
      { label: '200 GM / Filter', price: 650 },
      { label: '200 GM / Espresso', price: 650 },
      { label: '500 GM / Whole Bean', price: 1450 },
    ],
  },
  {
    id: 'kenya',
    name: 'Kenya Kajumoini',
    image: kenyaBag,
    aura: 'rgba(64, 19, 18, 0.28)',
    tagLeft: '86.4%',
    tagTop: '8%',
    tagAngle: '-9.7deg',
    variants: [
      { label: '200 GM / Whole Bean', price: 650 },
      { label: '200 GM / Filter', price: 650 },
      { label: '200 GM / Espresso', price: 650 },
      { label: '500 GM / Whole Bean', price: 1450 },
    ],
  },
];

const POUR_BEANS = [
  { id: 1, delay: '0ms', midX: '-26px', endX: '-42px', endY: '165px', rot: '-210deg', size: 20, tone: 'dark' },
  { id: 2, delay: '95ms', midX: '-16px', endX: '-18px', endY: '185px', rot: '185deg', size: 17, tone: 'warm' },
  { id: 3, delay: '180ms', midX: '-38px', endX: '-62px', endY: '155px', rot: '-270deg', size: 22, tone: 'medium' },
  { id: 4, delay: '270ms', midX: '-22px', endX: '-36px', endY: '195px', rot: '240deg', size: 16, tone: 'dark' },
  { id: 5, delay: '360ms', midX: '-32px', endX: '-52px', endY: '175px', rot: '-160deg', size: 19, tone: 'warm' },
  { id: 6, delay: '450ms', midX: '-12px', endX: '-10px', endY: '168px', rot: '310deg', size: 15, tone: 'medium' },
  { id: 7, delay: '540ms', midX: '-34px', endX: '-56px', endY: '192px', rot: '-245deg', size: 21, tone: 'dark' },
  { id: 8, delay: '630ms', midX: '-20px', endX: '-28px', endY: '178px', rot: '195deg', size: 18, tone: 'warm' },
  { id: 9, delay: '720ms', midX: '-42px', endX: '-68px', endY: '162px', rot: '-290deg', size: 16, tone: 'medium' },
  { id: 10, delay: '810ms', midX: '-24px', endX: '-40px', endY: '200px', rot: '260deg', size: 19, tone: 'dark' },
];

const RIBBON_ITEMS = Array.from({ length: 8 }, (_, idx) => idx);

function CoffeeBeanSvg({ tone = 'medium' }) {
  const palette = {
    dark: { base: '#2B140C', highlight: '#462317', seam: '#140804' },
    medium: { base: '#3E1E13', highlight: '#5E3222', seam: '#1D0C06' },
    warm: { base: '#4D2818', highlight: '#73422D', seam: '#241008' },
  }[tone];

  return (
    <svg viewBox="0 0 28 36" fill="none" aria-hidden="true">
      <ellipse cx="14" cy="18" rx="11.5" ry="15.5" fill={palette.base} />
      <ellipse cx="12.2" cy="15.8" rx="8.8" ry="12.5" fill={palette.highlight} />
      <ellipse cx="9.6" cy="11.5" rx="2.4" ry="5.2" transform="rotate(-14 9.6 11.5)" fill="rgba(255, 250, 231, 0.22)" />
      <path
        d="M14.5 3.5C10.8 11 17.6 21.5 13.3 32.5"
        stroke={palette.seam}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CoffeeCard({ product, index, isVisible, cartItems = [], onUpdateQuantity }) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [bursting, setBursting] = useState(false);
  const dropdownRef = useRef(null);

  const selected = product.variants[variantIdx];
  const itemKey = `${product.id}::${selected.label}`;
  const currentQty = cartItems.find((entry) => entry.key === itemKey)?.qty ?? 0;

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [dropdownOpen]);

  useEffect(() => {
    if (!bursting) return;
    const timer = setTimeout(() => setBursting(false), 700);
    return () => clearTimeout(timer);
  }, [bursting]);

  return (
    <article
      className={`bn-bag-card ${isVisible ? 'is-visible' : ''}`}
      style={{
        '--card-delay': `${index * 90}ms`,
        '--bag-aura': product.aura,
      }}
    >
      <div
        className={`bn-bag-card__visual ${bursting ? 'is-bursting' : ''}`}
        tabIndex={0}
        onClick={() => setBursting(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setBursting(true);
          }
        }}
      >
        <div className="bn-bag-card__aura" aria-hidden="true" />

        <div className="bn-bag-card__pour-stream" aria-hidden="true">
          {POUR_BEANS.map((bean) => (
            <span
              key={bean.id}
              className="bn-pour-bean"
              style={{
                width: `${bean.size}px`,
                height: `${Math.round(bean.size * 1.28)}px`,
                '--bean-delay': bean.delay,
                '--bean-mid-x': bean.midX,
                '--bean-end-x': bean.endX,
                '--bean-end-y': bean.endY,
                '--bean-rot': bean.rot,
              }}
            >
              <CoffeeBeanSvg tone={bean.tone} />
            </span>
          ))}
        </div>

        <div className="bn-bag-card__tilt">
          <img
            src={product.image}
            alt={product.name}
            className="bn-bag-card__img"
            draggable="false"
            loading="lazy"
            decoding="async"
          />
          <span
            className={`bn-bag-card__price-tag ${
              selected.price * Math.max(1, currentQty) >= 1000 ? 'is-wide' : ''
            }`}
            style={{
              left: product.tagLeft,
              top: product.tagTop,
              '--tag-angle': product.tagAngle,
            }}
            aria-label={`${selected.price * Math.max(1, currentQty)} LE`}
          >
            <span
              key={selected.price * Math.max(1, currentQty)}
              className="bn-bag-card__price-num"
            >
              {selected.price * Math.max(1, currentQty)}
            </span>
            <span className="bn-bag-card__price-curr">LE</span>
          </span>
        </div>
      </div>

      <h3 className="bn-bag-card__name">{product.name}</h3>

      <div className="bn-bag-card__select-wrap" ref={dropdownRef}>
        <button
          type="button"
          className="bn-bag-card__select-btn"
          aria-expanded={dropdownOpen}
          onClick={() => setDropdownOpen((prev) => !prev)}
        >
          <span>{selected.label}</span>
          <span className={`bn-bag-card__caret ${dropdownOpen ? 'is-open' : ''}`}>
            ▼
          </span>
        </button>

        {dropdownOpen && (
          <ul className="bn-bag-card__menu" role="listbox">
            {product.variants.map((variant, idx) => (
              <li key={variant.label}>
                <button
                  type="button"
                  role="option"
                  aria-selected={idx === variantIdx}
                  className={`bn-bag-card__option ${
                    idx === variantIdx ? 'is-selected' : ''
                  }`}
                  onClick={() => {
                    setVariantIdx(idx);
                    setDropdownOpen(false);
                  }}
                >
                  <span>{variant.label}</span>
                  <span className="bn-bag-card__option-price">{variant.price} LE</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <AddToCartControl
        item={{
          id: product.id,
          name: product.name,
          variant: selected.label,
          price: selected.price,
        }}
        quantity={currentQty}
        onUpdateQuantity={onUpdateQuantity}
        onAdd={() => setBursting(true)}
      />
    </article>
  );
}

export default function CoffeeSection({ cartItems = [], onUpdateQuantity }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [navyReversed, setNavyReversed] = useState(false);
  const [greenReversed, setGreenReversed] = useState(false);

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
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="coffee"
      ref={sectionRef}
      className="bn-coffee"
      aria-labelledby="coffee-heading"
    >
      <div className="bn-coffee__scallop" aria-hidden="true">
        <img src={scallopVector} alt="" className="bn-coffee__scallop-img" decoding="async" />
      </div>

      <div className="bn-coffee__body">
        <div className="bn-coffee__container">
          <h2
            id="coffee-heading"
            className={`bn-coffee__heading ${isVisible ? 'is-visible' : ''}`}
          >
            COFFEE
          </h2>

          <div className="bn-coffee__grid">
            {COFFEE_PRODUCTS.map((product, index) => (
              <CoffeeCard
                key={product.id}
                product={product}
                index={index}
                isVisible={isVisible}
                cartItems={cartItems}
                onUpdateQuantity={onUpdateQuantity}
              />
            ))}
          </div>
        </div>

        <div className="bn-ribbons" aria-label="Specialty Coffee Roasters">
          <button
            type="button"
            className={`bn-ribbon bn-ribbon--navy ${navyReversed ? 'is-reversed' : ''}`}
            onClick={() => setNavyReversed((prev) => !prev)}
            aria-label="Toggle navy coffee roasters ribbon direction"
          >
            <div className="bn-ribbon__track bn-ribbon__track--right">
              {RIBBON_ITEMS.map((idx) => (
                <span key={`navy-a-${idx}`} className="bn-ribbon__item">
                  <span>SPECIALTY COFFEE ROASTERS</span>
                  <img src={ribbonIcon} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                </span>
              ))}
              {RIBBON_ITEMS.map((idx) => (
                <span key={`navy-b-${idx}`} className="bn-ribbon__item" aria-hidden="true">
                  <span>SPECIALTY COFFEE ROASTERS</span>
                  <img src={ribbonIcon} alt="" loading="lazy" decoding="async" />
                </span>
              ))}
            </div>
          </button>

          <button
            type="button"
            className={`bn-ribbon bn-ribbon--green ${greenReversed ? 'is-reversed' : ''}`}
            onClick={() => setGreenReversed((prev) => !prev)}
            aria-label="Toggle green coffee roasters ribbon direction"
          >
            <div className="bn-ribbon__track bn-ribbon__track--left">
              {RIBBON_ITEMS.map((idx) => (
                <span key={`green-a-${idx}`} className="bn-ribbon__item">
                  <span>SPECIALTY COFFEE ROASTERS</span>
                  <img src={ribbonIcon} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                </span>
              ))}
              {RIBBON_ITEMS.map((idx) => (
                <span key={`green-b-${idx}`} className="bn-ribbon__item" aria-hidden="true">
                  <span>SPECIALTY COFFEE ROASTERS</span>
                  <img src={ribbonIcon} alt="" loading="lazy" decoding="async" />
                </span>
              ))}
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
