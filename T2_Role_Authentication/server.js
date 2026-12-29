const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const port = Number(process.env.PORT || 4102);
const pub = path.join(__dirname, 'public');

function send(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*'
  });
  res.end(JSON.stringify(data));
}

function body(req) {
  return new Promise((resolve, reject) => {
    let s = '';
    req.on('data', chunk => s += chunk);
    req.on('end', () => {
      try {
        resolve(s ? JSON.parse(s) : {});
      } catch (e) {
        reject(e);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, 'http://localhost');

    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
      return res.end();
    }

    if (u.pathname === '/api/login' && req.method === 'POST') {
      const b = await body(req);

      const users = [
        {
          email: process.env.INTERN_EMAIL || 'intern@gmail.com',
          password: process.env.INTERN_PASSWORD || 'Intern@123',
          role: 'intern',
          name: 'Intern'
        },
        {
          email: process.env.ADMIN_EMAIL || 'admin@gmail.com',
          password: process.env.ADMIN_PASSWORD || 'Admin@123',
          role: 'admin',
          name: 'Administrator'
        }
      ];

      const user = users.find(
        v => v.email === b.email && v.password === b.password
      );

      if (!user) {
        return send(res, 401, {
          error: 'Invalid email or password'
        });
      }

      return send(res, 200, {
        message: 'Login successful',
        role: user.role,
        name: user.name
      });
    }

    if (u.pathname === '/api/logout') {
      return send(res, 200, { message: 'Logged out' });
    }

    if (u.pathname.startsWith('/api/')) {
      return send(res, 404, { error: 'API route not found' });
    }

    const file = u.pathname === '/' ? 'index.html' : u.pathname.slice(1);
    const full = path.join(pub, file);

    if (!full.startsWith(pub)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }

    if (!fs.existsSync(full)) {
      res.writeHead(404);
      return res.end('Not found');
    }

    const ext = path.extname(full);
    const type = ext === '.css'
      ? 'text/css'
      : ext === '.js'
        ? 'text/javascript'
        : 'text/html';

    res.writeHead(200, { 'Content-Type': type });
    res.end(fs.readFileSync(full));

  } catch (e) {
    send(res, 400, { error: e.message });
  }
});

server.listen(port, () => {
  console.log('Server running at http://localhost:' + port);
});