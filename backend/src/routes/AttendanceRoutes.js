const express = require('express');
const router = express.Router();
const { scanFingerprint, getAllLogs, getStats } = require('../controllers/Attendancecontroller');

router.post('/scan', scanFingerprint);
router.get('/', getAllLogs);
router.get('/stats', getStats);

module.exports = router;