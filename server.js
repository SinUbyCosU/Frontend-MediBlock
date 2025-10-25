require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Import routes
const itemRoutes = require('./routes/items');
const userRoutes = require('./routes/users');
const reportRoutes = require('./routes/reports');

// Routes
app.use('/api/items', itemRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reports', reportRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Medical Blockchain API',
    version: '1.0.0',
    description: 'AI-powered medical records management with Firestore',
    endpoints: {
      items: '/api/items',
      users: '/api/users',
      reports: '/api/reports',
      aiQuery: '/api/reports/ai/query'
    },
    features: [
      'Firestore database integration',
      'Gemini AI medical analysis',
      'Blockchain-style data hashing',
      'Patient medical records management'
    ]
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.url} not found`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
  console.log(`Access the API at http://localhost:${PORT}`);
});

module.exports = app;
