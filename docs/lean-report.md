# Lean report: rdr

Measured 2026-12-22. Stack: TypeScript/JavaScript, Python. This report changes no code; the test gate proves each deletion.

Tools: knip 6.53.0, jscpd 5.4.3, size-limit 14.3.0, ruff 0.17.6 (F401, F811, F841), vulture 2.16, deptry 0.25.1 (only those that fit the stack).
Duplication threshold: the jscpd default, a clone of at least 5 lines and 50 tokens (mild mode, no percent limit).

## Findings

priority = (impact + risk) x (6 - effort). Each score is 1 to 5, set by rule for the kind of finding. Risk is the harm of keeping the code.

| what | where | lines | impact | risk | effort | priority |
|---|---|---:|---:|---:|---:|---:|
| unsatisfiable 'ternary' condition (100% sure) | tools/tests/jam.py:49 | 1 | 2 | 3 | 2 | 20 |
| unsatisfiable 'ternary' condition (100% sure) | tools/tests/jam.py:53 | 1 | 2 | 3 | 2 | 20 |
| unsatisfiable 'ternary' condition (100% sure) | tools/tests/jam.py:57 | 1 | 2 | 3 | 2 | 20 |
| duplicate block (copy of engine.js:41-46) | pulse.js:13-20 | 7 | 2 | 4 | 3 | 18 |
| duplicate block (copy of tools/tests/cost.py:9-15) | tools/tests/jam.py:41-47 | 7 | 2 | 4 | 3 | 18 |
| duplicate block (copy of tools/tests/jam.py:13-19) | tools/tests/moves.py:12-18 | 7 | 2 | 4 | 3 | 18 |
| duplicate block (copy of tools/tests/jam.py:64-70) | tools/tests/moves.py:59-65 | 7 | 2 | 4 | 3 | 18 |
| duplicate block (copy of tools/clicks.py:13-18) | tools/tests/level.py:11-16 | 6 | 2 | 4 | 3 | 18 |
| unused variable: Local variable `fin` is assigned to but never used | tools/tests/jam.py:64 | 1 | 1 | 2 | 1 | 15 |
| unused variable 'sliders' (60% sure) | tools/tests/moves.py:28 | 1 | 1 | 2 | 1 | 15 |
| unused export `ranks` (drop `export` only) | bloom.js:76 | 0 | 1 | 2 | 1 | 15 |
| unused export `SCALES` (drop `export` only) | engine.js:17 | 0 | 1 | 2 | 1 | 15 |
| unused export `speed` (drop `export` only) | engine.js:48 | 0 | 1 | 2 | 1 | 15 |
| unused export `dots` (drop `export` only) | engine.js:50 | 0 | 1 | 2 | 1 | 15 |
| unused export `home` (drop `export` only) | engine.js:73 | 0 | 1 | 2 | 1 | 15 |
| unused export `nearest` (drop `export` only) | harmony.js:37 | 0 | 1 | 2 | 1 | 15 |
| unused export `progress` (drop `export` only) | harmony.js:59 | 0 | 1 | 2 | 1 | 15 |
| unused export `DEFAULTS` (drop `export` only) | pulse.js:10 | 0 | 1 | 2 | 1 | 15 |

## Totals

- Lines of code (non-blank, TypeScript/JavaScript, Python): 1298
- Lines flagged: 39
- Duplicate blocks: 5
- Unused dependencies: 0
- Full test run: not available (no .gate/ledger.json)

## Likely false positives

Not counted above. Check each one before any deletion.

- unused file at `clock.js`: `README.md` names `clock.js`.
- unused file at `saw.js`: `README.md` names `saw.js`.
- unused file at `screen.js`: `README.md` names `screen.js`.
- unused file at `sound.js`: `README.md` names `sound.js`.
- unused file at `tools/media/harness.js`: `media.toml` names `harness.js`.
- unused method 'log_message' (60% sure) at `tools/clicks.py:11`: its class has a base class, so the method may override one the base calls.
- unused method 'log_message' (60% sure) at `tools/peak.py:7`: its class has a base class, so the method may override one the base calls.
- unused method 'log_message' (60% sure) at `tools/smoke.py:8`: its class has a base class, so the method may override one the base calls.
- unused method 'log_message' (60% sure) at `tools/tests/cost.py:7`: its class has a base class, so the method may override one the base calls.
- unused method 'log_message' (60% sure) at `tools/tests/jam.py:11`: its class has a base class, so the method may override one the base calls.
- unused method 'log_message' (60% sure) at `tools/tests/level.py:9`: its class has a base class, so the method may override one the base calls.
- unused method 'log_message' (60% sure) at `tools/tests/moves.py:10`: its class has a base class, so the method may override one the base calls.
- unused method 'log_message' (60% sure) at `tools/tests/moves.py:71`: its class has a base class, so the method may override one the base calls.

## Proposed budgets

Today's value plus 5 %, for `.agent/profile.toml`. A budget stops growth; cutting comes later.

```toml
[budget]
code_lines = 1363
# full_minutes: not proposed, no full-run time
```

## Notes

- Not counted: `docs/`, build output, vendored and minified files; lines in HTML, CSS and other languages.
- size-limit: not applicable, the repository builds no bundle (no bundler and no size-limit config).
- deptry: not applicable, no pyproject.toml or requirements.txt at the root.

## Checked by hand (2026-12-22)

- **True, priority 20:** `tools/tests/jam.py` lines 49, 53 and 57. Each has `if False else`, so the first branch never runs. Backlog rows L1 to L3.
- **False positive:** unused export `SCALES` (`engine.js`). `clock.js` and the script in `index.html` import it.
- **False positive:** unused export `nearest` (`harmony.js`). The script in `index.html` calls `H.nearest`.
- **False positive:** unused export `progress` (`harmony.js`). `screen.js` and `index.html` call `H.progress`.
- **Why they appear:** the tools do not read the script inside `index.html`, so they also take `clock.js`, `screen.js` and their imports as unused.
- **Not checked further:** the duplicate blocks and the other findings under priority 20.
- **Not in the line count:** `index.html` (295 lines, most of the player's controls).
