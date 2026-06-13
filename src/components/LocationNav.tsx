import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Navigation2, Check, ArrowRight, Sparkles, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function LocationNav() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Where exactly are you located in Dhanbad? Is parking available?',
      a: 'We are situated on the 2nd Floor of Nalanda Trade Center, Saraidhella, right next to Big Bazar. The building features ample, secure, four-wheeler and two-wheeler under-cover parking space for all of our beauty clients.'
    },
    {
      q: 'Do you charge extra for Airbrush Bridal makeup? Are trials available?',
      a: 'We feature premium Airbrush makeup in our Kohinoor package. Paid makeup consultations and trail rooms are absolutely available on appointment, and the fee is fully adjusted/waived off once you lock your final wedding booking.'
    },
    {
      q: 'Are your hair coloring products safe for sensitive hair scalps?',
      a: 'Yes, we exclusively employ certified ammonia-free and paraben-free premium colors from L\'Oréal and Schwarzkopf alongside customized peptide protective plexes to retain moisture and split-end defense during Balayage highlights.'
    },
    {
      q: 'How do I schedule a pre-bridal package? What is the ideal timeline?',
      a: 'The ideal pre-bridal path begins 30 to 45 days prior to the wedding date. Our Pre-Bridal Luxury Radiance Package integrates facial routines, hair care, and skin polishing staggered into three pristine weekly sessions.'
    }
  ];

  const handleOpenGoogleMaps = () => {
    // Open standard search query for Saraidhella Dhanbad Nalanda Trade Center
    const url = 'https://maps.google.com/?q=Nalanda+Trade+Center,+Saraidhella,+Dhanbad+Jharkhand';
    window.open(url, '_blank', 'noreferrer,noopener');
  };

  return (
    <section id="location" className="py-20 bg-gradient-to-b from-white to-[#FCFAF7] border-b border-[#ebdcb9]/40 text-gray-950 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#a77c47] font-display text-[11px] tracking-widest uppercase font-bold py-1 px-3 bg-[#f5eedf]/80 rounded-full inline-block">
            Easy To Find Destination
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-gray-950 font-black tracking-wide">
            Strategic Location & Contact
          </h2>
          <div className="h-0.5 w-16 bg-[#bf9159] mx-auto mt-2" />
          <p className="font-sans text-sm text-gray-650 font-light max-w-xl mx-auto mt-2">
            Perfectly situated on the prominent Saraidhella Main Road. Look for our signature gold storefront on the second floor of Nalanda Trade Center.
          </p>
        </div>

        {/* 2-Column layout: Directions/Hours on Left, Structured Help & Floor Plan on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Address details, Hour indicators, Map visual */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#a77c47] block">Dhanbad Hub</span>
              <h3 className="font-serif text-2xl font-bold text-gray-950 tracking-wide">
                Pearl’s Hair & Beauty Unisex Salon
              </h3>
              
              <div className="space-y-3 pt-2">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="h-5 w-5 text-[#bf9159] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs font-serif font-bold text-gray-900 block">Postal Address</strong>
                    <span className="text-xs text-gray-600 font-light">
                      2nd Floor, Nalanda Trade Center, Near Big Bazar, Saraidhella Main Road, Dhanbad, Jharkhand - 828127.
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Clock className="h-5 w-5 text-[#bf9159] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs font-serif font-bold text-gray-900 block">Operation Hours</strong>
                    <span className="text-xs text-gray-600 font-light">
                      Everyday: 10:00 AM – 08:30 PM (All seven days open. Holidays slots pre-announced).
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="h-5 w-5 text-[#bf9159] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs font-serif font-bold text-gray-900 block">VIP Hotline</strong>
                    <span className="text-xs text-gray-600 font-light">
                      +91 99999 99999 / +91 98888 88888 (WhatsApp available).
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom high-fidelity directions trigger */}
            <div className="bg-white border text-left border-gray-150 p-5 rounded-2xl shadow-sm space-y-4">
              <span className="bg-[#bf9159]/10 text-[#a77c47] text-[9px] tracking-widest uppercase font-bold py-0.5 px-2 rounded-full inline-block">
                Directions Assistance
              </span>
              <p className="text-xs text-gray-655 text-gray-600 font-light leading-relaxed">
                Coming from Steel Gate or Koyla Nagar? Take the Saraidhella Main Road downwards. Nalanda Trade Center lies opposite to prominent bank landmarks and directly near Big Bazar entrance.
              </p>
              
              <button
                id="maps-trigger-btn"
                onClick={handleOpenGoogleMaps}
                className="w-full flex items-center justify-center space-x-2 bg-[#121212] hover:bg-[#bf9159] text-white font-semibold py-2.5 px-4 rounded-xl text-xs font-display uppercase tracking-widest transition-colors shadow-sm"
              >
                <Navigation2 className="h-4 w-4" />
                <span>Navigate via Google Maps</span>
              </button>
            </div>
          </div>

          {/* Right Column: FAQ Accordions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h3 className="font-serif text-xl font-bold text-gray-950 mb-1 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-[#bf9159]" />
              Frequently Asked Questions (FAQ)
            </h3>

            {/* FAQ loop */}
            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-xs transition-colors duration-200 hover:border-[#bf9159]/55"
                  >
                    <button
                      id={`faq-toggle-${idx}`}
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
                    >
                      <span className="font-serif text-xs md:text-sm font-bold text-gray-900 pr-4">
                        {faq.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-gray-400 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-5 pb-5 pt-1 text-xs text-gray-600 leading-relaxed font-light border-t border-gray-100">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Micro floor map details box */}
            <div className="p-4 rounded-xl bg-[#f5eedf]/40 border border-[#ebdcb9] space-y-1">
              <span className="text-[10px] font-bold text-[#a77c47] uppercase tracking-wider block">🏢 Floor Location Outline</span>
              <p className="text-[11px] text-gray-750 font-light leading-normal text-gray-700">
                Inside Nalanda Trade Center building, bypass the primary floor shops. Take the main escalators or elevator straight to the <strong>Second Floor (Floor 2)</strong>. We are situated directly opposite to the lift exits, highlighted by absolute gold-clad glass panels.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
