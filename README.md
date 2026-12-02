# Red Candle
Desktop client which provides a GUI for getting genre recommendations via [Girandole](https://github.com/bartkl/girandole).

Built with React, TypeScript, Vite, Tailwind CSS, TanStack Query and Zustand. Conventions for contributors (and AI agents) are in [AGENTS.md](AGENTS.md).

## Installation and Setup
1. Install Node.js 22.12 or newer, then run `npm install`.
2. Copy `.env.example` to `.env` and set `VITE_GIRANDOLE_BASE_URL` to the address of the server running [Girandole](https://github.com/bartkl/girandole).
3. Start [Girandole](https://github.com/bartkl/girandole) on your host.
4. Run `npm run dev` to start Red Candle.

Other scripts: `npm run build`, `npm run lint`, `npm run typecheck` and `npm run test`.

## Using Red Candle to get and write genre recommendations
- Select an album in the list on the left to get a list of genre recommendations.
- Filter the list by album title, or by any album field with `field::term` (for example `genre::jazz`).
- Select one of the recommendations, or enter and select a custom genre.
- The files in your album have now been updated with new genres!

_Work in progress_
