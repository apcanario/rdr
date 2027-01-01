---
id: 18-speed-up-the-gate-front
type: code
size:
state: inbox
blocked_by: []
touches:
needs_pedro:
place:
model:
done_when: gate takes under 5 minutes, with the same tests
claim:
---

# Speed up the gate: front

The check `gate` at GitHub said it on 27 Dec 2026 (row DT-9): 5 min 23 s, the limit is 5. The slowest step is `front`, 307 s. It does not stop a merge.

Row HK-60, 30 December 2026: `tests/front/look.mjs` adds about 50 s to `npm run front`, and the comment in `.agent/gate.toml` still says 1 min 40 s for all of it. It took 5 min 26 s in the container before that row. The files of `npm run front` do not depend on each other, so they can run beside each other.

**1 January 2027.** Still over the limit: the last check that ran `front` took 6 min 28 s for the whole run (HK-60, run 52791452360), and those of 27 December 5 min 29 s to 5 min 59 s. Row 17 comes first. The lines in `.agent/gate.toml` are guarded: they need Pedro's yes.
