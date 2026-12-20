# WasteWise — Local Waste Data

A single-page website built with HTML5, CSS3 and plain JavaScript (ES6+).

## Run locally

Because the page loads `data.json` with `fetch()`, do not open `index.html` directly using a `file://` URL. Start a local web server in this folder instead.

Python:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository (for example, `local-waste-awareness`).
2. Upload `index.html`, `styles.css`, `app.js`, `data.json`, `sources.md`, `NETWORK.md` and this README.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Open the HTTPS URL shown in Settings → Pages.
7. Test the search, category filter, sorting, favourites and report form on the live URL.
8. Complete `NETWORK.md` using DevTools and `nslookup` on your actual published site.

## Data note

The supplied 15 figures are stored in `data.json`. Their original collection dates and primary source notes were not supplied, so `sources.md` clearly marks what must be completed from your actual field notes before submission.

## Browser storage

Favourites and records added through the form are stored in localStorage on the current browser/device. They are not written back to the hosted `data.json` file and are not shared with other visitors.
