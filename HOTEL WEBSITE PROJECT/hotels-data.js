// Mock Hotel Data for Roamify travel platform
const hotelsData = [
  {
    id: "h1",
    name: "Grand Resort & Spa",
    location: "Maldives",
    price: 450,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Escape to an idyllic paradise of white sand beaches and pristine blue lagoons. The Grand Resort & Spa in the Maldives offers luxurious overwater villas with private plunge pools, a world-class underwater restaurant, and custom wellness therapies designed to rejuvenate your body and soul. Indulge in snorkeling, sunset cruises, and infinite ocean horizons.",
    amenities: ["WiFi", "Pool", "Spa", "Gym", "AC", "Restaurant"]
  },
  {
    id: "h2",
    name: "Alpine Chalet & Retreat",
    location: "Zermatt, Switzerland",
    price: 320,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Experience the ultimate alpine luxury nestled in the breathtaking Zermatt valley. This handcrafted wooden chalet offers sweeping views of the iconic Matterhorn, comfortable stone fireplaces, an outdoor heated jacuzzi, and ski-in/ski-out convenience. Spend your days exploring snowy slopes and your evenings sipping fine wine by the fire.",
    amenities: ["WiFi", "Pool", "Gym", "AC", "Fireplace", "Bar"]
  },
  {
    id: "h3",
    name: "Tokyo Skyline Suites",
    location: "Tokyo, Japan",
    price: 280,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Immerse yourself in the futuristic vibrancy of Tokyo from this elevated luxury sanctuary. Located in the heart of Shinjuku, our suites boast floor-to-ceiling windows, smart-home tech systems, and stunning neon views of the metropolis. Enjoy the Michelin-starred dining on site or step outside to explore historic temples and local markets.",
    amenities: ["WiFi", "Gym", "AC", "Bar", "Smart TV"]
  },
  {
    id: "h4",
    name: "The Manhattan Prestige",
    location: "New York, USA",
    price: 350,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522083165195-342750297f05?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A legendary boutique experience minutes away from Central Park and Times Square. Featuring historic architecture beautifully blended with industrial-chic interiors, The Manhattan Prestige offers expansive loft-style rooms, a private rooftop cocktail lounge, and unparalleled service. Experience NYC with luxury and comfort.",
    amenities: ["WiFi", "Gym", "AC", "Restaurant", "Rooftop Lounge"]
  },
  {
    id: "h5",
    name: "Amalfi Coast Villa",
    location: "Positano, Italy",
    price: 420,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486016006115-74a41448aea2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Perched high on the rugged cliffs of Positano, this breathtaking Mediterranean villa offers panoramic vistas of the pastel-colored coastline and cobalt blue waters. Experience premium Italian hospitality with beautiful terracotta tile designs, private lemon orchards, local organic breakfast, and direct stairway access to beach clubs.",
    amenities: ["WiFi", "Pool", "Spa", "AC", "Breakfast", "Private Beach"]
  },
  {
    id: "h6",
    name: "Serengeti Oasis Lodge",
    location: "Serengeti, Tanzania",
    price: 390,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Live amidst nature's greatest theater in a highly luxurious, glass-walled safari lodge. Wake up to majestic elephants and giraffes wandering past your terrace. Experience twice-daily professional game drives, private bush dinners under starlit skies, and a stunning infinity pool overlooking a natural active watering hole.",
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Safari Tours", "All-Inclusive"]
  },
  {
    id: "h7",
    name: "Santorini Blue Horizon",
    location: "Santorini, Greece",
    price: 290,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1469796466635-455ede028cfd?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1469796466635-455ede028cfd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Immerse yourself in Santorini's classic whitewashed elegance. Features stunning cave suites carved out of the volcanic cliffside, boasting absolute privacy, heated infinity pools, and perfect front-row views of the famous Aegean sea sunsets. Indulge in private catamaran tours and wine tastings.",
    amenities: ["WiFi", "Pool", "AC", "Breakfast", "Hot Tub"]
  },
  {
    id: "h8",
    name: "Royal Palace Hotel",
    location: "Paris, France",
    price: 380,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Live like French royalty in this meticulously restored 19th-century palace in the heart of Paris. Located just steps from the Louvre, the hotel features elegant crystal chandeliers, velvet tapestries, and a private botanical courtyard garden. Sip classic afternoon tea or dine at our grand double Michelin-starred bistro.",
    amenities: ["WiFi", "Spa", "Gym", "AC", "Restaurant", "Room Service"]
  }
];

// Attach to window object for global visibility across scripts
window.hotelsData = hotelsData;
