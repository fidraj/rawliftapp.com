# rawliftapp.com

The RawLift website: home page, privacy policy, support, and the share page that shared
workouts open on. Plain HTML, CSS and a little JavaScript; no build step, no cookies, no
analytics.

| Path | What |
|---|---|
| `/` | Home page |
| `/privacy/` | Privacy policy (App Store Connect: Privacy Policy URL) |
| `/support/` | Help and support (App Store Connect: Support URL) |
| `/w/#<code>` | Shared workout. The app's share links point here; the workout is in the `#` fragment, decoded in the browser. |
| `/.well-known/apple-app-site-association` | Universal links for `/w/`, so shared links open the app directly |

## Where this lives

This folder is the source; it's kept in the private app repo (`site/`) and published from a
separate **public** repo, because GitHub Pages on a free account needs a public repo. Only these
files are public, never the app's code.

Publish or update:

```sh
# the public repo is fidraj/rawliftapp.com, cloned at ../rawliftapp.com
rsync -a --delete --exclude .git site/ ../rawliftapp.com/
cd ../rawliftapp.com && git add -A && git commit -m "Update site" && git push
```

Pages settings: Deploy from a branch, `main`, `/ (root)`. Custom domain `rawliftapp.com` (the
`CNAME` file sets it), then tick Enforce HTTPS once the certificate is issued.

DNS at Cloudflare (set up 2026-12-08): four `A` records for `rawliftapp.com` to `185.199.108.153`,
`185.199.109.153`, `185.199.110.153`, `185.199.111.153`, four `AAAA` records to
`2606:50c0:8000::153` to `2606:50c0:8003::153`, and a `CNAME` for `www` to `fidraj.github.io`.
All are DNS only (grey cloud): proxied records stop GitHub from issuing the certificate. The MX,
SPF and DKIM records belong to Cloudflare Email Routing; leave them alone.

## Things to fill in at launch

- `assets/site.js`: `APP_ID`, the app's Apple ID from App Store Connect. Until it's set, the
  App Store buttons read "Coming soon to the App Store".
- `.well-known/apple-app-site-association`: replace `TEAMID` with the Team ID from
  developer.apple.com › Membership. Check it's served with
  `curl -sI https://rawliftapp.com/.well-known/apple-app-site-association`.

`npm run site` in the app repo refreshes the generated files (exercise names, icon, fonts,
screenshots).
