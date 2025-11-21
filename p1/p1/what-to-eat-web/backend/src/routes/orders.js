const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');
const { sendOrderConfirmation, sendDeliveryUpdate } = require('../config/mailer');

// Create new order
router.post('/', async (req, res) => {
  try {
    // Check authentication
    if (!req.session || !req.session.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const {
      items = [],
      total = 0,
      deliveryAddress,
      city,
      pincode,
      phone,
      instructions,
      paymentMethod
    } = req.body;

    // Validate and clean items - only keep name, qty, price, id
    const cleanedItems = items.map(item => ({
      id: item.id || item._id || `item-${Date.now()}`,
      name: item.name || 'Unknown Item',
      qty: parseInt(item.qty) || 1,
      price: parseFloat(item.price) || 0
    }));

    if (!cleanedItems.length) {
      return res.status(400).json({ error: 'Order must contain items' });
    }

    // Calculate totals
    const subtotal = cleanedItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = Math.round(subtotal * 0.05 * 100) / 100;
    const deliveryCharge = 40;
    const finalTotal = subtotal + tax + deliveryCharge;

    // Create order
    const order = new Order({
      items: cleanedItems,
      user: req.session.user._id,
      total: finalTotal,
      subtotal,
      tax,
      deliveryCharge,
      status: 'pending',
      deliveryAddress,
      city,
      pincode,
      phone,
      instructions,
      paymentMethod,
      createdAt: new Date()
    });

    await order.save();

    // Get user for email
    const user = req.session.user;

    // Send confirmation email
    if (user.email) {
      sendOrderConfirmation(user.email, order, user).catch(err => {
        console.warn('Email send failed, but order was created:', err.message);
      });
    }

    res.json({ ok: true, order, message: 'Order placed successfully!' });
  } catch (err) {
    console.error('Error creating order:', err);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get user's orders
router.get('/', async (req, res) => {
  try {
    if (!req.session || !req.session.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const orders = await Order.find({ user: req.session.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ ok: true, orders });
  } catch (err) {
    console.error('Error fetching orders:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get specific order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check authorization
    if (req.session && req.session.user && String(order.user) !== String(req.session.user._id)) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    res.json({ ok: true, order });
  } catch (err) {
    console.error('Error fetching order:', err);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Update order status (for internal use / admin)
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Send email notification for status update
    const user = await User.findById(order.user);
    if (user && user.email) {
      sendDeliveryUpdate(user.email, status, order).catch(err => {
        console.warn('Email notification failed:', err.message);
      });
    }

    res.json({ ok: true, order });
  } catch (err) {
    console.error('Error updating order:', err);
    res.status(500).json({ error: 'Failed to update order' });
  }
});

module.exports = router;
