// Static content for iTowers Exente community portal

export const SOCIETY = {
  name: "iTowers Exente",
  subtitle: "A Kolte-Patil Community",
  email: "iaoa@itowersexente.com",
  tagline: "Future-proof spaces in the heart of Electronic City",
  location: "Konappana Agrahara, Electronic City, Bengaluru",
  mapsUrl: "https://maps.app.goo.gl/hToyqxHZ79yn1zj78",
  stats: [
    { value: "438", label: "Homes" },
    { value: "5", label: "Towers" },
    { value: "24", label: "Floors" },
    { value: "4", label: "Acres" },
  ],
};

// Residents is the highlighted button in the navbar, not a plain link.
export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/amenities", label: "Amenities" },
  { to: "/community", label: "Community" },
  { to: "/visitors", label: "Visitors" },
  { to: "/policies", label: "Policies" },
  { to: "/contact", label: "Contact" },
];

export const AMENITIES = [
  {
    title: "Rooftop Infinity Pool",
    desc: "A sky-high pool with city views — the soul of weekends at Exente.",
    image: "/images/rooftop_pool.jpg",
    span: "md:col-span-7 md:row-span-2",
  },
  {
    title: "Aristotle Digital Library",
    desc: "5,000+ titles, newspapers and a quiet reading lounge.",
    image: "/images/lounge.jpg",
    span: "md:col-span-5",
  },
  {
    title: "Clubhouse & Banquet",
    desc: "Indoor games, party hall and lounge for residents.",
    image: "/images/lounge.jpg",
    span: "md:col-span-5",
  },
  {
    title: "Landscaped Gardens",
    desc: "Themed gardens with shaded walks and bird-friendly planting.",
    image: "/images/gardens.jpg",
    span: "md:col-span-4",
  },
  {
    title: "Tennis & Basketball Courts",
    desc: "Professional courts maintained for daily play.",
    image: "/images/tennis.jpg",
    span: "md:col-span-4",
  },
  {
    title: "State-of-the-art Gym",
    desc: "Cardio, free weights and dedicated yoga studio.",
    image: "/images/gym.jpg",
    span: "md:col-span-4",
  },
  {
    title: "Kids' Play Zone & Pool",
    desc: "Safe zones designed for ages 2 — 12.",
    image: "/images/kids_play.jpg",
    span: "md:col-span-6",
  },
  {
    title: "Jogging Track & Party Lawn",
    desc: "A 600m loop circling open lawns and seating decks.",
    image: "/images/pergola.jpg",
    span: "md:col-span-6",
  },
  {
    title: "Crèche",
    desc: "Safe, nurturing childcare within the community",
    image: "https://images.pexels.com/photos/1001914/pexels-photo-1001914.jpeg?auto=compress&cs=tinysrgb&w=800",
    span: "md:col-span-12",
  },
];

