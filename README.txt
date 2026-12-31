HKIA ISLAND COMPANION — FAMILY / WEB APP EDITION
================================================

This package starts with an empty flower collection.

1. Unzip the folder. Upload index.html, manifest.webmanifest, sw.js and the icons folder together to an HTTPS static website (GitHub Pages is one option).
2. Open the published link from a browser. No account or database is needed for this version. Each separate browser profile/device has its own flower collection and checklists.
3. Import a compatible HKIA JSON backup or add flowers manually. Save a JSON backup regularly; clearing browser data can erase local saves.
4. iPhone/iPad: open the hosted link in Safari, Share > Add to Home Screen, enable Open as Web App if offered, then Add. Android/PC: use the browser's Install App option if available.
5. The service worker caches the app for offline use after a successful online visit. When installing on a new device, visit it online first.
6. Update by replacing the site files at the same URL. When modifying service worker assets, increment the CACHE version string in sw.js. The storage key remains the same to preserve local inventory.

This version stores data locally and does not synchronise between devices or support server logins. For a shared computer, use separate browser profiles. For sync, add a secure backend and per-user authentication later.

Unpublished: no external hosting or networking has been configured by this package. Data is saved locally; no tracking scripts are included. Source references are visible in the app.
