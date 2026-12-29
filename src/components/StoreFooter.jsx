import { Link } from 'react-router-dom';

function StoreFooter() {
  return (
    <footer className="store-footer">
      <div className="store-footer-main">
        <div className="footer-brand-block">
          <Link className="store-brand footer-brand" to="/">
            <span className="store-brand-mark" aria-hidden="true">M</span>
            <span>Mani Store</span>
          </Link>
          <p>Find everyday favorites and something new to love.</p>
        </div>
        <div className="footer-links-block">
          <strong>Explore</strong>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/cart">Your cart</Link>
        </div>
        <div className="footer-note">
          <strong>A good find is closer than you think.</strong>
          <p>Browse the collection and make it yours.</p>
          <Link to="/products" className="footer-cta">
            Start exploring <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <div className="store-footer-bottom">
        <span>© 2026 Mani Store</span>
        <span>Thoughtful picks, all in one place.</span>
      </div>
    </footer>
  );
}

export default StoreFooter;
