export type VehicleCategory =
  | 'All'
  | 'Stretch Limousines'
  | 'Executive Sedans'
  | 'Luxury SUVs'
  | 'VIP Sprinters';

export type TripType =
  | 'Point-to-Point'
  | 'Hourly Charter'
  | 'Airport Transfer'
  | 'Wedding & Event';

export interface Vehicle {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<VehicleCategory, 'All'>;
  passengers: number;
  luggage: number;
  hourlyRate: number;
  minHours: number;
  airportFlatRate: number;
  image: string;
  interiorImage: string;
  badge?: string;
  description: string;
  amenities: string[];
  specifications: {
    exteriorColor: string;
    interiorTrim: string;
    entertainment: string;
    refreshments: string;
  };
}

export interface ServiceOccasion {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  iconName: 'Crown' | 'Plane' | 'Briefcase' | 'Sparkles' | 'GraduationCap' | 'Wine';
  recommendedCategory: Exclude<VehicleCategory, 'All'>;
}

export interface PackageDeal {
  id: string;
  name: string;
  tier: string;
  price: number;
  durationLabel: string;
  popular?: boolean;
  description: string;
  inclusions: string[];
  recommendedVehicleId: string;
}

export interface BookingAddOn {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface BookingFormState {
  tripType: TripType;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  hours: number;
  passengers: number;
  flightNumber: string;
  vehicleId: string;
  selectedAddOns: string[];
  fullName: string;
  email: string;
  phone: string;
  chauffeurNotes: string;
}

export interface BookingConfirmation {
  referenceId: string;
  createdAt: string;
  estimatedTotal: number;
  vehicleName: string;
  booking: BookingFormState;
}

export interface Testimonial {
  id: string;
  clientName: string;
  roleOrEvent: string;
  rating: number;
  quote: string;
  vehicleUsed: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export type PageView = 'home' | 'gallery' | 'contact';

export type GalleryCategory =
  | 'All'
  | 'Exterior & Red Carpet'
  | 'Interior & Bar'
  | 'Celebrations'
  | 'Executive Fleet';

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  mediaType?: 'image' | 'video';
  poster?: string;
}

