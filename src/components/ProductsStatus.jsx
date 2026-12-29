function ProductsStatus({ loading, error, onRetry }) {
  if (loading) {
    return <p className="products-status">Loading products...</p>;
  }

  if (error) {
    return (
      <div className="products-status text-danger" role="alert">
        <h2>Could not load products</h2>
        <p>Check your internet connection and try again.</p>
        <p className="small">{error}</p>
        <button type="button" className="btn btn-primary mt-3" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  return null;
}

export default ProductsStatus;
