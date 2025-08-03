const API_BASE = 'http://localhost:5000/api/products';

async function fetchProducts() {
  const res = await fetch(API_BASE);
  return res.json();
}

async function getProduct(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  return res.json();
}

async function addReview(productId, reviewText) {
  const res = await fetch(`${API_BASE}/${productId}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ review: reviewText }),
  });
  return res.json();
}

// Expose to global window object if not using modules
window.fetchProducts = fetchProducts;
window.getProduct = getProduct;
window.addReview = addReview;
