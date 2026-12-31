# Feature map

What the site must do, how a visitor reaches each feature, and how `scripts/verify.sh` proves it still works.
The script builds the site, serves the build and loads every row below in headless Chrome. It exits non-zero on a
console error, a missing element or an empty drawing. Screenshots of the overview and of step 1 of each chapter go to `verify-out/`
(git-ignored).

```
./scripts/verify.sh          # needs Chrome; set CHROME=/path/to/chrome if it is not found
```

| Feature | How a visitor reaches it | How the script drives it | Visible state that proves it |
|---|---|---|---|
| Overview | Opening the site, or the site name in the header | Loads the site with no route, in English and Japanese | One card per chapter (`card-<route>`) with a number and a link to step 1 |
| Chapter page | Overview card, chapter list in the header, or `#/<route>/1` | Loads `#/<route>/1` for `tick`, `ppo`, `dds`, `sim2real`, `vla`, `sysid` | Chapter title (`h1`), step title, ring with a current step |
| System diagram | Top of every chapter: the chapter's system as coloured nodes (one hue per kind, legend under it); the open step's node is filled, its links drawn dark, the link into it flows; caption = open step; Back / Play / Next under it | Every step: exactly one lit node (`aria-current="step"` on `sd-node … on`), at least one lit link, caption title = step title, `<route>-play` present, diagram Back/Next link to k-1 / k+1 with wrap; unit test: every step maps to a node, edges join real nodes, no two nodes share a grid cell | All present; break test: Next to k+2 + caption title cut → 20/69, exit 1 |
| Step-through | Next / Back buttons, arrow keys, ring | Reads "1 / N" on step 1, then loads every `#/<route>/<k>` up to N | Position text shows `k / N` on step k |
| Wrap-around | Next on the last step | Loads the last step | Next links to `#/<route>/1` |
| Chapter panels | Below the step card | Looks for each panel heading id (table below) | Heading present, at least one SVG, no empty SVG |
| Jump to evidence | Buttons under the chapter intro | Looks for one button per panel (`evidence-<panel id>`) on every step | Button present for each panel heading |
| Step marks its evidence | Active jump button + "evidence for this step" chip on the panel heading | On one mapped step per chapter, checks `aria-current` on the button and the chip in the heading | Both present; break test: unmapped sysid `replay` → exit 1 |
| Readout row | Under the chapter title: headline number, sourced steps k / N, this step measured or not | Every step: a chip for this step; N equals the ring's step count | Both present; break test: N + 1 → exit 1 |
| Accessible names | Focusable chart values (timeline steps, gap bars) | Every page: no `div`, `span` or `dl` carries `aria-label` without a `role` | None found; break test: timeline step without `role` → exit 1 |
| Focus ring on the step ring | Tab to any ring node, including the filled current one | Every step: one `focus-ring` circle per node; unit test: focus colour ≥ 3:1 on every background, both themes | Ring count = step count; break test: ring removed → exit 1 |
| Keyboard (CI only, Node 22) | Arrow keys, H (overview), L (language), Escape (leave a slider), Tab | `scripts/keys.mjs` presses real keys over the DevTools protocol: Right/Left step and wrap, L, H and Escape do their job, arrows inside a slider move it and its readout to the sourced number (delay 3 → 1.01°), a pointer drag to the slider end shows the last exported error, every Tab stop on the overview and all 6 chapters looks different focused than blurred | 6/6; break test (throwaway PR #1): ArrowRight off + focus outline removed → 1/6 |
| Accessible names (CI only) | Screen reader | `scripts/keys.mjs` reads Chrome's accessibility tree on the overview and all 6 chapters: every link, button, slider, radio has a non-empty name | 164 controls named; break test (throwaway PR #4): evidence buttons without text → red on every chapter, while verify stayed 69/69 |
| Japanese | Language switch, the L key or `?lang=ja`; the site opens in English | Loads step 1 of every chapter with `?lang=ja` | `<html lang="ja">`, chapter title differs from English |
| Phone width | A 390 px wide phone | Walks every step of every chapter inside a 390 px frame (one load per chapter and language), English and Japanese, and reads the scroll width per step | Page is no wider than the frame (no sideways scroll) on every step; break test: a 700 px element on step 5 only → exit 1; screenshot `<route>-1-phone.png` |
| Unknown link | A mistyped or old URL | Loads `#/nope/99` | Chapter 1, step 1 is shown, never a blank page |

| Chapter route | Panel heading ids |
|---|---|
| `tick` | `budget-h`, `latency-h` |
| `ppo` | `clip-h`, `diag-h` |
| `dds` | `qos-h`, `profiles-h` |
| `sim2real` | `holdout-h`, `trap-h` |
| `vla` | `scaling-h`, `timing-h`, `ladder-h` |
| `sysid` | `replay-h`, `fit-h`, `spread-h` |

## Not covered

- Moving a slider or pressing an arrow key: the script loads pages, it does not send input events. The math behind
  every slider is unit-tested (`npm test`).

A new chapter or panel gets a row in `CHAPTERS` in `scripts/verify.mjs` and a row here.
