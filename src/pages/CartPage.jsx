import { Link } from 'react-router-dom';

function CartPage({ items, onUpdateQuantity }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="store-page cart-page">
      <div className="page-heading">
        <span className="eyebrow">YOUR BAG</span>
        <h1>Your Cart</h1>
        <p>Review your picks before you check out.</p>
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <h2>Your cart is waiting for something good.</h2>
          <p>Add a product and it will show up here.</p>
          <Link to="/products" className="btn btn-primary mt-3">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  onError={(event) => {
                    event.currentTarget.style.visibility = 'hidden';
                  }}
                />
                <div className="cart-item-info">
                  <span className="product-category-label">{item.category}</span>
                  <h2>{item.title}</h2>
                  <p>${item.price.toFixed(2)} each</p>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                    <button
                      type="button"
                      aria-label={`Remove one ${item.title}`}
                      onClick={() => onUpdateQuantity(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Add one ${item.title}`}
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div className="cart-summary-line">
              <span>Items ({items.reduce((count, item) => count + item.quantity, 0)})</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="cart-summary-total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
            <button type="button" className="btn btn-primary w-100" disabled>
              Checkout coming soon
            </button>
            <Link to="/products" className="continue-shopping">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default CartPage;
