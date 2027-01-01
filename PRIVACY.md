# Privacy — tester build

Short version: **we collect nothing, because there is nowhere for data to go.**

## What happens to what you type

- Your profile, posts, comments, likes, and pitches are stored only in your
  own browser (`localStorage`, key `the-exchange-tester-v1`).
- Nothing is transmitted, sold, shared, or used for advertising. There are no
  cookies set by this app, no analytics, and no third-party requests
  (enforced by the Content-Security-Policy in `index.html`).
- The 8 businesses in the feed are fictional test profiles, badged as such.
  They cannot see anything you do.

## Your controls

- **Erase everything:** Profile → *Erase my local data*, or clear site data in
  your browser settings.
- **Hide test profiles:** Discover → *Hide test profiles*.

## Please still be careful

- Don't enter passwords, payment details, home addresses, or private contact
  information — here or in GitHub issues. This build doesn't need them.
- GitHub itself may collect standard data when you view this repo or open an
  issue, under GitHub's own privacy policy. Anything you write in an issue is
  visible to people with repo access (public if the repo is public).

## When the real app launches

A full privacy policy will be published before any real accounts exist,
covering what's collected, why, retention, deletion, and your rights.
Private contact details will be private by default, never sold, and only
shared when you choose to share them (for example, accepting a pitch).
