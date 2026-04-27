require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const errorHandler = require('./src/middleware/Errorhandler');

const userRoutes = require('./src/routes/Userroutes');
const attendanceRoutes = require('./src/routes/AttendanceRoutes');

const app = express();

// ── Middleware ───────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Connect Database ─────────────────────────────────────
connectDB();

// ── Routes ───────────────────────────────────────────────
app.use('/api/users', userRoutes);
app.use('/api/attendance', attendanceRoutes);

// ── Health Check ─────────────────────────────────────────
app.get('/health', (req, res) => {
    res.json({ status: '✅ Server is running!' });
});

// ── Global Error Handler ─────────────────────────────────
app.use(errorHandler);

module.exports = app;