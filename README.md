# Personal site — Claire Reyes

Static site, no build step. Plain HTML/CSS/JS.

## Run locally

Open `index.html` directly in a browser, or serve it:

```
npx serve .
```

## Deploy

Not yet deployed. No custom domain owned — plan is to use a free hosting subdomain for now.

**Netlify (recommended, simplest for drag-and-drop deploy):**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag this `site/` folder onto the page
3. Netlify assigns a free `*.netlify.app` URL immediately
4. To manage it long-term, create a free Netlify account and claim the site

**Alternative: GitHub Pages**
1. Push this `site/` folder's contents to a GitHub repo (e.g. `clairereyes.github.io` for a root user page, or any repo with Pages enabled)
2. Enable GitHub Pages in the repo settings, pointing at the branch/folder
3. Site is live at `https://<username>.github.io/<repo>/`

**Alternative: Vercel**
1. `npx vercel` from inside `site/`, follow the prompts
2. Vercel assigns a free `*.vercel.app` URL

Once a custom domain is bought, point its DNS at whichever host is chosen — no code changes needed.

## Design

Dark-first developer-portfolio aesthetic (light/dark toggle, follows system preference by default): glass-panel cards, mono-label section headers, ambient glow accents, amber signal-light accent color, Space Grotesk + JetBrains Mono. No frameworks, no icon/animation libraries — reveal-on-scroll and the theme toggle are both plain vanilla JS (`theme.js`), fonts load from Google Fonts CDN, everything else is self-contained.

## Known open items

- LinkedIn and GitHub links in the Contact section are placeholders (`#`) — replace with real URLs.
- Headshot (`assets/headshot.jpg`) was extracted from the CV PDF at its native resolution (267×223, cropped square). If a higher-resolution original photo exists, swap it in for better image quality.
- The featured project's dashboard visual (`.mock-window` in `index.html`) is an illustrative CSS mockup, not a real screenshot — swap in an actual product screenshot later if one becomes shareable without exposing client identity.
- Secondary case studies #3–5 ("Compliance Automation Framework", "Reporting Automation", "AI-Assisted Development Pipeline", "Operational Dashboards & Agent Workflows") are generic, capability-level descriptions with no client details — reread before sharing publicly.
