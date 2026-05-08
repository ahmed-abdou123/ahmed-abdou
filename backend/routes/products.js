const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const sampleProducts = require('../data/products');

router.get('/', async (req, res) => {
  try {
    const count = await Product.estimatedDocumentCount();
    if (count === 0) {
      await Product.insertMany(sampleProducts);
    }

    const search = req.query.search || '';
    const query = {};
    if (search) {
      query.$or = [
        { name: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { category: new RegExp(search, 'i') }
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 }).limit(50);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Unable to load products', error: error.message });
  }
});

module.exports = router;
