const express = require('express');
const { protect } = require('../middleware/auth');
const Product = require('../models/Product');
const router = express.Router();

// Simple in-memory cart per user for demo (not persistent). In production store in DB.
const userCarts = new Map();

router.get('/', protect, (req, res) => {
  const cart = userCarts.get(req.user.id) || [];
  res.json(cart);
});

router.post('/add', protect, async (req, res) => {
  const { productId, quantity } = req.body;
  const prod = await Product.findById(productId);
  if (!prod) return res.status(404).json({ message: 'Product not found' });
  const cart = userCarts.get(req.user.id) || [];
  const existing = cart.find(i => i.product._id.toString() === productId);
  if (existing) existing.quantity += quantity || 1;
  else cart.push({ product: prod, quantity: quantity || 1 });
  userCarts.set(req.user.id, cart);
  res.json(cart);
});

router.delete('/remove/:productId', protect, (req, res) => {
  const cart = userCarts.get(req.user.id) || [];
  const updated = cart.filter(i => i.product._id.toString() !== req.params.productId);
  userCarts.set(req.user.id, updated);
  res.json(updated);
});

module.exports = router;
