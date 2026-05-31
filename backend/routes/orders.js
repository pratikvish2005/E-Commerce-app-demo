const express = require('express');
const { protect, admin } = require('../middleware/auth');
const Order = require('../models/Order');
const router = express.Router();

router.post('/', protect, async (req, res) => {
  const { products, totalPrice, shippingAddress } = req.body;
  const order = await Order.create({ user: req.user._id, products, totalPrice, shippingAddress });
  res.status(201).json(order);
});

router.get('/my-orders', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('products.product');
  res.json(orders);
});

router.get('/', protect, admin, async (req, res) => {
  const orders = await Order.find().populate('user');
  res.json(orders);
});

router.put('/:id', protect, admin, async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(order);
});

module.exports = router;
