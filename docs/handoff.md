# Handoff — start here

Updated 19 October 2026. Read [AGENTS.md](../AGENTS.md) (the rules, the document map and the
record), then only the documents the task needs. Tasks: [follow-ups.md](follow-ups.md);
upkeep runs: [log.md](log.md).

## Current state

`main` (`ad42298`, 1.5.0) and tags up to `v1.5.0` are pushed. `production` is at `85aef24`
(1.4.2, live). On 19 October the owner reworded 1.4.2's subject, which had a stray "then run git
tag…" phrase, so `982e42e`/`bfeb5de`/`75f15f3` became `85aef24`/`85dee59`/`ad42298` with
identical files, and `main` and `production` were force-pushed. Any other clone must be reset to
`origin`, never merged. Releasing 1.5.0 is the owner's step. Every check's latest result is in
[testing.md](testing.md).

## Awaiting release: 1.4.3 and 1.5.0

- **1.4.3** gives every case study and note a sharp 1200 × 630 JPEG card from the new
  `tools/capture-cards.mjs`.
- **1.5.0** publishes seven notes (`content/posts/02`–`08`), written in the owner's first person
  from recorded evidence; the owner committed them after review. Verified in an isolated
  build: types, lint, format, 173 Node tests, SEO 120, headers, keyboard 22/22, navigation 3,
  heading contrast 128, creative 191 without exceptions, no overflow at 390 px.

## Recent changes

- **DNS (live).** Random 5 s+ waits were the Jio route to Vercel's `64.29.17.x` and
  `216.198.79.x`; `www` now points at `cname.vercel-dns.com`, the apex at `76.76.21.21`
  ([details](seo-and-sharing.md#owner-setup)). Ignore Vercel's "DNS Change Recommended".
- **Prefetch (1.4.1).** `PageLink` prefetches only `/blog`, notes and `/work/*`
  (`lib/prefetch.ts`); taps 0.05–0.08 s, ~102 KB per full home scroll.
- **Bing lengths (1.4.2).** Case-study titles drop the studio suffix; four pages get search
  descriptions under 160 characters; `check-seo` enforces both. Velora's Bing "Indexing
  allowed: No" dates from its 13 October crawl, not from the site.

Not yet possible: no real tagged visit or voluntary replay recording has arrived, so UTM
ingestion, contact attribution and production replay ingestion stay unverified.

## Standing context

- **History rewrite (15 October).** `git filter-repo` replaced five images that carried
  metadata, and every branch and tag was force-pushed. Any other clone or Codex worktree must be
  reset to `origin`, never merged. `tools/image-metadata.test.mjs` enforces stripped images.
- **Replay.** Regional masked replay with persistent refusal; India samples 10% until
  2027-04-30T00:00:00Z. No arrival prompts. Rationale in [replay-review.md](replay-review.md),
  contract in [telemetry.md](telemetry.md#replay-and-country-policy).
- **Owner QA URL:** `https://www.maxsash.com/?studio_visit=owner` (add `&studio_intent=play`).
  Labels appear on events and snapshots, never grant recording, and are excluded from the
  overview source chart.

## Next

1. Owner: release (`git push origin main:production`); then re-inspect cards in LinkedIn's Post
   Inspector and Request indexing for the seven notes, plus Velora on Bing. Delete the
   local `backup-before-reword` branch.
2. Once real visits arrive: a tagged Instagram/WhatsApp/LinkedIn visit in the Acquisition
   dashboard, then a voluntary replay recording with 30-day retention. Do not fake visits.
3. Before relying on replay: PostHog provider terms/DPA status.
4. Upkeep: `testing` and `code` have never run (Noether shows them due); `docs` last ran
   15 October.
5. In Noether's repo, tick "web: adopt the record".
6. Then the top of [follow-ups.md](follow-ups.md).
