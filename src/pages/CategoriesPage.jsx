import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import ProductsStatus from '../components/ProductsStatus';

function CategoriesPage({
  products,
  loading,
  error,
  onRetry,
  onAddToCart,
  isAddingToCart,
}) {
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState(location.state?.category || '');
  const categories = [...new Set(products.map((product) => product.category))].sort();
  const categoryProducts = products.filter(
    (product) => product.category === selectedCategory,
  );

  if (loading || error) {
    return (
      <main className="store-page">
        <ProductsStatus loading={loading} error={error} onRetry={onRetry} />
      </main>
    );
  }

  return (
    <main className="store-page" id="categories">
      <div className="page-heading">
        <span className="eyebrow">SHOP YOUR WAY</span>
        <h1>Categories</h1>
        <p>Choose a category to see products you might like.</p>
      </div>

      <div className="category-select-row">
        <div className="category-select-wrap">
          <label htmlFor="product-category" className="form-label">
            Browse by category
          </label>
          <select
            id="product-category"
            className="form-select"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="">Choose a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="category-choices">
        {categories.map((category) => {
          const categoryProducts = products.filter((product) => product.category === category);
          const representativeProduct = categoryProducts[0];
          const count = categoryProducts.length;

          return (
            <button
              type="button"
              key={category}
              className={`category-choice${selectedCategory === category ? ' selected' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {representativeProduct && (
                <img
                  src={representativeProduct.thumbnail}
                  alt=""
                  onError={(event) => {
                    event.currentTarget.style.visibility = 'hidden';
                  }}
                />
              )}
              <span className="category-choice-copy">
                <strong>{category}</strong>
                <small>{count} {count === 1 ? 'product' : 'products'}</small>
              </span>
              <span className="category-choice-arrow" aria-hidden="true">→</span>
            </button>
          );
        })}
      </div>

      {selectedCategory && (
        <section className="category-results">
          <div className="section-heading">
            <h2>{selectedCategory}</h2>
            <button
              type="button"
              className="btn btn-link"
              onClick={() => setSelectedCategory('')}
            >
              Clear category
            </button>
          </div>
          <ProductGrid
            products={categoryProducts}
            onAddToCart={onAddToCart}
            isAddingToCart={isAddingToCart}
          />
        </section>
      )}
    </main>
  );
}

export default CategoriesPage;
