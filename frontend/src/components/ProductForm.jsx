// /src/components/ProductForm.jsx
import React, { useState, useEffect } from 'react';

function ProductForm({ product, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
  });

  useEffect(() => {
    if (product) {
      setForm(product);
    } else {
      setForm({ name: '', description: '', price: '', category: '' });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = product ? 'PUT' : 'POST';
    const url = product ? `/api/products/${product._id}` : '/api/products';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      onSubmit();
      setForm({ name: '', description: '', price: '', category: '' });
    } else {
      const err = await res.json();
      alert(err.error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{product ? 'Edit Product' : 'Add New Product'}</h2>
      <label>Name</label>
      <input name="name" value={form.name} onChange={handleChange} required />

      <label>Description</label>
      <textarea name="description" value={form.description} onChange={handleChange} required />

      <label>Price (£)</label>
      <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} required />

      <label>Category</label>
      <select name="category" value={form.category} onChange={handleChange} required>
        <option value="">Select category</option>
        <option value="audio">Audio</option>
        <option value="kitchen">Kitchen</option>
        <option value="wearables">Wearables</option>
        <option value="smart-home">Smart Home</option>
        <option value="accessories">Accessories</option>
        <option value="health">Health</option>
        <option value="gaming">Gaming</option>
        <option value="camera">Camera</option>
        <option value="vr">VR</option>
      </select>

      <button type="submit">{product ? 'Update' : 'Add'} Product</button>
      {product && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}

export default ProductForm;
