# learnlua.dobriaci.com

Lernseite „Programmieren lernen mit ComputerCraft“ (Lua in Minecraft), aufbereitet aus dem Lernheft.
Statische Seite ohne Build-Schritt: `index.html`, `style.css`, `app.js`.

## Lokal ansehen
```bash
python3 -m http.server 8000
```

## Veröffentlichung (GitHub Pages)
1. Repo Settings → Pages → Source: **GitHub Actions**
2. Custom domain: `learnlua.dobriaci.com` (steht auch in `CNAME`), „Enforce HTTPS“ aktivieren
3. DNS bei dobriaci.com: `CNAME  learnlua  →  <github-user>.github.io`
