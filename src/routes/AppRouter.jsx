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
  onUpdateQuantity,
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const pageName = PAGE_TITLES[pathname] ?? 'Home';
    document.title = `Brown Nose - ${pageName}`;
  }, [pathname]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            cartItems={cartItems}
            cartCount={cartCount}
            onUpdateQuantity={onUpdateQuantity}
          />
        }
      />
      <Route
        path="/shop"
        element={
          <SectionPage
            title="SHOP"
            subtitle="Single-origin beans, house blends, and Brown Nose merch."
            cartItems={cartItems}
            cartCount={cartCount}
            onUpdateQuantity={onUpdateQuantity}
          />
        }
      />
      <Route
        path="/wholesale"
        element={
          <SectionPage
            title="WHOLESALE"
            subtitle="Partner with Brown Nose Specialty Coffee Roasters."
            cartItems={cartItems}
            cartCount={cartCount}
            onUpdateQuantity={onUpdateQuantity}
          />
        }
      />
      <Route
        path="/locations"
        element={
          <SectionPage
            title="LOCATIONS"
            subtitle="Find our coffee bars and roastery spots near you."
            cartItems={cartItems}
            cartCount={cartCount}
            onUpdateQuantity={onUpdateQuantity}
          />
        }
      />
      <Route
        path="/menu"
        element={
          <SectionPage
            title="MENU"
            subtitle="Espresso drinks, filter brews, and fresh bakes."
            cartItems={cartItems}
            cartCount={cartCount}
            onUpdateQuantity={onUpdateQuantity}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
