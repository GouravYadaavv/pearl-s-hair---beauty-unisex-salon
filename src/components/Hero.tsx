import { motion } from 'motion/react';
import { Calendar, Phone, Star, Sparkles, ShieldCheck } from 'lucide-react';
import { IMAGES } from '../data';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const triggerWhatsAppBridal = () => {
    const textMessage = `Hello Pearl's Salon Dhanbad, I am looking for a customized Bridal Consultation. Please connect me with the chief makeup artist.`;
    const url = `https://wa.me/919999999999?text=${encodeURIComponent(textMessage)}`;
    window.open(url, '_blank', 'noreferrer,noopener');
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-black"
    >
      {/* Background Graphic with elegant parallax & soft blur vignette overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.hero}
          alt="Pearl's Luxury Unisex Salon Interior"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-45 scale-105 filter brightness-[0.7] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-[#121212]/30" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#FCFAF7] to-transparent z-1" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Brand Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-full text-white/90 backdrop-blur-md"
            >
              <Sparkles className="h-4 w-4 text-[#bf9159]" />
              <span className="font-display text-[11px] tracking-widest uppercase font-semibold">
                Dhanbad's Favorite Unisex Hair & Bridal Salon
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-white leading-[1.08] tracking-tight"
            >
              Defining Excellence in <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ebdcb9] via-[#bf9159] to-[#ebdcb9] drop-shadow-sm">
                Hair & Beauty
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-sans text-base sm:text-lg text-[#f5eedf]/80 max-w-xl font-light leading-relaxed"
            >
              Welcome to the premiere luxury standard at Nalanda Trade Center, Saraidhella. Enjoy custom expert Balayage, gorgeous airbrush Bridal wonders, meticulous modern dreadlocks, and rejuvenating clinical facials.
            </motion.p>

            {/* Live conversion CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                id="hero-book-now-cta"
                onClick={() => onOpenBooking()}
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-[#bf9159] to-[#cca57d] hover:from-[#cca57d] hover:to-[#bf9159] text-[#121212] font-semibold py-3.5 px-7 rounded-xl shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <Calendar className="h-4 w-4 text-[#121212]" />
                <span className="font-display text-xs uppercase tracking-widest font-black">Book Your Appointment</span>
              </button>
              
              <button
                id="hero-whatsapp-bridal-cta"
                onClick={triggerWhatsAppBridal}
                className="flex items-center justify-center space-x-2 bg-transparent hover:bg-white/5 text-[#f5eedf] border border-[#bf9159] font-semibold py-3.5 px-7 rounded-xl transition-all duration-200"
              >
                <Phone className="h-4 w-4 text-[#bf9159]" />
                <span className="font-display text-xs uppercase tracking-widest font-medium">WhatsApp Bridal Expert</span>
              </button>
            </motion.div>

            {/* Quick Authority Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 max-w-lg"
            >
              <div className="text-left">
                <div className="flex items-center gap-1">
                  <span className="text-xl md:text-2xl font-bold font-serif text-[#f5eedf]">259+</span>
                  <div className="flex text-amber-400">
                    <Star className="h-3 w-3 fill-current" />
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-[#cca57d] font-semibold block mt-0.5">Google Reviews</span>
              </div>
              
              <div className="text-left">
                <span className="text-xl md:text-2xl font-bold font-serif text-[#f5eedf]">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-[#cca57d] font-semibold block mt-0.5">Hygiene Assured</span>
              </div>
              
              <div className="text-left">
                <span className="text-xl md:text-2xl font-bold font-serif text-[#f5eedf]">12+ Yrs</span>
                <span className="text-[10px] uppercase tracking-wider text-[#cca57d] font-semibold block mt-0.5">Master Artists</span>
              </div>
            </motion.div>
          </div>

          {/* Floating Right Form Hook Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 bg-[#121212]/90 border border-[#b49b6c]/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md text-white overflow-hidden relative"
          >
            {/* Ambient decorative circle */}
            <div className="absolute -right-12 -top-12 w-24 h-24 bg-[#bf9159]/10 rounded-full blur-2xl" />
            
            <div className="relative space-y-4">
              <span className="bg-[#bf9159]/20 text-[#ebdcb9] font-display text-[9px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full inline-block border border-[#bf9159]/30">
                VIP Priority Access
              </span>
              
              <h3 className="font-serif text-2xl font-medium tracking-wide text-white">
                Reserve Your Spotlight
              </h3>
              
              <p className="font-sans text-xs text-[#f5eedf]/75 leading-relaxed">
                Skip the queue. Select your luxury package below to instantly lock a senior stylist.
              </p>

              <div className="space-y-3.5 pt-2">
                <div onClick={onOpenBooking} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 hover:border-[#bf9159] cursor-pointer transition-all hover:bg-white/10">
                  <div className="text-left">
                    <span className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Bridal Prestige</span>
                    <span className="text-xs font-semibold text-[#f5eedf]">HD Airbrush & Satori Draping</span>
                  </div>
                  <span className="text-xs font-serif font-semibold text-[#bf9159]">from ₹12,000</span>
                </div>

                <div onClick={onOpenBooking} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 hover:border-[#bf9159] cursor-pointer transition-all hover:bg-white/10">
                  <div className="text-left">
                    <span className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Hair Sculpture</span>
                    <span className="text-xs font-semibold text-[#f5eedf]">Balayage Highlights or Dreadlocks</span>
                  </div>
                  <span className="text-xs font-serif font-semibold text-[#bf9159]">from ₹3,000</span>
                </div>

                <div onClick={onOpenBooking} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 hover:border-[#bf9159] cursor-pointer transition-all hover:bg-white/10">
                  <div className="text-left">
                    <span className="block text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Dermal Radiance</span>
                    <span className="text-xs font-semibold text-[#f5eedf]">Custom Acnes or Golden Glow facials</span>
                  </div>
                  <span className="text-xs font-serif font-semibold text-[#bf9159]">from ₹1,800</span>
                </div>
              </div>

              {/* Action */}
              <button
                id="hero-quick-reserve-btn"
                onClick={() => onOpenBooking()}
                className="w-full flex items-center justify-center space-x-2 bg-[#FCFAF7] hover:bg-[#ebdcb9] text-[#121212] font-semibold py-3 rounded-lg text-xs font-display uppercase tracking-widest transition-colors duration-200 mt-4"
              >
                <span>Initialize Quick Select</span>
                <Sparkles className="h-4 w-4 text-[#bf9159]" />
              </button>
              
              <div className="flex items-center justify-center space-x-1.5 text-[10px] text-[#f5eedf]/60 pt-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                <span>Zero pre-payment required. Pay post-treatment.</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
