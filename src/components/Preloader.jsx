import { useEffect, useState } from 'react';
import logo from '../assets/imgs/image 49.png';
import './Preloader.css';

export default function Preloader({ onFinished }) {
  const [hiding, setHiding] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const minDelay = 1800;
    const start = Date.now();

    const finish = () => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, minDelay - elapsed);
      setTimeout(() => {
        setHiding(true);
        setTimeout(() => {
          setGone(true);
          onFinished?.();
        }, 650);
      }, remaining);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
      return () => window.removeEventListener('load', finish);
    }
  }, [onFinished]);

  if (gone) return null;

  return (
    <div className={`bn-preloader ${hiding ? 'is-hiding' : ''}`} aria-hidden="true">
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
