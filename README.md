# The Strength Co. — Landing Page

A static landing page for **The Strength Co.**, a neighborhood strength and conditioning gym.

## What this is

A single-page marketing site that introduces the gym, lists its classes, presents membership tiers, introduces the trainers, and provides visitor information. It is designed to convert a visitor into a prospective member — either by encouraging them to book a trial session or to visit the gym in person.

## Target user

Local residents and commuters looking for a gym with structured strength and conditioning classes. The page is for someone who wants to know:
- What classes does this gym offer?
- How much does a membership cost?
- Who are the trainers?
- Where is the gym and when is it open?

## What's included

- **Header / Navbar** — brand name and anchor links to sections
- **Hero** — headline, subheadline, primary call-to-action ("Start Your Free Trial")
- **Classes** — four class cards (Yoga, HIIT, Spin, Strength)
- **Pricing** — three membership tiers (Basic, Standard, Premium)
- **Trainers** — three trainer cards with photo, name, specialty
- **Inside the Studio** — two-image gallery with captions
- **Visit Us** — hours, address, static map, contact form
- **Footer** — copyright, social links, back-to-top

## Tech stack

- **HTML5** — semantic markup
- **CSS3** — custom properties, flexbox, grid via Bootstrap, responsive design
- **Bootstrap 5.3.3** — grid system, components, utilities (via CDN)
- **Bootstrap Icons** — icons for social links and UI
- **Google Fonts** — display typography

**No JavaScript.** Except for Bootstrap's own bundle (needed for the mobile navbar collapse).

## How to run

Open `index.html` in a browser. No build step, no server required.

For development, use a local server (e.g., VS Code Live Server) to avoid `file://` path issues with assets.

## Project structure

gym-static/
├── index.html
├── styles.css
├── README.md
├── PROJECT_PLAN.md
└── assets/
    └── images/
        ├── hero-gym.jpg
        ├── class-yoga.jpg
        ├── class-hiit.jpg
        ├── class-spin.jpg
        ├── class-strength.jpg
        ├── trainer-1.jpg
        ├── trainer-2.jpg
        ├── trainer-3.jpg
        ├── gallery-1.jpg
        ├── gallery-2.jpg
        └── visitor-map.png


## Accessibility

- Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- Descriptive `alt` text on all images
- Proper `<label>` associations on all form inputs
- WCAG AA color contrast (4.5:1 normal text, 3:1 large text)
- Keyboard-navigable navbar and form

## Responsive design

Verified at three viewports:
- **375px** — mobile
- **768px** — tablet
- **1440px** — desktop

## Non-goals

- No online booking or trial-session scheduling
- No payment processing
- No user accounts or login
- No custom JavaScript
- No backend or API integration
- No dark mode
- No multi-page routing

## License

Personal portfolio project. Not intended for commercial use.