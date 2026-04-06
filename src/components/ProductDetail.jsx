import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProductById } from '../api/products';
import { useCart } from '../context/CartContext';

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Unable to load product details.');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return <section className="panel">Loading product details...</section>;
  }

  if (error || !product) {
    return <section className="panel error-text">{error || 'Product not found.'}</section>;
  }

  return (
    <section className="detail-layout">
      <div className="detail-visual">
        <img src={product.image} alt={product.title} className="detail-image" />
      </div>

      <div className="detail-copy panel">
        <p className="eyebrow">Product Detail</p>
        <h2>{product.title}</h2>
        <span className="pill">{product.category}</span>
        <p className="detail-description">{product.description}</p>
        <div className="detail-info">
          <div>
            <span>Price</span>
            <strong>${product.price}</strong>
          </div>
          <div>
            <span>Rating</span>
            <strong>{product.rating?.rate ?? 'N/A'} / 5</strong>
          </div>
          <div>
            <span>Reviews</span>
            <strong>{product.rating?.count ?? 0}</strong>
          </div>
        </div>
        <div className="card-actions">
          <button onClick={() => addToCart(product)} className="primary-btn">
            Add to Cart
          </button>
          <Link to="/cart" className="secondary-btn">
            Go to Cart
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
