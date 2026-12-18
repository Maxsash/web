# Handoff — start here

Updated 19 December 2026. See [AGENTS.md](../AGENTS.md), [tasks](follow-ups.md) and [upkeep](log.md).

## Current state

The [review](site-review.md) is at `fa0aeb3`, system theme test at `eb48b6d` and the service
headline and direct links at `b916b9e` (v1.6.0). The owner authorised local logical commits on
main for this session. No pushes or new branches. Production remains at 1.5.0.

The second pass (v1.7.0) brings client results forward, simplifies About and gives the home
Notebook a paper index. [Core and focused checks](testing.md#latest-results) passed.
Next come [reader and phone checks](follow-ups.md#website-review). Articles remain published.

## Local commit and tag

```text
feat: put client results first and simplify the homepage

Readers had to pass a drawing before finding the first client outcome.
Move evidence and case links up and reserve the blue panel for Contact.
Verified the production build, 173 Node tests, types, lint, formatting, 195 creative
cases, keyboard navigation, contrast, drawing labels, SEO and headers.
```

Annotated tag command `git tag -a v1.7.0 -m "Maxsash Studio 1.7.0"`.

## Standing context

- Older clones must realign with origin after October history rewrites. Never merge old history.
- [Testing](testing.md) tracks checks. Real tagged visits, contact attribution and production
  replay ingestion need evidence. Owner QA uses `https://www.maxsash.com/?studio_visit=owner`.
- See [follow-ups](follow-ups.md) for cards, indexing and provider terms. Check upkeep in
  Noether and mark record adoption there once confirmed.
