// Tiny static file server for local preview. No dependencies.
// Run:  node serve.js
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8782;
const ROOT = __dirname;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'text/javascript; charset=utf-8',
  '.mjs':  'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif':  'image/gif',
  '.ico':  'image/x-icon',
  '.glb':  'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.bin':  'application/octet-stream',
  '.usdz': 'model/vnd.usdz+zip',
  '.woff2':'font/woff2',
  '.woff': 'font/woff',
  '.ttf':  'font/ttf',
  '.otf':  'font/otf',
  '.txt':  'text/plain; charset=utf-8',
  '.md':   'text/markdown; charset=utf-8',
};

http.createServer((req, res) => {
  try {
    let url = decodeURIComponent(req.url.split('?')[0]);
    if (url.endsWith('/')) url += 'index.html';
    if (url === '') url = '/index.html';
    const filePath = path.join(ROOT, url);
    if (!filePath.startsWith(ROOT)) { res.statusCode = 403; return res.end('forbidden'); }
    fs.stat(filePath, (err, stat) => {
      if (err) { res.statusCode = 404; return res.end('not found: ' + url); }
      if (stat.isDirectory()) {
        return fs.stat(path.join(filePath, 'index.html'), (e2) => {
          if (e2) { res.statusCode = 404; return res.end('no index'); }
          stream(path.join(filePath, 'index.html'));
        });
      }
      stream(filePath);
    });
    function stream(p) {
      const ext = path.extname(p).toLowerCase();
      res.setHeader('Content-Type', TYPES[ext] || 'application/octet-stream');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cache-Control', 'no-store');
      fs.createReadStream(p).pipe(res);
    }
  } catch (e) {
    res.statusCode = 500;
    res.end(String(e));
  }
}).listen(PORT, () => {
  console.log('Carbon Chains preview → http://localhost:' + PORT + '/');
  console.log('Serving from:', ROOT);
});
