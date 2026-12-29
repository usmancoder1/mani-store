
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

function Navbar({ searchTerm, onSearchChange, cartCount }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchChange = (event) => {
    onSearchChange(event.target.value);
    if (event.target.value.trim() && location.pathname !== '/products') {
      navigate('/products');
    }
  };

  return (
    <header className="store-header">
      <div className="store-topbar">
        <span>Curated everyday finds</span>
        <span>Browse by category</span>
        <span>Easy cart tracking</span>
      </div>
      <nav className="store-navbar" aria-label="Main navigation">
        <div className="store-navbar-inner">
          <Link className="store-brand" to="/">
            <span className="store-brand-mark" aria-hidden="true">M</span>
            <span>Mani Store</span>
          </Link>

          <div className="store-nav-links">
            <NavLink to="/" end className={({ isActive }) => `store-nav-link${isActive ? ' active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/products" className={({ isActive }) => `store-nav-link${isActive ? ' active' : ''}`}>
              Products
            </NavLink>
            <NavLink to="/categories" className={({ isActive }) => `store-nav-link${isActive ? ' active' : ''}`}>
              Categories
            </NavLink>
            <NavLink to="/cart" className={({ isActive }) => `store-cart-link${isActive ? ' active' : ''}`}>
              Cart <span className="store-cart-count">{cartCount}</span>
            </NavLink>
          </div>

          <div className="store-nav-search">
            <span className="search-icon" aria-hidden="true" />
            <input
              id="product-search"
              type="search"
              placeholder="Search products..."
              aria-label="Search products"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
