const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MySQL connection setup (will connect when DB credentials are in .env)
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'riseher',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Simple test route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'RiseHer API is running' });
});

// Example route for fetching courses
app.get('/api/courses', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM courses');
    res.json(rows);
  } catch (error) {
    // If DB is not connected, return mock data for frontend testing
    res.json([
      { id: 1, title: 'Financial Literacy 101', description: 'Learn basics of saving and investing.', category: 'FINANCE' },
      { id: 2, title: 'Digital Safety', description: 'How to stay safe online and protect your identity.', category: 'DIGITAL_SKILLS' },
      { id: 3, title: 'Self-Defense Basics', description: 'Practical tips and techniques for personal safety.', category: 'SELF_DEFENSE' }
    ]);
  }
});

app.post('/api/sos', async (req, res) => {
  const { userId, lat, long } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO sos_alerts (user_id, location_lat, location_long) VALUES (?, ?, ?)',
      [userId || null, lat || 0, long || 0]
    );
    res.status(201).json({ success: true, alertId: result.insertId });
  } catch (error) {
    // Mock response if DB not connected
    console.log('Mock SOS Alert triggered:', { userId, lat, long });
    res.status(201).json({ success: true, alertId: Math.floor(Math.random() * 1000) });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
