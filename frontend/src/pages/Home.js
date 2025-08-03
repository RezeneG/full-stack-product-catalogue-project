import React from 'react';

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🛒 Welcome to the Product Catalogue</h1>
      <p style={styles.paragraph}>
        This is a full-stack web application where you can:
      </p>
      <ul style={styles.list}>
        <li>✔️ Add new products with pricing, images, and stock status</li>
        <li>✔️ View all available products</li>
        <li>✔️ Edit or delete existing items</li>
        <li>✔️ Leave customer reviews</li>
      </ul>
      <p style={styles.footer}>
        Built using <strong>React</strong>, <strong>Node.js</strong>, <strong>Express</strong>, and <strong>MongoDB</strong>.
      </p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '700px',
    margin: '3rem auto',
    padding: '2rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    textAlign: 'center',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)'
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '1rem'
  },
  paragraph: {
    fontSize: '1.1rem'
  },
  list: {
    textAlign: 'left',
    marginTop: '1rem',
    paddingLeft: '1.5rem',
    fontSize: '1rem'
  },
  footer: {
    marginTop: '2rem',
    color: '#666',
    fontSize: '0.95rem'
  }
};

export default Home;
