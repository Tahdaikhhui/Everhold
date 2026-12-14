import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = Number(process.env.PORT || 8080);
const activationStates = [
  'draft','concern_reported','notifying_user','waiting_period','evidence_review',
  'guardian_approval','stage_1_released','stage_2_released','stage_3_released',
  'stage_4_released','cancelled_false_alarm','closed_completed','closed_rejected','expired'
];
const mime = {
  '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8',
  '.md':'text/markdown; charset=utf-8','.svg':'image/svg+xml',
  '.webmanifest':'application/manifest+json','.txt':'text/plain; charset=utf-8'
};
const securityHeaders = {
  'x-content-type-options':'nosniff',
  'referrer-policy':'no-referrer',
  'x-frame-options':'DENY',
  'permissions-policy':'camera=(), microphone=(), geolocation=()'
};

function sendJson(res, status, body) {
  res.writeHead(status, {
    ...securityHeaders,
    'content-type':'application/json; charset=utf-8',
    'cache-control':'no-store'
  });
  res.end(JSON.stringify(body));
}

const server = createServer(async (req, res) => {
  let url;
  try {
    url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  } catch {
    return sendJson(res, 400, {ok:false,error:'Bad request'});
  }

  if (url.pathname === '/api/health') {
    return sendJson(res, 200, {
      ok:true,service:'everhold-reference-api',protocol:'continuum',version:'0.8.0',
      localVaultCandidate:true,accounts:false,notifications:false
    });
  }
  if (url.pathname === '/api/protocol') {
    return sendJson(res, 200, {
      protocol:'continuum',version:'0.2.0',schemaVersion:2,activationStates,stagedDisclosure:true
    });
  }
  if (url.pathname.startsWith('/api/')) {
    return sendJson(res, 404, {
      ok:false,
      error:'Not found. Production APIs require authentication, authorization, encryption, and audit.'
    });
  }
  if (!['GET','HEAD'].includes(req.method)) {
    return sendJson(res, 405, {ok:false,error:'Method not allowed'});
  }

  let requested;
  try {
    requested = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
  } catch {
    return sendJson(res, 400, {ok:false,error:'Bad path'});
  }
  // Public assets only: deny dotfiles, server source, tests and environment files.
  const publicFile=/^(?:index\.html|manifest\.webmanifest|service-worker\.js|assets\/(?:css|js|img)\/[A-Za-z0-9._-]+|docs\/(?:overview|roadmap|continuum-protocol)\.html)$/;
  if(!publicFile.test(requested))return sendJson(res,404,{ok:false,error:'Not found'});
  const safePath = resolve(join(root, normalize(requested)));
  if (safePath !== root && !safePath.startsWith(root + sep)) {
    return sendJson(res, 403, {ok:false,error:'Forbidden'});
  }

  try {
    const info = await stat(safePath);
    if (!info.isFile()) throw new Error('Not a file');
    const data = await readFile(safePath);
    res.writeHead(200, {
      ...securityHeaders,
      'content-type':mime[extname(safePath)] || 'application/octet-stream',
      'cache-control':extname(safePath) === '.html' ? 'no-cache' : 'public, max-age=3600'
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(404, {...securityHeaders,'content-type':'text/plain; charset=utf-8'});
    res.end('Not found');
  }
});

server.listen(port, () => {
  console.log(`Everhold reference server listening on http://localhost:${port}`);
});
