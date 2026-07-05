# Embedding on capitalcontext.online (WordPress / Elementor)

## Option A — iframe embed (recommended)

1. Build the app: `npm run build`
2. Upload the contents of `/dist` to a subpath on the server, e.g. `/scorecard-app/`
3. Add an Elementor **HTML widget** (or a WordPress block) with:

```html
<iframe
  src="https://capitalcontext.online/scorecard-app/"
  width="100%"
  height="900px"
  frameborder="0"
  style="border:none; min-height:900px;"
></iframe>
```

Because the results screen height varies with score content, consider adding a small
`postMessage`-based auto-resize script if the fixed height causes scroll-in-scroll on longer
results pages. Not included by default per spec (no backend, no extra dependencies).

## Option B — Direct embed in an Elementor HTML widget

Paste the built `dist/index.html` content directly into an Elementor HTML widget. This requires:

- Inlining or separately uploading the hashed CSS/JS files Vite outputs to `/dist/assets/`
- Adjusting `<script type="module" src="...">` paths to be absolute if the widget is served from
  a different path than the build output

The iframe approach (Option A) avoids all of this and is the supported path.

## Notes

- The app requires no login and makes no server calls other than the Mautic form POST.
- UTM parameters on the parent page are **not** automatically forwarded into an iframe — if
  campaign attribution matters, append UTM params to the iframe `src` URL itself
  (e.g. `?utm_source=...`), since the app reads UTM params from its own `window.location.search`.
