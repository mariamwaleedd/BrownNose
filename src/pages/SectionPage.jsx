import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import './SectionPage.css';

export default function SectionPage({
  title,
  subtitle,
  cartItems = [],
  cartCount = 0,
  onUpdateQuantity,
}) {
  return (
    <div className="bn-section-page">
      <Navbar
        variant="solid"
        cartItems={cartItems}
        cartCount={cartCount}
        onUpdateQuantity={onUpdateQuantity}
      />
      <main className="bn-section-page__main">
        <span className="bn-section-page__tag">Brown Nose Coffee</span>
        <h1 className="bn-section-page__title">{title}</h1>
        <p className="bn-section-page__subtitle">{subtitle}</p>
        <Link to="/" className="bn-section-page__back">
          Back to Home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
