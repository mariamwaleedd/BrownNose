import './AddToCartControl.css';

export default function AddToCartControl({
  item,
  quantity = 0,
  label = 'Add to Cart',
  tone = 'default',
  onUpdateQuantity,
  onAdd,
}) {
  const handleAdd = () => {
    onUpdateQuantity?.(item, 1);
    onAdd?.();
  };

  return (
    <div className={`bn-cart-action bn-cart-action--${tone} ${quantity > 0 ? 'has-qty' : ''}`}>
      {quantity > 0 && (
        <div
          className="bn-qty-control"
          role="group"
          aria-label={`${item.name} quantity`}
        >
          <button
            type="button"
            className="bn-qty-control__btn"
            aria-label={`Decrease ${item.name} quantity`}
            onClick={() => onUpdateQuantity?.(item, -1)}
          >
            -
          </button>
          <span className="bn-qty-control__value" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            className="bn-qty-control__btn"
            aria-label={`Increase ${item.name} quantity`}
            onClick={() => onUpdateQuantity?.(item, 1)}
          >
            +
          </button>
        </div>
      )}

      <button
        type="button"
        className="bn-add-cta"
        onClick={handleAdd}
      >
        {label}
      </button>
    </div>
  );
}
