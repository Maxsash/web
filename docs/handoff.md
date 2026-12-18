# Handoff — start here

Updated 19 December 2026. Read [AGENTS.md](../AGENTS.md) first. See
[follow-ups](follow-ups.md) for tasks and [log](log.md) for upkeep.

## Current state

The live footer shows 1.5.0 at `ad42298`, matching local tracking refs for origin/main
and origin/production. Local main is one documentation commit ahead at `14c4dd6`.
The [live sitemap](seo-and-sharing.md#current-state) includes the seven newer notes.

## Awaiting owner review

Read the [website review](site-review.md) for both Reddit threads, the design assessment,
sample copy and options for published articles. The [brand review](site-review.md#brand-guardrails)
proposes keeping the fonts and colours while changing type sizes and section layouts.
No site code, posts, settings, deployment or version have changed.

Start with the [website checklist](follow-ups.md#website-review). Decide what the first
screen should say, which action should stand out and which Notebook articles to revise
or temporarily withdraw. Existing [creative decisions](decisions.md#direction) still apply.
Record approved changes in the relevant decision entries before implementing them.

## Suggested commit

One uncommitted documentation change. No version bump or tag.

```text
docs: review Maxsash Studio feedback and prioritise the client journey

Connect both Reddit discussions to the current homepage and live Notebook.
Give the owner a review sequence and criteria for testing a clearer offer.

Checked live release and sitemap, desktop and emulated phone layouts.
Measured typography at three widths, checked solid colour pairs and ran
128 heading contrast checks. Moving sea backgrounds need separate checks.
Node 24 production build, types, lint, format, 173 tests, headers, 120 SEO
and 191 creative cases passed. Keyboard passed 21/22. A separate check
confirmed Space toggles both ways when the browser starts in dark mode.
```

## Standing context

- October image and commit history was rewritten. Realign older clones with origin before
  reuse. Never merge the superseded history.
- [Testing](testing.md) tracks verification. Real tagged visits, contact attribution and
  production replay ingestion still need evidence. Do not invent visits.
- Owner QA uses `https://www.maxsash.com/?studio_visit=owner`. See the
  [telemetry contract](telemetry.md) for labels and recording preferences.
- LinkedIn cards, Bing indexing and PostHog provider terms remain in [follow-ups](follow-ups.md).
  Check upkeep in Noether and mark record adoption there once confirmed.
