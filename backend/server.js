const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const productRoutes = require('./routes/products');
const creditRoutes = require('./routes/credits');
const reportRoutes = require('./routes/reports');
const ocrRoutes = require('./routes/ocr');

const app = express();
const PORT = process.env.PORT || 3000;

// CORS configuration
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);
    
    // In development, allow all origins
    if (process.env.NODE_ENV === 'development') {
      return callback(null, true);
    }
    
    // In production, allow specific origins
    // Add your deployed frontend URLs here after deployment
    const allowedOrigins = [
      process.env.FRONTEND_URL, // From environment variable
      'https://kirana-iq.vercel.app',
      'https://kirana-iq.netlify.app',
      'https://kirana-iq-frontend-production.up.railway.app',
      // Add your production frontend URLs here
    ].filter(Boolean); // Remove undefined values
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Routes
app.use('/api/products', productRoutes);
app.use('/api/credits', creditRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/ocr', ocrRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'KiranaIQ API is running',
    endpoints: {
      health: '/api/health',
      products: '/api/products/:storeId',
      credits: '/api/credits/:storeId',
      reports: '/api/reports/:storeId/daily',
      ocr: '/api/ocr/extract-expiry'
    }
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'KiranaIQ API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🚀 KiranaIQ Backend running on port ${PORT}`);
});

