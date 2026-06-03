# Beacon AI Partners — Real Estate AI Demo

An illustrative consulting demo: how a residential brokerage (fictional **Harborview Realty**)
could integrate AI into its workflows, with modeled dollar value, real cited research, and a
90-day MVP plan.

**Live site:** https://jjanczyszyn.github.io/consulting-real-estate/

## Pages
- `index.html` — overview, first-principles case, solution grid
- `solutions.html` — six AI workflows, each with how-it-works, value, MVP timeline & cost
- `roi.html` — interactive ROI calculator
- `case-studies.html` — three illustrative customer stories with $ outcomes
- `roadmap.html` — phased implementation plan + year-1 budget
- `research.html` — the evidence base, tiered by source quality

## Stack
Plain static HTML/CSS + vanilla JS. Charts via [Chart.js](https://www.chartjs.org/) (CDN).
No build step — open `index.html` or serve the folder over any static host.

The shared value model lives in `assets/js/data.js`; tune the client baseline there to
re-point the whole site at a different firm's numbers.

## Disclaimer
All client names, dashboards, and customer stories are fictional and illustrative. Dollar
figures are modeled estimates, not guarantees. Cited third-party studies are real; see the
Research page for sources and tiers.
