import priceTagImg from '../assets/imgs/pricetag.png';
import './PriceTag.css';

export default function PriceTag({ price, currency = 'LE', className = '' }) {
  return (
    <div
      className={`bn-pricetag ${className}`}
      aria-label={`${price} ${currency}`}
    >
      <img
        src={priceTagImg}
        alt=""
        className="bn-pricetag__img"
        draggable="false"
        loading="lazy"
        decoding="async"
      />
      <span className="bn-pricetag__text">
        <span className="bn-pricetag__num">{price}</span>
        <span className="bn-pricetag__curr">{currency}</span>
      </span>
    </div>
  );
}
