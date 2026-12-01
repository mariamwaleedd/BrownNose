import { useEffect, useRef, useState } from 'react';
import priceTagImg from '../assets/imgs/pricetag.png';
import characterLogo from '../assets/imgs/image 49.png';
import './PartnersSection.css';

const PARTNER_CARDS = [
  {
    id: 'wholesale',
    theme: 'green',
    eyebrow: 'WHOLESALE',
    tagText: 'SAMPLES',
    tagSub: '',
    titleLines: ['POUR', 'OUR', 'BEANS'],
    description:
      'Roasted for cafés, restaurants and offices. Ask for samples and pricing.',
    perks: ['Small-Batch Roasts', 'Weekly Delivery', 'Barista Training'],
    cta: 'Get In Touch',
    placeholder: 'Café / Office name',
    submitLabel: 'Request Samples',
  },
  {
    id: 'catering',
    theme: 'coral',
    eyebrow: 'CATERING + EVENTS',
    tagText: 'POP-UP',
    tagSub: 'BAR',
    titleLines: ['BROWN', 'NOSE AT', 'YOUR PARTY'],
    description:
      'We bring the coffee, the cart and the baristas to weddings, launches and pop-ups.',
    perks: ['Espresso Cart', 'Custom Cups', 'Winter Specials'],
    cta: 'Book Us',
    placeholder: 'Event type & guest count',
    submitLabel: 'Send Booking Request',
  },
];

export default function PartnersSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [selectedPerk, setSelectedPerk] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', detail: '', email: '' });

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

  const openModal = (card, prefillPerk = '') => {
    setActiveModal(card);
    setSubmitted(false);
    setSelectedPerk(prefillPerk);
    setFormState({
      name: '',
      detail: prefillPerk ? `${prefillPerk} — ` : '',
      email: '',
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="partners"
      ref={sectionRef}
      className="bn-partners"
      aria-label="Wholesale and Catering"
    >
      <div className="bn-partners__bubbles bn-partners__bubbles--top" aria-hidden="true" />

      <div className="bn-partners__body">
        <div className={`bn-partners__grid ${isVisible ? 'is-visible' : ''}`}>
          {PARTNER_CARDS.map((card) => (
            <article
              key={card.id}
              className={`bn-partner-card bn-partner-card--${card.theme}`}
            >
              {/* Hanging price-tag badge matching Coffee / Winter / Subscription cards */}
              <div className="bn-partner-card__hangtag" aria-hidden="true">
                <img
                  src={priceTagImg}
                  alt=""
                  className="bn-partner-card__hangtag-img"
                  draggable="false"
                  loading="lazy"
                  decoding="async"
                />
                <span className="bn-partner-card__hangtag-label">
                  <span>{card.tagText}</span>
                  {card.tagSub && <small>{card.tagSub}</small>}
                </span>
              </div>

              {/* Subtle peeking character stamp */}
              <img
                src={characterLogo}
                alt=""
                aria-hidden="true"
                className="bn-partner-card__mascot"
                draggable="false"
                loading="lazy"
                decoding="async"
              />

              <span className="bn-partner-card__eyebrow">{card.eyebrow}</span>
              <h2 className="bn-partner-card__title">
                {card.titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>
              <p className="bn-partner-card__copy">{card.description}</p>

              <div className="bn-partner-card__perks" aria-label={`${card.eyebrow} highlights`}>
                {card.perks.map((perk) => (
                  <button
                    key={perk}
                    type="button"
                    className="bn-partner-card__perk"
                    onClick={() => openModal(card, perk)}
                  >
                    {perk}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="bn-partner-card__cta"
                onClick={() => openModal(card)}
              >
                {card.cta}
              </button>
            </article>
          ))}
        </div>
      </div>

      <div className="bn-partners__bubbles bn-partners__bubbles--bottom" aria-hidden="true" />

      {activeModal && (
        <div
          className="bn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-modal-title"
          onClick={() => setActiveModal(null)}
        >
          <div className="bn-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bn-modal__close"
              aria-label="Close modal"
              onClick={() => setActiveModal(null)}
            >
              ✕
            </button>
            <span className="bn-modal__eyebrow">
              {activeModal.eyebrow}
              {selectedPerk ? ` · ${selectedPerk}` : ''}
            </span>
            <h3 id="partner-modal-title" className="bn-modal__title">
              {activeModal.titleLines.join(' ')}
            </h3>

            {submitted ? (
              <div className="bn-modal__success">
                <p>
                  Thanks{formState.name ? `, ${formState.name}` : ''}! Our Giza
                  roastery team will reach out shortly.
                </p>
                <button
                  type="button"
                  className="bn-modal__submit"
                  onClick={() => setActiveModal(null)}
                >
                  Done
                </button>
              </div>
            ) : (
              <form className="bn-modal__form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
                <input
                  type="text"
                  required
                  placeholder={activeModal.placeholder}
                  value={formState.detail}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, detail: e.target.value }))
                  }
                />
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
                <button type="submit" className="bn-modal__submit">
                  {activeModal.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
