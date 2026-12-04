# Red Candle
Desktop client which provides a GUI for getting genre recommendations via [Girandole](https://github.com/bartkl/girandole).

Built with React, TypeScript, Vite, Tailwind CSS, TanStack Query and Zustand. Conventions for contributors (and AI agents) are in [AGENTS.md](AGENTS.md).

## Installation and Setup
1. Install Node.js 22.12 or newer, then run `npm install`.
2. Copy `.env.example` to `.env` and set `VITE_GIRANDOLE_BASE_URL` to the address of the server running [Girandole](https://github.com/bartkl/girandole).
3. Start [Girandole](https://github.com/bartkl/girandole) on your host.
4. Run `npm run dev` to start Red Candle.

Other scripts: `npm run build`, `npm run lint`, `npm run typecheck` and `npm run test`.

## Running with Docker
The Docker image builds the app and serves it with nginx. The Girandole address is read when the container starts, so the same image works with any server.

With Docker Compose, using the address from your `.env`:

```bash
docker compose up -d --build
```

Red Candle then runs at http://localhost:7373, a port chosen not to clash with common media apps such as Plex, Sonarr or qBittorrent. Compose uses `GIRANDOLE_BASE_URL` from the environment or `.env`, and falls back to `VITE_GIRANDOLE_BASE_URL`. Set `RED_CANDLE_PORT` to use another port.

Or with plain Docker:

```bash
docker build -t red-candle .
docker run -d -p 7373:80 -e GIRANDOLE_BASE_URL=http://{ip}:{port} red-candle
```

The address must be reachable from the browser you open Red Candle in, not just from the container. Use the Girandole host's network address rather than `localhost`.

## Using Red Candle to get and write genre recommendations
- Select an album in the list on the left to get a list of genre recommendations.
- Filter the list by album title, or by any album field with `field::term` (for example `genre::jazz`).
- Select one of the recommendations, or enter and select a custom genre.
- The files in your album have now been updated with new genres!

_Work in progress_
