const express = require('express');
const crypto = require('crypto');
const User = require('../models/User');

const router = express.Router();

// In-memory fallback users if MongoDB is not connected
const memoryUsers = [];

const isDbReady = () => User.db && User.db.readyState === 1;

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = hashPassword(password);

    if (isDbReady()) {
      const existing = await User.findOne({ email: normalizedEmail });
      if (existing) {
        return res.status(400).json({ error: 'Email is already registered.' });
      }
      const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        passwordHash
      });
      return res.status(201).json({
        id: user._id,
        name: user.name,
        email: user.email
      });
    }

    if (memoryUsers.some((u) => u.email === normalizedEmail)) {
      return res.status(400).json({ error: 'Email is already registered.' });
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      passwordHash
    };
    memoryUsers.push(newUser);
    return res.status(201).json({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = hashPassword(password);

    if (isDbReady()) {
      const user = await User.findOne({ email: normalizedEmail });
      if (!user || user.passwordHash !== passwordHash) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }
      return res.json({
        id: user._id,
        name: user.name,
        email: user.email
      });
    }

    const user = memoryUsers.find((u) => u.email === normalizedEmail);
    if (!user || user.passwordHash !== passwordHash) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    return res.json({
      id: user.id,
      name: user.name,
      email: user.email
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
