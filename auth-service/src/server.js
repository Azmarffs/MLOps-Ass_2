const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const jwt = require('jsonwebtoken');
const redis = require('redis');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Redis client for token blacklisting
const redisClient = redis.createClient({
  url: `redis://${process.env.REDIS_HOST || 'redis-service'}:${process.env.REDIS_PORT || 6379}`
});

redisClient.on('error', (err) => {
  console.error('Redis Client Error:', err);
});

redisClient.on('connect', () => {
  console.log('Connected to Redis');
});

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

// Generate JWT token
app.post('/api/auth/generate', async (req, res) => {
  try {
    const { userId, userData } = req.body;
    
    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    const token = jwt.sign(
      { userId, userData },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({
      token,
      expiresIn: JWT_EXPIRES_IN
    });
  } catch (error) {
    console.error('Token generation error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Verify JWT token
app.post('/api/auth/verify', async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token) {
      return res.status(400).json({ message: 'Token is required' });
    }

    // Check if token is blacklisted
    const isBlacklisted = await redisClient.get(`blacklist:${token}`);
    if (isBlacklisted) {
      return res.status(401).json({ message: 'Token has been revoked' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    
    res.json({
      valid: true,
      user: decoded
    });
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Revoke JWT token (logout)
app.post('/api/auth/revoke', async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token) {
      return res.status(400).json({ message: 'Token is required' });
    }

    // Decode token to get expiration time
    const decoded = jwt.decode(token);
    const expirationTime = decoded.exp * 1000; // Convert to milliseconds
    const currentTime = Date.now();
    const ttl = Math.floor((expirationTime - currentTime) / 1000);

    if (ttl > 0) {
      // Add token to blacklist with TTL
      await redisClient.setex(`blacklist:${token}`, ttl, 'revoked');
    }

    res.json({ message: 'Token revoked successfully' });
  } catch (error) {
    console.error('Token revocation error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Refresh JWT token
app.post('/api/auth/refresh', async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token) {
      return res.status(400).json({ message: 'Token is required' });
    }

    // Verify current token
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Generate new token
    const newToken = jwt.sign(
      { userId: decoded.userId, userData: decoded.userData },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    // Blacklist old token
    const expirationTime = decoded.exp * 1000;
    const currentTime = Date.now();
    const ttl = Math.floor((expirationTime - currentTime) / 1000);
    
    if (ttl > 0) {
      await redisClient.setex(`blacklist:${token}`, ttl, 'revoked');
    }

    res.json({
      token: newToken,
      expiresIn: JWT_EXPIRES_IN
    });
  } catch (error) {
    console.error('Token refresh error:', error);
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'auth-service'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start server
const startServer = async () => {
  try {
    await redisClient.connect();
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Auth service running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
