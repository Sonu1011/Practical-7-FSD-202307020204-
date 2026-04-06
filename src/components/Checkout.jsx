import { useState } from 'react';
import { useCart } from '../context/CartContext';

function Checkout() {
  const { cartItems, cartTotal, paymentDetails, setPaymentDetails, clearCart } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setPaymentDetails((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
    clearCart();
  };

  return (
    <section className="checkout-layout">
      <form className="panel checkout-form" onSubmit={handleSubmit}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Checkout</p>
            <h2>Enter shipping and payment details</h2>
          </div>
        </div>

        <div className="form-grid">
          <label>
            Full Name
            <input
              type="text"
              name="fullName"
              value={paymentDetails.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={paymentDetails.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </label>
          <label className="full-span">
            Address
            <input
              type="text"
              name="address"
              value={paymentDetails.address}
              onChange={handleChange}
              placeholder="Enter delivery address"
              required
            />
          </label>
          <label className="full-span">
            Card Number
            <input
              type="text"
              name="cardNumber"
              value={paymentDetails.cardNumber}
              onChange={handleChange}
              placeholder="1234 5678 9012 3456"
              required
            />
          </label>
          <label>
            Expiry
            <input
              type="text"
              name="expiry"
              value={paymentDetails.expiry}
              onChange={handleChange}
              placeholder="MM/YY"
              required
            />
          </label>
          <label>
            CVV
            <input
              type="password"
              name="cvv"
              value={paymentDetails.cvv}
              onChange={handleChange}
              placeholder="123"
              required
            />
          </label>
        </div>

        <button type="submit" className="primary-btn">
          Place Order
        </button>

        {isSubmitted && (
          <p className="success-banner">
            Order placed successfully for {paymentDetails.fullName}. Payment details
            were captured and the cart has been cleared.
          </p>
        )}
      </form>

      <aside className="panel summary-card">
        <p className="eyebrow">Order Summary</p>
        <h3>{cartItems.length} items</h3>
        <div className="checkout-items">
          {cartItems.length === 0 ? (
            <p className="muted-text">Your cart is currently empty.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="checkout-item-row">
                <span>
                  {item.title} x {item.quantity}
                </span>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            ))
          )}
        </div>
        <div className="checkout-total">
          <span>Total</span>
          <strong>${cartTotal.toFixed(2)}</strong>
        </div>
      </aside>
    </section>
  );
}

export default Checkout;
