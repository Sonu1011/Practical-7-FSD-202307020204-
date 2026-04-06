import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../api/products';
import { useCart } from '../context/CartContext';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError('Unable to load products right now.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (loading) {
    return <section className="panel">Loading product catalog...</section>;
  }

  if (error) {
    return <section className="panel error-text">{error}</section>;
  }

  return (
    <section className="product-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Product List</p>
          <h2>Featured products from the API</h2>
        </div>
        <p className="muted-text">{products.length} items available</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <div className="product-image-wrap">
              <img src={product.image} alt={product.title} className="product-image" />
            </div>
            <span className="pill">{product.category}</span>
            <h3>{product.title}</h3>
            <p className="product-description">{product.description}</p>
            <div className="product-meta">
              <strong>${product.price}</strong>
              <span>Rating: {product.rating?.rate ?? 'N/A'}</span>
            </div>
            <div className="card-actions">
              <Link to={`/products/${product.id}`} className="secondary-btn">
                View Details
              </Link>
              <button onClick={() => addToCart(product)} className="primary-btn">
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProductList;
