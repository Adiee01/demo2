const nodemailer = require('nodemailer');
require('dotenv').config();

/**
 * Nodemailer transporter configuration
 * Uses environment variables for secure SMTP settings
 */

const transporter = nodemailer.createTransport({
  service: process.env.MAIL_SERVICE || 'gmail',
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT || 587,
  secure: process.env.MAIL_SECURE === 'true', 
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD
  }
});

async function sendOrderConfirmation(email, order, user) {
  if (!process.env.MAIL_USER || !process.env.MAIL_PASSWORD) {
    console.warn('Email service not configured. Skipping email send.');
    return false;
  }

  try {
    const itemsList = (order.items || [])
      .map(item => `<tr><td>${item.name}</td><td>x${item.qty}</td><td>₹${(item.price * item.qty).toFixed(2)}</td></tr>`)
      .join('');

    const htmlContent = `
      <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h2 style="color: #ff7a45; margin: 0;">FreshBite</h2>
              <p style="color: #666; margin: 0;">Order Confirmation</p>
            </div>

            <h3 style="color: #0f1419;">Order #${order._id || order.id}</h3>
            <p>Hi ${user.name || 'Customer'},</p>
            <p>Thank you for your order! Your food is being prepared and will be delivered soon.</p>

            <h4 style="color: #0f1419; margin-top: 20px;">Order Details</h4>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <thead>
                <tr style="background: #f5f5f5;">
                  <th style="padding: 10px; text-align: left; border-bottom: 1px solid #ddd;">Item</th>
                  <th style="padding: 10px; text-align: center; border-bottom: 1px solid #ddd;">Qty</th>
                  <th style="padding: 10px; text-align: right; border-bottom: 1px solid #ddd;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsList}
              </tbody>
            </table>

            <div style="background: #f9f9f9; padding: 15px; border-radius: 6px; margin-bottom: 20px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span>Subtotal:</span>
                <span>₹${order.subtotal || order.total}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span>Delivery Charge:</span>
                <span>₹${order.deliveryCharge || 40}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-top: 1px solid #ddd; padding-top: 8px; font-weight: bold;">
                <span>Total:</span>
                <span style="color: #ff7a45;">₹${order.total}</span>
              </div>
            </div>

            <h4 style="color: #0f1419;">Delivery Address</h4>
            <p style="margin: 0; color: #666;">
              ${order.deliveryAddress}<br>
              ${order.city}, ${order.pincode}
            </p>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #999; font-size: 12px;">
              <p>Track your order in real-time at <a href="${process.env.FRONTEND_URL || 'http://localhost:5000'}/delivery.html" style="color: #ff7a45; text-decoration: none;">FreshBite Delivery</a></p>
              <p>© ${new Date().getFullYear()} FreshBite. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const mailOptions = {
      from: process.env.MAIL_FROM || process.env.MAIL_USER,
      to: email,
      subject: `Order Confirmation - FreshBite #${order._id || order.id}`,
      html: htmlContent
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Order confirmation email sent:', info.messageId);
    return true;
  } catch (err) {
    console.error('Failed to send order confirmation email:', err);
    return false;
  }
}

async function sendDeliveryUpdate(email, status, order) {
  if (!process.env.MAIL_USER || !process.env.MAIL_PASSWORD) {
    return false;
  }

  try {
    const statusMessages = {
      'confirmed': 'Your order has been confirmed and is being prepared!',
      'preparing': 'Your food is being prepared by the restaurant.',
      'on-way': 'Your order is on the way! Driver will arrive soon.',
      'delivered': 'Your order has been delivered. Enjoy your meal!'
    };

    const mailOptions = {
      from: process.env.MAIL_FROM || process.env.MAIL_USER,
      to: email,
      subject: `Order Update - FreshBite #${order._id || order.id}`,
      html: `
        <html>
          <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
              <h2 style="color: #ff7a45;">Order Status Update</h2>
              <p>Order #${order._id || order.id}</p>
              <p style="font-size: 16px; color: #0f1419;">
                ${statusMessages[status] || 'Your order status has been updated.'}
              </p>
              <p>
                <a href="${process.env.FRONTEND_URL || 'http://localhost:5000'}/delivery.html" style="color: #ff7a45; text-decoration: none; font-weight: bold;">
                  Track Order →
                </a>
              </p>
            </div>
          </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (err) {
    console.error('Failed to send delivery update email:', err);
    return false;
  }
}

module.exports = {
  transporter,
  sendOrderConfirmation,
  sendDeliveryUpdate
};
