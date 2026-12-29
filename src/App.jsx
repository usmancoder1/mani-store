
import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import StoreFooter from './components/StoreFooter';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import CategoriesPage from './pages/CategoriesPage';
import CartPage from './pages/CartPage';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [cartRequestPending, setCartRequestPending] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://dummyjson.com/products', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.products)) {
          throw new Error('The product service returned an invalid response');
        }
        setProducts(data.products);
        setLoading(false);
      })
      .catch((fetchError) => {
        if (fetchError.name === 'AbortError') {
          return;
        }
        setError(fetchError.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [retryCount]);

  const addToCart = async (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    const nextItems = existingItem
      ? cartItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...cartItems, { ...product, quantity: 1 }];

    setCartRequestPending(true);
    try {
      const response = await fetch('https://dummyjson.com/carts/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 1,
          products: nextItems.map((item) => ({
            id: item.id,
            quantity: item.quantity,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Cart API request failed (HTTP ${response.status})`);
      }

      const cartData = await response.json();
      if (!Array.isArray(cartData.products)) {
        throw new Error('Cart API returned an invalid response');
      }

      setCartItems(nextItems);
    } finally {
      setCartRequestPending(false);
    }
  };

  const updateCartQuantity = (productId, change) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + change } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const retryProducts = () => {
    setError('');
    setLoading(true);
    setRetryCount((count) => count + 1);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    if (value.trim()) {
      navigate('/products');
    }
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        cartCount={cartCount}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={products}
              loading={loading}
              error={error}
              onRetry={retryProducts}
              onAddToCart={addToCart}
              isAddingToCart={cartRequestPending}
            />
          }
        />
        <Route
          path="/products"
          element={
            <ProductList
              products={products}
              loading={loading}
              error={error}
              onRetry={retryProducts}
              searchTerm={searchTerm}
              onAddToCart={addToCart}
              isAddingToCart={cartRequestPending}
            />
          }
        />
        <Route
          path="/categories"
          element={
            <CategoriesPage
              products={products}
              loading={loading}
              error={error}
              onRetry={retryProducts}
              onAddToCart={addToCart}
              isAddingToCart={cartRequestPending}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              items={cartItems}
              onUpdateQuantity={updateCartQuantity}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <StoreFooter />
    </>
  );
}

export default App;
