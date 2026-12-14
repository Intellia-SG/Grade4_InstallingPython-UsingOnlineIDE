import { VOICE_ID, MODEL_ID, VOICE_SETTINGS } from '../src/utils/voiceConfig.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { text, style = 'statement' } = req.body || {};
  if (typeof text !== 'string' || !text.trim() || text.length > 600) {
    return res.status(400).json({ error: 'Bad request' });
  }

  const apiKey = process.env.ELEVENLABS_API_KEY || process.env.VITE_ELEVENLABS_API_KEY;
  const voiceId = process.env.VITE_ELEVENLABS_VOICE_ID || VOICE_ID;
  if (!apiKey) {
    return res.status(503).json({ error: 'ELEVENLABS_API_KEY not configured' });
  }

  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text: text.trim(),
        model_id: MODEL_ID,
        voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
      }),
    });

    if (!r.ok) return res.status(502).end();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(Buffer.from(await r.arrayBuffer()));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
