import { useCallback, useMemo, useState } from 'react';
import AppRouter from './routes/AppRouter.jsx';
import Preloader from './components/Preloader.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const handlePreloaderDone = useCallback(() => setLoaded(true), []);

  const handleUpdateQuantity = (item, delta) => {
    const key = `${item.id}::${item.variant}`;
    setCartItems((prev) => {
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

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  return (
    <div className="app-shell">
      <Preloader onFinished={handlePreloaderDone} />
      <AppRouter
        cartItems={cartItems}
        cartCount={cartCount}
        onUpdateQuantity={handleUpdateQuantity}
      />
      <ChatWidget />
    </div>
  );
}

export default App;
