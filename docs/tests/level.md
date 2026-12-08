# T4 level: where does stacking push the output into the ceiling?

Run: `npm run build`, then `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tools/tests/level.py dist` (headless Chromium, `--autoplay-policy=no-user-gesture-required`, 412x915, one fresh page per row, other settings at defaults, nothing touched while playing). 48 rows: pad {0.5, 1} x bass {0.5, 1} x chorus = phaser = echo = space (fx) {0, 0.5, 1} x drive {0, 0.6} x drum {0, 1}, 12 s each from the Play press. Output recorded through an AudioWorklet on what reaches the destination, after the soft ceiling (bend starts at 0.6, stop at 0.9). Columns: peak, share of samples above 0.6, 0.9, 1.0. Raw numbers: `docs/tests/level.json`.

| pad | bass | fx | drive | drum | peak | >0.6 | >0.9 | >1.0 |
|---|---|---|---|---|---|---|---|---|
| 0.5 | 0.5 | 0 | 0 | 0 | 0.634 | 0.00% | 0.00% | 0.00% |
| 0.5 | 0.5 | 0 | 0 | 1 | 0.888 | 0.11% | 0.00% | 0.00% |
| 0.5 | 0.5 | 0 | 0.6 | 0 | 0.778 | 15.02% | 0.00% | 0.00% |
| 0.5 | 0.5 | 0 | 0.6 | 1 | 0.788 | 14.92% | 0.00% | 0.00% |
| 0.5 | 0.5 | 0.5 | 0 | 0 | 0.600 | 0.00% | 0.00% | 0.00% |
| 0.5 | 0.5 | 0.5 | 0 | 1 | 0.862 | 0.32% | 0.00% | 0.00% |
| 0.5 | 0.5 | 0.5 | 0.6 | 0 | 0.820 | 13.94% | 0.00% | 0.00% |
| 0.5 | 0.5 | 0.5 | 0.6 | 1 | 0.831 | 5.11% | 0.00% | 0.00% |
| 0.5 | 0.5 | 1 | 0 | 0 | 0.764 | 2.22% | 0.00% | 0.00% |
| 0.5 | 0.5 | 1 | 0 | 1 | 0.865 | 4.29% | 0.00% | 0.00% |
| 0.5 | 0.5 | 1 | 0.6 | 0 | 0.872 | 14.68% | 0.00% | 0.00% |
| 0.5 | 0.5 | 1 | 0.6 | 1 | 0.883 | 5.17% | 0.00% | 0.00% |
| 0.5 | 1 | 0 | 0 | 0 | 0.727 | 0.16% | 0.00% | 0.00% |
| 0.5 | 1 | 0 | 0 | 1 | 0.857 | 0.35% | 0.00% | 0.00% |
| 0.5 | 1 | 0 | 0.6 | 0 | 0.805 | 22.88% | 0.00% | 0.00% |
| 0.5 | 1 | 0 | 0.6 | 1 | 0.811 | 22.92% | 0.00% | 0.00% |
| 0.5 | 1 | 0.5 | 0 | 0 | 0.737 | 4.34% | 0.00% | 0.00% |
| 0.5 | 1 | 0.5 | 0 | 1 | 0.875 | 0.12% | 0.00% | 0.00% |
| 0.5 | 1 | 0.5 | 0.6 | 0 | 0.818 | 6.78% | 0.00% | 0.00% |
| 0.5 | 1 | 0.5 | 0.6 | 1 | 0.860 | 17.95% | 0.00% | 0.00% |
| 0.5 | 1 | 1 | 0 | 0 | 0.765 | 1.33% | 0.00% | 0.00% |
| 0.5 | 1 | 1 | 0 | 1 | 0.886 | 22.38% | 0.00% | 0.00% |
| 0.5 | 1 | 1 | 0.6 | 0 | 0.877 | 16.46% | 0.00% | 0.00% |
| 0.5 | 1 | 1 | 0.6 | 1 | 0.858 | 7.45% | 0.00% | 0.00% |
| 1 | 0.5 | 0 | 0 | 0 | 0.700 | 0.01% | 0.00% | 0.00% |
| 1 | 0.5 | 0 | 0 | 1 | 0.838 | 0.12% | 0.00% | 0.00% |
| 1 | 0.5 | 0 | 0.6 | 0 | 0.793 | 13.92% | 0.00% | 0.00% |
| 1 | 0.5 | 0 | 0.6 | 1 | 0.793 | 13.87% | 0.00% | 0.00% |
| 1 | 0.5 | 0.5 | 0 | 0 | 0.775 | 1.85% | 0.00% | 0.00% |
| 1 | 0.5 | 0.5 | 0 | 1 | 0.830 | 0.20% | 0.00% | 0.00% |
| 1 | 0.5 | 0.5 | 0.6 | 0 | 0.847 | 4.81% | 0.00% | 0.00% |
| 1 | 0.5 | 0.5 | 0.6 | 1 | 0.806 | 0.73% | 0.00% | 0.00% |
| 1 | 0.5 | 1 | 0 | 0 | 0.815 | 3.60% | 0.00% | 0.00% |
| 1 | 0.5 | 1 | 0 | 1 | 0.864 | 3.38% | 0.00% | 0.00% |
| 1 | 0.5 | 1 | 0.6 | 0 | 0.889 | 8.66% | 0.00% | 0.00% |
| 1 | 0.5 | 1 | 0.6 | 1 | 0.879 | 5.84% | 0.00% | 0.00% |
| 1 | 1 | 0 | 0 | 0 | 0.778 | 1.08% | 0.00% | 0.00% |
| 1 | 1 | 0 | 0 | 1 | 0.867 | 1.29% | 0.00% | 0.00% |
| 1 | 1 | 0 | 0.6 | 0 | 0.815 | 21.92% | 0.00% | 0.00% |
| 1 | 1 | 0 | 0.6 | 1 | 0.815 | 21.94% | 0.00% | 0.00% |
| 1 | 1 | 0.5 | 0 | 0 | 0.817 | 7.78% | 0.00% | 0.00% |
| 1 | 1 | 0.5 | 0 | 1 | 0.856 | 4.59% | 0.00% | 0.00% |
| 1 | 1 | 0.5 | 0.6 | 0 | 0.756 | 2.13% | 0.00% | 0.00% |
| 1 | 1 | 0.5 | 0.6 | 1 | 0.863 | 14.23% | 0.00% | 0.00% |
| 1 | 1 | 1 | 0 | 0 | 0.839 | 13.19% | 0.00% | 0.00% |
| 1 | 1 | 1 | 0 | 1 | 0.858 | 5.31% | 0.00% | 0.00% |
| 1 | 1 | 1 | 0.6 | 0 | 0.892 | 23.62% | 0.00% | 0.00% |
| 1 | 1 | 1 | 0.6 | 1 | 0.890 | 24.80% | 0.00% | 0.00% |

