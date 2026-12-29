
import { useEffect, useState } from 'react';

function ProductList() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    fetch('https://dummyjson.com/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return <h3 className="text-center mt-5">Loading products...</h3>;
  }

  if (error) {
    return <h3 className="text-danger text-center mt-5">{error}</h3>;
  }

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Our Products</h2>

      <div className="row">

        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>

            <div className="card h-100 shadow-sm">

              <img
                src={product.thumbnail}
                className="card-img-top"
                alt={product.title}
                style={{ height: '220px', objectFit: 'contain' }}
              />

              <div className="card-body">

                <h5>{product.title}</h5>

                <p>{product.description}</p>

                <h5 className="text-success">
                  ${product.price}
                </h5>

                <button className="btn btn-primary">
                  Add to Cart
                </button>

              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default ProductList;
