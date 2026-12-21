// Local development API for Monochrome VPN.
// This service reports configured metadata only; it does not create VPN tunnels.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT || 8787);
const registryPath = path.join(__dirname, 'servers.json');

function loadRegistry() {
  const data = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
  return {
    schemaVersion: data.schemaVersion,
    status: 'unconfigured',
    servers: (data.servers || []).map(({id,country,city,region,protocol,status}) => ({
      id, country, city, region, protocol,
      status: status === 'online' ? 'unknown' : status,
      latencyMs: null
    }))
  };
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.writeHead(204).end();
    return;
  }

  if (req.method !== 'GET') {
    res.writeHead(405).end(JSON.stringify({error:'method_not_allowed'}));
    return;
  }

  if (req.url === '/health') {
    res.writeHead(200).end(JSON.stringify({
      ok: true,
      service: 'monochrome-vpn-local-api',
      vpnConfigured: false
    }));
    return;
  }

  if (req.url === '/api/v1/servers') {
    try {
      res.writeHead(200).end(JSON.stringify(loadRegistry()));
    } catch {
      res.writeHead(500).end(JSON.stringify({error:'registry_unavailable'}));
    }
    return;
  }

  res.writeHead(404).end(JSON.stringify({error:'not_found'}));
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('Monochrome local API: http://127.0.0.1:' + PORT);
  console.log('Health: http://127.0.0.1:' + PORT + '/health');
});
