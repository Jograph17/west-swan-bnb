# West Swan B&B

A beautiful, modern website for **West Swan Bed & Breakfast** — a 5-star rated B&B located in the heart of Western Australia's Swan Valley wine region.

![West Swan B&B](https://img.shields.io/badge/⭐-5.0%20Rating-FFD700?style=for-the-badge) ![GitHub Pages](https://img.shields.io/badge/🌐-GitHub%20Pages-blue?style=for-the-badge)

---

## Features

- **Responsive Design** — Looks stunning on desktop, tablet, and mobile
- **Smooth Animations** — Elegant scroll-triggered animations throughout
- **Gallery Lightbox** — Browse beautiful property photos in an immersive view
- **Mobile Navigation** — Hamburger menu for seamless mobile experience
- **Contact Form** — Easy inquiry submission with validation
- **Booking Integration** — Direct links to Booking.com and phone booking
- **Google Reviews** — Showcases the perfect 5.0 rating
- **Accessibility** — Semantic HTML, keyboard navigation, and screen reader support

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic markup |
| CSS3 | Styling with animations & variables |
| Vanilla JavaScript | Interactivity (no frameworks needed) |
| GitHub Pages | Free, fast hosting |

## Sections

1. **Hero** — Immersive full-screen landing with booking CTA
2. **About** — Property story and unique selling points
3. **Rooms** — Accommodation showcase with details
4. **Gallery** — Photo gallery with lightbox viewer
5. **Reviews** — Guest testimonials and Google rating
6. **Contact** — Map, phone, email, and inquiry form
7. **Footer** — Quick links and booking information

## Getting Started

### Local Development

Simply open `index.html` in your browser — no build tools required!

```bash
# Clone the repository
git clone https://github.com/Jograph17/west-swan-bnb.git

# Open in browser
open index.html
```

### Deploy to GitHub Pages

1. Push your changes to the `main` branch
2. Go to **Settings** → **Pages**
3. Select **"Deploy from a branch"** → **`main`** → **`/ (root)`**
4. Your site will be live at `https://jograph17.github.io/west-swan-bnb/`

## Project Structure

```
west-swan-bnb/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles and animations
├── js/
│   └── main.js         # Interactivity and effects
├── assets/             # Images and media (add your photos here)
├── .gitignore
└── README.md
```

## Customisation

### Colours

The colour palette uses CSS custom properties for easy theming. Edit the `:root` section in `css/styles.css`:

| Variable | Default | Description |
|----------|---------|-------------|
| `--color-primary` | `#2D5016` | Deep forest green |
| `--color-accent` | `#8B7355` | Warm brown |
| `--color-gold` | `#B8860B` | Elegant gold |
| `--color-cream` | `#FDF8F0` | Background cream |

### Images

Replace the placeholder images with your own photos:
- Add images to the `assets/` folder
- Update `src` attributes in `index.html`
- Recommended hero image: 1920×1080px
- Recommended room images: 800×600px
- Recommended gallery images: 1200×800px

## Contact

**West Swan B&B**
- Phone: [0490 060 349](tel:0490060349)
- Booking: [Book on Booking.com](https://www.booking.com)
- Location: West Swan, Western Australia

## License

This project is open source and available under the [MIT License](LICENSE).

---

*Built with care for West Swan Bed & Breakfast — Western Australia's finest B&B experience.*
