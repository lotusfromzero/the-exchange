# Security policy

Keeping everyone's information safe is a core design goal of the exchange.
No app can honestly promise to be "hacker-proof", so we build in layers and
collect as little as possible.

## This tester build

- **No server, no accounts, no database.** There is nothing central to breach.
- **No data collection.** No analytics, trackers, ads, or third-party requests.
  A strict Content-Security-Policy (`connect-src 'none'`, `default-src 'self'`)
  blocks the page from talking to the network at all.
- **Local-only storage.** Profiles, posts, and pitches live in your browser's
  `localStorage` and can be erased in-app (Profile → Erase my local data).
- **XSS-safe rendering.** All text is inserted with `textContent`, never
  `innerHTML`, so typed markup displays as text instead of executing.
- **No secrets in this repo.** No API keys, tokens, passwords, or user data —
  and `.gitignore` helps keep it that way.

## Reporting a vulnerability

Please **do not** open a public issue with exploit details or anyone's private
information. Instead, use GitHub's private vulnerability reporting if enabled
on this repo (Security tab → Report a vulnerability), or contact the repo owner
privately. Include steps to reproduce and the affected page/browser.

## For the future real app

Before real users and real data, the plan includes: server-side authorization on
every action (nobody can edit or pitch as someone else), hashed passwords via a
reputable auth provider, private-by-default contact details, input validation,
safe image handling, rate limiting and abuse controls, report/block with
moderation, encrypted transport (HTTPS everywhere), and a published privacy
policy. Security reviews gate each launch step.
