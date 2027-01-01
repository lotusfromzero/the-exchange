# the exchange — Roadmap

> A social network for business owners to showcase their business, show the
> personality behind it, and find partnerships, sponsorships, collabs,
> suppliers, customers, and referrals.
>
> Current stage: public tester demo. Fictional test profiles, no accounts,
> no server, no tracking — everything a tester types stays in their browser.
> Feedback comes in through GitHub Issues.
>
> Budget rule: **$0 until real users prove value.** Every phase below is
> buildable with free tiers and open-source tools. Nothing here sells user
> data, buys engagement, or spams anyone. Copyright © 2027 Lotus From Zero.
> All rights reserved — see LICENSE.

## What we learned from competitors

| Platform | What it does best | What to borrow | What to avoid |
|---|---|---|---|
| **Alignable** | Built only for small-business owners: connections, recommendations (written endorsements on profiles), referrals (pass a business to a connection), introductions (three-way group chat), local groups/alliances, virtual networking events (Smart Connect), second-degree network visibility | Recommendation + referral + introduction as three distinct actions; "core referral network" idea; local/industry groups; structured 1-to-1 meeting events | Paywalling basic connection credits so free users can barely network; email-heavy growth; US/Canada-only |
| **LinkedIn** | Trust layer: verified identity/workplace, recommendations, complete company pages, service requests, analytics | Verification badges with clear meaning; profile-completeness prompts; specific, checkable claims over adjectives; "who viewed / what worked" insights | Corporate stiffness; personality-free profiles; premium upsells on every trust signal |
| **Instagram** | Personality and visual showcase; collab posts (one post, multiple co-authors, shared audience); broadcast channels (opt-in one-to-many updates); insights | Co-authored collab posts between partner businesses; opt-in announcement channel per business; visual-first showcase cards | Algorithmic reach games; follower-count status; ads disguised as organic posts |
| **Threads** | Low-friction text conversation, reply-driven discovery | Fast text posts, reply prompts, quote/repost of asks | Engagement bait; no business structure (no asks, offers, or outcomes) |
| **Nextdoor (business)** | Local trust: verified business pages, neighbor recommendations, "Faves" (follow), service-area search, businesses can't cold-message neighbors | Verified-page concept; recommendation-driven local ranking; anti-cold-DM rule (businesses respond, they don't spam); hide home address option | Address-level data exposure; local-only ceiling for online businesses |
| **BNI / referral groups** | Accountability loop: logged referrals, one-to-ones, "thank you for closed business" (TYFCB), standing asks, category seats, weekly rhythm | Closed-loop referral tracking (sent → contacted → quoted → closed → value); standing "my ask this week"; 1-to-1 scheduling + notes + follow-ups; thank-you-for-closed-business posts | Expensive membership; rigid attendance rules; one-business-per-category lock-in |

**Our wedge:** none of them combine (1) personality-first business profiles,
(2) structured asks/offers (partnership, sponsorship, collab, supplier,
customers), and (3) a closed loop that proves networking turned into business.
That combination is the product. Feed entertainment is not.

## Principles (every phase)

1. **Outcomes over activity.** A pitch accepted, a referral closed, and a
   sponsorship signed matter more than likes. Design and rank for outcomes.
2. **Trust is earned and labeled.** Test/fictional profiles are badged.
   Verification badges say exactly what was verified. No fake reviews, ever.
3. **No cold spam.** Pitches are structured and rate-limited; businesses
   can't mass-DM. One follow-up maximum, then silence is an answer.
4. **Private by default.** Contact details are revealed only after both
   sides accept. Location is general (city/online) unless the owner opts in.
5. **$0 and boring tech.** Static/free-tier hosting, open-source stack,
   no trackers, no data sale. Monetization later must not break 1–4.

## Phase 0 — Tester demo (now)

Already live: feed with typed posts (showcase / partnership ask /
sponsorship ask / milestone / behind the scenes), Discover search + filters,
pitches inbox with accept/pass, personality profile (theme color, vibe tags,
founder note, looking for, brings to the table), 8 badged fictional
businesses, localStorage only, strict CSP, XSS-safe rendering, dark mode.

Next small wins, still $0 and static:

