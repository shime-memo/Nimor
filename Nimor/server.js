import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.post('/api/chat', async (req, res) => {
    try {
        const r = await fetch(process.env.AI_URL, {
            method: 'POST',
            headers: {
                'Authorization': Bearer ,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: req.body.message,
                history: req.body.history || []
            })
        });
        const d = await r.json();
        res.json({ reply: d.reply || 'AI Ready' });
    } catch {
        res.json({ reply: 'Server Error' });
    }
});

app.listen(3000, () => console.log('🚀 Nimor ULTRA RUNNING on http://localhost:3000'));
