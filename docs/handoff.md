# Handoff — start here

Updated 19 December 2026. See [AGENTS.md](../AGENTS.md), [tasks](follow-ups.md) and [upkeep](log.md).

## Current state

[Website review](site-review.md) committed locally at `fa0aeb3`. The owner authorised logical
commits on main for this session. No branches or pushes. Production remains at 1.5.0.
Keep the sea, make the offer and contact paths obvious, then bring project results forward.
Article rewrites and withdrawals remain for the owner.

## First screen

The system theme checks are committed at `eb48b6d`. The hero now leads with the service
and links directly to Contact and Work. Phone checks prompted a tighter header at larger text
sizes. The [checks](testing.md#latest-results) passed. Work and the Notebook index are
next in a separate commit. Stop the local server
and remove `/private/tmp/maxsash-home.AbioKc` after the review builds.

## Suggested commit

```text
feat: lead with the studio offer and direct links to contact and work

Make the services legible without requiring visitors to scroll through the drawing.
Preserve the sea, the signature and the approved mobile stages. Verified both shortcuts,
193 creative cases and 23 keyboard checks. After adjusting the large-text layout,
all 36 ship and 47 gull checks passed.
```

Tag with `git tag -a v1.6.0 -m "Maxsash Studio 1.6.0"`.

## Standing context

- Older clones must realign with origin after October history rewrites. Never merge old history.
- [Testing](testing.md) tracks checks. Real tagged visits, contact attribution and production
  replay ingestion need evidence. Owner QA uses `https://www.maxsash.com/?studio_visit=owner`.
- See [follow-ups](follow-ups.md) for cards, indexing and provider terms. Check upkeep in
  Noether and mark record adoption there once confirmed.
