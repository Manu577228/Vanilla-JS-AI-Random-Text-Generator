import generate from './api/generate.js';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const assets = new Map([
    ['/', ['index.html', 'text/html']],
    ['/index.html', ['index.html', 'text/html']],
    ['/index.js', ['index.js', 'text/javascript']],
    ['/style.css', ['style.css', 'text/css']]
]);

function json(res, status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(body));
}

const server = createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (req.method === 'GET' && assets.has(path)) {
        const [file, type] = assets.get(path);
        try {
            const data = await readFile(new URL(file, import.meta.url));
            res.writeHead(200, { 'Content-Type': type + '; charset=utf-8' });
            return res.end(data);
        } catch {
            return json(res, 500, { error: 'Unable to load page.' });
        }
    }
    if (path !== '/api/generate') return json(res, 404, { error: 'Not found.' });
    return generate(req, res);
});
const port = Number(process.env.PORT || 3000);
server.listen(port, process.env.HOST || '127.0.0.1', () => console.log('Listening on port ' + port));
