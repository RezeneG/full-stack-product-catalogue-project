// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlusCircle, FaListAlt, FaTools, FaComments } from 'react-icons/fa';

export default function Home() {
  const [productCount, setProductCount] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProductCount(data.length))
      .catch(() => setProductCount('N/A'));
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📦 Product Dashboard</h1>
      <p style={styles.subheading}>Manage your catalogue, review data, and grow your store.</p>

      <div style={styles.metrics}>
        <div style={styles.metricCard}>
          <h3>Total Products</h3>
          <p style={styles.metricValue}>
            {productCount !== null ? productCount : 'Loading...'}
          </p>
        </div>
      </div>

      <div style={styles.grid}>
        <DashboardCard
          icon={<FaPlusCircle size={40} color="#007bff" />}
          title="Add Product"
          text="Create a new product entry."
          to="/add"
        />
        <DashboardCard
          icon={<FaListAlt size={40} color="#28a745" />}
          title="View Products"
          text="See and manage your products."
          to="/view"
        />
        <DashboardCard
          icon={<FaTools size={40} color="#ffc107" />}
          title="Admin Panel"
          text="Advanced settings & tools."
          to="/admin"
        />
        <DashboardCard
          icon={<FaComments size={40} color="#17a2b8" />}
          title="Customer Reviews"
          text="See what users are saying."
          to="/reviews"
        />
      </div>

      <footer style={styles.footer}>
        🚀 Built with <strong>React</strong>, <strong>Express</strong>, and <strong>MongoDB</strong>
      </footer>
    </div>
  );
}

function DashboardCard({ icon, title, text, to }) {
  return (
    <Link to={to} style={styles.card}>
      <div style={styles.icon}>{icon}</div>
      <h2>{title}</h2>
      <p>{text}</p>
    </Link>
  );
}

const styles = {
  container: {
    maxWidth: '1100px',
    margin: '2rem auto',
    padding: '2rem',
    textAlign: 'center',
  },
  heading: {
    fontSize: '2.8rem',
    marginBottom: '0.5rem',
  },
  subheading: {
    fontSize: '1.2rem',
    marginBottom: '2rem',
    color: '#555',
  },
  metrics: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '2rem',
  },
  metricCard: {
    backgroundColor: '#f8f9fa',
    padding: '1.2rem 2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  metricValue: {
    fontSize: '2rem',
    color: '#007bff',
    fontWeight: 'bold',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    padding: '1.5rem',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    textDecoration: 'none',
    color: '#333',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  icon: {
    marginBottom: '1rem',
  },
  cardHover: {
    transform: 'scale(1.02)',
    boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
  },
  footer: {
    marginTop: '3rem',
    fontSize: '0.9rem',
    color: '#888',
  },
};
