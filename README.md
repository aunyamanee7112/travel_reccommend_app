# Wanderly – Travel Recommendation Website

A travel recommendation website built with plain HTML, CSS and JavaScript (no framework).

## Pages
- `travel_recommendation.html` – Home page with navbar, search bar, Search / Reset buttons, background image, introduction and social media icons
- `about_us.html` – Company information and team members with their roles
- `contact_us.html` – Contact form (name, email, message, submit)

## Features
- Fetches data from `travel_recommendation_api.json` using the Fetch API
- Keyword search that accepts variations such as `beach`, `beaches`, `Beach`, `BEACH` (also `temple` / `temples`, `country` / `countries`, or a country name like `Japan`)
- Results appear only after clicking **Search**, shown as cards in a CSS grid
- **Reset** button clears the search box and results
- Shows the current local time for each recommended place

## Run locally
`fetch()` does not work when the file is opened directly with `file://`, so use a local server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/travel_recommendation.html

Photos: Unsplash.
