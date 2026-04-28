require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const http = require('http');
const { Server } = require('socket.io');
const pool = require('./database');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173' }
});

io.on('connection', (socket) => {
    console.log('Client connected to WebSocket:', socket.id);
    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here';

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'ADMIN') return res.sendStatus(403);
    next();
};

// Users
app.post('/api/users/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(`INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id`, 
            [name, email, hashedPassword, 'STUDENT']);
        const newId = result.rows[0].id;
        const token = jwt.sign({ id: newId, name, email, role: 'STUDENT' }, JWT_SECRET);
        res.json({ token, user: { id: newId, name, email, role: 'STUDENT' } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/users/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);
        const user = result.rows[0];
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });
        
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword && password !== user.password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, JWT_SECRET);
        res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// SOS Alerts
app.post('/api/sos', authenticateToken, async (req, res) => {
    const { location, status = 'ACTIVE' } = req.body;
    try {
        const result = await pool.query(`INSERT INTO sos_alerts (user_id, location, status) VALUES ($1, $2, $3) RETURNING id`, 
            [req.user.id, location, status]);
        const alertId = result.rows[0].id;
        
        const alertResult = await pool.query(`SELECT s.*, u.name as user_name, u.email as user_email FROM sos_alerts s LEFT JOIN users u ON s.user_id = u.id WHERE s.id = $1`, [alertId]);
        if (alertResult.rows.length > 0) io.emit('sos_alert', alertResult.rows[0]);

        res.json({ message: 'SOS Alert triggered successfully', alert_id: alertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/sos/:id/status', authenticateToken, requireAdmin, async (req, res) => {
    const { status } = req.body;
    try {
        await pool.query(`UPDATE sos_alerts SET status = $1 WHERE id = $2`, [status, req.params.id]);
        io.emit('sos_status_update', { id: req.params.id, status });
        res.json({ message: 'Status updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/sos', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const result = await pool.query(`SELECT s.*, u.name as user_name, u.email as user_email FROM sos_alerts s LEFT JOIN users u ON s.user_id = u.id ORDER BY s.timestamp DESC`);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Mentors
app.get('/api/mentors', async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM mentors`);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Resources
app.get('/api/resources', async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM resources`);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Mentor Slots
app.get('/api/mentor_slots/:mentor_id', async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM mentor_slots WHERE mentor_id = $1 AND is_booked = false AND date >= to_char(CURRENT_DATE, 'YYYY-MM-DD') ORDER BY date ASC, start_time ASC`, [req.params.mentor_id]);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Appointments
app.post('/api/appointments', authenticateToken, async (req, res) => {
    const { mentor_id, slot_id, date } = req.body;
    
    try {
        if (slot_id) {
            const updateResult = await pool.query(`UPDATE mentor_slots SET is_booked = true WHERE id = $1 AND is_booked = false`, [slot_id]);
            if (updateResult.rowCount === 0) return res.status(409).json({ error: 'Slot is already booked' });
            
            try {
                const insertResult = await pool.query(`INSERT INTO appointments (user_id, mentor_id, slot_id, date) VALUES ($1, $2, $3, $4) RETURNING id`, 
                    [req.user.id, mentor_id, slot_id, date]);
                res.json({ message: 'Appointment scheduled', appointment_id: insertResult.rows[0].id });
            } catch (err) {
                await pool.query(`UPDATE mentor_slots SET is_booked = false WHERE id = $1`, [slot_id]);
                res.status(500).json({ error: err.message });
            }
        } else {
            const insertResult = await pool.query(`INSERT INTO appointments (user_id, mentor_id, date) VALUES ($1, $2, $3) RETURNING id`, 
                [req.user.id, mentor_id, date]);
            res.json({ message: 'Appointment scheduled', appointment_id: insertResult.rows[0].id });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/appointments/:id', authenticateToken, async (req, res) => {
    try {
        const selectResult = await pool.query(`SELECT slot_id FROM appointments WHERE id = $1 AND user_id = $2`, [req.params.id, req.user.id]);
        if (selectResult.rows.length === 0) return res.status(404).json({ error: 'Appointment not found' });
        
        const row = selectResult.rows[0];
        await pool.query(`DELETE FROM appointments WHERE id = $1`, [req.params.id]);
        
        if (row.slot_id) {
            await pool.query(`UPDATE mentor_slots SET is_booked = false WHERE id = $1`, [row.slot_id]);
        }
        res.json({ message: 'Appointment cancelled' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/appointments', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(`SELECT a.*, m.name as mentor_name FROM appointments a JOIN mentors m ON a.mentor_id = m.id WHERE a.user_id = $1 ORDER BY a.date ASC`, [req.user.id]);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Community Posts
app.post('/api/community_posts', authenticateToken, async (req, res) => {
    const { content } = req.body;
    try {
        const result = await pool.query(`INSERT INTO community_posts (user_id, content) VALUES ($1, $2) RETURNING id`, [req.user.id, content]);
        res.json({ message: 'Post created', post_id: result.rows[0].id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/community_posts', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(`SELECT c.*, u.name as user_name FROM community_posts c JOIN users u ON c.user_id = u.id ORDER BY c.timestamp DESC`);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Unhandled Error:', err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
