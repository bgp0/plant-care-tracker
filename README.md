# 🌿 Verdant — Plant Care Tracker

A small, dependency-free web app that answers one question every morning: **which of my plants need water today?**

![Verdant screenshot](screenshot.png)

**Live demo:** https://bgp0.github.io/plant-care-tracker/

## Features

- 8 seeded houseplants (Monstera, Snake Plant, Pothos, Peace Lily, Fiddle Leaf Fig, ZZ Plant, Basil, Calathea) with realistic watering intervals and light needs
- Automatic status per plant — *Water today / Overdue by Nd / Water in Nd* — computed from the last-watered date
- Dashboard stats: total plants, need water now, due within 2 days, happy & hydrated
- Search by name or species, filter by light level (Bright / Medium / Low)
- "Mark watered" resets a plant's countdown; add your own plants with a custom interval
- Everything persists in `localStorage` — no backend, no accounts, no tracking

## Tech & design decisions

- Plain HTML, CSS and vanilla JavaScript — zero external dependencies, so it loads instantly and works offline once cached
- Responsive card grid (`auto-fill` + `minmax`) that collapses cleanly to a single column on phones
- State is a single array of plant objects; rendering is a pure function of that state plus the current search/filter, which keeps the code easy to follow
- Dates are stored as epoch milliseconds and compared in whole days, avoiding timezone edge cases in the due-date maths

## Project structure

```
plant-care-tracker/
├── index.html      # page structure
├── css/style.css   # all styling
├── js/main.js      # seed data, state, rendering, interactions
└── screenshot.png
```

## Getting started

Open `index.html` in any modern browser, or serve the folder:

```bash
npx serve .
```

## Roadmap

- [ ] Fertilising schedules alongside watering
- [ ] Photo upload per plant
- [ ] Export/import plant list as JSON

## Disclaimer

Demo project. Watering intervals are general guidance, not botanical advice for your specific plant and home conditions.

## License

MIT
