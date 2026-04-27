const User = require('../models/User');

// ── Register new user ────────────────────────────────────
const registerUser = async (req, res) => {
  const { name, email, esp32_id, fingerprint_id } = req.body;

  if (!name || !email || !esp32_id || fingerprint_id === undefined) {
    return res.status(400).json({ message: '❌ All fields are required!' });
  }

  try {
    const existing = await User.findOne({ esp32_id, fingerprint_id });
    if (existing) {
      return res.status(409).json({ 
        message: '❌ This ESP32 + Fingerprint ID already registered!' 
      });
    }

    const user = new User({ name, email, esp32_id, fingerprint_id });
    await user.save();

    res.status(201).json({ message: '✅ User registered successfully!', user });
  } catch (err) {
    res.status(500).json({ message: '❌ Server error!', error: err.message });
  }
};

// ── Get all users ────────────────────────────────────────
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ registered_at: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: '❌ Server error!' });
  }
};

// ── Delete user ──────────────────────────────────────────
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: '✅ User deleted successfully!' });
  } catch (err) {
    res.status(500).json({ message: '❌ Server error!' });
  }
};

module.exports = { registerUser, getAllUsers, deleteUser };