- [x] Thank-you banner for testers (dismissible) + in-app changelog
- [ ] "Copy my profile as text" button so testers can share feedback easily
- [ ] Pitch templates (partnership / sponsorship / collab) with fill-in blanks
- [ ] Profile-strength checklist (photo/logo, founder note, ask, offer)
- [ ] Accessibility pass: focus order, contrast, larger tap targets
- [ ] PWA manifest + install prompt (free, static) so it feels like an app

**Exit criteria:** ≥25 tester feedback issues, ≥10 testers who created a
profile and sent/accepted a pitch, and a clear top-3 requested feature list.

## Phase 1 — Real MVP (first real accounts)

Goal: 50 founding businesses (worldwide, online-first) actually networking.
Free-tier stack only (e.g. static frontend + free-tier auth/database with
row-level security; no card required to start).

Must-have:

- **Accounts & ownership:** email sign-in, server-side authorization on every
  action (nobody edits or pitches as someone else), session security,
  account deletion + data export.
- **Real profiles:** logo/cover upload with type/size validation, website
  link validation, service area (online / city / radius), categories.
- **Structured asks & offers:** every post is typed; asks have an expiry
  date and a "filled" state so stale asks disappear.
- **Pitches with a loop:** send → accept/pass → private thread opens only
  after accept → outcome prompt ("did this turn into business?").
- **Recommendations:** written endorsements from other owners, shown only
  after the recipient accepts; one per pair, editable, reportable.
