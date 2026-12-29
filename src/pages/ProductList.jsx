import useDebounce from '../hooks/useDebounce';
import ProductGrid from '../components/ProductGrid';
import ProductsStatus from '../components/ProductsStatus';

function ProductList({
  products,
  loading,
  error,
  onRetry,
  searchTerm,
  onAddToCart,
  isAddingToCart,
}) {
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const normalizedSearchTerm = debouncedSearchTerm.trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(normalizedSearchTerm),
  );

  const status = <ProductsStatus loading={loading} error={error} onRetry={onRetry} />;
  if (loading || error) {
    return <main className="store-page">{status}</main>;
  }

  return (
    <main className="store-page" id="products">
      <div className="page-heading">
        <span className="eyebrow">THE MANI STORE COLLECTION</span>
        <h1>Our Products</h1>
        <p>Find something you’ll love, picked just for you.</p>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="empty-state">No products match your search.</p>
      ) : (
        <ProductGrid
          products={filteredProducts}
          onAddToCart={onAddToCart}
          isAddingToCart={isAddingToCart}
        />
      )}
    </main>
  );
}

export default ProductList;
