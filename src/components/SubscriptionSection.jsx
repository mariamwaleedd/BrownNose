import { useEffect, useRef, useState } from 'react';
import PriceTag from './PriceTag.jsx';
import './SubscriptionSection.css';

const BREW_METHODS = ['V60', 'Espresso', 'Moka Pot', 'Aero Press'];

const FREQUENCIES = [
  { label: 'Every Week', price: 750 },
  { label: 'Every 2 Weeks', price: 800 },
  { label: 'Monthly', price: 850 },
];

export default function SubscriptionSection({ cartItems = [], onUpdateQuantity }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [brewMethod, setBrewMethod] = useState('Espresso');
  const [freqIdx, setFreqIdx] = useState(1);
  const [tagPulse, setTagPulse] = useState(false);
  const [subscribedMsg, setSubscribedMsg] = useState('');

  const selectedFreq = FREQUENCIES[freqIdx];
  const subKey = `subscription::${brewMethod} · ${selectedFreq.label}`;
  const existingSub = cartItems.find((entry) => entry.id === 'subscription');
  const isSamePlanActive = existingSub?.key === subKey;
  const hasDifferentPlan = Boolean(existingSub && !isSamePlanActive);

  useEffect(() => {
    const el = cardRef.current;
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
    if (!tagPulse) return;
    const t = setTimeout(() => setTagPulse(false), 450);
    return () => clearTimeout(t);
  }, [tagPulse]);

  useEffect(() => {
    if (!subscribedMsg) return;
    const t = setTimeout(() => setSubscribedMsg(''), 2600);
    return () => clearTimeout(t);
  }, [subscribedMsg]);

  const handleStart = () => {
    setTagPulse(true);
    if (isSamePlanActive) {
      setSubscribedMsg(`Active in cart: ${brewMethod} (${selectedFreq.label}) · 1 per order ✓`);
      return;
    }
    onUpdateQuantity?.(
      {
        id: 'subscription',
        name: 'Coffee Subscription',
        variant: `${brewMethod} · ${selectedFreq.label}`,
        price: selectedFreq.price,
      },
      1
    );
    setSubscribedMsg(
      hasDifferentPlan
        ? `Switched plan to ${brewMethod} (${selectedFreq.label}) ✓`
        : `Added ${brewMethod} (${selectedFreq.label}) to cart ✓`
    );
  };

  const ctaLabel = isSamePlanActive
    ? 'Subscription Active in Cart ✓'
    : hasDifferentPlan
      ? 'Switch My Subscription'
      : 'Start My Subscription';

  return (
    <section
      id="subscription"
      className="bn-sub"
      aria-labelledby="sub-heading"
    >
      <div className="bn-sub__container">
        <div
          ref={cardRef}
          className={`bn-sub__card ${isVisible ? 'is-visible' : ''} ${
            tagPulse ? 'is-pulsing' : ''
          }`}
        >
          <PriceTag price={selectedFreq.price} className="bn-sub__pricetag" />

          <div className="bn-sub__left">
            <h2 id="sub-heading" className="bn-sub__title">
              <span>NEVER</span>
              <span>RUN OUT</span>
            </h2>
            <p className="bn-sub__copy">
              Pick your bag, your brew method and how often, we roast it and
              bring it to your door.
            </p>
            <button
              type="button"
              className="bn-sub__cta"
              onClick={handleStart}
            >
              {ctaLabel}
            </button>
            {subscribedMsg && (
              <p className="bn-sub__status" role="status">
                {subscribedMsg}
              </p>
            )}
          </div>

          <div className="bn-sub__right">
            <div className="bn-sub__group">
              <span className="bn-sub__label">BREW METHOD</span>
              <div className="bn-sub__pills" role="radiogroup" aria-label="Brew method">
                {BREW_METHODS.map((method) => (
                  <button
                    key={method}
                    type="button"
                    role="radio"
                    aria-checked={brewMethod === method}
                    className={`bn-sub__pill ${
                      brewMethod === method ? 'is-active' : ''
                    }`}
                    onClick={() => setBrewMethod(method)}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <div className="bn-sub__group">
              <span className="bn-sub__label">HOW OFTEN</span>
              <div className="bn-sub__pills" role="radiogroup" aria-label="Delivery frequency">
                {FREQUENCIES.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    role="radio"
                    aria-checked={freqIdx === idx}
                    className={`bn-sub__pill ${
                      freqIdx === idx ? 'is-active' : ''
                    }`}
                    onClick={() => {
                      setFreqIdx(idx);
                      setTagPulse(true);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
