import { useEffect, useRef, useState } from 'react';
import AddToCartControl from './AddToCartControl.jsx';
import whiteShirt from '../assets/imgs/Group 144.png';
import redShirt from '../assets/imgs/Group 143.png';
import greenShirt from '../assets/imgs/Group 142.png';
import './MerchSection.css';

const MERCH_PRODUCTS = [
  {
    id: 'shirt-white',
    name: 'Brown Nose T-Shirt',
    baseLabel: 'White Shirt',
    image: whiteShirt,
    tagLeft: '79.5%',
    tagTop: '7.2%',
    tagAngle: '-19.8deg',
    price: 800,
    sizes: ['White Shirt', 'White Shirt · S', 'White Shirt · M', 'White Shirt · L', 'White Shirt · XL'],
  },
  {
    id: 'shirt-red',
    name: 'Brown Nose T-Shirt',
    baseLabel: 'Red Shirt',
    image: redShirt,
    tagLeft: '79.1%',
    tagTop: '7.2%',
    tagAngle: '-19.2deg',
    price: 800,
    sizes: ['Red Shirt', 'Red Shirt · S', 'Red Shirt · M', 'Red Shirt · L', 'Red Shirt · XL'],
  },
  {
    id: 'shirt-green',
    name: 'Brown Nose T-Shirt',
    baseLabel: 'Green Shirt',
    image: greenShirt,
    tagLeft: '78.1%',
    tagTop: '7.1%',
    tagAngle: '-19.8deg',
    price: 800,
    sizes: ['Green Shirt', 'Green Shirt · S', 'Green Shirt · M', 'Green Shirt · L', 'Green Shirt · XL'],
  },
];

function MerchCard({ product, index, isVisible, cartItems = [], onUpdateQuantity }) {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [rehang, setRehang] = useState(false);
  const dropdownRef = useRef(null);

  const selectedLabel = product.sizes[sizeIdx];
  const itemKey = `${product.id}::${selectedLabel}`;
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
    if (!rehang) return;
    const timer = setTimeout(() => setRehang(false), 900);
    return () => clearTimeout(timer);
  }, [rehang]);

  return (
    <article
      className={`bn-merch-card ${isVisible ? 'is-visible' : ''}`}
      style={{ '--merch-delay': `${index * 130}ms` }}
    >
      <div
        className={`bn-merch-card__visual ${rehang ? 'is-rehanging' : ''}`}
        tabIndex={0}
        onClick={() => setRehang(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setRehang(true);
          }
        }}
      >
        <div className="bn-merch-card__hanger">
          <img
            src={product.image}
            alt={`${product.name} - ${product.baseLabel}`}
            className="bn-merch-card__img"
            draggable="false"
            loading="lazy"
            decoding="async"
          />
          <span
            className={`bn-merch-card__price-tag ${
              product.price * Math.max(1, currentQty) >= 1000 ? 'is-wide' : ''
            }`}
            style={{
              left: product.tagLeft,
              top: product.tagTop,
              '--tag-angle': product.tagAngle,
            }}
            aria-label={`${product.price * Math.max(1, currentQty)} LE`}
          >
            <span
              key={product.price * Math.max(1, currentQty)}
              className="bn-merch-card__price-num"
            >
              {product.price * Math.max(1, currentQty)}
            </span>
            <span className="bn-merch-card__price-curr">LE</span>
          </span>
        </div>
      </div>

      <h3 className="bn-merch-card__name">{product.name}</h3>

      <div className="bn-merch-card__select-wrap" ref={dropdownRef}>
        <button
          type="button"
          className="bn-merch-card__select-btn"
          aria-expanded={dropdownOpen}
          onClick={() => setDropdownOpen((prev) => !prev)}
        >
          <span>{selectedLabel}</span>
          <span className={`bn-merch-card__caret ${dropdownOpen ? 'is-open' : ''}`}>
            ▼
          </span>
        </button>

        {dropdownOpen && (
          <ul className="bn-merch-card__menu" role="listbox">
            {product.sizes.map((sizeLabel, idx) => (
              <li key={sizeLabel}>
                <button
                  type="button"
                  role="option"
                  aria-selected={idx === sizeIdx}
                  className={`bn-merch-card__option ${
                    idx === sizeIdx ? 'is-selected' : ''
                  }`}
                  onClick={() => {
                    setSizeIdx(idx);
                    setDropdownOpen(false);
                    setRehang(true);
                  }}
                >
                  <span>{sizeLabel}</span>
                  <span className="bn-merch-card__option-price">
                    {product.price} LE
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
          variant: selectedLabel,
          price: product.price,
        }}
        quantity={currentQty}
        onUpdateQuantity={onUpdateQuantity}
        onAdd={() => setRehang(true)}
      />
    </article>
  );
}

export default function MerchSection({ cartItems = [], onUpdateQuantity }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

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
      id="merchandise"
      ref={sectionRef}
      className="bn-merch"
      aria-labelledby="merch-heading"
    >
      <div className="bn-merch__container">
        <h2
          id="merch-heading"
          className={`bn-merch__heading ${isVisible ? 'is-visible' : ''}`}
        >
          MERCHANDISE
        </h2>

        <div className="bn-merch__stage">
          <div className="bn-merch__rack" aria-hidden="true" />

          <div className="bn-merch__grid">
            {MERCH_PRODUCTS.map((product, index) => (
              <MerchCard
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
      </div>
    </section>
  );
}
