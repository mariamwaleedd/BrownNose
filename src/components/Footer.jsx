import { useEffect, useState } from 'react';
import footerBubbles from '../assets/imgs/vector3.png';
import characterLogo from '../assets/imgs/image 49.png';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');
  const [sippingSide, setSippingSide] = useState(null);

  useEffect(() => {
    if (!sippingSide) return;
    const t = setTimeout(() => setSippingSide(null), 650);
    return () => clearTimeout(t);
  }, [sippingSide]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail('');
    setSippingSide('both');
  };

  return (
    <footer id="footer" className="bn-footer-sec">
      <div className="bn-footer-sec__bubbles" aria-hidden="true">
        <img src={footerBubbles} alt="" className="bn-footer-sec__bubbles-img" loading="lazy" decoding="async" />
      </div>

      <div className="bn-footer-sec__body">
        <button
          type="button"
          className={`bn-footer-sec__char bn-footer-sec__char--left ${
            sippingSide === 'left' || sippingSide === 'both' ? 'is-sipping' : ''
          }`}
          onClick={() => setSippingSide('left')}
          aria-label="Brown Nose character left"
        >
          <img src={characterLogo} alt="" draggable="false" loading="lazy" decoding="async" />
        </button>

        <button
          type="button"
          className={`bn-footer-sec__char bn-footer-sec__char--right ${
            sippingSide === 'right' || sippingSide === 'both' ? 'is-sipping' : ''
          }`}
          onClick={() => setSippingSide('right')}
          aria-label="Brown Nose character right"
        >
          <img src={characterLogo} alt="" draggable="false" loading="lazy" decoding="async" />
        </button>

        <div className="bn-footer-sec__center">
          <p className="bn-footer-sec__headline">
            Subscribe To Be The First To Know
            <br />
            Our Updates And Special Promotions
          </p>

          <form className="bn-footer-sec__form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              className="bn-footer-sec__input"
              placeholder="your@email.address"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="bn-footer-sec__btn">
              SUBSCRIBE
            </button>
          </form>

          {subscribedEmail && (
            <p className="bn-footer-sec__confirm" role="status">
              Subscribed {subscribedEmail} — check your inbox for updates ✓
            </p>
          )}

          <p className="bn-footer-sec__copy">
            © 2026 BROWN NOSE COFFEE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
