const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session'); // ✅ Add this
require('dotenv').config();

const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes'); // ✅ If you have one

const app = express();

app.use(cors({
  origin: 'http://localhost:3000', // adjust to your React frontend origin
  credentials: true               // ✅ required for session cookies
}));

app.use(express.json());

// ✅ Session middleware - place BEFORE routes
app.use(session({
  secret: process.env.SESSION_SECRET || 'yourSecretKey',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,        // true if HTTPS
    httpOnly: true,
    maxAge: 1000 * 60 * 60 // 1 hour
  }
}));

// ✅ Add routes AFTER session middleware
app.use('/api/products', productRoutes);
app.use('/', authRoutes); // For login, logout, session check

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('MongoDB connected');
  app.listen(5000, () => console.log('Server running on http://localhost:5000'));
})
.catch(err => console.error(err));
