# Smart Campus Dashboard (Lab Experiment 4)

Modern CSS: theming, motion and dark mode. Plain HTML, CSS and JavaScript, with no build step.

## Run
Open `index.html` in any modern browser.

## Structure
```
index.html
css/styles.css   tokens, theme, layout, components, :has(), @container, motion, a11y
js/script.js     theme toggle + unread counter
```

## Features
- **Design tokens** in `:root`: `--primary-color`, `--bg-color`, `--card-bg`, `--text-color`, `--border-color`, plus spacing, radius and shadow scales.
- **Light/dark mode**: `:root[data-theme="dark"]` overrides tokens only (no duplicated rules). The choice is saved in `localStorage`, falls back to `prefers-color-scheme`, and is applied before first paint to prevent a flash.
- **`:has()`**: cards with a live badge get an accent edge; items highlight when their RSVP/Join/Read checkbox is ticked; unread notices show an accent bar; a card lifts when a control inside has keyboard focus.
- **Container queries**: `.card-wrap` is the container. Under 340px items stack and buttons go full width; over 480px padding grows and services show in four columns.
- **Motion**: staggered card entrance (`opacity` + `transform`), hover lift on cards, smooth colour transitions on theme change.
- **Accessibility**: skip link, visible focus rings, `aria-pressed` and `aria-label` on the toggle, labelled checkboxes, `prefers-reduced-motion` support.

## Performance note
- Animations and hover effects only use `transform` and `opacity` (plus box-shadow on hover), which the browser can handle on the compositor without triggering layout.
- Theme switching changes CSS variables on one element. Transitions are limited to colour properties on a small set of selectors instead of `* { transition: all }`.
- A tiny inline script sets the theme before first paint, avoiding a flash and a re-render.
- No images, web fonts, frameworks or external requests: system font stack and inline SVG icons keep the page under ~15 KB.
- `container-type: inline-size` on four wrappers only, so containment cost is negligible.
- Entrance animation runs once; `prefers-reduced-motion` removes it, along with hover lifts.

## Submitting the GitHub Pull Request
```bash
git init
git checkout -b feature/smart-campus-dashboard
git add .
git commit -m "Add Smart Campus Dashboard with theming, :has() and container queries"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin feature/smart-campus-dashboard
```
Then open the repo on GitHub, click **Compare & pull request**, add a short description (copy the Features and Performance sections above) and submit.
