# Monochrome VPN — server API contract

This repository currently contains a UI demo, not a working VPN client or VPN service.

## Server directory

The desktop build includes `servers.json`. It is a safe, non-secret registry of server metadata. Entries are deliberately marked `unconfigured`; null endpoints must never be shown as online or selectable for a real connection.

To configure an API later, set `apiBaseUrl` to an HTTPS API origin. Do not put private keys, WireGuard client configurations, passwords, or access tokens in this file or in the frontend.

## Planned API

- `GET /api/v1/servers` — return public server metadata and observed health.
- `GET /api/v1/servers/{id}/health` — return a recent health result.
- `POST /api/v1/sessions` — authenticated provisioning flow; return a short-lived client configuration only to an authorized client.
- `DELETE /api/v1/sessions/{id}` — revoke a provisioned session.

Example public directory response:

```json
{
  "servers": [
    {
      "id": "us-01",
      "country": "United States",
      "city": "New York",
      "region": "US",
      "status": "offline",
      "protocol": "wireguard",
      "latencyMs": null
    }
  ]
}
```

## Safety and correctness requirements

- A directory entry is not proof of a working tunnel.
- Only report `online` after a recent server-side health check.
- Only report `connected` after the local WireGuard service confirms an active tunnel/handshake.
- Keep private keys on the device or in a protected server-side secret store; never commit them.
- Use HTTPS, authentication, rate limits, and server-side validation.
- The GitHub Pages preview cannot host a VPN backend or create a system VPN tunnel.
- The Windows app will need a privileged, carefully validated integration with the official WireGuard for Windows service before real connect/disconnect controls can be enabled.

Official WireGuard Windows client documentation: https://www.wireguard.com/install/
