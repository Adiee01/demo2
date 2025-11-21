const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
  items: [{ 
    id: String,
    name: String, 
    qty: Number, 
    price: Number,
    _id: false // Disable auto _id on items subdocuments
  }],
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  total: Number,
  subtotal: Number,
  tax: Number,
  deliveryCharge: { type: Number, default: 40 },
  status: { type: String, default: 'pending', enum: ['pending', 'confirmed', 'preparing', 'on-way', 'delivered', 'cancelled'] },
  deliveryAddress: String,
  city: String,
  pincode: String,
  phone: String,
  instructions: String,
  paymentMethod: { type: String, enum: ['cod', 'card', 'upi'], default: 'cod' },
  deliveryAgent: String,
  eta: Number, // estimated time in minutes
  deliveredAt: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);
