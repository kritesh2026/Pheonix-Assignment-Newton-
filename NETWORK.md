# Network inspection report

> Complete this file after publishing the site to GitHub Pages. The screenshots and DNS output must come from your own live site and computer. Do not submit invented status codes, headers, screenshots or DNS results.

## 1. Live page URL and URL anatomy

Live URL: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

- Scheme: `https` — the browser uses an encrypted HTTPS connection.
- Host: `YOUR-USERNAME.github.io` — the GitHub Pages host.
- Path: `/YOUR-REPOSITORY/` — the published project path.

Replace the example with your actual URL.

## 2. Page request and data request

Open your published URL in Chrome. Press `F12` (or right-click and choose Inspect), open **Network**, select **All**, and reload the page.

Capture a screenshot showing the document/page request and its **Request Method** and **Status Code** in the Headers panel.

- Page request method: fill in what DevTools shows.
- Page request status: fill in what DevTools shows.
- `data.json` request method: fill in what DevTools shows.
- `data.json` request status: fill in what DevTools shows.

Screenshot 1 — page request:
`[Insert your own DevTools screenshot here]`

Screenshot 2 — data.json request:
`[Insert your own DevTools screenshot here]`

## 3. Three response headers

Select the `data.json` request (or the page request) and copy three response headers exactly as shown. Explain them in your own words.

| Response header | Actual value from DevTools | What it means |
|---|---|---|
| `Content-Type` | Add observed value | Describes the media type of the response, such as JSON or HTML. |
| `Cache-Control` | Add observed value | Gives caching instructions to browsers and intermediate caches. |
| `Last-Modified` or `ETag` | Add observed value | Helps a browser/cache determine whether a stored response is still current. |

Header availability and values vary. If one of these is absent, choose another header that is actually present and explain it.

Screenshot 3 — response headers:
`[Insert your own DevTools screenshot here]`

## 4. Second load and caching

Reload the same page a second time while Network is open. Record what DevTools actually reports. A response may show `304 Not Modified`, a memory/disk cache indication, or a normal status such as `200`; the result depends on browser cache and server configuration.

Observed result on second load: **[Write your observation here]**

Screenshot 4 — second load:
`[Insert your own DevTools screenshot here]`

## 5. DNS lookup with nslookup

Open Command Prompt / Terminal and run:

```bash
nslookup YOUR-USERNAME.github.io
```

Paste the actual command output below. DNS answers can change and may include multiple IP addresses.

```text
[Paste your own nslookup output here]
```

## 6. Static or dynamic?

This is a **static website** hosted on GitHub Pages. The server sends fixed HTML, CSS, JavaScript and JSON files; there is no server-side application or database generating a personalized page for each request. JavaScript makes the page interactive in the browser, and the report form stores added records in that browser's `localStorage`. Those client-side features do not make the hosted site server-dynamic.
