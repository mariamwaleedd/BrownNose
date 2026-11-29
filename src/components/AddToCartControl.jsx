import './AddToCartControl.css';

export default function AddToCartControl({
  item,
  quantity = 0,
  onUpdateQuantity,
  onAddFirst,
}) {
  const handleAddFirst = () => {
    onUpdateQuantity?.(item, 1);
    onAddFirst?.();
  };

  if (quantity > 0) {
    return (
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
    );
  }

  return (
    <button
      type="button"
      className="bn-add-cta"
      onClick={handleAddFirst}
    >
      Add to Cart
    </button>
  );
}
