import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import CoffeeSection from '../components/CoffeeSection.jsx';
import MerchSection from '../components/MerchSection.jsx';
import SubscriptionSection from '../components/SubscriptionSection.jsx';
import WinterSection from '../components/WinterSection.jsx';
import PartnersSection from '../components/PartnersSection.jsx';
import StorySection from '../components/StorySection.jsx';
import AddToCartControl from '../components/AddToCartControl.jsx';
import Footer from '../components/Footer.jsx';
import './SectionPage.css';

const CAFE_DRINKS = [
  { id: 'menu-espresso', name: 'Double Espresso', variant: 'Single Origin', price: 85 },
  { id: 'menu-flatwhite', name: 'Flat White', variant: 'Regular 6oz', price: 120 },
  { id: 'menu-v60', name: 'Hand-Brewed V60', variant: 'Rwanda / Ethiopia', price: 140 },
  { id: 'menu-spanish', name: 'Iced Spanish Latte', variant: '12oz Cold', price: 145 },
  { id: 'menu-matcha', name: 'Ceremonial Matcha Latte', variant: 'Oat / Whole Milk', price: 155 },
  { id: 'menu-croissant', name: 'Warm Butter Croissant', variant: 'House Bakery', price: 95 },
];

const LOCATIONS_LIST = [
  {
    name: 'Giza Roastery & Flagship Bar',
    hours: 'Daily · 8:00 AM – 10:00 PM',
    address: 'Al Haram / Giza District, Cairo Governorate',
    note: 'Small-batch roasting room, pour-over bar, and fresh daily bakery.',
    mapsUrl: 'https://maps.google.com/?q=Giza,Egypt',
  },
  {
    name: 'Pop-Up Coffee Cart & Events',
    hours: 'Available by Booking',
    address: 'Cairo & Giza Weddings, Launches & Offices',
    note: 'Custom espresso bar, trained baristas, and seasonal signatures on wheels.',
    route: '/wholesale',
    routeLabel: 'Book Event Cart →',
  },
];

export default function SectionPage({
  section = 'shop',
  title,
  subtitle,
  cartItems = [],
  cartCount = 0,
  orders = [],
  onUpdateQuantity,
  onClearCart,
  onPlaceOrder,
}) {
  return (
    <div className="bn-section-page">
      <Navbar
        variant="solid"
        cartItems={cartItems}
        cartCount={cartCount}
        orders={orders}
        onUpdateQuantity={onUpdateQuantity}
        onClearCart={onClearCart}
        onPlaceOrder={onPlaceOrder}
      />

      <header className="bn-section-page__hero">
        <span className="bn-section-page__tag">Brown Nose Coffee</span>
        <h1 className="bn-section-page__title">{title}</h1>
        <p className="bn-section-page__subtitle">{subtitle}</p>
      </header>

      <main className="bn-section-page__content">
        {section === 'shop' && (
          <>
            <CoffeeSection
              cartItems={cartItems}
              onUpdateQuantity={onUpdateQuantity}
            />
            <MerchSection
              cartItems={cartItems}
              onUpdateQuantity={onUpdateQuantity}
            />
            <SubscriptionSection
              cartItems={cartItems}
              onUpdateQuantity={onUpdateQuantity}
            />
          </>
        )}

        {section === 'wholesale' && <PartnersSection />}

        {section === 'locations' && (
          <>
            <section className="bn-locations-grid" aria-label="Brown Nose locations">
              {LOCATIONS_LIST.map((loc) => (
                <article key={loc.name} className="bn-location-card">
                  <span className="bn-location-card__hours">{loc.hours}</span>
                  <h2 className="bn-location-card__title">{loc.name}</h2>
                  <p className="bn-location-card__address">{loc.address}</p>
                  <p className="bn-location-card__note">{loc.note}</p>
                  {loc.mapsUrl ? (
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bn-location-card__cta"
                    >
                      Open in Google Maps ↗
                    </a>
                  ) : (
                    <Link to={loc.route} className="bn-location-card__cta">
                      {loc.routeLabel}
                    </Link>
                  )}
                </article>
              ))}
            </section>
            <StorySection />
          </>
        )}

        {section === 'menu' && (
          <>
            <WinterSection
              cartItems={cartItems}
              onUpdateQuantity={onUpdateQuantity}
            />
            <section className="bn-cafe-menu" aria-labelledby="cafe-menu-heading">
              <div className="bn-cafe-menu__inner">
                <span className="bn-section-page__tag">Daily Coffee Bar</span>
                <h2 id="cafe-menu-heading" className="bn-cafe-menu__title">
                  ESPRESSO, FILTER & BAKERY
                </h2>
                <div className="bn-cafe-menu__grid">
                  {CAFE_DRINKS.map((drink) => {
                    const key = `${drink.id}::${drink.variant}`;
                    const qty = cartItems.find((e) => e.key === key)?.qty ?? 0;
                    const displayPrice = drink.price * Math.max(1, qty);
                    return (
                      <article key={drink.id} className="bn-cafe-item">
                        <div className="bn-cafe-item__top">
                          <div>
                            <h3 className="bn-cafe-item__name">{drink.name}</h3>
                            <span className="bn-cafe-item__variant">{drink.variant}</span>
                          </div>
                          <span className="bn-cafe-item__price">{displayPrice} LE</span>
                        </div>
                        <AddToCartControl
                          item={drink}
                          quantity={qty}
                          onUpdateQuantity={onUpdateQuantity}
                        />
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        <div className="bn-section-page__footer-link">
          <Link to="/" className="bn-section-page__back">
            ← Back to Full Home Experience
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
