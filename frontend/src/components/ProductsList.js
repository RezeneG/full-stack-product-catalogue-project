import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ProductList.css'; // Optional: for styling

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState({}); // local input state

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  const handleReviewChange = (e, productId) => {
    setReviews({ ...reviews, [productId]: e.target.value });
  };

  const handleReviewSubmit = async (e, productId) => {
    e.preventDefault();
    const newReview = reviews[productId]?.trim();
    if (!newReview) return;

    try {
      await axios.post(`http://localhost:5000/api/products/${productId}/reviews`, {
        review: newReview,
      });
      setReviews({ ...reviews, [productId]: '' });
      fetchProducts(); // Refresh product list to show updated reviews
    } catch (err) {
      console.error("Failed to submit review:", err);
    }
  };

  return (
    <div className="product-container">
      {products.map(product => {
        const fullStars = Math.floor(product.rating);
        const stars = '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
        const productReviews = product.reviews || [];

        return (
          <div key={product._id} className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <h3>{product.name}</h3>
            <p>£{product.price.toFixed(2)}</p>
            <p>Status: 
              {product.inStock 
                ? <span className="in-stock">✅ In Stock</span> 
                : <span className="out-of-stock">❌ Out of Stock</span>}
            </p>
            <p className="rating">Rating: {stars} ({product.rating.toFixed(1)})</p>
            
            <ul className="review-list">
              {productReviews.length
                ? productReviews.map((review, index) => <li key={index}>{review}</li>)
                : <li>No reviews yet.</li>}
            </ul>

            <form onSubmit={e => handleReviewSubmit(e, product._id)} className="review-form">
              <input
                type="text"
                placeholder="Write a review..."
                value={reviews[product._id] || ''}
                onChange={e => handleReviewChange(e, product._id)}
                required
              />
              <button type="submit">Submit</button>
            </form>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;
