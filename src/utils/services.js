// src/utils/services.js

export const SERVICES = [
  {
    id: "haircut-blowdry",
    name: "Haircut & Blow-dry",
    duration: 60,
    price: 1200,
    category: "Hair",
    description: "Precision cut tailored to your face shape, finished with a professional blow-dry.",
    icon: "✂️",
  },
  {
    id: "color-full",
    name: "Full Color Treatment",
    duration: 120,
    price: 3500,
    category: "Hair",
    description: "Complete root-to-tip color transformation with ammonia-free, nourishing dyes.",
    icon: "🎨",
  },
  {
    id: "highlights",
    name: "Highlights & Balayage",
    duration: 150,
    price: 4500,
    category: "Hair",
    description: "Hand-painted balayage or foil highlights for a sun-kissed, natural effect.",
    icon: "✨",
  },
  {
    id: "keratin",
    name: "Keratin Treatment",
    duration: 180,
    price: 5500,
    category: "Hair",
    description: "Frizz-free smoothing treatment that lasts up to 5 months.",
    icon: "💆",
  },
  {
    id: "facial-classic",
    name: "Classic Facial",
    duration: 60,
    price: 1800,
    category: "Skin",
    description: "Deep cleanse, exfoliation, and moisturizing facial tailored to your skin type.",
    icon: "🌿",
  },
  {
    id: "facial-gold",
    name: "Gold Radiance Facial",
    duration: 90,
    price: 3200,
    category: "Skin",
    description: "Luxury 24k gold-infused facial for brightening and anti-aging results.",
    icon: "🏅",
  },
  {
    id: "manicure",
    name: "Gel Manicure",
    duration: 60,
    price: 900,
    category: "Nails",
    description: "Long-lasting gel polish manicure with cuticle care and hand massage.",
    icon: "💅",
  },
  {
    id: "pedicure-spa",
    name: "Spa Pedicure",
    duration: 75,
    price: 1100,
    category: "Nails",
    description: "Relaxing foot soak, scrub, nail shaping, and gel polish finish.",
    icon: "🦶",
  },
  {
    id: "massage-swedish",
    name: "Swedish Massage",
    duration: 60,
    price: 2200,
    category: "Wellness",
    description: "Full-body relaxation massage using traditional Swedish techniques.",
    icon: "💆‍♀️",
  },
  {
    id: "bridal-package",
    name: "Bridal Package",
    duration: 240,
    price: 12000,
    category: "Packages",
    description: "Complete bridal prep: hair, makeup, manicure & pedicure, and facial.",
    icon: "👰",
  },
];

export const CATEGORIES = ["All", ...new Set(SERVICES.map((s) => s.category))];

export const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30",
];

export const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

export const formatDuration = (minutes) => {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}h ${m}min` : `${h}h`;
};
