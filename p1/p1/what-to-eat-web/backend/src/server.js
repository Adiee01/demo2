const express = require('express');
const path = require('path');
const cors = require('cors');
const http = require('http');
const helmet = require('helmet');
const morgan = require('morgan');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const { attachSockets } = require('./sockets');
const db = require('./config/db');
require('dotenv').config();

const app = express();

// Security and standard middleware
app.use(helmet());
// Enable CORS with credentials to allow development servers (e.g. Live Server)
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));
app.use(cookieParser());

// session (demo in-memory). For production use a proper store (Redis, Mongo, etc.)
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret-please-change',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

// Connect DB only when MONGO_URI is provided
if (process.env.MONGO_URI) {
  try {
    db.connect();
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err);
  }
} else {
  console.log('MONGO_URI not set — running in demo mode (no MongoDB connection)');
}

// Static frontend (if mounted from compose)
app.use('/', express.static(__dirname + '/../../frontend/public'));

// Ensure login page is reachable even if static middleware is skipped
app.get('/login.html', (req, res) => {
  res.sendFile(path.join(__dirname, '..', '..', 'frontend', 'public', 'login.html'));
});

// Basic health check
app.get('/health', (req, res) => res.json({ ok: true, uptime: process.uptime() }));

// Routes (wrap with try/catch in each router as needed)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/restaurants', require('./routes/restaurants'));

// Central error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err && err.stack ? err.stack : err);
  res.status(err && err.status ? err.status : 500).json({ ok: false, error: err && err.message ? err.message : 'Internal Server Error' });
});

const server = http.createServer(app);
attachSockets(server);

const PORT = process.env.PORT || 3000;
server.listen(PORT, ()=> console.log(`Backend running on port ${PORT}`));