export const VENDORS = [
  {
    name: "Riri Mart",
    category: "Supermarket",
    offer: "Near Clubhouse entry",
    image: "/images/clubhouse.jpg",
  },
  {
    name: "Immanuvel Cleaners",
    category: "Laundry & Dry Clean",
    offer: "Pickup & delivery available",
    image: "https://images.pexels.com/photos/37100665/pexels-photo-37100665.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Gym Personal Trainers",
    category: "Fitness · In-society",
    offer: "One-on-one sessions",
    image: "/images/gym.jpg",
  },
  {
    name: "Squash Trainers",
    category: "Sports · In-society",
    offer: "Group & individual coaching",
    image: "/images/tennis.jpg",
  },
  {
    name: "Music Classes",
    category: "Classes · In-society",
    offer: "All instruments & vocals",
    image: "https://images.pexels.com/photos/4088009/pexels-photo-4088009.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Dance Classes",
    category: "Classes · In-society",
    offer: "Bollywood, classical & more",
    image: "https://images.pexels.com/photos/3662845/pexels-photo-3662845.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Yoga Classes",
    category: "Wellness · In-society",
    offer: "Morning & evening batches",
    image: "https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Football",
    category: "Sports · In-society",
    offer: "Weekend matches & coaching",
    image: "https://images.pexels.com/photos/47730/the-ball-stadion-football-the-pitch-47730.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Basketball",
    category: "Sports · In-society",
    offer: "Open court & coaching",
    image: "/images/basketball.jpg",
  },
  {
    name: "Tennis",
    category: "Sports · In-society",
    offer: "Court bookings via FM",
    image: "/images/tennis.jpg",
  },
  {
    name: "Skating",
    category: "Sports · In-society",
    offer: "Kids & adults welcome",
    image: "https://images.pexels.com/photos/32317097/pexels-photo-32317097.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Cricket",
    category: "Sports · In-society",
    offer: "Practice nets available",
    image: "https://images.pexels.com/photos/13509805/pexels-photo-13509805.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    name: "Crèche",
    category: "Childcare · In-society",
    offer: "Safe & nurturing environment",
    image: "https://images.pexels.com/photos/1001914/pexels-photo-1001914.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
];

// Society events shown on the Community page. The first photo is the cover.
export const SOCIETY_EVENTS = [
  {
    title: "Independence Day Celebration",
    date: "AUGUST 15, 2026",
    desc: "Flag hoisting, cultural performances and refreshments for all residents at the clubhouse lawn.",
    photos: [
      "/images/Independence Day 2026/WhatsApp Image 2026-10-04 at 19.45.26.jpeg",
      "/images/Independence Day 2026/WhatsApp Image 2026-10-04 at 19.45.26 (1).jpeg",
    ],
    videos: [],
  },
  {
    title: "Ganesh Chaturthi",
    date: "SEPTEMBER 2026",
    desc: "Community puja, aarti, prasad distribution and eco-friendly Ganesh idol immersion.",
    photos: [
      "/images/Ganesh Chaturthi 2025/WhatsApp Image 2026-10-04 at 17.36.15.jpeg",
      "/images/Ganesh Chaturthi 2025/WhatsApp Image 2026-10-04 at 17.36.16 (1).jpeg",
      "/images/Ganesh Chaturthi 2025/WhatsApp Image 2026-10-04 at 17.36.16.jpeg",
      "/images/Ganesh Chaturthi 2025/WhatsApp Image 2026-10-04 at 17.39.45.jpeg",
      "/images/Ganesh Chaturthi 2025/WhatsApp Image 2026-10-04 at 17.39.46.jpeg",
    ],
    videos: [
      "/images/Ganesh Chaturthi 2025/WhatsApp Video 2026-10-04 at 17.39.44.mp4",
      "/images/Ganesh Chaturthi 2025/WhatsApp Video 2026-10-04 at 17.39.45.mp4",
      "/images/Ganesh Chaturthi 2025/WhatsApp Video 2026-10-04 at 17.39.46.mp4",
    ],
  },
];

// Sponsors on the home page. Empty slots up to three show "Your brand here".
// { name, tagline, cta, url, img }
export const SPONSORS = [];

export const POLICIES = [
  {
    title: "Move-in / Move-out",
    href: "/sops/move-in-move-out.html",
    points: [
      "Submit move-in form 48 hours prior at the management office.",
      "Lifts to be padded by Facility Team before any furniture movement.",
      "Movement timing: 8:00 AM — 7:00 PM only, except Sundays.",
    ],
  },
  {
    title: "Pets",
    points: [
      "Pets are welcome — please register them with the management.",
      "Leash inside common areas at all times.",
      "Owners are responsible for cleaning after their pets.",
    ],
  },
  {
    title: "Waste Segregation",
    points: [
      "Green bin: wet / organic waste, collected daily before 9 AM.",
      "Blue bin: dry / recyclable waste, collected Mon, Wed, Fri.",
      "Red bin: sanitary / hazardous waste, sealed in red bags.",
    ],
  },
  {
    title: "Flat Leakages",
    points: [
      "Upper flat owners bear waterproofing costs for source repair.",
      "Lower flat owners bear interior repainting after the issue is fixed.",
      "Raise tickets via the management office for joint inspection.",
    ],
  },
  {
    title: "Common Area Etiquette",
    points: [
      "No smoking in lifts, lobbies, gym, pool or clubhouse.",
      "Children under 10 must be accompanied by adults at the pool.",
    ],
  },
];
