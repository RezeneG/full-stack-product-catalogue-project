import React, { useState, useEffect } from 'react';
import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';

function AdminPage() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  };

  const checkSession = async () => {
    try {
      const res = await fetch('/check');
      if (res.ok) {
        setIsLoggedIn(true);
        fetchProducts();
      }
    } catch {
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const res = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginForm),
    });
    if (res.ok) {
      setIsLoggedIn(true);
      fetchProducts();
    } else {
      const err = await res.json();
      setError(err.error || 'Login failed');
    }
  };

  const handleLogout = async () => {
    await fetch('/logout', { method: 'POST' });
    setIsLoggedIn(false);
  };

  const handleFormSubmit = () => {
    setEditingProduct(null);
    fetchProducts();
  };

  if (!isLoggedIn) {
    return (
      <div style={{ maxWidth: 400, margin: '50px auto' }}>
        <h2>Admin Login</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleLogin}>
          <input
            placeholder="Username"
            value={loginForm.username}
            onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
            required
          />
          <input
            placeholder="Password"
            type="password"
            value={loginForm.password}
            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <h1>Admin Product Management</h1>
      <button onClick={handleLogout} style={{ float: 'right' }}>Logout</button>

      <ProductForm
        product={editingProduct}
        onSubmit={handleFormSubmit}
        onCancel={() => setEditingProduct(null)}
      />

      <ProductList products={products} onEdit={setEditingProduct} onUpdate={fetchProducts} />
    </div>
  );
}

export default AdminPage;
