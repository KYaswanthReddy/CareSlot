# CareSlot

CareSlot is a modern healthcare appointment and clinic slot booking web application designed to help patients discover verified doctors, inspect real-time slot availability, and book visits in seconds.

## Features

- **Smart Doctor & Specialty Discovery**: Search by doctor name, clinic, or symptom and filter by medical specialty.
- **Real-Time Slot Picker**: Browse available morning, afternoon, and evening slots per provider and book instantly.
- **My Appointments Drawer**: View, manage, and cancel upcoming bookings persisted locally via `localStorage`.
- **Responsive Design**: Accessible layout tailored for desktop, tablet, and mobile viewports.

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
│   ├── testimonials.js
│   └── faqs.js
├── scripts/
│   ├── storage.js
│   ├── renderDoctors.js
│   ├── filters.js
│   ├── booking.js
│   ├── appointments.js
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
