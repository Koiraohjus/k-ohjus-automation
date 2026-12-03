import express from 'express';
import cors from 'cors';
import pool from './db/pool.js';
import contactRouter from './routes/contactRoutes.js';
const app = express();
app.use(cors());
app.use(express.json());
//Use this endpoint for contact router
app.use('/api/contact', contactRouter);
console.log(process.env.EMAIL_USER)
console.log(process.env.EMAIL_PASS?.length)
app.get('/api/health', async (_req, res) => {
    const result = await pool.query('SELECT NOW()');
    res.json({ status: 'ok',
        service: 'k-ohjus automation',
        time: result.rows[0]
    });
});
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