Findings
- Over 5% of samples above 0.6 in 25 of 48 rows: 21 of the 24 rows with drive 0.6 (the 3 under: pad 1 with fx 0.5 and drum 0/1 at bass 0.5, drum 0 at bass 1), and 4 of the 24 with drive 0 (pad 0.5/bass 1/fx 1/drum 1 22.4%; pad 1/bass 1/fx 1/drum 0 13.2%; pad 1/bass 1/fx 0.5/drum 0 7.8%; pad 1/bass 1/fx 1/drum 1 5.3%).
- Highest shares: pad 1, bass 1, fx 1, drive 0.6 with drum 1 (24.8%) and drum 0 (23.6%); drive 0.6, fx 0 with bass 1 is 21.9 to 22.9% at either pad level.
- No sample above 0.9 or above 1.0 in any row; highest peak 0.892 (the ceiling stops at 0.9).
- Drive 0 rows not flagged stay at or under 4.6%; drive 0.6 alone (fx 0) puts 13.9 to 22.9% above 0.6, so drive is the main push, fx 1 with bass 1 second.

Not measured: sample rate was assumed 48 kHz only for the seconds printed in the json; shares are of samples recorded (about 11 s, the first block after the worklet loads is missed). Signal before the ceiling not recorded, so how far the pre-ceiling mix goes beyond 0.9 is not known. One run per row, so no spread; the reverb noise and the random start differ per page. Other sliders (tone, noise, punch, duck) not varied.
