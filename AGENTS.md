# AGENTS.md

## Cursor Cloud specific instructions

This is a React + Vite + TypeScript single-page application ("Ada's Learning Session" — a voice-based math tutoring app for children). There is no backend; the only external dependency is the Google Gemini API accessed client-side.

### Key commands

See `package.json` scripts:
- **Dev server**: `npm run dev` (Vite on port 3000, host 0.0.0.0)
- **Lint**: `npm run lint` (TypeScript type-check via `tsc --noEmit`)
- **Build**: `npm run build` (Vite production build)
- **No automated test suite** — there is no `test` script configured.

### Environment variables

The app requires `GEMINI_API_KEY` in `.env.local` (see `.env.example`). Vite injects it at build/dev time via `vite.config.ts`. Without a valid key, the UI loads but AI-powered voice feedback will not function. The key is available as a Cursor Cloud secret — write it to `.env.local` before starting the dev server:

```sh
echo "GEMINI_API_KEY=\"$GEMINI_API_KEY\"" > .env.local
```

**Important**: The key is injected at Vite startup via `vite.config.ts` `define`. If you change `.env.local`, you must restart the dev server for the new key to take effect.

### Caveats

- `express` and `better-sqlite3` are listed as dependencies but are unused — no backend code exists.
- The app uses the Web Speech API for voice input; microphone access requires a browser context and will not work in headless/terminal testing.
