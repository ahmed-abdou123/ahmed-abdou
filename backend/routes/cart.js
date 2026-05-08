const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const User = require('../models/User');

router.get('/', async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('cart.product');
    res.json(user.cart.map((item) => ({
      product: item.product,
      quantity: item.quantity
    })));
  } catch (error) {
    res.status(500).json({ message: 'Unable to load cart', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const user = await User.findById(req.user._id);
    const existingItem = user.cart.find((item) => item.product.toString() === productId);
    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      user.cart.push({ product: productId, quantity: Number(quantity) });
    }

    await user.save();
    res.status(201).json({ message: 'Product added to cart' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to add to cart', error: error.message });
  }
});

router.put('/:productId', async (req, res) => {
  try {
    const { quantity } = req.body;
    const productId = req.params.productId;
    const user = await User.findById(req.user._id);
    const item = user.cart.find((cartItem) => cartItem.product.toString() === productId);

    if (!item) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    item.quantity = Number(quantity);
    if (item.quantity < 1) {
      user.cart = user.cart.filter((cartItem) => cartItem.product.toString() !== productId);
    }

    await user.save();
    res.json({ message: 'Cart updated' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to update cart', error: error.message });
  }
});

router.delete('/:productId', async (req, res) => {
  try {
    const productId = req.params.productId;
    const user = await User.findById(req.user._id);
    user.cart = user.cart.filter((cartItem) => cartItem.product.toString() !== productId);
    await user.save();
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to remove item', error: error.message });
  }
});

module.exports = router;
