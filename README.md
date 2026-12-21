# Program Journal

A clean, flat editorial website documenting community service, learning drives, donations, interactions, and outreach programs for international readers.

## Design Principles
- Flat solid surfaces — **zero gradients**
- Native aspect ratios preserved across photography and short vertical video clips
- Minimal, title-driven copy with zero filler
- Distraction-free, keyboard-accessible lightbox (`←`, `→`, `Esc`)
- Built-in Print / Save PDF support

## Project Structure
- `index.html` — semantic page shell & lightbox markup
- `styles.css` — flat editorial design system
- `app.js` — dynamic gallery layout & lightbox viewer
- `data/events.js` — structured entries (`01`–`14`)
- `public/media/` — curated photos and short video clips organized by entry

## Local Preview
Open `index.html` directly in a browser, or run a lightweight local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
