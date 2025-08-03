import React from 'react';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product">
      <img src={product.image || '/placeholder.png'} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="price-rating">
        <span className="price">£{product.price.toFixed(2)}</span>
        <span className="rating">★★★★☆</span> {/* Optional: Replace with real rating */}
      </div>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
