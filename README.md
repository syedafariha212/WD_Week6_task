# BREW & BLOOM — Premium Café Website

**Tagline:** A little pause. A lot of flavour.

A responsive multi-page café website built with semantic HTML5, CSS3 and vanilla JavaScript. The original Stage 1 homepage and visual identity have been retained and extended.

## Pages
- `index.html` — homepage, featured favourites, brand preview and reservation CTA
- `menu.html` — searchable and filterable menu, product details popup, add-to-bag actions
- `cart.html` — persistent cart, quantity controls, remove items and subtotal
- `reservation.html` — validated reservation request form with confirmation state
- `about.html` — café story and brand values
- `contact.html` — contact details and validated contact form

## Features
- Responsive navigation with mobile menu
- Consistent ivory, espresso, mocha, sage and latte design system
- Playfair Display and Poppins typography
- Menu search and category filters
- Product detail modal
- Shopping cart stored in browser `localStorage` using `brewBloomCart`
- Cart quantity updates and item removal
- Reservation date validation and front-end form confirmations
- Newsletter front-end validation
- Accessible labels, live status messages and reduced-motion support

## Folder structure
```text
brew-and-bloom-stage-1/
├── index.html
├── menu.html
├── cart.html
├── reservation.html
├── about.html
├── contact.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── pages.css
├── js/
│   ├── main.js
│   └── pages.js
└── README.md
```

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Important demo notes
- Product and café photography loads from Unsplash, and fonts load from Google Fonts; internet access is needed for these external assets.
- Cart data is stored only in the visitor's browser.
- Reservation, contact, newsletter and checkout interactions are front-end demonstrations. They do not send messages, create a live booking, join a mailing list or process payments.
- Replace the sample contact details and location text with the real café information before presenting the site as a live business website.

## GitHub Pages
Upload the contents of this folder to the root of a public GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. The site will be published at the GitHub Pages URL shown in that section.
