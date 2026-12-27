# Alpha Analyst: The Analyst Chronicles

**Read it:** [alpha-analyst.github.io](https://alpha-analyst.github.io/)

My finance and analytics portfolio, told as a manga. Each project is one episode: the villain (the problem), what Alpha built, the result, and links to the code and the live app. Alpha, his drone Sigma and every villain are original characters drawn in SVG for this page.

## Episodes

| # | Arc | Episode | Repo |
|---|---|---|---|
| 1 | Training | The link that wanted your card | [phishing detector](https://github.com/Alpha-analyst/Detecting-and-Preventing-Phishing-Attacks-Targeting-Credit-Card-Information) |
| 2 | Training | Five models, one cargo hold | [Air-cargo-supplyML](https://github.com/Alpha-analyst/Air-cargo-supplyML) |
| 3 | Training | The endless review page | [trip-advisor-web-scrap-and-review-](https://github.com/Alpha-analyst/trip-advisor-web-scrap-and-review-) |
| 4 | Training | Who else is in this market? | [Market-Agent-](https://github.com/Alpha-analyst/Market-Agent-) |
| 5 | Markets | The terminal awakens | [alpha-terminal](https://github.com/Alpha-analyst/alpha-terminal) |
| 6 | Markets | The fog of terminal value | [dcf-valuation](https://github.com/Alpha-analyst/dcf-valuation) |
| 7 | Real world | The twin invoices | [p2p-audit-analytics](https://github.com/Alpha-analyst/p2p-audit-analytics) |
| 8 | Real world | The oracle of guidance | [bny-fpa-model](https://github.com/Alpha-analyst/bny-fpa-model) |
| 9 | Real world | The £1.9bn phantom | [bt-capex-investment-reporting](https://github.com/Alpha-analyst/bt-capex-investment-reporting) |
| 10 | Real world | The library labyrinth | [private-capital-knowledge-hub](https://github.com/Alpha-analyst/private-capital-knowledge-hub) |
| 11 | Deal desk | The buyout that couldn't pay | [deallens-ai](https://github.com/Alpha-analyst/deallens-ai) |
| 12 | Deal desk | The borrower on thin ice | [credit-risk-copilot](https://github.com/Alpha-analyst/credit-risk-copilot) |
| 13 | Deal desk | Five years on a slider | [cfo-copilot](https://github.com/Alpha-analyst/cfo-copilot) |
| 14 | Deal desk | The quarter that sounded better | [earnings-intelligence](https://github.com/Alpha-analyst/earnings-intelligence) |
| 15 | Deal desk | The cell that lied | [excel-intelligence](https://github.com/Alpha-analyst/excel-intelligence) |
| 16 | Deal desk | Can the machine count in crore? | [finbench-india](https://github.com/Alpha-analyst/finbench-india) |
| 17 | Control room | The red light at the bank | [bank-kri-dashboard](https://github.com/Alpha-analyst/bank-kri-dashboard) |
| 18 | Control room | The split nobody booked | [hedge-fund-nav-pack](https://github.com/Alpha-analyst/hedge-fund-nav-pack) |
| 19 | Control room | Seven months of tax | [gst-revenue-dashboard](https://github.com/Alpha-analyst/gst-revenue-dashboard) |
| 20 | Control room | The map that thinks | [geoai-district-atlas](https://github.com/Alpha-analyst/geoai-district-atlas) |
| 21 | Classroom | Finance at the tea stall | [quant-finance-games](https://github.com/Alpha-analyst/quant-finance-games) |
| 22 | Next season | The expert call | in production |

## Add a new episode

All the story lives in [`episodes.json`](episodes.json). Nothing else changes when a new repo ships.

1. Add one object to the end of `episodes` (copy an aired one), or switch an `upcoming` episode to `aired` and fill it in.
2. Run `npm test`. It checks every field and fails with a plain message if one is missing.
3. Push. GitHub Pages serves the new episode at `https://alpha-analyst.github.io/#ep-<slug>`.

| Field | What it is |
|---|---|
| `slug` | Short id, lower case with hyphens. Also the link: `#ep-<slug>` |
| `arc` | One of the `arcs` ids |
| `status` | `aired`, or `upcoming` for one in production (needs `teaser`) |
| `title` | Episode title |
| `repo`, `live`, `liveLabel` | Code link, live app link (or `null`) and its button text |
| `foe` | `name`, `glyph` (drawn on the villain) and `line` (what it shouts) |
| `problem` | The narration box: what was wrong |
| `hero` | What Alpha says back |
| `build` | Two or three lines on what was built |
| `result` | `value` (the big number), `label` and `sfx` (the sound effect) |
| `powers` | Skills used |
| `recap` | Finishes "Previously: Alpha ..." on the next episode |

Episode numbers come from the order in the file, and each villain's shape comes from its slug, so it stays the same on every visit.

## Run it locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
npm test                      # checks episodes.json and the artwork
```

Plain HTML, CSS and JavaScript with no build step and no dependencies. It works on phones, supports keyboard navigation (left and right arrows move between episodes) and respects reduced motion.

## Licence

MIT. The characters are original to this repo.
