import { useState } from 'react';

function ProductCard({ product, onAddToCart, isAddingToCart }) {
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  const handleAddToCart = async () => {
    setAdding(true);
    setError('');
    try {
      await onAddToCart(product);
    } catch (addError) {
      setError(addError.message);
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="card h-100 shadow-sm product-card">
      <img
        src={product.thumbnail}
        className="card-img-top product-card-image"
        alt={product.title}
        onError={(event) => {
          event.currentTarget.style.visibility = 'hidden';
        }}
      />
      <div className="card-body d-flex flex-column text-start">
        <div className="product-card-meta">
          <span className="product-category-label">{product.category}</span>
          {product.rating && (
            <span className="product-rating">
              <span aria-hidden="true">★</span> {product.rating.toFixed(1)}
            </span>
          )}
        </div>
        <h3 className="card-title product-card-title">{product.title}</h3>
        <p className="card-text flex-grow-1">{product.description}</p>
        <div className="product-card-footer">
          <strong className="product-price">${product.price.toFixed(2)}</strong>
          <button
            type="button"
            className="btn btn-primary mt-2 align-self-center"
            onClick={handleAddToCart}
            disabled={adding || isAddingToCart}
          >
            {adding ? 'Adding...' : 'Add to Cart'}
          </button>
          {error && <p className="text-danger small mt-2 mb-0" role="alert">{error}</p>}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
