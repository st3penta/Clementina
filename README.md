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
