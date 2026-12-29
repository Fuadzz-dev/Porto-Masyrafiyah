#!/usr/bin/env node
/* ==========================================================================
   server.mjs — server statis tanpa dependensi untuk situs Masyrafiyah
   - Menyajikan file dari public/ pada root URL
   - URL bersih: /kebijakan-privasi, /kebijakan-cookie
   - Stub POST /api/kontak: validasi + balas 200 (TIDAK mengirim email)
   Pakai:  node server.mjs [port]      (default 3000, env PORT)
   ========================================================================== */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(ROOT, 'public');
const PORT = Number(process.argv[2] || process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

const CLEAN_ROUTES = {
  '/kebijakan-privasi': 'kebijakan-privasi.html',
  '/kebijakan-cookie': 'kebijakan-cookie.html',
};

// File di root proyek yang boleh diakses langsung lewat URL (selain public/)
const ROOT_FILES = {
  '/styles.css': 'styles.css',
  '/main.js': 'main.js',
  '/site.js': 'site.js',
  '/index.html': 'index.html',
  '/kebijakan-privasi.html': 'kebijakan-privasi.html',
  '/kebijakan-cookie.html': 'kebijakan-cookie.html',
  '/favicon.svg': 'public/favicon.svg',
};

function safeJoin(base, rel) {
  const target = path.resolve(base, '.' + path.sep + rel.replace(/^\/+/, ''));
  if (target !== base && !target.startsWith(base + path.sep)) return null;
  return target;
}

function sendFile(res, filePath, method, extraHeaders = {}) {
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) return sendText(res, 404, 'Tidak ditemukan', method);
    const ext = path.extname(filePath).toLowerCase();
    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    };
    if (filePath.startsWith(PUBLIC_DIR)) {
      headers['Cache-Control'] = ext === '.woff2' || ext.startsWith('.jp') || ext === '.png' || ext === '.svg'
        ? 'public, max-age=86400' : 'public, max-age=300';
    }
    res.writeHead(200, headers);
    if (method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
}

function sendText(res, status, text, method, extraHeaders = {}) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', ...extraHeaders });
  res.end(method === 'HEAD' ? undefined : text);
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function handleContact(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Metode tidak diizinkan.' });
  }
  let raw = '';
  let size = 0;
  req.on('data', (chunk) => {
    size += chunk.length;
    if (size > 64 * 1024) { req.destroy(); return; }
    raw += chunk;
  });
  req.on('end', () => {
    let data;
    try {
      data = JSON.parse(raw || '{}');
    } catch {
      return sendJson(res, 400, { ok: false, error: 'Format JSON tidak valid.' });
    }
    const errors = [];
    const name = typeof data.name === 'string' ? data.name.trim() : '';
    const email = typeof data.email === 'string' ? data.email.trim() : '';
    const subject = typeof data.subject === 'string' ? data.subject.trim() : '';
    const message = typeof data.message === 'string' ? data.message.trim() : '';
    if (name.length < 2 || name.length > 80) errors.push('name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) errors.push('email');
    if (subject.length < 3 || subject.length > 120) errors.push('subject');
    if (message.length < 10 || message.length > 500) errors.push('message');
    if (data.consent !== true) errors.push('consent');
    if (errors.length) {
      return sendJson(res, 422, { ok: false, error: 'Data belum lengkap atau tidak valid.', fields: errors });
    }
    // Stub: tidak ada email yang dikirim. Ganti dengan layanan nyata di produksi.
    console.log(`[kontak] ${new Date().toISOString()} dari ${email} — ${subject}`);
    return sendJson(res, 200, { ok: true, message: 'Terima kasih! Pesan Anda sudah terkirim.' });
  });
  req.on('error', () => sendJson(res, 400, { ok: false, error: 'Permintaan gagal.' }));
}

const server = http.createServer((req, res) => {
  const method = req.method || 'GET';
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return sendText(res, 400, 'Permintaan tidak valid', method);
  }

  if (pathname === '/api/kontak') return handleContact(req, res);
  if (method !== 'GET' && method !== 'HEAD') {
    return sendText(res, 405, 'Metode tidak diizinkan', method, { Allow: 'GET, HEAD' });
  }

  // Rute bersih
  const clean = CLEAN_ROUTES[pathname] || CLEAN_ROUTES[pathname.replace(/\/$/, '')];
  if (clean) return sendFile(res, path.join(ROOT, clean), method);

  if (pathname === '/' || pathname === '/index.html') {
    return sendFile(res, path.join(ROOT, 'index.html'), method);
  }
  if (ROOT_FILES[pathname]) {
    return sendFile(res, path.join(ROOT, ROOT_FILES[pathname]), method);
  }

  // public/* mendukung akses statis melalui /public/* dan URL lama di root
  if (pathname.startsWith('/public/')) {
    const publicPath = safeJoin(PUBLIC_DIR, pathname.slice('/public/'.length));
    if (publicPath) return sendFile(res, publicPath, method);
  }

  // public/* di root
  const pub = safeJoin(PUBLIC_DIR, pathname);
  if (pub) {
    fs.stat(pub, (err, stat) => {
      if (!err && stat.isDirectory()) {
        const index = path.join(pub, 'index.html');
        return sendFile(res, index, method);
      }
      sendFile(res, pub, method);
    });
    return;
  }
  sendText(res, 404, 'Tidak ditemukan', method);
});

server.listen(PORT, HOST, () => {
  console.log(`Masyrafiyah → http://${HOST}:${PORT}`);
});
