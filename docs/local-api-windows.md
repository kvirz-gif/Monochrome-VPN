# Local API (Windows)

This is a development-only local API. It serves the public server directory and a health endpoint. It does not connect to a VPN or claim remote servers are online.

## Requirements
- Node.js 20 or newer
- The repository files, including `servers.json`

## Run on Windows
Open PowerShell in the repository folder:

```powershell
node .\server.js
```

Then open:
- http://127.0.0.1:8787/health
- http://127.0.0.1:8787/api/v1/servers

Stop with Ctrl+C.

## Notes
- Binds only to 127.0.0.1; it is not exposed to the public internet.
- No credentials or private keys are used.
- Server entries remain unconfigured until real infrastructure and a verified health-check service exist.
- Do not change status to online manually; online must come from an actual server-side health check.
