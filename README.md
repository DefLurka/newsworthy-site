# Still Newsworthy: landing page

Static site for https://newsworthy.lurkalabs.xyz/, served by GitHub Pages from `main` (root).
Plain HTML/CSS/JS, no build step, no external fonts or trackers.

- `index.html`, `style.css`, `app.js`: the page.
- `stats.json`: usage counts. Written by the server (`server/stats.py export` in the server repo)
  and committed here hourly by a timer on the VM. Don't edit by hand.
- `CNAME`: the custom domain for GitHub Pages.

Unofficial fan preservation project; not affiliated with Activision or Sony.
