# Turn Style Salon Website

A premium salon demo website built with React, Vite, Tailwind CSS, Framer Motion, React Router, and Lucide Icons.

## Project Structure

```text
turnstyle-salon-website
public
src
  components
    Navbar.jsx
    Hero.jsx
    Services.jsx
    ServiceCard.jsx
    Gallery.jsx
    Testimonials.jsx
    BookingForm.jsx
    SpecialOffer.jsx
    MapSection.jsx
    CTASection.jsx
    WhatsAppButton.jsx
    Footer.jsx
    SEO.jsx
  pages
    Home.jsx
    ServicesPage.jsx
    GalleryPage.jsx
    BookingPage.jsx
    ContactPage.jsx
  data
    salonConfig.json
    services.json
  App.jsx
  main.jsx
  index.css
tailwind.config.js
postcss.config.js
vite.config.js
package.json
README.md
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Features

- Premium luxury salon design with Playfair Display and Poppins
- Multi-page React Router setup
- Animated service cards and gallery sections
- Booking form with client-side validation and success state
- Floating WhatsApp booking shortcut
- Embedded Google Map and contact information
- SEO metadata and LocalBusiness schema
- Mobile-responsive layout with fast-loading remote images

## Deployment

### Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Framework preset: `Vite`.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

### Netlify

1. Push the project to GitHub.
2. Create a new site from Git in Netlify.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

## Notes

- Replace demo gallery URLs with owned photography before production.
- Connect the booking form to a backend, email workflow, or CRM to capture real leads.
