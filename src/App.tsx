import { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { FleetSection } from './components/sections/FleetSection';
import { GallerySection } from './components/sections/GallerySection';
import { ServicesSection } from './components/sections/ServicesSection';
import { PackagesSection } from './components/sections/PackagesSection';
import { BookingSection } from './components/sections/BookingSection';
import { WhyChooseUsSection } from './components/sections/WhyChooseUsSection';
import { FAQSection } from './components/sections/FAQSection';
import { GalleryPage } from './components/pages/GalleryPage';
import { ContactPage } from './components/pages/ContactPage';
import { VehicleDetailModal } from './components/modals/VehicleDetailModal';
import { FloatingActions } from './components/ui/FloatingActions';
import { FLEET_VEHICLES } from './data/fleetData';
import type {
  BookingFormState,
  PackageDeal,
  PageView,
  TripType,
  Vehicle,
  VehicleCategory,
} from './types/limo';

const getInitialPageFromUrl = (): PageView => {
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith('/gallery')) return 'gallery';
  if (path.endsWith('/contact')) return 'contact';
  return 'home';
};

const INITIAL_BOOKING_STATE: BookingFormState = {
  tripType: 'Wedding & Event',
  pickupLocation: '',
  dropoffLocation: '',
  pickupDate: '',
  pickupTime: '14:00',
  hours: 3,
  passengers: 4,
  flightNumber: '',
  vehicleId: FLEET_VEHICLES[0].id,
  selectedAddOns: ['red-carpet'],
  fullName: '',
  email: '',
  phone: '',
  chauffeurNotes: '',
};

export function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(getInitialPageFromUrl);
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory>('All');
  const [inspectedVehicle, setInspectedVehicle] = useState<Vehicle | null>(null);
  const [bookingForm, setBookingForm] = useState<BookingFormState>(INITIAL_BOOKING_STATE);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getInitialPageFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToPage = (page: PageView, sectionId?: string) => {
    setCurrentPage(page);
    const basePrefix = window.location.pathname.toLowerCase().startsWith('/limosinehire')
      ? '/limosinehire'
      : '';
    const targetPath = page === 'home' ? basePrefix || '/' : `${basePrefix}/${page}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    if (sectionId) {
      setTimeout(() => {
        scrollToSection(sectionId);
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHeroQuickQuote = (params: {
    tripType: TripType;
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: string;
  }) => {
    setBookingForm((prev) => ({
      ...prev,
      tripType: params.tripType,
      pickupLocation: params.pickupLocation,
      dropoffLocation: params.dropoffLocation,
      pickupDate: params.pickupDate,
    }));
    scrollToSection('booking');
  };

  const handleSelectVehicle = (vehicle: Vehicle) => {
    setBookingForm((prev) => ({
      ...prev,
      vehicleId: vehicle.id,
      hours: Math.max(prev.hours, vehicle.minHours),
    }));
    navigateToPage('home', 'booking');
  };

  const handleSelectPackage = (pkg: PackageDeal) => {
    const matchedVehicle = FLEET_VEHICLES.find((v) => v.id === pkg.recommendedVehicleId);
    setBookingForm((prev) => ({
      ...prev,
      vehicleId: pkg.recommendedVehicleId,
      tripType:
        pkg.id === 'silver-transfer'
          ? 'Airport Transfer'
          : pkg.id === 'gold-celebration'
          ? 'Wedding & Event'
          : 'Hourly Charter',
      hours: pkg.id === 'platinum-full-day' ? 6 : matchedVehicle?.minHours ?? 3,
      selectedAddOns:
        pkg.id === 'gold-celebration'
          ? ['red-carpet', 'champagne-bar', 'wedding-ribbon']
          : prev.selectedAddOns,
    }));
    scrollToSection('booking');
  };

  const handleSelectCategoryFromService = (category: Exclude<VehicleCategory, 'All'>) => {
    setSelectedCategory(category);
    scrollToSection('fleet');
  };

  return (
    <>
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateToPage}
        onReserveClick={() => navigateToPage('home', 'booking')}
      />

      <main>
        {currentPage === 'gallery' ? (
          <GalleryPage
            onBookFeaturedLimo={() => handleSelectVehicle(FLEET_VEHICLES[0])}
            onNavigateContact={() => navigateToPage('contact')}
          />
        ) : currentPage === 'contact' ? (
          <ContactPage
            onNavigateBooking={() => navigateToPage('home', 'booking')}
            onNavigateGallery={() => navigateToPage('gallery')}
          />
        ) : (
          <>
            <HeroSection
              onQuickQuoteSubmit={handleHeroQuickQuote}
              onExploreFleet={() => scrollToSection('fleet')}
            />

            <FleetSection
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onSelectVehicle={handleSelectVehicle}
              onInspectVehicle={(v) => setInspectedVehicle(v)}
            />

            <GallerySection
              onBookFeaturedLimo={() => handleSelectVehicle(FLEET_VEHICLES[0])}
              onOpenFullGallery={() => navigateToPage('gallery')}
            />

            <ServicesSection onSelectCategoryFromService={handleSelectCategoryFromService} />

            <PackagesSection onSelectPackage={handleSelectPackage} />

            <BookingSection formState={bookingForm} onChange={setBookingForm} />

            <WhyChooseUsSection />

            <FAQSection />
          </>
        )}
      </main>

      <Footer onNavigate={navigateToPage} />

      <FloatingActions onQuickBook={() => navigateToPage('home', 'booking')} />

      <VehicleDetailModal
        vehicle={inspectedVehicle}
        onClose={() => setInspectedVehicle(null)}
        onBookVehicle={handleSelectVehicle}
      />
    </>
  );
}

export default App;
