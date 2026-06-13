import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import UnisexAdvantage from './components/UnisexAdvantage';
import Services from './components/Services';
import TrustQuality from './components/TrustQuality';
import InstagramSocial from './components/InstagramSocial';
import LocationNav from './components/LocationNav';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import { Sparkles, Phone, Award } from 'lucide-react';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [presetServiceId, setPresetServiceId] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceId?: string) => {
    setPresetServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setPresetServiceId(undefined);
  };

  const triggerCallDirect = () => {
    window.location.href = 'tel:+919999999999';
  };

  return (
    <div className="bg-[#FCFAF7] font-sans antialiased text-[#121212] overflow-x-hidden">
      
      {/* Luxury Float Alert Bar: Limited Sangeet/Bridal slots notification */}
      <div className="bg-[#121212] text-white border-b border-[#cca57d]/35 py-2 px-4 text-center text-xs select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-center space-x-2">
          <Sparkles className="h-4.5 w-4.5 text-[#bf9159] animate-pulse shrink-0" />
          <span className="font-display tracking-widest text-[10px] uppercase font-bold text-gray-200">
            Dhanbad Pearl's Bridal Note: August & September Sangeet slots are 84% filled!
          </span>
          <button 
            id="bar-book-now-trigger"
            onClick={() => handleOpenBooking()}
            className="text-[#cca57d] hover:text-[#f5eedf] font-semibold underline text-[10px] tracking-wide ml-2"
          >
            Lock Spot
          </button>
        </div>
      </div>

      {/* Main Navigation bar */}
      <Header onOpenBooking={handleOpenBooking} />

      {/* Hero Header Area */}
      <Hero onOpenBooking={() => handleOpenBooking()} />

      {/* Elegant Highlights of Unisex Variety */}
      <UnisexAdvantage onOpenBooking={() => handleOpenBooking()} />

      {/* Dynamic Services Catalog with cumulative bill Planner */}
      <Services onOpenBooking={handleOpenBooking} />

      {/* Google Reviews validation & Hygiene Protocol counters */}
      <TrustQuality />

      {/* Before/After sliding Lookbook comparisons & Instagram Feed Wall */}
      <InstagramSocial />

      {/* Location Directions, Hours, & FAQ accordion cards */}
      <LocationNav />

      {/* Premium footer */}
      <Footer />

      {/* Float Booking helper */}
      <div className="fixed bottom-6 right-6 z-30 hidden md:block">
        <button
          onClick={() => handleOpenBooking()}
          className="flex items-center space-x-2 bg-[#121212] hover:bg-[#bf9159] text-white px-5 py-3 rounded-full shadow-2xl hover:shadow-[#bf9159]/20 font-display font-black text-xs uppercase tracking-wider transition-all duration-300 transform hover:-translate-y-1"
        >
          <Award className="h-4 w-4 text-[#bf9159]" />
          <span>Quick Book Entry</span>
        </button>
      </div>

      {/* Master Interactive Booking Overlay Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialServiceId={presetServiceId}
      />

    </div>
  );
}
