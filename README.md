# ✂️ Lumière — Salon Appointment Booking System

A premium, modern salon booking system built with React, Tailwind CSS, and Firebase Firestore.

## ✨ Features

- **Customer Booking Flow** — 4-step wizard: Service → Date & Time → Details → Confirm
- **Service Catalog** — 10 services across Hair, Skin, Nails, Wellness, Packages
- **Calendar** — Date picker that blocks past dates and Sundays
- **Dynamic Time Slots** — 30-min slots; automatically blocks the full service duration
- **Slot Blocking** — Booked slots are fetched live from Firestore and disabled
- **Booking Confirmation** — Beautiful confirmation screen with full booking summary
- **Admin Dashboard** — Real-time table of all appointments with stats, filters, search
- **Mobile Responsive** — Fully optimized for phones and tablets
- **Netlify Ready** — One-command deployment

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd salon-booking
npm install
```

### 2. Set Up Firebase

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project (e.g., `lumiere-salon`)
3. Click **"Add App" → Web** and register your app
4. Copy the `firebaseConfig` object shown
5. Open `src/firebase/config.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123:web:abc123",
};
```

6. In Firebase Console, go to **Firestore Database → Create Database**
   - Start in **test mode** (for development)
   - Choose a region close to your users

### 3. Firestore Security Rules (for production)

Go to Firestore → Rules and paste:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /bookings/{bookingId} {
      allow read, create: if true;  // Public can book
      allow update, delete: if false; // Add auth for admin later
    }
  }
}
```

### 4. Run Locally

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deploy to Netlify

### Option A — Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=build
```

### Option B — Netlify UI

1. Push your repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import from Git"
3. Select your repo
4. Build command: `npm run build`
5. Publish directory: `build`
6. Click **Deploy**

The `netlify.toml` and `public/_redirects` are already configured for SPA routing.

---

## 🗂 Project Structure

```
salon-booking/
├── public/
│   ├── index.html
│   └── _redirects          ← Netlify SPA routing
├── src/
│   ├── firebase/
│   │   └── config.js       ← 🔑 PUT YOUR FIREBASE KEYS HERE
│   ├── hooks/
│   │   └── useBookings.js  ← Firestore read/write logic
│   ├── utils/
│   │   └── services.js     ← Service data, time slots, formatters
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── StepIndicator.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── Calendar.jsx
│   │   ├── TimeSlotPicker.jsx
│   │   └── BookingConfirmation.jsx
│   ├── pages/
│   │   ├── BookingPage.jsx  ← Customer-facing booking wizard
│   │   └── AdminPage.jsx    ← Admin dashboard
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
├── netlify.toml
└── package.json
```

---

## 🎨 Customization

### Change services
Edit `src/utils/services.js` — update the `SERVICES` array with your real services, prices (in paise/₹), and durations.

### Change salon name & branding
- Salon name: search for "Lumière" in `Header.jsx`, `BookingPage.jsx`, `AdminPage.jsx`
- Colors: edit `tailwind.config.js` → `colors.blush` and `colors.sage`
- Fonts: edit `src/index.css` Google Fonts import

### Change business hours / slots
Edit `TIME_SLOTS` in `src/utils/services.js`

### Change closed days
In `Calendar.jsx`, `isSunday` controls closed days. Modify `getDay(d) === 0` to block other days.

---

## 📦 Tech Stack

| Layer | Tech |
|-------|------|
| UI | React 18 |
| Styling | Tailwind CSS 3 |
| Database | Firebase Firestore |
| Routing | React Router 6 |
| Icons | Lucide React |
| Dates | date-fns |
| Deploy | Netlify |
