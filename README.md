# Valentina & Clément

A mobile-first wedding page for Valentina and Clément, built with Vite and TypeScript.

## Development

Requires Docker with the Compose plugin. Node.js and npm on the host are not needed.

```sh
docker compose up --build
```

Open <http://localhost:5173>. Source files are mounted for live reload.

### Without Docker

Requires Node.js 22+ on the host.

```sh
npm install
npm run dev
```

## Build

```sh
docker compose run --build --rm app npm run build
```

Vite writes the production files to `dist/` in this project directory.

## Deployment (Raspberry Pi)

The site is a set of static files: build locally (never on the Pi), copy
`dist/` over, and serve it with a systemd unit running Python's built-in
HTTP server. No extra packages needed (OSMC ships Python 3). Replace
`<pi-ip>` and the user (`osmc` is the OSMC default) as needed.

One-time setup on the Pi — create
`/etc/systemd/system/wedding-site.service`:

```ini
[Unit]
Description=Wedding site
After=network.target

[Service]
WorkingDirectory=/var/www/wedding
ExecStart=/usr/bin/python3 -m http.server 8080
Restart=always

[Install]
WantedBy=multi-user.target
```

```sh
sudo mkdir -p /var/www/wedding
sudo systemctl daemon-reload
sudo systemctl enable --now wedding-site
```

Publish and every later redeploy:

```sh
npm run build
scp -r dist osmc@<pi-ip>:/tmp/wedding
ssh osmc@<pi-ip> 'sudo rm -rf /var/www/wedding && sudo mv /tmp/wedding /var/www/wedding'
```

The site is then at `http://<pi-ip>:8080`. The unit survives SSH logouts
and reboots, and restarts automatically if it crashes. `dist/` is
gitignored — always build before deploying.
