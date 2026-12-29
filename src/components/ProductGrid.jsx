import ProductCard from './ProductCard';

function ProductGrid({ products, onAddToCart, isAddingToCart }) {
  return (
    <div className="row g-4 product-grid">
      {products.map((product) => (
        <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
            isAddingToCart={isAddingToCart}
          />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
