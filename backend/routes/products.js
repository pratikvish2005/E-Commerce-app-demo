const express = require('express');
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const q = req.query.q || '';
  const category = req.query.category;
  const filter = { name: { $regex: q, $options: 'i' } };
  if (category) filter.category = category;
  const products = await Product.find(filter);
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
});

router.post('/', protect, admin, async (req, res) => {
  const p = await Product.create(req.body);
  res.status(201).json(p);
});

router.put('/:id', protect, admin, async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(p);
});

router.delete('/:id', protect, admin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
