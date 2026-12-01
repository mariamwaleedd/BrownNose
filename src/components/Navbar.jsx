import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const DEFAULT_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Wholesale', to: '/wholesale' },
  { label: 'Locations', to: '/locations' },
  { label: 'Menu', to: '/menu' },
];

const SEARCH_TARGETS = [
  { keywords: ['rwanda', 'ethiopia', 'burundi', 'kenya', 'coffee', 'bean', 'bag', 'roast'], id: 'coffee', label: 'Coffee Collection', icon: '☕' },
  { keywords: ['shirt', 'tshirt', 't-shirt', 'merch', 'merchandise', 'white', 'red', 'green', 'wear'], id: 'merchandise', label: 'Merchandise', icon: '👕' },
  { keywords: ['story', 'giza', 'nose', '2019', 'bakery', 'about', 'who'], id: 'story', label: 'Our Story', icon: '📖' },
  { keywords: ['winter', 'hot chocolate', 'chocolate', 'marshmallow', 'cocoa', 'warm'], id: 'winter-signatures', label: 'Winter Signatures', icon: '🍫' },
  { keywords: ['subscribe', 'subscription', 'v60', 'espresso', 'moka', 'aero', 'deliver', 'recurring'], id: 'subscription', label: 'Subscription', icon: '📦' },
  { keywords: ['wholesale', 'catering', 'event', 'party', 'book', 'bulk', 'partner', 'office'], id: 'partners', label: 'Wholesale & Events', icon: '🤝' },
  { keywords: ['social', 'instagram', 'tiktok', 'follow', 'media'], id: 'social', label: 'Social Media', icon: '📱' },
  { keywords: ['home', 'top', 'hero', 'start'], id: 'hero', label: 'Back to Top', icon: '🏠' },
];

