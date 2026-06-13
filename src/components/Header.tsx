import { useState, useEffect } from 'react';
import { Menu, X, Phone, ShoppingBag, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Unisex Advantage', href: '#unisex-advantage' },
    { label: 'Bridal Suite', href: '#bridal-suite' },
    { label: 'Hair Mastery', href: '#hair-mastery' },
    { label: 'All Services', href: '#services' },
    { label: 'Our Standards', href: '#standards' },
    { label: 'Location', href: '#location' }
  ];

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#121212]/95 py-3 shadow-lg backdrop-blur-md border-b border-[#a77c47]/20'
            : 'bg-gradient-to-b from-[#121212]/90 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-2.5 group">
              <div className="flex items-center justify-center bg-gradient-to-br from-[#bf9159] to-[#8d623a] text-white w-9 h-9 rounded-full shadow-md group-hover:scale-105 transition-all duration-300">
                <span className="font-serif font-bold text-lg select-none tracking-wide">P</span>
              </div>
              <div>
                <span className="block font-serif text-lg md:text-xl font-bold tracking-widest text-[#f5eedf] group-hover:text-[#bf9159] transition-colors">
                  PEARL’S
                </span>
                <span className="block text-[9px] uppercase tracking-[0.25em] text-[#cca57d] font-semibold -mt-1">
                  Hair & Beauty Unisex Salon
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-7">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-display text-xs uppercase tracking-widest text-[#f5eedf]/85 hover:text-[#bf9159] hover:text-glow transition-all duration-200 py-2"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden sm:flex items-center space-x-4">
              <a
                href="tel:+919999999999"
                className="flex items-center space-x-1 text-xs font-display uppercase tracking-widest text-[#cca57d] hover:text-[#f5eedf] transition-colors"
                title="Call Pearl's Salon"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Expert</span>
              </a>
              <button
                id="header-book-now-btn"
                onClick={() => onOpenBooking()}
                className="bg-gradient-to-r from-[#bf9159] to-[#a77c47] hover:from-[#a77c47] hover:to-[#bf9159] text-white font-display text-xs uppercase tracking-widest font-semibold py-2.5 px-5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Book Space
              </button>
            </div>

            {/* Hamburger / Menu button for mobile */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-lg text-[#f5eedf] hover:bg-white/10 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div id="mobile-navigation-overlay" className="fixed inset-0 z-35 bg-black/80 backdrop-blur-md lg:hidden">
          <div className="flex flex-col h-full justify-center p-8 space-y-8">
            <nav className="flex flex-col space-y-6 text-center">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-xl tracking-wider text-[#f5eedf] hover:text-[#bf9159] transition-colors py-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col space-y-4 items-center">
              <a
                href="tel:+919999999999"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center space-x-2 text-[#cca57d] uppercase tracking-widest font-display text-sm"
              >
                <Phone className="h-4 w-4" />
                <span>+91 99999 99999</span>
              </a>
              <button
                id="mobile-menu-book-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full max-w-xs bg-gradient-to-r from-[#bf9159] to-[#a77c47] text-white py-3 px-6 rounded-full font-display uppercase tracking-wider text-xs font-semibold shadow-lg text-center"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
