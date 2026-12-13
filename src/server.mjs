import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.PORT || 8080);
const activationStates = [
  'draft','concern_reported','notifying_user','waiting_period','evidence_review',
  'guardian_approval','stage_1_released','stage_2_released','stage_3_released',
  'stage_4_released','cancelled_false_alarm','closed_completed','closed_rejected','expired'
];
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.md':'text/markdown; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};

function sendJson(res, status, body) {
  res.writeHead(status, {'content-type':'application/json; charset=utf-8','cache-control':'no-store'});
  res.end(JSON.stringify(body));
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname === '/api/health') {
    return sendJson(res, 200, {ok:true, service:'everhold-reference-api', protocol:'continuum', version:'0.1.0'});
  }
  if (url.pathname === '/api/protocol') {
    return sendJson(res, 200, {protocol:'continuum', version:'0.1.0', activationStates, stagedDisclosure:true});
  }
  if (url.pathname.startsWith('/api/')) {
    return sendJson(res, 404, {ok:false, error:'Not found. Production APIs require authentication, authorization, encryption, and audit.'});
  }
  const requested = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  const safePath = normalize(requested).replace(/^(\.\.[/\\])+/, '');
  try {
    const data = await readFile(join(root, safePath));
    res.writeHead(200, {'content-type': mime[extname(safePath)] || 'application/octet-stream'});
    res.end(data);
  } catch {
    res.writeHead(404, {'content-type':'text/plain; charset=utf-8'});
    res.end('Not found');
  }
});

server.listen(port, () => {
  console.log(`Everhold reference server listening on http://localhost:${port}`);
});