- **Referrals & introductions:** refer a business to a connection;
  introduce two owners in a three-way thread (Alignable's best idea).
- **Discovery:** search + filters (industry, looking-for, location/online),
  suggested matches with a plain-language "why" (complementary, not
  competing), second-degree visibility ("connected to 3 of your connections").
- **Trust & safety:** report/block everywhere, owner-only moderation queue,
  rate limits on pitches/posts, spam heuristics, community rules, privacy
  controls (hide location/website), founding-member badge for first 50.
- **Notifications:** opt-in email digest (daily/weekly), no push spam.

Explicitly **not** in MVP: payments, ads, algorithmic feed ranking,
video, public follower counts, contact importing.

**Exit criteria:** 50 real profiles, ≥100 pitches sent, ≥20 accepted,
≥5 self-reported outcomes (partnership/referral/sale), weekly retention
of founding cohort ≥30%.

## Phase 2 — Make networking a habit

- **1-to-1s:** request, schedule (calendar link), notes, follow-up reminders
  (BNI's engine, without the membership fee).
- **Standing ask:** "my ask this week" pinned on profile + weekly prompt.
- **Closed-loop tracker:** referrals/pitches through contacted → quoted →
  closed, optional value, "thank you for closed business" posts.
- **Groups:** industry and city/online groups with a host, rules, and a
  weekly ask thread; virtual speed-networking events (7-minute rotations).
- **Collab posts:** co-authored showcase posts that appear on both
  businesses' profiles (Instagram's best business feature).
- **Broadcast updates:** opt-in announcement channel per business for
  partners/followers (launches, sponsor spots, openings).
- **Insights:** profile views, pitch acceptance rate, post performance —
  plain numbers, no vanity dashboard.
- **Verification v1:** business email/domain verification badge; optional
  document verification later, clearly labeled by what was checked.

## Phase 3 — Monetization (only after Phase 1 exit criteria)

In order of trust-friendliness:

1. **Pro membership** (Alignable/LinkedIn model, but keep core networking
   free): advanced insights, more pitch templates, priority in suggested
   matches, custom profile themes, group-hosting tools.
2. **Sponsorship marketplace:** businesses list sponsor spots (events,
   podcasts, markets, teams) with audience size and price range; the
   exchange takes a transparent success fee only on completed deals.
3. **Community sponsorships:** clearly labeled local/industry sponsorship
   placements — labeled as ads, never disguised, frequency-capped.
4. **Events:** paid tickets for hosted networking events / workshops,
   revenue share with hosts.

Never: selling user data, paid fake engagement, pay-to-spam pitch credits,
dark-pattern upsells, or charging for safety features (block/report/
privacy stay free forever).

## Phase 4 — Later / maybe

- Native iOS/Android apps (after web retention is proven; app-store fees
  break the $0 rule, so this needs revenue first)
- AI match assistant that explains *why* two businesses fit and drafts
  introductions (human approves before sending; no auto-spam)
- CRM-lite: notes/tags on connections, follow-up pipeline, CSV export
- Integrations: calendar, website embed ("find us on the exchange"),
  import profile from existing public pages with owner consent
- Local chapters with in-person meetups, hosted by founding members
- Multi-language UI (testers are worldwide from day one)

## Trust, safety & privacy checklist (before real accounts)

- [ ] Privacy policy + terms in plain language; data minimization by design
- [ ] Encryption in transit, hashed passwords via auth provider, no secrets
      in the repo, security headers/CSP, dependency updates
- [ ] Server-side authorization + input validation on every endpoint;
      image uploads re-encoded and size/type checked
- [ ] Report/block, moderation queue, repeat-offender bans, appeal path
- [ ] Anti-spam: rate limits, new-account pitch limits, link rules
- [ ] Contact info revealed only on mutual accept; no public emails/phones
- [ ] Account deletion + export; breach-notification plan
- [ ] No trackers/ads SDKs; analytics privacy-respecting and aggregate

## Metrics that matter

- Activation: profile completed + first pitch sent/accepted
- Outcomes: accepted pitches, referrals closed, self-reported value
- Retention: weekly active founding businesses
- Trust: reports per 100 pitches, spam rate, block rate
- Not metrics: raw signups, likes, follower counts, time-in-app

## Sources (competitor research, Jan 2027)

- Alignable glossary (connections, referrals, introductions, recommendations): https://support.alignable.com/hc/en-us/articles/360004722871-Alignable-Glossary
- Alignable app overview: https://apps.apple.com/us/app/alignable/id1464227762
- LinkedIn Premium Company Page (testimonials, verified badge, insights): https://premium.linkedin.com/business/company-page/essentials.html?gad_campaignid=23948405251&gad_source=5
- Nextdoor business pages, recommendations & Faves: https://www.creahive.com/guides/nextdoor-ads-for-business/
- BNI Connect Mobile (referral slips, TYFCB, one-to-ones): https://apps.apple.com/us/app/bni-connect-mobile/id1212875170
- Referral-app features (closed-loop tracker, 1-to-1 follow-ups): https://www.refmatcher.au/features
- Instagram collab posts & broadcast channels: https://blog.hootsuite.com/instagram-features/

*This roadmap is a plan, not a promise. Tester feedback reorders it.*

## Research update — 2027-01-01 (autonomous improvements)
Implemented in tester demo: 4-step onboarding checklist with progress, profile-strength meter, suggested matches with "why this match", pitch templates (partnership/sponsorship/collab/intro), accessibility polish (44px targets, tab roles, focus scroll-padding).
Research basis: Alignable referrals/recommendations + explained fit (support.alignable.com glossary), LinkedIn profile strength + explained suggestions, BNI structured asks/one-to-ones, Nextdoor trust via recommendations, onboarding research favouring 3-5 step checklists with progress over long tours, WCAG 2.2 target-size/focus guidance.
Next: recommendations/refer/introduce actions, message starters + follow-up nudges, Core 5 referral partners, weekly ask/offer prompt, hashtag follow pages. Thank you, testers 💛

## Research update — Live (2027-01-01)
Implemented in tester demo: Go Live inside the single **+** create menu (no new tab), live-now ring at top of Reels, pre-live title + safety setup, live room with viewer count, pinned chat rules, live chat (links held), hearts, pitch-host, and always-visible End / report / block.
Research basis: Instagram Live starts from the + icon → Live mode, with title/audience setup, comments/likes, moderators who can report/remove, and an End button (https://about.instagram.com/blog/tips-and-tricks/instagram-live-tips-tricks). TikTok LIVE safety: pre-live audience/privacy choices, keyword filtering, moderators, don't share exact location/personal info, live can't be edited (https://www.tiktok.com/safety/en-GB/tools-and-guides/live-safety-guide). Ofcom behavioural audit (IG/TikTok/Twitch/YouTube): safety tools had low visibility and end-stream controls could be hard to find — so safer choices must be easy, timely, prominent (https://www.ofcom.org.uk/siteassets/resources/documents/online-safety/research-statistics-and-data/protecting-children/behavioural-audit-of-livestreaming-services/behavioural-audit-of-livestreaming-services-key-findings.pdf?v=424972).
Next (real app): verified business accounts before Live, moderator roles, keyword filters, slow mode, replay-to-reel, scheduled lives with reminders, co-host partner lives. Thank you, testers 💛
