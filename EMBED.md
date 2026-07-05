# Embedding on capitalcontext.online (WordPress / Elementor)

## Current deployment

Live at **https://scorecard333.netlify.app/**, deployed via Netlify's git-based auto-deploy from
[github.com/jwhitepuerto1/scorecard](https://github.com/jwhitepuerto1/scorecard) (branch `main`).
Every `git push` to `main` triggers a fresh build and redeploy — no manual upload needed.

Environment variables (`VITE_MAUTIC_URL`, `VITE_MAUTIC_FORM_ID`) are set in the Netlify project
under **Site settings → Environment variables**. Since Vite bakes these into the bundle at build
time, changing them requires a **"Clear cache and deploy site"** to take effect, not just a
redeploy.

If you add a custom domain (e.g. `scorecard.capitalcontext.online`) under **Domain management** in
Netlify, use that URL below instead of the `.netlify.app` one.

## Option A — iframe embed (recommended)

Add an Elementor **HTML widget** (or a WordPress block) with:

```html
<iframe
  src="https://scorecard333.netlify.app/"
  width="100%"
  height="900px"
  frameborder="0"
  style="border:none; min-height:900px;"
></iframe>
```

Because the results screen height varies with score content, consider adding a small
`postMessage`-based auto-resize script if the fixed height causes scroll-in-scroll on longer
results pages. Not included by default per spec (no backend, no extra dependencies).

## Option B — Self-hosted on capitalcontext.online instead of Netlify

If you'd rather serve it from the same host as the main site instead of Netlify:

1. Build the app: `npm run build`
2. Upload the contents of `/dist` to a subpath on the server, e.g. `/scorecard-app/`
3. Use that path as the iframe `src` instead

## Option C — Direct embed in an Elementor HTML widget (not recommended)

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
