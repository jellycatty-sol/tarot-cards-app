# Digital Fae Tarot

A full **78-card** fae-themed tarot reading app. Choose a three- or five-card spread, shuffle, pick from the deck windows, flip each card, and read Waite-based meanings in a living grimoire.

## Ritual flow

1. Optionally name a question.
2. Choose **Three cards** (Past · Present · Future) or **Five cards** (cross: Past · Present · Future · Challenge · Likely Outcome).
3. Shuffle, then pick one card from each exact window of the shuffled deck.
4. Tap a card to turn it between story art and title/orientation; the grimoire follows the turned card.
5. Copy the reading as plain text when you want to keep it.

Cards fall upright or reversed (~1 in 7 reversed). Short plain-English glosses sit above the longer book text; the opposite orientation is collapsed until you open it.

## Run locally

```bash
npm install
npm run dev
```

Then open the Vite URL (usually [http://localhost:5173](http://localhost:5173)).

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local development server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Vitest once |
| `npm run lint` | ESLint |

Serve the built site as a static SPA so `/images/...` paths resolve.

## Deck & meanings

- Deck data and spreads live in [`src/tarotData.js`](src/tarotData.js). Set `MAJORS_ONLY_DECK` to `true` to ship majors only while art or copy is in progress.
- Grimoire prose paraphrases A. E. Waite’s *Pictorial Key to the Tarot* into modern English (`tarotMajorBook.js`, `tarotMinorBook*.js`).
- Card art lives under [`public/images/`](public/images/) — fronts per card; majors get per-card identity backs; minors share a suit identity back.
- Creative art brief: [`docs/nano-banana-image-prompts.md`](docs/nano-banana-image-prompts.md).

## Attribution

Interpretive language is inspired by the public-domain tradition of the Rider–Waite–Smith deck via Waite’s *Pictorial Key*. The fae artwork and Digital Fae presentation are original to this project.
