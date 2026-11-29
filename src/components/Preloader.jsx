import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import logo from '../assets/imgs/logo.png';
import './Preloader.css';

export default function Preloader() {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'hiding' | 'done'
  const [routeLoading, setRouteLoading] = useState(false);
  const { pathname } = useLocation();
  const isFirstMount = useState(true);

  /* Initial page load */
  useEffect(() => {
    const minDelay = 1600;
    const start = Date.now();

    const finish = () => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, minDelay - elapsed);
      setTimeout(() => {
        setPhase('hiding');
        setTimeout(() => setPhase('done'), 600);
      }, remaining);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
      return () => window.removeEventListener('load', finish);
    }
  }, []);

  /* Route-change transition (skip the very first mount) */
  useEffect(() => {
    if (isFirstMount[0]) {
      isFirstMount[0] = false;
      return;
    }
    setRouteLoading(true);
    const timer = setTimeout(() => setRouteLoading(false), 500);
    return () => clearTimeout(timer);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Full-page preloader (initial load only) */
  if (phase !== 'done') {
    return (
      <div className={`bn-preloader ${phase === 'hiding' ? 'is-hiding' : ''}`} aria-hidden="true">
        <div className="bn-preloader__inner">
          <img
            src={logo}
            alt=""
            className="bn-preloader__logo"
            draggable="false"
          />
          <div className="bn-preloader__beans">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    );
  }

  /* Route-change mini loader bar */
  if (routeLoading) {
    return <div className="bn-route-loader" aria-hidden="true" />;
  }

  return null;
}
