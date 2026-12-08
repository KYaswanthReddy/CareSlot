# CareSlot

CareSlot is a modern healthcare appointment and clinic slot booking web application designed to help patients discover verified doctors, inspect real-time slot availability, compare partner clinics, and book visits in seconds.

## Features

- **Smart Doctor, Insurance & Mode Discovery**: Search by doctor name, clinic, insurance plan, or language; filter by medical specialty and visit mode (In-person / Video); and sort by rating, fee, or open slot count.
- **Interactive Hero Slot Preview**: Select a live time slot directly on the hero card and jump straight into confirmation.
- **Partner Clinics Directory**: Inspect neighborhood clinics, average wait times, hours, and parking details, and filter open doctor slots with one click.
- **Preventive Care Guides**: Open interactive visit preparation checklists for wellness physicals, telehealth visits, and cardiology checkups.
- **Real-Time Slot Picker & Conflict Guard**: Browse available slots per provider, add visit notes, prevent double-booking, and manage saved bookings in `localStorage`.
- **Clinic Onboarding & Accessibility**: Request clinic network onboarding via modal, Escape-key closing across all overlays, and responsive mobile/tablet layouts.

## Project Structure

```text
CareSlot/
├── index.html
├── styles/
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   ├── sections.css
│   └── responsive.css
├── data/
│   ├── specialties.js
│   ├── doctors.js
│   ├── clinics.js
│   ├── resources.js
│   ├── testimonials.js
│   └── faqs.js
├── scripts/
│   ├── a11y.js
│   ├── storage.js
│   ├── renderDoctors.js
│   ├── renderClinics.js
│   ├── renderGuides.js
│   ├── filters.js
│   ├── booking.js
│   ├── appointments.js
│   ├── partnerModal.js
│   ├── faq.js
│   ├── newsletter.js
│   └── main.js
└── tests/
    └── homepage.test.mjs
```

## Running Locally

Open `index.html` directly in a browser or serve the directory with any static server:

```bash
npx serve .
```

Run tests with Node.js (v20+):

```bash
npm test
```

## License

MIT — see [LICENSE](./LICENSE).
