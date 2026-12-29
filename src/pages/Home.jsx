import { Link } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';

function Home({ products, loading, error, onRetry, onAddToCart, isAddingToCart }) {
  const categories = [...new Set(products.map((product) => product.category))].slice(0, 4);
  const heroProduct = products[0];
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="hero-kicker">WELCOME TO MANI STORE</span>
          <h1>Find your next<br /><span>favorite thing.</span></h1>
          <p>
            Explore a thoughtfully picked collection and find something you will love.
          </p>
          <div className="home-hero-actions">
            <Link to="/products" className="button-primary">
              Shop now <span aria-hidden="true">→</span>
            </Link>
            <Link to="/categories" className="button-secondary">
              Explore categories
            </Link>
          </div>
          <div className="hero-benefits">
            <span><b aria-hidden="true">✓</b> Carefully selected</span>
            <span><b aria-hidden="true">✓</b> Easy to explore</span>
            <span><b aria-hidden="true">✓</b> Cart at a glance</span>
          </div>
        </div>
        <div className="home-hero-visual">
          <div className="hero-visual-glow" />
          {heroProduct ? (
            <div className="hero-product-main">
              <img
                src={heroProduct.thumbnail}
                alt={heroProduct.title}
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden';
                }}
              />
              <span>{heroProduct.title}</span>
            </div>
          ) : (
            <div className="hero-product-placeholder" aria-hidden="true">M</div>
          )}
          {products[1] && (
            <div className="hero-product-float hero-product-float-one">
              <img
                src={products[1].thumbnail}
                alt=""
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden';
                }}
              />
            </div>
          )}
          {products[2] && (
            <div className="hero-product-float hero-product-float-two">
              <img
                src={products[2].thumbnail}
                alt=""
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden';
                }}
              />
            </div>
          )}
        </div>
      </section>

      <section className="home-section category-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">FIND YOUR FIT</span>
            <h2>Shop by category</h2>
          </div>
          <Link to="/categories" className="section-link">
            View all categories <span aria-hidden="true">→</span>
          </Link>
        </div>

        {loading ? <p className="home-state">Loading categories...</p> : error ? (
          <div className="home-state">
            <p>Categories could not load just now.</p>
            <button type="button" className="button-secondary" onClick={onRetry}>Try again</button>
          </div>
        ) : (
          <div className="category-feature-grid">
            {categories.map((category) => {
              const product = products.find((item) => item.category === category);
              return (
                <Link
                  to="/categories"
                  state={{ category }}
                  className="category-feature"
                  key={category}
                >
                  <div className="category-feature-image">
                    {product && (
                      <img
                        src={product.thumbnail}
                        alt=""
                        onError={(event) => {
                          event.currentTarget.style.visibility = 'hidden';
                        }}
                      />
                    )}
                  </div>
                  <div className="category-feature-label">
                    <strong>{category}</strong>
                    <span aria-hidden="true">↗</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="home-section featured-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">HANDPICKED FOR YOU</span>
            <h2>Popular picks</h2>
          </div>
          <Link to="/products" className="section-link">
            View all products <span aria-hidden="true">→</span>
          </Link>
        </div>

        {loading ? <p className="home-state">Loading featured products...</p> : error ? (
          <div className="home-state">
            <p>Featured products could not load just now.</p>
            <button type="button" className="button-secondary" onClick={onRetry}>Try again</button>
          </div>
        ) : (
          <ProductGrid
            products={featuredProducts}
            onAddToCart={onAddToCart}
            isAddingToCart={isAddingToCart}
          />
        )}
      </section>

      {!loading && !error && heroProduct && (
        <section className="home-offer">
          <div>
            <span className="section-kicker">A FRESH FIND</span>
            <h2>Make room for something you love.</h2>
            <p>Explore more picks from the Mani Store collection.</p>
            <Link to="/products" className="button-dark">Explore the collection <span aria-hidden="true">→</span></Link>
          </div>
          <img
            src={heroProduct.thumbnail}
            alt=""
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />
        </section>
      )}
    </main>
  );
}

export default Home;
