import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import logo from '../assets/imgs/image 49.png';
import './Preloader.css';

export default function Preloader() {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'hiding' | 'done'
  const [routeLoading, setRouteLoading] = useState(false);
  const { pathname } = useLocation();
  const prevPathRef = useRef(pathname);

  /* Initial page load */
  useEffect(() => {
    const minDelay = 900;
    const start = Date.now();
    let hideTimer;
    let doneTimer;

    const finish = () => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, minDelay - elapsed);
      hideTimer = setTimeout(() => {
        setPhase('hiding');
        doneTimer = setTimeout(() => setPhase('done'), 520);
      }, remaining);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
    }

    return () => {
      window.removeEventListener('load', finish);
      clearTimeout(hideTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  /* Route-change transition (StrictMode-safe path comparison) */
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;
    setRouteLoading(true);
    const timer = setTimeout(() => setRouteLoading(false), 500);
    return () => clearTimeout(timer);
  }, [pathname]);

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
