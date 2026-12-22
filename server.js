const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 3000);
const API_URL = process.env.ROUTER_API_URL || 'https://9router.com/api/v1/chat/completions';
const API_KEY = process.env.ROUTER_API_KEY;
const MODEL = process.env.ROUTER_MODEL || 'openai/gpt-4o-mini';
const ROOT = __dirname;

function send(res, status, data, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'no-store' });
  res.end(type === 'application/json' ? JSON.stringify(data) : data);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; if (body.length > 100000) req.destroy(); });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/ai') {
    if (!API_KEY) return send(res, 500, { error: 'ROUTER_API_KEY belum dikonfigurasi di server.' });
    try {
      const input = JSON.parse(await readBody(req));
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${API_KEY}` },
        body: JSON.stringify({ model: MODEL, messages: input.messages || [], temperature: 0.3 })
      });
      const data = await response.json();
      if (!response.ok) return send(res, response.status, { error: data.error?.message || 'AI provider error.' });
      return send(res, 200, { answer: data.choices?.[0]?.message?.content || 'AI tidak memberikan jawaban.' });
    } catch (error) { return send(res, 500, { error: 'Gagal menghubungi AI.' }); }
  }

  let cleanUrl = req.url.split('?')[0];
  let file = cleanUrl === '/' ? '/VennLab.html' : decodeURIComponent(cleanUrl);
  let target = path.join(ROOT, file);

  if (!target.startsWith(ROOT) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    // Fallback to index.html or VennLab.html if SPA route
    target = path.join(ROOT, 'VennLab.html');
  }

  const ext = path.extname(target);
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
  send(res, 200, fs.readFileSync(target), types[ext] || 'application/octet-stream');
});

module.exports = server;
if (require.main === module) {
  server.listen(PORT, () => console.log(`VennLab: http://localhost:${PORT}`));
}
