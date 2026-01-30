# Vibecoding — Landing Page (beta)

This is a simple static landing page for the Vibecoding beta. It uses the Tailwind CDN and a small `scripts.js` for theme toggling and smooth scrolling.

Files added:
- `index.html` — main landing page (open in browser)
- `scripts.js` — theme toggle (dark/light) and smooth scroll

How to preview locally (Windows):
1. Open the folder in Explorer and double-click `index.html`, or
2. From PowerShell, run:

```powershell
# from the project folder
start .\index.html
```

Notes and next steps:
- I added a keyboard-accessible theme toggle that persists to `localStorage` and respects system preference.
- The dock navigation and top nav link to anchors (`#features`, `#community`, `#about`).
- If you want, I can:
  - Add real assets instead of placeholders.
  - Extract inline styles into a small CSS file.
  - Add CI checks or a tiny dev server (live reload).
