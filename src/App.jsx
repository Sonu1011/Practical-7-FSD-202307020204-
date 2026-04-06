import { Link, NavLink, Route, Routes } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { useCart } from './context/CartContext';

function App() {
  const { cartCount, cartTotal } = useCart();

  return (
    <div className="app-shell">
      <header className="hero">
        <nav className="topbar">
          <Link to="/" className="brand">
            Nova Cart
          </Link>
          <div className="nav-links">
            <NavLink to="/">Products</NavLink>
            <NavLink to="/cart">Cart ({cartCount})</NavLink>
            <NavLink to="/checkout">Checkout</NavLink>
          </div>
        </nav>

        <div className="hero-copy">
          <p className="eyebrow">Daily Stoic</p>
          <h1>Waste no more time arguing what a good person should be. Be one.</h1>
          <p className="hero-text">
            A reminder from Marcus Aurelius to focus less on talk and more on
            action, even while building thoughtful products.
          </p>
          <div className="hero-stats">
            <div>
              <span>Items in cart</span>
              <strong>{cartCount}</strong>
            </div>
            <div>
              <span>Current total</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
