import React, { useEffect, useState } from 'react';
import ReviewForm from './ReviewForm';

function ProductPage({ productId }) {
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    async function fetchProduct() {
      const response = await fetch(`/api/products/${productId}`);
      const data = await response.json();
      setProduct(data);
      setReviews(data.reviews || []);
    }
    fetchProduct();
  }, [productId]);

  const handleReviewSubmitted = (updatedReviews) => {
    setReviews(updatedReviews);
  };

  if (!product) return <p>Loading product...</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      {/* Render other product details here */}

      <h2>Reviews</h2>
      {reviews.length === 0 && <p>No reviews yet. Be the first to review!</p>}
      <ul>
        {reviews.map((r, index) => (
          <li key={index}>{r}</li>
        ))}
      </ul>

      <h3>Submit a Review</h3>
      <ReviewForm productId={productId} onReviewSubmitted={handleReviewSubmitted} />
    </div>
  );
}

export default ProductPage;
