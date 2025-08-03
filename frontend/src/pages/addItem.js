import React, { useState } from 'react';
import axios from 'axios';

const AddItem = () => {
  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    image: '',
    rating: '',
    inStock: true
  });

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products', {
        ...form,
        price: parseFloat(form.price),
        rating: parseFloat(form.rating)
      });
      alert('Product added!');
      setForm({ name: '', price: '', description: '', image: '', rating: '', inStock: true });
    } catch (err) {
      alert('Failed to add product.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
      <input name="price" value={form.price} onChange={handleChange} type="number" placeholder="Price" required />
      <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />
      <input name="rating" value={form.rating} onChange={handleChange} type="number" placeholder="Rating" />
      <label>
        In Stock:
        <input name="inStock" type="checkbox" checked={form.inStock} onChange={handleChange} />
      </label>
      <button type="submit">Add Product</button>
    </form>
  );
};

export default AddItem;
