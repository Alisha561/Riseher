const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/riseher',
});

async function initDb() {
  try {
    // Users
    await pool.query(`CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'STUDENT'
    )`);

    // Mentors
    await pool.query(`CREATE TABLE IF NOT EXISTS mentors (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        expertise VARCHAR(100) NOT NULL
    )`);

    // SOS Alerts
    await pool.query(`CREATE TABLE IF NOT EXISTS sos_alerts (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        location VARCHAR(255) NOT NULL,
        status VARCHAR(20) DEFAULT 'ACTIVE',
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    // Resources
    await pool.query(`CREATE TABLE IF NOT EXISTS resources (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        content TEXT NOT NULL,
        category VARCHAR(100) NOT NULL
    )`);

    // Mentor Slots
    await pool.query(`CREATE TABLE IF NOT EXISTS mentor_slots (
        id SERIAL PRIMARY KEY,
        mentor_id INTEGER REFERENCES mentors(id),
        date VARCHAR(20) NOT NULL,
        start_time VARCHAR(10) NOT NULL,
        end_time VARCHAR(10) NOT NULL,
        is_booked BOOLEAN DEFAULT FALSE
    )`);

    // Appointments
    await pool.query(`CREATE TABLE IF NOT EXISTS appointments (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        mentor_id INTEGER REFERENCES mentors(id),
        slot_id INTEGER REFERENCES mentor_slots(id),
        date VARCHAR(50) NOT NULL,
        status VARCHAR(20) DEFAULT 'Scheduled'
    )`);

    // Community Posts
    await pool.query(`CREATE TABLE IF NOT EXISTS community_posts (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        content TEXT NOT NULL,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    // Check mentors
    const mentorRes = await pool.query('SELECT COUNT(*) FROM mentors');
    if (parseInt(mentorRes.rows[0].count) === 0) {
        await pool.query(`INSERT INTO mentors (name, expertise) VALUES 
            ('Dr. Sarah Jenkins', 'Career Counseling'),
            ('Emily Chen', 'Tech Leadership'),
            ('Amanda Richards', 'Mental Health Support')
        `);
        // Seed slots - formatting date as strings since dashboard expects it
        await pool.query(`INSERT INTO mentor_slots (mentor_id, date, start_time, end_time) VALUES 
            (1, to_char(CURRENT_DATE + INTERVAL '1 day', 'YYYY-MM-DD'), '09:00', '10:00'),
            (1, to_char(CURRENT_DATE + INTERVAL '1 day', 'YYYY-MM-DD'), '10:00', '11:00'),
            (2, to_char(CURRENT_DATE + INTERVAL '2 days', 'YYYY-MM-DD'), '14:00', '15:00'),
            (3, to_char(CURRENT_DATE + INTERVAL '1 day', 'YYYY-MM-DD'), '16:00', '17:00')
        `);
    }

    // Resources
    const resourceRes = await pool.query('SELECT COUNT(*) FROM resources');
    if (parseInt(resourceRes.rows[0].count) === 0) {
        await pool.query(`INSERT INTO resources (title, content, category) VALUES 
            ('Self-Defense Basics', 'Learn basic moves to protect yourself...', 'Safety'),
            ('Resume Writing 101', 'A guide to writing a standout resume...', 'Career'),
            ('Stress Management', 'Techniques for managing daily stress...', 'Health')
        `);
    }

    // Admin user
    const adminRes = await pool.query("SELECT * FROM users WHERE email = 'admin@riseher.com'");
    if (adminRes.rows.length === 0) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await pool.query(`INSERT INTO users (name, email, password, role) VALUES ('Admin', 'admin@riseher.com', $1, 'ADMIN')`, [hashedPassword]);
    } else if (adminRes.rows[0].role !== 'ADMIN') {
        await pool.query(`UPDATE users SET role = 'ADMIN' WHERE email = 'admin@riseher.com'`);
    }
    
    console.log('PostgreSQL schema initialized.');

  } catch (err) {
    console.error('Error initializing DB:', err);
  }
}

initDb();

module.exports = pool;
