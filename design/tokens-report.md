# Token report: index.css

## Defined values

Every token starts as primitive. Accept or refuse each proposed semantic name by hand.

| Name | Set | Type | Value | Proposed semantic name |
|---|---|---|---|---|
| `--bg` | light | color | `#0a0a0c` | color.background.bg |
| `--rule` | light | color | `#26262d` | color.border.rule |
| `--tx` | light | color | `#ececf1` | color.text.tx |
| `--mut` | light | color | `#8d8d99` | color.text.mut |
| `--red` | light | color | `#ff6b6b` | - |
| `--orange` | light | color | `#f4a261` | - |
| `--yellow` | light | color | `#e9c46a` | - |
| `--green` | light | color | `#14b383` | - |
| `--blue` | light | color | `#5d95b8` | - |
| `--purple` | light | color | `#aa75e9` | - |
| `--c` | light | color | `var(--red)` | color.background.c |
| `--mono` | light | fontFamily | `"Space Mono",ui-monospace,Menlo,monospace` | fontFamily.font.mono |
| `--c` | view-on | color | `var(--tx)` | color.background.c |

## Hard-coded values that match no token

20 distinct values.

| Type | Value | Count | Properties | Lines |
|---|---|---|---|---|
| dimension | `12px` | 11 | font, padding, gap, font-size, padding-bottom | 25, 26, 26, 26, 33, 46, 48, 60 … |
| dimension | `8px` | 8 | gap, top, right, padding, margin | 26, 27, 28, 28, 32, 33, 45, 64 |
| dimension | `11px` | 7 | font-size, width, height | 40, 49, 50, 53, 53, 55, 55 |
| dimension | `10px` | 6 | padding, font-size, background, gap | 28, 28, 34, 34, 46, 46 |
| dimension | `1px` | 6 | border, outline, height | 30, 33, 38, 47, 52, 54 |
| dimension | `2px` | 5 | outline-offset, padding, gap | 38, 40, 42, 44, 46 |
| dimension | `28px` | 3 | height, padding, column-gap | 31, 42, 58 |
| dimension | `36px` | 2 | min-height, height | 28, 51 |
| dimension | `44px` | 2 | min-height | 33, 59 |
| dimension | `76px` | 2 | grid-template-columns | 48, 59 |
| dimension | `-5px` | 1 | margin-top | 53 |
| dimension | `104px` | 1 | grid-template-columns | 48 |
| dimension | `11.5px` | 1 | font-size | 60 |
| dimension | `112px` | 1 | grid-template-columns | 59 |
| dimension | `38px` | 1 | min-height | 48 |
| dimension | `4px` | 1 | margin | 45 |
| dimension | `52px` | 1 | min-height | 61 |
| dimension | `560px` | 1 | max-width | 26 |
| dimension | `60px` | 1 | min-height | 66 |
| fontWeight | `700` | 1 | font-weight | 39 |

## By hand (restructure lane 2, 2026-12-22)

**Source.** `index.css` above is the `<style>` block of `index.html`, copied to a scratch file with every other line left empty, so the line numbers are those of `index.html`:

```bash
awk '/<\/style>/{on=0} on{print;next} {print ""} /^<style>/{on=1}' index.html > index.css
```

**Accepted names.** `bg` (ground), `tx` (text), `mut` (muted text), `rule` (lines) and `c` (accent, the current layer) are in the `semantic` tier. Their CSS names do not change. The proposed long names are not used.

**Pairs declared.** `tx`, `mut` and the five tab colours on `bg`. `purple` is not text anywhere. A selected button has a 5% tint of its colour as ground, which the file cannot say; its pair is measured on `bg`. Disabled controls (opacity .35) are not measured.

**Outside the style block, not in `tokens.json`.** The canvas draws with its own values in `screen.js`: the layer colours again at `screen.js:11` (`COL`, the same six as `--red` to `--purple`), white and `#ececf1` alphas for lines, and the pad's note names in `rgba(141,141,153,.9)` (`mut` at 0.9). `privacy.html` has its own small style block and is not the app.

**Since restructure G4 (2026-12-22).** The custom properties are no longer in the style block: `tokens.json` is the source and `tokens.css` is built from it. This report records the first extraction; its line numbers and the `awk` command are those of that day. `screen.js` now reads its layer colours and `tx` from the stylesheet.
