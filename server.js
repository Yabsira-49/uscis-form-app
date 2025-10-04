const express = require('express');
const dotenv = require('dotenv');
const pool = require('./backend/config/db');

dotenv.config();
console.log('DB Config:', {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/api/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM forms');
        res.json(result.rows);
    } catch (err) {
        console.error(err.stack);
        res.status(500).json({ error: 'Database connection failed' });
    }
});

app.get('/', (req, res) => {
    res.send('Hello, USCIS Form App!');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});