import type {
  ServiceOccasion,
  PackageDeal,
  Testimonial,
  FAQItem,
} from '../types/limo';

export const SERVICE_OCCASIONS: ServiceOccasion[] = [
  {
    id: 'weddings',
    title: 'Weddings & Bridal Entourage',
    subtitle: 'White-Glove Ceremony Arrivals',
    description:
      'Arrive in timeless elegance with coordinated bridal ribbons, red-carpet rollout, chilled refreshments, and unhurried photo-session waiting time.',
    highlights: ['Satin Hood Ribbons', 'Red Carpet Arrival', 'Champagne Flute Service'],
    iconName: 'Crown',
    recommendedCategory: 'Stretch Limousines',
  },
  {
    id: 'matric-proms',
    title: 'Matric Dances & Prom Nights',
    subtitle: 'Unforgettable Grand Entrances',
    description:
      'Make heads turn from the driveway to the red carpet. Up to 10 friends travel together in LED-lit leather luxury with concert-grade Bluetooth audio.',
    highlights: ['Group Photo Stops', 'LED Starlight Cabin', 'Safe Parent-Verified Return'],
    iconName: 'GraduationCap',
    recommendedCategory: 'Stretch Limousines',
  },
  {
    id: 'airport-vip',
    title: 'Airport & Private Jet Transfers',
    subtitle: 'Flight-Tracked Punctuality',
    description:
      'Seamless door-to-terminal and FBO tarmac transfers. We monitor your flight in real time so your chauffeur is always waiting—even if you land early or late.',
    highlights: ['60 Min Free Wait Time', 'Real-Time Flight Tracking', 'Luggage Concierge'],
    iconName: 'Plane',
    recommendedCategory: 'Luxury SUVs',
  },
  {
    id: 'corporate',
    title: 'Corporate & Diplomatic Roadshows',
    subtitle: 'Discreet Executive Mobility',
    description:
      'Transform travel time into productive boardroom time. Whisper-quiet Maybach cabins, high-speed 5G Wi-Fi, NDA-bound chauffeurs, and consolidated monthly invoicing.',
    highlights: ['5G Cabin Wi-Fi', 'Multi-Stop Itineraries', 'Corporate Account Billing'],
    iconName: 'Briefcase',
    recommendedCategory: 'Executive Sedans',
  },
  {
    id: 'vip-nights',
    title: 'VIP Celebrations & Galas',
    subtitle: 'Birthdays, Anniversaries & Concerts',
    description:
      'Skip parking and designated-driver worries. Your private chauffeur stays on standby all evening for multi-venue nightlife, award galas, and milestone birthdays.',
    highlights: ['As-Directed Standby', 'Illuminated Ice Bar', 'Door-to-Door Security'],
    iconName: 'Sparkles',
    recommendedCategory: 'VIP Sprinters',
  },
  {
    id: 'wine-tours',
    title: 'Private Wine & Coastal Tours',
    subtitle: 'Curated Full-Day Charters',
    description:
      'Explore premier estates and scenic coastal routes at your own pace in a climate-controlled lounge with ample space for cases and gourmet hampers.',
    highlights: ['Custom Estate Route', '6–10 Hour Charters', 'Chilled Cooler Onboard'],
    iconName: 'Wine',
    recommendedCategory: 'VIP Sprinters',
  },
];

