// src/components/ProductCount.jsx
import React, { useEffect, useState } from 'react';

const ProductCount = () => {
  const [count, setCount] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/products/count')
      .then((res) => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then((data) => setCount(data.count))
      .catch((err) => setError('Failed to load count'));
  }, []);

  if (error) return <span style={{ color: 'red' }}>{error}</span>;
  if (count === null) return <span>Loading...</span>;

  return (
    <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#007bff' }}>
      {count}
    </span>
  );
};

export default ProductCount;
