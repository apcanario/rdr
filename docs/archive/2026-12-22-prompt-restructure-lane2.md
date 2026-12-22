# Prompt: restructure lane 2 (conductor to worker, 22 Dec 2026)

Summary of the instruction this worker session got. Three parts, one pull request, not merged by the worker.

1. Shared image kit (step F6): use `apcanario/toolkit` media/ in place of the repo's own image scripts. Delete a script only when the kit's output is proved equal or better. Images that ship or that the portfolio uses do not change unless old and new are shown.
2. Token file: toolkit `tokens/extract.py` on the app's CSS; `design/tokens.json` and `design/tokens-report.md`; declare text and ground pairs; list those under 4.5:1. Change no CSS, JS or HTML.
3. Lean report (step H2): `docs/lean-report.md`, its `[budget]` in `.agent/profile.toml`, a backlog row per checked finding of priority 20 or more, and a row "duplicates of the toolkit". Change no code.

Rules: what the app ships must not change; no push to main, no force push, no tag, no merge.
