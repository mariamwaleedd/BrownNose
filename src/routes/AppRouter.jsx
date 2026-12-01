import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from '../pages/Home.jsx';
import SectionPage from '../pages/SectionPage.jsx';

const PAGE_TITLES = {
  '/': 'Home',
  '/shop': 'Shop',
  '/wholesale': 'Wholesale',
  '/locations': 'Locations',
  '/menu': 'Menu',
};

export default function AppRouter({
  cartItems = [],
  cartCount = 0,
  orders = [],
  onUpdateQuantity,
  onClearCart,
  onPlaceOrder,
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const pageName = PAGE_TITLES[pathname] ?? 'Home';
    document.title = `Brown Nose - ${pageName}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const sharedProps = {
    cartItems,
    cartCount,
    orders,
    onUpdateQuantity,
    onClearCart,
    onPlaceOrder,
  };

  return (
    <Routes>
      <Route path="/" element={<Home {...sharedProps} />} />
      <Route
        path="/shop"
        element={
          <SectionPage
            section="shop"
            title="SHOP"
            subtitle="Single-origin beans, house merch, and coffee subscriptions."
            {...sharedProps}
          />
        }
      />
      <Route
        path="/wholesale"
        element={
          <SectionPage
            section="wholesale"
            title="WHOLESALE"
            subtitle="Partner with Brown Nose Specialty Coffee Roasters."
            {...sharedProps}
          />
        }
      />
      <Route
        path="/locations"
        element={
          <SectionPage
            section="locations"
            title="LOCATIONS"
            subtitle="Visit our Giza roastery and coffee bar."
            {...sharedProps}
          />
        }
      />
      <Route
        path="/menu"
        element={
          <SectionPage
            section="menu"
            title="MENU"
            subtitle="Espresso drinks, filter brews, winter signatures, and fresh bakes."
            {...sharedProps}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
