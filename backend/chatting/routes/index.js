import express from 'express';

const router = express.Router();

// API routes will be added here
router.get('/test', (req, res) => {
  res.json({ message: 'API is working!' });
});

export default router; 