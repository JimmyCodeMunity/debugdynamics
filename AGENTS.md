# Base44 Dev Environment

## Project
React + Vite (v8) single-page app. No backend, no database, no external services/secrets required.

## Run
```
docker compose -f docker-compose.base44.yml up -d
```
- Web entry point on host port 3000 (Vite dev server, bind-mounted source, live reload).
- `npm install` runs at container start; deps live in a named `node_modules` volume.

## Verify
- `curl -sf -H "Host: external-preview.example.com" http://localhost:3000/` returns the app HTML.
- Preview loads the React app (title "Debug Dynamics").

## Notes
- `vite.config.js` sets `server.host: true` + `allowedHosts: true` so the preview's external hostname is accepted.
