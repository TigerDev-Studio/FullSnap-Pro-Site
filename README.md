# FullSnap-Pro-Site

Public website for FullSnap Pro, a Chrome extension by SyncCore.

- [Homepage](https://fullsnap.synccore.in/)
- [Privacy policy](https://fullsnap.synccore.in/privacy.html)
- [Support](https://fullsnap.synccore.in/support.html)

Run `python3 -m http.server 8080` from the repository root for a local preview. The pages use relative links and self-hosted assets. No build step or external scripts are required.

Hostinger publishes `main` to https://fullsnap.synccore.in on every push. The old GitHub Pages address (`gh-pages`) only sends visitors to the same page on the new domain: each page has a small script that redirects when it is opened on tigerdev-studio.github.io. To keep that redirect current, fast-forward `gh-pages` with `git push origin main:gh-pages` after a change to `main`. Keep public assets and policy text in sync with the extension. Do not add extension packages, credentials or customer data to this repository.
