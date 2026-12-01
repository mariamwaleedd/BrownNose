import { useMemo, useState } from 'react';
import AppRouter from './routes/AppRouter.jsx';
import Preloader from './components/Preloader.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import CursorGlow from './components/CursorGlow.jsx';
import './App.css';

const STORAGE_CART_KEY = 'bn_cart_v1';
const STORAGE_ORDERS_KEY = 'bn_orders_v1';

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

function App() {
  const [cartItems, setCartItems] = useState(() => readStorage(STORAGE_CART_KEY, []));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_ORDERS_KEY, []));

  const updateCart = (updater) => {
    setCartItems((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      writeStorage(STORAGE_CART_KEY, next);
      return next;
    });
  };

  const handleUpdateQuantity = (item, delta) => {
    const key = `${item.id}::${item.variant}`;
    updateCart((prev) => {
      // Subscriptions are strictly limited to 1 per cart
      if (item.id === 'subscription') {
        const existingSub = prev.find((entry) => entry.id === 'subscription');
        if (delta <= 0) {
          return prev.filter((entry) => entry.id !== 'subscription');
        }
        if (existingSub && existingSub.key === key) {
          return prev;
        }
        return [
          ...prev.filter((entry) => entry.id !== 'subscription'),
          { ...item, key, qty: 1 },
        ];
      }

      const existing = prev.find((entry) => entry.key === key);
      if (!existing) {
        if (delta <= 0) return prev;
        return [...prev, { ...item, key, qty: delta }];
      }
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        return prev.filter((entry) => entry.key !== key);
      }
      return prev.map((entry) =>
        entry.key === key ? { ...entry, qty: nextQty } : entry
      );
    });
  };

  const handleClearCart = () => {
    updateCart([]);
  };

  const handlePlaceOrder = (orderDetails) => {
    const newOrder = {
      id: `BN-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleString(),
      status: 'Confirmed · Preparing at Giza Roastery',
      ...orderDetails,
    };
    setOrders((prev) => {
      const next = [newOrder, ...prev].slice(0, 10);
      writeStorage(STORAGE_ORDERS_KEY, next);
      return next;
    });
    updateCart([]);
    return newOrder;
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  return (
    <div className="app-shell">
      <CursorGlow />
      <Preloader />
      <AppRouter
        cartItems={cartItems}
        cartCount={cartCount}
        orders={orders}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
        onPlaceOrder={handlePlaceOrder}
      />
      <ChatWidget />
    </div>
  );
}

export default App;
