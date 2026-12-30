# 🌦️ Xgo Weather Watch — v1000.0

Learn to read the sky: reading forecasts, clouds, rain radar explained,
storm safety, UV/heat, and your own manual observation log — in the Xgo
spacey 3D style with a left scrolling icon rail and a big transparent 3D
watermark icon behind the title writing. Sound-free (no audio).

**Subscription: A$20/month · Phone-first · Left scrolling icon rail ·
3D pop-out animated icon buttons · Works offline (links need internet)

## Features

- **4-step labelled SVG picture diagram** — ① Check BOM forecast +
  warnings ② Look at sky / clouds ③ Watch radar movement ④ Log what you
  saw, with labelled illustrations and a caption.
- **Realistic icon** — `icon.webp` (256×256, compressed, kept offline in
  package) and embedded in `index.html` as a base64 data URI for the
  large transparent 3D watermark behind the header writing and the
  browser favicon, so the single-file preview shows it.
  **AI-generated illustration — not a weather photo.**
- **Reading forecasts** — chance-of-rain % slider decoder in plain
  English, rain-amount range buttons (0 mm to 20+ mm), min/max,
  “feels like”, wind direction, and a km/h → knots wind converter with
  plain-English strength descriptions.
- **Clouds** — 9 cloud types (cumulus, stratus, stratocumulus,
  altocumulus, altostratus, cirrus, cirrostratus, cumulonimbus,
  nimbostratus) with All/Low/Middle/High/Storm filter buttons and a
  4-question scored cloud quiz.
- **Rain radar explained** — animated canvas radar **simulation**
  (clearly labelled SIMULATION — NOT LIVE) with pause/play, reset,
  dBZ colour-intensity legend buttons, and notes on virga, range
  limits and ghost echoes.
- **Storm safety** — 8-item checklist with progress bar saved in
  localStorage, plus a lightning distance estimator (seconds ÷ 3 ≈ km)
  and the 30-minute rule.
- **UV/Heat** — UV index slider (0–11+) with category and protection
  advice, and a rough heat “feels like” estimator from temperature +
  humidity.
- **Manual observation log** — date/time, place, condition, optional
  temperature and rain, notes; add/sample/delete/clear (two-tap),
  copy-as-text export, and stats (entries, average temp, total rain,
  storms logged). Saved in localStorage only.
- **Official links with link detail panels** — BOM (bom.gov.au),
  BOM Warnings, BOM Rain Radar and BOM UV labelled **OFFICIAL**;
  SunSmart and Queensland SES labelled **THIRD PARTY**. Tapping a card
  opens a new tab *and* shows an in-app panel with the full URL, what
  you'll see, and a Copy link button for previews that block new tabs.
- **Glossary** — 12 searchable weather words. Smaller, clearer
  readable font (15.5px), phone-first, `prefers-reduced-motion`
  respected.

## Honest limits — read this

- **Not live weather.** This app does not fetch any forecast, radar or
  warning. It is educational only.
- For real conditions always check the **Bureau of Meteorology (BOM)**
  — Australia's official weather service — at bom.gov.au, and follow
  local emergency advice. In an emergency call **000**.
- The radar animation is a labelled **simulation**, calculators are
  rough teaching estimates, and safety/UV notes are general education,
  not medical or emergency advice.
- **Not affiliated** with the Bureau of Meteorology, SunSmart or SES.
  Names belong to their owners.
- Privacy: checklist and observation log in localStorage only. No
  account, no tracking, no network calls except links you tap.

## Run it

Open `index.html` in any browser. No build step, no dependencies.

## Test

```sh
node test.js
```

## Files

`index.html` · `icon.webp` · `README.md` · `LICENSE` · `CODEOWNERS` ·
`CONTRIBUTING.md` · `BRANCH-PROTECTION.md` · `CODE_OF_CONDUCT.md` ·
`test.js` · `CHANGELOG.md` (18 top-level entries)

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `PRIVACY.md` · `SECURITY.md` · `SUPPORT.md` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Rules

© 2026 Joel Garland / Xgo — All Rights Reserved. Ask first before coding,
pull request only, at least one approval from moelzy, moelzy merges.
See `CONTRIBUTING.md`.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.

## Support and help

For support or help with this package, contact Xgo through the place you bought or downloaded it from, and say which package and version (v1000.0) you are using and what happened. Never send your password, card details or one-time codes to anyone — Xgo will never ask for them. Payment help and cancellations are handled safely inside Stripe (or PayPal once live) through the checkout link in the app where shown, not by bank transfer, gift card or code. Code changes are ask-first and pull-request only, need moelzy's approval, and only moelzy merges.

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Weather Watch uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Demo / starter limits apply — see package page.
