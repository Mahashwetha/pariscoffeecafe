export default async function handler(req, res) {
  const BIN_ID   = process.env.JSONBIN_BIN_ID;
  const KEY      = process.env.JSONBIN_KEY;
  const BASE     = `https://api.jsonbin.io/v3/b/${BIN_ID}`;
  const heads    = { 'Content-Type': 'application/json', 'X-Access-Key': KEY };
  const readOnly = req.query?.readonly === '1';

  res.setHeader('Cache-Control', 'no-store');

  if (!BIN_ID || !KEY) {
    return res.status(503).json({ error: 'Counter storage is not configured' });
  }

  try {
    // Stop on any failed read, so an outage can never overwrite the saved total.
    const readRes = await fetch(`${BASE}/latest`, { headers: heads });
    if (!readRes.ok) {
      return res.status(502).json({ error: `Counter read failed (${readRes.status})` });
    }
    const visits = (await readRes.json())?.record?.visits;
    if (!Number.isFinite(visits)) {
      return res.status(502).json({ error: 'Counter bin has no numeric "visits" value' });
    }

    if (readOnly) {
      return res.status(200).json({ visits });
    }

    const newCount = visits + 1;
    const writeRes = await fetch(BASE, {
      method:  'PUT',
      headers: heads,
      body:    JSON.stringify({ visits: newCount })
    });
    if (!writeRes.ok) {
      return res.status(502).json({ error: `Counter save failed (${writeRes.status})` });
    }

    return res.status(200).json({ visits: newCount });
  } catch (e) {
    return res.status(502).json({ error: 'Counter storage unreachable' });
  }
}
