// Shared by Vercel functions and local server.js (underscore = not exposed as a route)
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// Only forward the fields the app really uses. The model name is fixed on the server.
function sanitize(body) {
  const b = body || {};
  const out = {};
  for (const k of ['systemInstruction', 'contents', 'tools', 'toolConfig', 'generationConfig']) {
    if (b[k] !== undefined) out[k] = b[k];
  }
  return out;
}

// Simple per-IP limit (best effort: resets when the serverless instance restarts)
const hits = new Map();
function rateLimited(ip, max = 30, windowMs = 60000) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter(t => now - t < windowMs);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > max;
}

async function gemini(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).send('GEMINI_API_KEY is not set');
  if (req.method !== 'POST') return res.status(405).send('Method not allowed');
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'x').split(',')[0];
  if (rateLimited(ip)) return res.status(429).send('Too many requests. Please wait a minute.');
  const body = sanitize(req.body);
  if (!Array.isArray(body.contents) || !body.contents.length) return res.status(400).send('Invalid request');
  if (JSON.stringify(body).length > 200000) return res.status(413).send('Request too large');
  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body) }
    );
    res.status(r.status).setHeader('Content-Type', 'application/json');
    res.send(await r.text());
  } catch (e) {
    res.status(502).send('Could not reach Gemini');
  }
}

module.exports = { gemini };
