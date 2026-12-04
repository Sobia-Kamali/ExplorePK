// Local development server. On Vercel, the files in /api are used instead.
require('dotenv').config();
const express = require('express');
const path = require('path');
const { gemini } = require('./api/_lib');

const app = express();
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.get('/api/health', (req, res) => res.json({ ready: Boolean(process.env.GEMINI_API_KEY) }));
app.post('/api/gemini', (req, res) => gemini(req, res));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`ExplorePK running at http://localhost:${PORT}`));
