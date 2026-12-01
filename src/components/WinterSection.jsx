import { useEffect, useRef, useState } from 'react';
import AddToCartControl from './AddToCartControl.jsx';
import PriceTag from './PriceTag.jsx';
import orangeCup from '../assets/imgs/Group 98.png';
import navyCup from '../assets/imgs/Group 118.png';
import redCup from '../assets/imgs/Group 120.png';
import ribbonIcon from '../assets/imgs/image 49.png';
import './WinterSection.css';

const WINTER_PRODUCTS = [
  {
    id: 'hot-choc-white',
    name: 'HOT CHOCOLATE',
    image: orangeCup,
    variants: [
      { label: 'White Chocolate', price: 800 },
      { label: 'White Chocolate · Extra Marshmallow', price: 850 },
      { label: 'White Chocolate · Espresso Shot', price: 850 },
    ],
  },
  {
    id: 'hot-choc-milk',
    name: 'HOT CHOCOLATE',
    image: navyCup,
    variants: [
      { label: 'Milk Chocolate', price: 800 },
      { label: 'Milk Chocolate · Extra Marshmallow', price: 850 },
      { label: 'Milk Chocolate · Espresso Shot', price: 850 },
    ],
  },
  {
    id: 'hot-choc-dark',
    name: 'HOT CHOCOLATE',
    image: redCup,
    variants: [
      { label: 'Dark Chocolate', price: 800 },
      { label: 'Dark Chocolate · Extra Marshmallow', price: 850 },
      { label: 'Dark Chocolate · Espresso Shot', price: 850 },
    ],
  },
];

const RIBBON_ITEMS = Array.from({ length: 8 }, (_, idx) => idx);

function WinterCard({ product, index, isVisible, cartItems = [], onUpdateQuantity }) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [stirring, setStirring] = useState(false);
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
    if (!stirring) return;
    const timer = setTimeout(() => setStirring(false), 680);
    return () => clearTimeout(timer);
  }, [stirring]);

  return (
    <article
      className={`bn-winter-card ${isVisible ? 'is-visible' : ''}`}
      style={{ '--winter-delay': `${index * 110}ms` }}
    >
      <PriceTag
        price={selected.price * Math.max(1, currentQty)}
        className="bn-winter-card__pricetag"
      />

      <button
        type="button"
        className={`bn-winter-card__cup-btn ${stirring ? 'is-stirring' : ''}`}
        onClick={() => setStirring(true)}
        aria-label={`${product.name} ${selected.label}`}
      >
        <span className="bn-winter-card__steam" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <img
          src={product.image}
          alt={`${product.name} - ${selected.label}`}
          className="bn-winter-card__cup"
          draggable="false"
          loading="lazy"
          decoding="async"
        />
      </button>

      <h3 className="bn-winter-card__title">{product.name}</h3>

      <div className="bn-winter-card__select-wrap" ref={dropdownRef}>
        <button
          type="button"
          className="bn-winter-card__select-btn"
          aria-expanded={dropdownOpen}
          onClick={() => setDropdownOpen((prev) => !prev)}
        >
          <span>{selected.label}</span>
          <span className={`bn-winter-card__caret ${dropdownOpen ? 'is-open' : ''}`}>
            ▼
          </span>
        </button>

        {dropdownOpen && (
          <ul className="bn-winter-card__menu" role="listbox">
            {product.variants.map((variant, idx) => (
              <li key={variant.label}>
                <button
                  type="button"
                  role="option"
                  aria-selected={idx === variantIdx}
                  className={`bn-winter-card__option ${
                    idx === variantIdx ? 'is-selected' : ''
                  }`}
                  onClick={() => {
                    setVariantIdx(idx);
                    setDropdownOpen(false);
                    setStirring(true);
                  }}
                >
                  <span>{variant.label}</span>
                  <span className="bn-winter-card__option-price">
                    {variant.price} LE
                  </span>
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
        label="Order Now"
        tone="on-red"
        onUpdateQuantity={onUpdateQuantity}
        onAdd={() => setStirring(true)}
      />
    </article>
  );
}

export default function WinterSection({ cartItems = [], onUpdateQuantity }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [ribbonReversed, setRibbonReversed] = useState(false);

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
      id="winter-signatures"
      ref={sectionRef}
      className="bn-winter"
      aria-labelledby="winter-heading"
    >
      <div className="bn-winter__container">
        <span className={`bn-winter__eyebrow ${isVisible ? 'is-visible' : ''}`}>
          ON THE MENU
        </span>
        <h2
          id="winter-heading"
          className={`bn-winter__heading ${isVisible ? 'is-visible' : ''}`}
        >
          WINTER SIGNATURES
        </h2>

        <div className="bn-winter__grid">
          {WINTER_PRODUCTS.map((product, index) => (
            <WinterCard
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

      <div className="bn-winter__ribbon-wrap">
        <button
          type="button"
          className={`bn-ribbon bn-ribbon--green bn-winter__ribbon ${
            ribbonReversed ? 'is-reversed' : ''
          }`}
          onClick={() => setRibbonReversed((prev) => !prev)}
          aria-label="Toggle winter ribbon direction"
        >
          <div className="bn-ribbon__track bn-ribbon__track--left">
            {RIBBON_ITEMS.map((idx) => (
              <span key={`winter-a-${idx}`} className="bn-ribbon__item">
                <span>SPECIALTY COFFEE ROASTERS</span>
                <img src={ribbonIcon} alt="" aria-hidden="true" loading="lazy" decoding="async" />
              </span>
            ))}
            {RIBBON_ITEMS.map((idx) => (
              <span key={`winter-b-${idx}`} className="bn-ribbon__item" aria-hidden="true">
                <span>SPECIALTY COFFEE ROASTERS</span>
                <img src={ribbonIcon} alt="" loading="lazy" decoding="async" />
              </span>
            ))}
          </div>
        </button>
      </div>
    </section>
  );
}
