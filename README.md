# Solis Noir — Celestial Observatory

Planetary hours, solar ephemeris, eclipse-style astrolabe, retrograde monitor, NWS sky visibility, and a local Hermetic field journal.

## Deploy (GitHub Pages)

Publish these files at the site root (same folder as the live URL):

- `index.html`
- `manifest.json`
- `sw.js`

The service worker and manifest must sit next to `index.html` so `/SolisNoir/manifest.json` and `/SolisNoir/sw.js` resolve.

## Local preview

Any static server from this directory works, e.g.:

```bash
npx serve .
```

Service worker registration only runs on `https:` or `localhost`.

## Notes

- Journal data stays in the browser (`localStorage`).
- Planetary hours are classical unequal hours from local sunrise/sunset.
- Retrogrades use approximate mean Keplerian elements — not a high-precision ephemeris.
- Sky visibility uses `api.weather.gov` (US coverage) with offline cache fallback.
