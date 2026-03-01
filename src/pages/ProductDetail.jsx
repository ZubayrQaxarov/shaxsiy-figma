import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = ({ allProducts }) => {
  const { id } = useParams();
  const product = allProducts.find(p => p.id === Number(id));

  if (!product) return <div className="not-found">Mahsulot topilmadi!</div>;

  return (
    <div className="product-detail-page">
      <div className="container">
        <Link to="/" className="back-btn">← Back to Menu</Link>
        <div className="detail-grid">
          <div className="detail-img">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="detail-text">
            <h1>{product.name}</h1>
            <p className="detail-price">${product.price}</p>
            <p className="detail-desc">{product.desc}</p>
            <button className="order-btn">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductDetail;