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

const FREE_SHIPPING_THRESHOLD = 1000;
const SHIPPING_FEE = 50;

export default function Navbar({
  links = DEFAULT_LINKS,
  variant = 'overlay',
  cartItems = [],
  cartCount = 0,
  orders = [],
  onUpdateQuantity,
  onClearCart,
  onPlaceOrder,
  onSearch,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    phone: '',
    address: '',
    payment: 'Cash on Delivery',
    notes: '',
  });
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
    closeSearch();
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
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const orderTotal = subtotal + deliveryFee;

  const openCheckout = () => {
    setCartOpen(false);
    setConfirmedOrder(null);
    setCheckoutOpen(true);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    const placed = onPlaceOrder?.({
      customer: checkoutForm.name.trim(),
      phone: checkoutForm.phone.trim(),
      address: checkoutForm.address.trim(),
      payment: checkoutForm.payment,
      notes: checkoutForm.notes.trim(),
      items: cartItems,
      subtotal,
      deliveryFee,
      total: orderTotal,
    });
    setConfirmedOrder(
      placed ?? {
        id: `BN-${Math.floor(1000 + Math.random() * 9000)}`,
        customer: checkoutForm.name.trim(),
        total: orderTotal,
        payment: checkoutForm.payment,
      }
    );
    setCheckoutForm({
      name: '',
      phone: '',
      address: '',
      payment: 'Cash on Delivery',
      notes: '',
    });
  };

  return (
    <>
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
              className={`bn-icon-btn bn-icon-btn--account ${accountOpen ? 'is-active' : ''}`}
              aria-label="Account and orders"
              aria-expanded={accountOpen}
              onClick={() => {
                setCartOpen(false);
                setAccountOpen(true);
              }}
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
                  <span>
                    {cartCount} {cartCount === 1 ? 'item' : 'items'}
                  </span>
                </div>
                {cartItems.length === 0 ? (
                  <p className="bn-cart-popover__empty">Your cart is empty.</p>
                ) : (
                  <>
                    <ul className="bn-cart-popover__list">
                      {cartItems.map((item) => {
                        const isSubscription = item.id === 'subscription';
                        return (
                          <li key={item.key} className="bn-cart-popover__item">
                            <div className="bn-cart-popover__info">
                              <strong>{item.name}</strong>
                              <span>
                                {item.variant} · {item.price * item.qty} LE
                              </span>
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
                                disabled={isSubscription}
                                title={
                                  isSubscription
                                    ? 'Only 1 subscription allowed per order'
                                    : undefined
                                }
                                aria-label={`Increase ${item.name} quantity`}
                                onClick={() => onUpdateQuantity?.(item, 1)}
                              >
                                +
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="bn-cart-popover__foot">
                      <span>Subtotal</span>
                      <strong>{subtotal} LE</strong>
                    </div>
                    <div className="bn-cart-popover__actions">
                      <button
                        type="button"
                        className="bn-cart-popover__clear"
                        onClick={() => onClearCart?.()}
                      >
                        Clear
                      </button>
                      <button
                        type="button"
                        className="bn-cart-popover__checkout"
                        onClick={openCheckout}
                      >
                        Checkout →
                      </button>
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

      {checkoutOpen && (
        <div
          className="bn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
          onClick={() => setCheckoutOpen(false)}
        >
          <div className="bn-modal bn-checkout-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bn-modal__close"
              aria-label="Close checkout"
              onClick={() => setCheckoutOpen(false)}
            >
              ✕
            </button>
            <span className="bn-modal__eyebrow">BROWN NOSE ROASTERY</span>
            <h3 id="checkout-modal-title" className="bn-modal__title">
              {confirmedOrder ? 'ORDER CONFIRMED' : 'CHECKOUT'}
            </h3>

            {confirmedOrder ? (
              <div className="bn-modal__success">
                <p>
                  Order <strong>#{confirmedOrder.id}</strong> is confirmed
                  {confirmedOrder.customer ? ` for ${confirmedOrder.customer}` : ''}! Total{' '}
                  <strong>{confirmedOrder.total} LE</strong> ({confirmedOrder.payment}).
                </p>
                <p className="bn-checkout-note">
                  We roast fresh in Giza and will call you before dispatch.
                </p>
                <button
                  type="button"
                  className="bn-modal__submit"
                  onClick={() => setCheckoutOpen(false)}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="bn-checkout-summary">
                  <ul className="bn-checkout-summary__list">
                    {cartItems.map((item) => (
                      <li key={item.key}>
                        <span>
                          {item.qty}× {item.name} ({item.variant})
                        </span>
                        <strong>{item.price * item.qty} LE</strong>
                      </li>
                    ))}
                  </ul>
                  <div className="bn-checkout-summary__row">
                    <span>
                      Delivery {deliveryFee === 0 ? '(Free over 1000 LE)' : ''}
                    </span>
                    <span>{deliveryFee === 0 ? 'FREE' : `${deliveryFee} LE`}</span>
                  </div>
                  <div className="bn-checkout-summary__total">
                    <span>Total</span>
                    <strong>{orderTotal} LE</strong>
                  </div>
                </div>

                <form className="bn-modal__form" onSubmit={handleCheckoutSubmit}>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={checkoutForm.name}
                    onChange={(e) =>
                      setCheckoutForm((p) => ({ ...p, name: e.target.value }))
                    }
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile number (e.g. 010xxxxxxxx)"
                    value={checkoutForm.phone}
                    onChange={(e) =>
                      setCheckoutForm((p) => ({ ...p, phone: e.target.value }))
                    }
                  />
                  <input
                    type="text"
                    required
                    placeholder="Delivery address (Cairo / Giza)"
                    value={checkoutForm.address}
                    onChange={(e) =>
                      setCheckoutForm((p) => ({ ...p, address: e.target.value }))
                    }
                  />
                  <select
                    aria-label="Payment method"
                    value={checkoutForm.payment}
                    onChange={(e) =>
                      setCheckoutForm((p) => ({ ...p, payment: e.target.value }))
                    }
                  >
                    <option value="Cash on Delivery">Cash on Delivery</option>
                    <option value="Card on Delivery">Card on Delivery</option>
                  </select>
                  <button type="submit" className="bn-modal__submit">
                    Place Order · {orderTotal} LE
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {accountOpen && (
        <div
          className="bn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="account-modal-title"
          onClick={() => setAccountOpen(false)}
        >
          <div className="bn-modal bn-account-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bn-modal__close"
              aria-label="Close account modal"
              onClick={() => setAccountOpen(false)}
            >
              ✕
            </button>
            <span className="bn-modal__eyebrow">BROWN NOSE CLUB</span>
            <h3 id="account-modal-title" className="bn-modal__title">
              YOUR ORDERS
            </h3>

            {orders.length === 0 ? (
              <div className="bn-modal__success">
                <p>
                  No orders placed yet. Add your favorite roast, merch, or hot
                  chocolate to your cart and check out anytime.
                </p>
                <button
                  type="button"
                  className="bn-modal__submit"
                  onClick={() => {
                    setAccountOpen(false);
                    if (pathname !== '/shop') navigate('/shop');
                  }}
                >
                  Browse Shop
                </button>
              </div>
            ) : (
              <ul className="bn-orders-list">
                {orders.map((order) => (
                  <li key={order.id} className="bn-orders-list__item">
                    <div className="bn-orders-list__top">
                      <strong>#{order.id}</strong>
                      <span>{order.total} LE</span>
                    </div>
                    <p className="bn-orders-list__status">{order.status}</p>
                    <p className="bn-orders-list__meta">
                      {order.customer} · {order.createdAt}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}
