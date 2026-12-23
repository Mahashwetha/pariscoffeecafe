# Paris Café Menu

An interactive, dependency-free guide to **traditional and modern coffee places in Paris**. It uses a cream, red-orange, and charcoal French café-menu design: select an arrondissement to open its menu, then select a café for its own detail page with its speciality, categories, address, and Google Maps link.

## Run it

- Open `index.html` directly in a browser, **or**
- From this folder, run `python -m http.server 8000` and visit `http://localhost:8000`.

The café guide itself has no framework, package install, or build step required.

## Visitor counter

The coffee-themed badge borrows the cherry blossom map’s 24-hour visit-counter pattern:

- `api/counter.js` is a Vercel-compatible serverless function using JSONBin storage.
- Set the `JSONBIN_BIN_ID` and `JSONBIN_KEY` environment variables to a JSONBin bin for this website. Do not commit these credentials.
- Deploy `index.html` and `api/counter.js` to a serverless host to enable the live count.
- A browser increments the count once every 24 hours; subsequent visits use the read-only endpoint.
- Local preview or a host without the API shows `50+` as a fallback.

## Features

- Hex map of all 20 Paris arrondissements, with a saved coffee stop in every district.
- Menu-cover honeycomb styling with ivory tiles, red outlines, category icons, and seal-style café count badges.
- Café menu-inspired styling: cream paper, red-orange double borders, bold serif/typewriter headings, and readable high-contrast descriptions.
- Cream and red-orange French menu styling with arrondissement menu overlays and individual café detail pages.
- Compact menu rows and café cards, plus a distinct café detail layout, reduce repeated specialties and category badges; the side panel summarizes the district instead of duplicating its café list.
- **58 curated cafés** spanning historic literary cafés, classic brasseries, specialty roasters, brunch spots, and neighbourhood cafés.
- District dropdown as an accessible alternative to the SVG map.
- Search by café, neighbourhood, address, or preference.
- Filters for historic, modern/specialty, work-friendly, terrace, pastries, and cozy places, with result counts.
- Sorting by recommended order, name, historic first, or modern first.
- English/French interface toggle.
- Café detail cards with address, price, tags, source, and a Google Maps link.
- “Near me” distance sorting using the browser geolocation API.
- “Pick a café for me” picks a café from the current results.
- Keyboard-friendly controls, focus management, skip link, live result counts, and reduced-motion support.
- Responsive layout for desktop and mobile.

Filters can still produce an empty state when a district has no matching category. The empty state explains the situation and offers a clear-filters action instead of presenting it as missing data.

## Data

- `cafes.json` is the editable source data.
- `index.html` contains a browser-ready snapshot of that data so the page also works when opened directly with `file://`.
- After editing `cafes.json`, refresh the snapshot with:

```bash
python sync_data.py
```

Each record includes the arrondissement, neighbourhood, address, approximate map coordinates, specialty, vibe/tags, price, and whether it is work-friendly or has a terrace. Map coordinates are approximate; opening hours are deliberately not hard-coded because they change.

The latest correction pass added coverage for the 13th, 15th, 16th, 17th, and 20th arrondissements, replaced vague records with exact venue listings, and corrected several outdated addresses/coordinates. Current OpenStreetMap venue listings and official venue pages were used to cross-check the changes.

## Research sources

The research snapshot used web search, popular Paris coffee guides, official café pages, and current venue listings, including:

- [Sortir à Paris — 10 cafés and coffee shops to discover](https://www.sortiraparis.com/en/where-to-eat-in-paris/brunch-cafe-tea-time/guides/270224-top-10-cafes-coffee-shops-paris)
- [Sortir à Paris — cosy cafés and coffee shops](https://www.sortiraparis.com/en/where-to-eat-in-paris/brunch-cafe-tea-time/guides/67145-the-cosy-cafes-and-coffee-shops-of-paris-our-good-addresses)
- [Le Procope — address and contact](https://www.procope.com/en/address-contact/)
- [HolyBelly — official site](https://holybellycafe.com/)
- [Sip Club — cafés in the 12th arrondissement](https://sipclub.app/en/cafes/paris-12e/)
- [BrewAtlas — best specialty coffee shops in Paris](https://brewatlas.co/blog/best-specialty-coffee-shops-paris)
- [OpenStreetMap / Nominatim](https://nominatim.openstreetmap.org/) — current venue name, address, and coordinate cross-checks

Details should be checked with the venue before visiting, especially for opening hours and temporary closures.

## Venue verification snapshot — 2026-12-23

- **Café Ella:** the [official hours page](https://cafeella.fr/horaires.php) lists Monday–Friday 07:00–01:00 and Saturday–Sunday 08:00–01:00.
- **Onoul Coffee Shop:** the [Fooding listing](https://lefooding.com/en/shops/onoul) lists 11:00–18:00 and closure on Sundays and Mondays.
- **Café Templier:** third-party listings suggest weekday hours and weekend closure, but no official hours page was found; confirm directly with the venue.
- Other venues have not been independently re-verified in this pass. No venue was marked closed without sufficient evidence.
