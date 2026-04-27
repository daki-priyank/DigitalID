const Attendance = require('../models/Attendance');
const User       = require('../models/User');

// ── ESP32 sends scan ─────────────────────────────────────
const scanFingerprint = async (req, res) => {
  const { esp32_id, fingerprint_id, confidence } = req.body;

  if (!esp32_id || fingerprint_id === undefined) {
    return res.status(400).json({ message: '❌ Invalid data!' });
  }

  try {
    const user = await User.findOne({ esp32_id, fingerprint_id });

    if (user) {
      const attendance = new Attendance({
        user          : user._id,
        name          : user.name,
        esp32_id,
        fingerprint_id,
        confidence,
        status        : 'success'
      });
      await attendance.save();

      console.log(`✅ Attendance marked for: ${user.name}`);
      res.json({ message: '✅ Attendance marked!', name: user.name, status: 'success' });

    } else {
      const attendance = new Attendance({
        esp32_id,
        fingerprint_id,
        confidence,
        status: 'failed'
      });
      await attendance.save();

      console.log(`❌ Unknown scan — ESP32: ${esp32_id}`);
      res.json({ message: '❌ User not found!', status: 'failed' });
    }

  } catch (err) {
    res.status(500).json({ message: '❌ Server error!', error: err.message });
  }
};

// ── Get all logs ─────────────────────────────────────────
const getAllLogs = async (req, res) => {
  try {
    const logs = await Attendance.find()
      .sort({ scanned_at: -1 })
      .limit(50);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: '❌ Server error!' });
  }
};

// ── Get stats ────────────────────────────────────────────
const getStats = async (req, res) => {
  try {
    const total   = await Attendance.countDocuments();
    const success = await Attendance.countDocuments({ status: 'success' });
    const failed  = await Attendance.countDocuments({ status: 'failed' });
    res.json({ total, success, failed });
  } catch (err) {
    res.status(500).json({ message: '❌ Server error!' });
  }
};

module.exports = { scanFingerprint, getAllLogs, getStats };