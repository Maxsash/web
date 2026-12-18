# Handoff — start here

Updated 19 December 2026. See [AGENTS.md](../AGENTS.md), [tasks](follow-ups.md) and [upkeep](log.md).

## Current state

The [website review](site-review.md) led to the service headline and direct links in v1.6.0
and the results-first Work section and shorter Notebook index in v1.7.0. The owner removed
the About caption in `978cf1e`. Version 1.7.1 includes that fix and removes its unused style.
The owner authorised pushing main and its version tags. Production remains at 1.5.0.

[Patch checks](testing.md#latest-results) cover the build, footer version, About portrait,
keyboard interaction, headers, SEO and browser layouts. The next steps are
[reader and phone checks](follow-ups.md#website-review). Articles remain published.

## Version commit and tag

```text
fix: finish the About caption removal for v1.7.1

Remove the unused caption style and record the portrait change in the patch version.
Verified the build, footer, alt text, types, formatting, lint, 173 Node tests,
195 browser cases, 120 SEO cases and headers. Keyboard reported 23/23 before
the idle runner was stopped.
```

Annotated tag command `git tag -a v1.7.1 -m "Maxsash Studio 1.7.1"`.

## Standing context

- Older clones must realign with origin after October history rewrites. Never merge old history.
- [Testing](testing.md) tracks checks. Real tagged visits, contact attribution and production
  replay ingestion need evidence. Owner QA uses `https://www.maxsash.com/?studio_visit=owner`.
- See [follow-ups](follow-ups.md) for cards, indexing and provider terms. Check upkeep in
  Noether and mark record adoption there once confirmed.
