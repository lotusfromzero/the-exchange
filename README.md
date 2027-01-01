# the exchange — tester build

A social network for **business owners**: showcase your business, show the personality
behind it, and network with other businesses for **partnerships and sponsorships**.
Think Instagram/Twitter, but every profile is a business looking to work with other businesses.

This repository is a **standalone static tester build**: plain HTML/CSS/JavaScript,
no build step, no dependencies, no server, no tracking. It runs on GitHub Pages
or by opening `index.html` in a browser.

## Try it (testers)

1. Open the GitHub Pages link for this repo (repo **Settings → Pages → Deploy from
   branch → `main` / root**), or download the repo and open `index.html`.
2. Browse the **Feed** — showcases, partnership asks, sponsorship asks, milestones,
   behind-the-scenes. The 8 businesses are fictional and badged **Test profile**.
3. **Discover**: search and filter by industry and by what owners are looking for.
4. **Profile**: create your business profile (theme color, vibe tags, founder note,
   looking for, bring to the table). Two test businesses will pitch you.
5. **Pitches**: accept/pass inbox pitches, and send pitches from Discover or the Feed.
6. Post, like, and comment. Toggle dark mode with the ◐ button.
7. Give feedback via a GitHub issue — see [TESTING.md](TESTING.md).

## Your data stays yours

- Everything you type is stored **only in your browser** (`localStorage`).
- Nothing is sent to a server. There are no accounts, analytics, or trackers.
- Use **Profile → Erase my local data** to wipe it at any time.
- Still, don't type passwords, payment details, home addresses, or private contact
  info — in this build or in GitHub issues. See [PRIVACY.md](PRIVACY.md) and
  [SECURITY.md](SECURITY.md).

## What's inside

| File | Purpose |
|---|---|
| `index.html` | Page shell, strict Content-Security-Policy, no external assets |
| `styles.css` | Neo-minimal UI, light/dark, mobile-first |
| `app.js` | Feed / Discover / Pitches / Profile, 8 test businesses, localStorage state |
| `TESTING.md` | What to test and how to report feedback |
| `SECURITY.md` | Security model and how to report a vulnerability |
| `PRIVACY.md` | What is (and isn't) collected — nothing leaves the browser |
| `.github/ISSUE_TEMPLATE/` | Tester feedback and bug report forms |

## Security notes for reviewers

- Strict CSP meta tag: `default-src 'self'`, `connect-src 'none'`, no external scripts/fonts/images.
- All text is rendered with `textContent`/`createElement` — never `innerHTML` — so
  typed markup cannot execute (XSS-safe by construction).
- No secrets, API keys, or user data in this repo. Keep it that way (see `.gitignore`).

## Roadmap (beyond this tester build)

See **[ROADMAP.md](ROADMAP.md)** — competitor research (Alignable, LinkedIn,
Instagram/Threads, Nextdoor, BNI-style referral tools) and a prioritized,
$0-budget plan: tester demo → real MVP (accounts, structured asks/offers,
pitch loop, recommendations, referrals/introductions, trust & safety) →
habit features (1-to-1s, standing asks, closed-loop tracking, groups,
collab posts) → trust-friendly monetization. This static build exists to
test the concept and gather feedback first — safely, with zero real data
at risk.

## Changelog

- **2027-01-01** — Thank-you message for testers (dismissible banner + in-app
  "What's new" section) and public [ROADMAP.md](ROADMAP.md) added.
- **2027-01-01** — Tester demo live on GitHub Pages: feed, Discover, pitches,
  personality profiles, 8 fictional test businesses, feedback via Issues.

Thank you to everyone who tested, pitched, and sent feedback — you are
shaping what gets built next. 💛

## License

Not yet licensed for reuse. All rights reserved while the concept is in testing.
