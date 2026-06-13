import { Sparkles, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#121212] pt-16 pb-8 text-white border-t border-[#a77c47]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10 text-left">
          
          {/* Col 1 Brand Statement */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="flex items-center justify-center bg-gradient-to-br from-[#bf9159] to-[#8d623a] text-white w-8 h-8 rounded-full shadow-md">
                <span className="font-serif font-bold text-base select-none">P</span>
              </div>
              <div>
                <span className="block font-serif text-[#f5eedf] text-base font-bold tracking-widest">
                  PEARL’S
                </span>
                <span className="block text-[8px] uppercase tracking-[0.2em] text-[#cca57d] font-semibold">
                  Hair & Beauty Unisex Salon
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
              Dhanbad’s supreme luxury unisex landmark specializing in Airbrush Bridal makeup, French Balayage highlighting, complex braids/dreadlocks, and deep-pore clinical facials.
            </p>
          </div>

          {/* Col 2 Quick Links */}
          <div>
            <h4 className="font-serif text-[#f5eedf] text-xs uppercase tracking-widest font-bold mb-4">
              Salon Anchors
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-light">
              <li>
                <a href="#unisex-advantage" className="hover:text-[#bf9159] transition-colors">
                  Unisex Advantage
                </a>
              </li>
              <li>
                <a href="#bridal-suite" className="hover:text-[#bf9159] transition-colors">
                  The Bridal Suite
                </a>
              </li>
              <li>
                <a href="#hair-mastery" className="hover:text-[#bf9159] transition-colors">
                  Hair Mastery
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#bf9159] transition-colors">
                  All Treatments
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 Categories */}
          <div>
            <h4 className="font-serif text-[#f5eedf] text-xs uppercase tracking-widest font-bold mb-4">
              Our Specialties
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-light">
              <li>
                <span className="block">Airbrush HD Makeup</span>
              </li>
              <li>
                <span className="block">French Balayage & Keratins</span>
              </li>
              <li>
                <span className="block">African Braids & Dreadlocks</span>
              </li>
              <li>
                <span className="block">Clinical Acne Hydrafacials</span>
              </li>
            </ul>
          </div>

          {/* Col 4 Contacts Card */}
          <div className="space-y-3">
            <h4 className="font-serif text-[#f5eedf] text-xs uppercase tracking-widest font-bold mb-3">
              Elite Desk
            </h4>
            <div className="space-y-2 text-xs text-gray-400 font-light">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#bf9159] shrink-0" />
                <span>Nalanda Trade Center, Dhanbad</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#bf9159] shrink-0" />
                <span>+91 99999 99999</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#bf9159] shrink-0" />
                <span>contact@pearlssalondhanbad.com</span>
              </p>
            </div>
          </div>

        </div>

        {/* Footnote Metadata & Copyright Credits */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-500 font-light text-center gap-4">
          <p>© {new Date().getFullYear()} Pearl’s Hair & Beauty Unisex Salon. Registered Dhanbad Entity.</p>
          
          <div className="flex items-center space-x-1">
            <Sparkles className="h-3.5 w-3.5 text-[#bf9159]" />
            <span>Positioned by Senior Digital Marketing Strategists. Live Authority Version.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