export default function Navbar({
  links = DEFAULT_LINKS,
  variant = 'overlay',
  cartItems = [],
  cartCount = 0,
  onUpdateQuantity,
  onSearch,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const searchInputRef = useRef(null);
  const searchWrapRef = useRef(null);
  const cartRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), 2400);
    return () => clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    if (!cartOpen) return;
    const handleOutside = (e) => {
      if (cartRef.current && !cartRef.current.contains(e.target)) {
        setCartOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [cartOpen]);

  /* Close search dropdown when clicking outside */
  useEffect(() => {
    if (!searchOpen) return;
    const handleOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        closeSearch();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [searchOpen]);

  /* Live search filtering */
  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    const lower = val.trim().toLowerCase();
    if (!lower) {
      setSearchResults([]);
      return;
    }
    const matches = SEARCH_TARGETS.filter((target) =>
      target.keywords.some((kw) => kw.includes(lower) || lower.includes(kw))
    );
    setSearchResults(matches);
  };

  const scrollToTarget = (target) => {
    if (pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (target.id === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(target.id)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else if (target.id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(target.id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setFeedback(`Jumped to ${target.label}`);
    setSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    if (onSearch) {
      onSearch(trimmed);
      return;
    }

    if (searchResults.length > 0) {
      scrollToTarget(searchResults[0]);
    } else {
      setFeedback(`No match for "${trimmed}" — try coffee, shirt, winter, or wholesale`);
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <header
      className={`bn-navbar bn-navbar--${variant} ${scrolled ? 'is-scrolled' : ''}`}
    >
      <div className="bn-navbar__inner">
        <div className="bn-navbar__left" ref={searchWrapRef}>
          <button
            type="button"
            className={`bn-icon-btn bn-icon-btn--search ${searchOpen ? 'is-active' : ''}`}
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            onClick={() => {
              if (searchOpen) {
                closeSearch();
              } else {
                setSearchOpen(true);
              }
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M16 16L20.5 20.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <form
            className={`bn-search-form ${searchOpen ? 'is-open' : ''}`}
            onSubmit={handleSearchSubmit}
            role="search"
          >
            <input
              ref={searchInputRef}
              type="search"
              className="bn-search-input"
              placeholder="Search coffee, merch..."
              value={searchQuery}
              onChange={handleSearchChange}
              tabIndex={searchOpen ? 0 : -1}
            />

            {searchOpen && searchQuery.trim() && (
              <div className="bn-search-dropdown" role="listbox">
                {searchResults.length > 0 ? (
                  searchResults.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className="bn-search-result"
                      role="option"
                      onClick={() => scrollToTarget(r)}
                    >
                      <span className="bn-search-result__icon">{r.icon}</span>
                      <span className="bn-search-result__label">{r.label}</span>
                      <span className="bn-search-result__arrow">↗</span>
                    </button>
                  ))
                ) : (
                  <div className="bn-search-empty">
                    No results for &ldquo;{searchQuery.trim()}&rdquo;
                  </div>
                )}
              </div>
            )}
          </form>
        </div>

        <nav className="bn-navbar__nav" aria-label="Main navigation">
          {links.map((item, idx) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={{ '--tilt': idx % 2 === 0 ? '-2.5deg' : '2.5deg' }}
              className={({ isActive }) =>
                `bn-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              <span className="bn-nav-link__pill" aria-hidden="true" />
              <span className="bn-nav-link__text" data-label={item.label}>
                <span>{item.label}</span>
              </span>
            </NavLink>
          ))}
        </nav>

        <div className="bn-navbar__right" ref={cartRef}>
          <button
            type="button"
            className="bn-icon-btn bn-icon-btn--account"
            aria-label="Account"
            onClick={() => setFeedback('Member accounts launching soon!')}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="8.25" r="3.5" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M5.5 19.25C6.4 15.9 8.95 14.25 12 14.25C15.05 14.25 17.6 15.9 18.5 19.25"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className={`bn-icon-btn bn-icon-btn--cart ${cartOpen ? 'is-active' : ''}`}
            aria-label="Shopping cart"
            aria-expanded={cartOpen}
            onClick={() => setCartOpen((prev) => !prev)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3.5 5H5.8L7.6 14.6C7.75 15.4 8.45 16 9.28 16H17.6C18.4 16 19.1 15.45 19.28 14.66L20.5 9H6.7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9.5" cy="19.25" r="1.25" fill="currentColor" />
              <circle cx="17.25" cy="19.25" r="1.25" fill="currentColor" />
            </svg>
            {cartCount > 0 && <span className="bn-cart-badge">{cartCount}</span>}
          </button>

          {cartOpen && (
            <div className="bn-cart-popover" role="dialog" aria-label="Shopping cart summary">
              <div className="bn-cart-popover__head">
                <span>Your Cart</span>
                <span>{cartCount} items</span>
              </div>
              {cartItems.length === 0 ? (
                <p className="bn-cart-popover__empty">Your cart is empty.</p>
              ) : (
                <>
                  <ul className="bn-cart-popover__list">
                    {cartItems.map((item) => (
                      <li key={item.key} className="bn-cart-popover__item">
                        <div className="bn-cart-popover__info">
                          <strong>{item.name}</strong>
                          <span>{item.variant}</span>
                        </div>
                        <div className="bn-cart-popover__controls">
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() => onUpdateQuantity?.(item, -1)}
                          >
                            -
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() => onUpdateQuantity?.(item, 1)}
                          >
                            +
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="bn-cart-popover__foot">
                    <span>Subtotal</span>
                    <strong>{subtotal} LE</strong>
                  </div>
                </>
              )}
            </div>
          )}

          <button
            type="button"
            className={`bn-icon-btn bn-menu-toggle ${menuOpen ? 'is-active' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className={`bn-mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        {links.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `bn-mobile-link ${isActive ? 'is-active' : ''}`
            }
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      {feedback && (
        <div className="bn-navbar__toast" role="status" aria-live="polite">
          {feedback}
        </div>
      )}
    </header>
  );
}