export const PACKAGES: PackageDeal[] = [
  {
    id: 'silver-transfer',
    name: 'Executive Transfer',
    tier: 'Point-to-Point / Airport',
    price: 220,
    durationLabel: 'Flat Rate Transfer',
    description:
      'Precision airport or city-to-city chauffeur service in our Obsidian Mercedes-Maybach or Escalade ESV.',
    inclusions: [
      'Up to 3–6 passengers with full luggage',
      'Real-time flight tracking & 60 min airport grace',
      'Terminal Meet & Greet with nameboard',
      'Complimentary chilled water & 5G Wi-Fi',
    ],
    recommendedVehicleId: 'maybach-s680-executive',
  },
  {
    id: 'gold-celebration',
    name: 'Royal Red Carpet',
    tier: 'Weddings & Matric Favorite',
    price: 690,
    durationLabel: '3-Hour Stretch Charter',
    popular: true,
    description:
      'Our signature white Mercedes-Benz Stretch Limousine experience designed for grand entrances and unforgettable photos.',
    inclusions: [
      'Up to 8 guests in crimson & ivory leather lounge',
      'Royal Red Carpet rollout & satin hood ribbons',
      'Illuminated crystal bar with ice & glassware',
      'Uniformed chauffeur & 30-min early staging',
    ],
    recommendedVehicleId: 'mercedes-stretch-royal',
  },
  {
    id: 'platinum-full-day',
    name: 'Platinum VIP Charter',
    tier: 'Full-Day / Group Bespoke',
    price: 1290,
    durationLabel: '6-Hour All-Inclusive',
    description:
      'Dedicated multi-stop charter for bridal parties, executive roadshows, or private estate tours in our Sprinter Jet Lounge or Stretch Fleet.',
    inclusions: [
      'Up to 12 guests with 43" 4K Smart TV & Wi-Fi',
      'Unlimited stops within metropolitan region',
      'Stocked non-alcoholic refreshment galley',
      'Dedicated dispatch coordinator on 24/7 standby',
    ],
    recommendedVehicleId: 'mercedes-sprinter-jet-lounge',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Amara & Thabo Ndlovu',
    roleOrEvent: 'Royal Wedding Ceremony',
    rating: 5,
    quote:
      'Seeing the white Mercedes stretch pull up with the red ribbons and red carpet literally took my breath away. Our chauffeur was early, patient during photos, and kept the cabin spotless.',
    vehicleUsed: 'Mercedes-Benz S-Class Royal Stretch',
  },
  {
    id: 't2',
    clientName: 'Jonathan Vance',
    roleOrEvent: 'Managing Director, Vance Capital',
    rating: 5,
    quote:
      'We use their Maybach and Escalade fleet for every visiting board member. Flight tracking is flawless, drivers are discreet, and billing is effortless.',
    vehicleUsed: 'Mercedes-Maybach S680',
  },
  {
    id: 't3',
    clientName: 'Chloe Hendricks',
    roleOrEvent: 'Matric Dance Group of 8',
    rating: 5,
    quote:
      'The red-and-white interior with the LED bar looked unreal in our photos! Our parents loved the live arrival updates and knowing we had a professional chauffeur all night.',
    vehicleUsed: 'Lincoln Town Car Signature Stretch',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How far in advance should I reserve a stretch limousine or chauffeur?',
    answer:
      'For weddings, matric dances, and weekend events, we recommend booking 4 to 8 weeks in advance to guarantee your preferred white or black stretch vehicle. Executive sedans and airport transfers can often be confirmed with as little as 4 hours’ notice via our 24/7 dispatch.',
  },
  {
    id: 'faq-2',
    question: 'What is included in your wedding and red-carpet packages?',
    answer:
      'Every wedding and celebration charter includes a uniformed senior chauffeur arriving 20–30 minutes early for staging, a plush red carpet rollout, crystal glassware with ice buckets, chilled bottled water, and custom satin hood ribbons.',
  },
  {
    id: 'faq-3',
    question: 'What happens if my flight is delayed for an airport pickup?',
    answer:
      'We track all commercial and private FBO flights in real time using your flight number. If your flight is delayed or arrives early, your chauffeur automatically adjusts pickup time at no extra cost, and you receive 60 minutes of complimentary waiting time after touchdown.',
  },
  {
    id: 'faq-4',
    question: 'Can we inspect the limousine interior or customize decorations before the event?',
    answer:
      'Yes! Private showroom viewings can be scheduled by appointment, and we are happy to match ribbon colors, floral accents, or custom playlist/beverage requests prior to your charter.',
  },
  {
    id: 'faq-5',
    question: 'What is your cancellation and deposit policy?',
    answer:
      'Reservations require a 30% booking deposit to lock in your vehicle. Point-to-point and airport transfers enjoy free cancellation up to 24 hours prior to pickup. Event and stretch charters may be rescheduled up to 14 days before the event date.',
  },
];
