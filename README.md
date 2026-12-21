# Monochrome VPN

Minimal black-and-white VPN client interface, installable as a Progressive Web App (PWA).

## Current status

This repository contains the **frontend prototype only**. It does not create a VPN tunnel and does not route or encrypt network traffic. The Connect control remains disabled until a real native VPN adapter and trusted backend are implemented. The small animated liquid orb is a visual connection indicator, not proof of protection.

## Run locally

Serve this folder over HTTP (service workers do not work from ordinary `file://` URLs):

```bash
python -m http.server 8080
```

Open http://localhost:8080.

## Install on Windows

1. Deploy the site over HTTPS (GitHub Pages is suitable for this static prototype).
2. Open it in Edge or Chrome.
3. Use the browser's Install app option.

## Real VPN integration still required

A browser PWA cannot create a system-wide VPN tunnel on Windows by itself. A production client needs a signed native Windows companion/service using a supported VPN protocol, a securely operated VPN server, authenticated provisioning, and a local IPC/API bridge. The UI must only display **Connected / Protected** after the native adapter confirms the tunnel and routes are active. Never place private keys or server credentials in frontend files.
