import type { GalleryCategory, GalleryItem } from '../types/limo';

export const SHOWCASE_VIDEO = {
  src: '/media/limo-showcase.mp4',
  poster: '/media/limo-exterior-ribbon.png',
  title: 'The Royal White Stretch Limousine in Motion',
  subtitle:
    'Step inside our actual Mercedes-Benz stretch limousine—featuring custom crimson-and-white quilted leather seating, LED crystal champagne bar, and red-carpet chauffeur arrival.',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/media/limo-exterior-ribbon.png',
    title: 'Bridal Ribbon & Floral Exterior',
    caption: 'Pearl-white Mercedes-Benz stretch limousine dressed with red-and-white satin hood ribbons and roses.',
    category: 'Exterior & Red Carpet',
  },
  {
    id: 'gal-2',
    src: '/media/limo-interior-wide.png',
    title: 'Crimson & Ivory Leather Lounge',
    caption: 'Wrap-around two-tone leather seating with crimson carpet and dual champagne bar consoles.',
    category: 'Interior & Bar',
  },
  {
    id: 'gal-3',
    src: '/media/limo-redcarpet-bride.png',
    title: 'Red Carpet Bridal Arrival',
    caption: 'Uniformed door service with plush crimson carpet rollout for unforgettable wedding entrances.',
    category: 'Celebrations',
  },
  {
    id: 'gal-4',
    src: '/media/limo-bar-led.png',
    title: 'LED-Lit Crystal Champagne Bar',
    caption: 'Illuminated glassware console with stainless-steel ice buckets and mood lighting.',
    category: 'Interior & Bar',
  },
  {
    id: 'gal-5',
    src: '/media/limo-interior-tv.png',
    title: 'Entertainment & Mood Lighting',
    caption: 'Cabin HD screen, ambient purple bar lighting, and spacious rear lounge.',
    category: 'Interior & Bar',
  },
  {
    id: 'gal-6',
    src: '/media/limo-redcarpet-groom.png',
    title: 'VIP Groom & Entourage Step-Out',
    caption: 'Chauffeur-escorted arrival with custom wedding signage and red carpet.',
    category: 'Celebrations',
  },
  {
    id: 'gal-7',
    src: '/media/limo-interior-mirror.png',
    title: 'Starlight Mirror Ceiling',
    caption: 'Full-length mirror ceiling with multi-color LED accents and rear executive bench.',
    category: 'Interior & Bar',
  },
  {
    id: 'gal-8',
    src: '/media/limo-motorcade.png',
    title: 'VIP Escort & Motorcade',
    caption: 'Our white stretch limousine leading a coordinated wedding & VIP convoy.',
    category: 'Exterior & Red Carpet',
  },
  {
    id: 'gal-9',
    src: '/media/limo-family.png',
    title: 'Family & Cultural Celebrations',
    caption: 'Spacious, air-conditioned cabin enjoyed by guests of all ages.',
    category: 'Celebrations',
  },
];

export const FLEET_GALLERY_EXTRAS: GalleryItem[] = [
  {
    id: 'gal-10',
    src: '/images/hero-limo.jpg',
    title: 'Royal Stretch Night Arrival',
    caption: 'Pearl-white stretch limousine staged for evening gala and red-carpet arrivals.',
    category: 'Exterior & Red Carpet',
  },
  {
    id: 'gal-11',
    src: '/images/limo-interior.jpg',
    title: 'Bespoke Lounge Craftsmanship',
    caption: 'Hand-stitched lounge seating with ambient cabin lighting and privacy partition.',
    category: 'Interior & Bar',
  },
  {
    id: 'gal-12',
    src: '/images/executive-sedan.jpg',
    title: 'Mercedes-Maybach Executive Sedan',
    caption: 'Flagship black executive sedan tailored for diplomatic transfers and corporate roadshows.',
    category: 'Executive Fleet',
  },
  {
    id: 'gal-13',
    src: '/images/vip-suv.jpg',
    title: 'Cadillac Escalade ESV Platinum',
    caption: 'Commanding VIP SUV for security details, FBO tarmac pickups, and group transfers.',
    category: 'Executive Fleet',
  },
];

export const ALL_GALLERY_MEDIA: GalleryItem[] = [
  ...GALLERY_ITEMS,
  ...FLEET_GALLERY_EXTRAS,
];

export interface GalleryCategoryInfo {
  category: Exclude<GalleryCategory, 'All'>;
  tagline: string;
  description: string;
}

export const GALLERY_CATEGORY_DETAILS: GalleryCategoryInfo[] = [
  {
    category: 'Exterior & Red Carpet',
    tagline: 'Presence & Arrival',
    description:
      'Pearl-white stretch silhouettes, satin bridal ribbons, and coordinated VIP motorcade escorts.',
  },
  {
    category: 'Interior & Bar',
    tagline: 'Cabin Craftsmanship',
    description:
      'Crimson-and-ivory quilted leather lounges, LED crystal champagne bars, and starlight mirror ceilings.',
  },
  {
    category: 'Celebrations',
    tagline: 'Memorable Moments',
    description:
      'Red-carpet bridal step-outs, groom entourages, matric dances, and multi-generational family milestones.',
  },
  {
    category: 'Executive Fleet',
    tagline: 'Corporate & Aviation',
    description:
      'Mercedes-Maybach sedans and Escalade ESVs reserved for private FBOs and diplomatic itineraries.',
  },
];
