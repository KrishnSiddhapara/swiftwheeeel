# SwiftWheel Website

Modern multi-page frontend prototype for **SwiftWheel** — "Smarter Rides for Smarter Cities".

## Pages

- `index.html` — Home page
- `login.html` — Login form
- `register.html` — Registration form with client-side validation
- `bikes.html` — Bike listing with search/filter
- `booking.html` — Booking flow with live price calculation
- `admin.html` — Admin dashboard UI

## Tech Stack

- HTML5 + CSS3
- Bootstrap 5
- Vanilla JavaScript
- Google Fonts (Poppins + Open Sans)

## Folder Structure

```text
swiftwheeeel/
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
├── admin.html
├── bikes.html
├── booking.html
├── index.html
├── login.html
├── register.html
└── README.md
```

## Future MERN Scalability Notes

This static frontend is structured so it can be migrated to a MERN architecture:

- Reusable UI sections can map to React components (Navbar, cards, forms, dashboard widgets).
- Form logic in `assets/js/main.js` can migrate to React hooks and validation libraries.
- Bike listing/search/filter and booking calculation flows are separated and ready for API integration.
- Admin dashboard placeholders are ready for JWT-protected API-backed metrics and MongoDB-driven datasets.

## Preview Troubleshooting

If your IDE/browser preview blocks CDN requests, Bootstrap may not load.
This project includes `assets/css/bootstrap-fallback.css` so layouts still render in restricted previews.
For best results, run with a local static server from the repo root:

```bash
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000/index.html`.
