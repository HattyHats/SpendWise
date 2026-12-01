# SpendWise

A zero-friction, grandparent- and kid-friendly personal spending and saving tracker that runs directly in your browser — no sign-in, no build step, and works offline as an installable Chrome App.

## Highlights

- **Single-Screen Dashboard:** Bold **Safe to Spend** and emerald **Total Saved** balances at the top, followed by 3 huge tactile buttons (`− Spent`, `+ Added`, `Save Money`), visual **Savings Jars**, and a chronological **Recent Activity** feed.
- **No Sign-In Needed:** Opens immediately with everything auto-saved in your browser's `localStorage`.
- **Save, Load & Erase Anytime:** Open **Save & Load** to save named snapshots of your present numbers, load any previous save (with automatic safety backups so you can jump back and forth freely), download/load `.json` backup files, erase the current screen, or erase all browser data.
- **Installable Chrome App (PWA):** Includes a custom **SpendWise** logo, `manifest.json`, offline Service Worker (`sw.js`), and an in-app **Install** button for Chrome desktop, Android, iPhone, and iPad.
- **Responsive Everywhere:** Works smoothly across mobile phones, tablets (2-column Savings Jars grid), and desktop screens.
- **Instant Feedback + Undo & CSV Export:** Every action includes an **Undo** toast, exact integer-cent math, light/dark mode, and one-click CSV download.

## Using on GitHub Pages

Upload all files in this folder (`index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js`, `icon.png`, and `icons/`) to your GitHub repository and enable **GitHub Pages → Deploy from a branch (`main` / root)**. No build step or Actions workflow is required.
