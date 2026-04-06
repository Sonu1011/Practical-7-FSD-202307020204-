import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const { cartItems, cartTotal, addToCart, removeFromCart } = useCart();

  return (
    <section className="cart-layout">
      <div className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Shopping Cart</p>
            <h2>Review selected products</h2>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-state">
            <p>Your cart is empty right now.</p>
            <Link to="/" className="primary-btn">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="cart-items">
            {cartItems.map((item) => (
              <article key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-image" />
                <div className="cart-copy">
                  <h3>{item.title}</h3>
                  <p>${item.price} each</p>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => removeFromCart(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart(item)}>+</button>
                </div>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </article>
            ))}
          </div>
        )}
      </div>

      <aside className="panel summary-card">
        <p className="eyebrow">Cart Summary</p>
        <h3>Total</h3>
        <strong className="summary-total">${cartTotal.toFixed(2)}</strong>
        <p className="muted-text">Update quantities or continue to checkout.</p>
        <Link
          to="/checkout"
          className={`primary-btn ${cartItems.length === 0 ? 'disabled-btn' : ''}`}
        >
          Checkout
        </Link>
      </aside>
    </section>
  );
}

export default Cart;
