import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Plus, Check, Clock, ShieldAlert, ShoppingBag, Send } from 'lucide-react';
import { SERVICES_DATA, IMAGES } from '../data';
import { ServiceItem } from '../types';

interface ServicesProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'bridal' | 'hair' | 'skin' | 'grooming'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Interactive beauty tray builder state
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>([]);

  const categories = [
    { key: 'all', label: 'All Treatments' },
    { key: 'bridal', label: 'The Bridal Suite' },
    { key: 'hair', label: 'Hair Mastery' },
    { key: 'skin', label: 'Skin & Wellness' },
    { key: 'grooming', label: 'Quick Grooming' },
  ];

  const handleToggleService = (service: ServiceItem) => {
    setSelectedServices(prev => {
      const exists = prev.some(s => s.id === service.id);
      if (exists) {
        return prev.filter(s => s.id !== service.id);
      } else {
        return [...prev, service];
      }
    });
  };

  const handleClearTray = () => {
    setSelectedServices([]);
  };

  const calculateTotal = () => {
    let priceNumericTotal = 0;
    selectedServices.forEach(s => {
      const numericString = s.price.replace(/[^0-9]/g, '');
      const parsedVal = parseInt(numericString, 10);
      if (!isNaN(parsedVal)) {
        priceNumericTotal += parsedVal;
      }
    });
    return priceNumericTotal;
  };

  const totalEstimate = calculateTotal();

  const handleBookFromEstimate = () => {
    if (selectedServices.length > 0) {
      // Open booking with first service preset as general indicator
      onOpenBooking(selectedServices[0].id);
    } else {
      onOpenBooking();
    }
  };

  // Filter logic
  const filteredServices = SERVICES_DATA.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-[#FCFAF7] via-white to-[#FCFAF7] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-[#a77c47] font-display text-[11px] tracking-widest uppercase font-bold py-1 px-3 bg-[#f5eedf]/80 rounded-full inline-block">
            Elite Price Guide & Catalog
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-gray-950 font-black tracking-wide">
            Service Diversity Showcase
          </h2>
          <div className="h-0.5 w-16 bg-[#bf9159] mx-auto mt-2" />
          <p className="font-sans text-sm text-gray-650 font-light max-w-xl mx-auto mt-1">
            Experience premium grooming, organic facials, custom dreadlocks, and Dhanbad’s highly celebrated bridal makeovers. Select options to build your estimated care regimen.
          </p>
        </div>

        {/* Categories Carousel & Search Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white p-4 rounded-2xl shadow-sm border border-gray-150">
          {/* Scrollable Selector */}
          <div className="flex flex-wrap gap-1.5 justify-start w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.key}
                id={`cat-btn-${cat.key}`}
                onClick={() => setSelectedCategory(cat.key as any)}
                className={`font-display text-xs uppercase tracking-wider py-2 px-4 rounded-xl font-semibold transition-all ${
                  selectedCategory === cat.key
                    ? 'bg-[#121212] text-[#f5eedf] shadow-lg'
                    : 'bg-[#f5eedf]/30 text-gray-700 hover:bg-[#ebdcb9]/40 hover:text-gray-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
            <input
              id="service-search-input"
              type="text"
              placeholder="Search balayage, facial, nails..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs font-sans pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-[#bf9159] focus:ring-1 focus:ring-[#bf9159] text-gray-900 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Main Grid View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Panel: Services Grid list (Col span 8 on large, otherwise full) */}
          <div className="lg:col-span-8 space-y-4">
            {filteredServices.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#ebdcb9] text-gray-500">
                <ShieldAlert className="h-10 w-10 text-[#bf9159] mx-auto mb-3" />
                <h4 className="font-serif font-bold text-lg text-gray-900">No Services Found</h4>
                <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1">
                  We offer bespoke custom requests too! Please toggle tabs or write to us on WhatsApp for tailored services.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredServices.map((service) => {
                  const isSelected = selectedServices.some(s => s.id === service.id);
                  return (
                    <motion.div
                      id={`service-item-${service.id}`}
                      key={service.id}
                      layout
                      className={`group relative p-5 rounded-2xl bg-white border transition-all duration-300 flex flex-col justify-between ${
                        isSelected 
                          ? 'border-[#bf9159] ring-1 ring-[#bf9159] shadow-md bg-[#faf7f2]/40' 
                          : 'border-gray-150 hover:border-[#ebdcb9] hover:shadow-lg'
                      }`}
                    >
                      {/* Popular tag */}
                      {service.popular && (
                        <span className="absolute -top-2.5 right-4 bg-gradient-to-r from-amber-500 to-[#bf9159] text-white text-[9px] tracking-widest font-bold uppercase py-0.5 px-3 rounded-full shadow-sm flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> Popular
                        </span>
                      )}

                      <div className="text-left">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-[#a77c47]">
                          {service.category === 'bridal' 
                            ? 'The Bridal Suite' 
                            : service.category === 'hair' 
                              ? 'Hair Mastery' 
                              : service.category === 'skin' 
                                ? 'Skin & Wellness' 
                                : 'Quick Grooming'}
                        </span>
                        
                        <h4 className="font-serif text-base font-bold text-gray-900 mt-1 flex items-start gap-1">
                          {service.name}
                        </h4>

                        <p className="text-xs text-cool-gray-505 text-gray-600 font-light mt-1.5 leading-relaxed line-clamp-3">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-cool-gray-500">
                          <Clock className="h-3.5 w-3.5 text-gray-400" />
                          <span className="text-[10px] font-mono tracking-wider text-gray-500 font-medium">
                            {service.duration}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2.5">
                          <span className="font-serif text-sm font-bold text-gray-900 group-hover:text-[#a77c47] transition-colors">
                            {service.price}
                          </span>
                          <button
                            id={`add-btn-${service.id}`}
                            onClick={() => handleToggleService(service)}
                            className={`p-1.5 rounded-full border transition-all ${
                              isSelected
                                ? 'bg-[#121212] border-[#121212] text-[#f5eedf]'
                                : 'bg-transparent border-gray-300 text-gray-500 hover:border-[#bf9159] hover:text-[#a77c47]'
                            }`}
                            title={isSelected ? 'Remove Service' : 'Add to Estimator'}
                          >
                            {isSelected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
            
            {/* Quick Authority Callouts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div id="bridal-highlight-panel" className="relative h-44 rounded-2xl overflow-hidden border border-[#ebdcb9] group">
                <img
                  src={IMAGES.bridal}
                  alt="Pearl's Bridal Suite"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 brightness-[0.8]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-4 flex flex-col justify-end text-left text-glow">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#cca57d] block">The Bridal Suite</span>
                  <p className="font-serif text-sm font-bold text-white leading-tight">Best Bridal Artist in Dhanbad</p>
                  <p className="text-[10px] text-gray-200 mt-1">Airbrush HD compositions, separate private vanity setups & customization.</p>
                </div>
              </div>

              <div id="hair-highlight-panel" className="relative h-44 rounded-2xl overflow-hidden border border-[#ebdcb9] group">
                <img
                  src={IMAGES.hair}
                  alt="Pearl's Hair Sculpting"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 brightness-[0.8]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-4 flex flex-col justify-end text-left text-glow">
                  <span className="text-[9px] tracking-widest uppercase font-bold text-[#cca57d] block">Hair Mastery</span>
                  <p className="font-serif text-sm font-bold text-white leading-tight">Balayage, Dreadlocks & Extensions</p>
                  <p className="text-[10px] text-gray-200 mt-1">Sartorial highlights, organic peptide bonding treatments & micro-ring locks.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Estimated Beauty Cart tray (Col span 4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <div className="bg-[#121212] border border-[#b49b6c]/30 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
              {/* Gold header outline */}
              <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#ebdcb9] via-[#bf9159] to-[#ebdcb9]" />
              
              <div className="flex items-center space-x-2 border-b border-white/10 pb-4">
                <ShoppingBag className="h-5 w-5 text-[#bf9159]" />
                <h3 className="font-serif text-lg tracking-wide font-bold">Care Ritual Planner</h3>
              </div>

              {selectedServices.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <div className="h-10 w-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center mx-auto text-gray-400">
                    <Plus className="h-4 w-4" />
                  </div>
                  <p className="text-xs text-gray-400 max-w-xs mx-auto">
                    Choose one or more services from the list to preview pricing estimates, durations, and initialize priority checkout.
                  </p>
                </div>
              ) : (
                <div className="py-4 space-y-4">
                  
                  {/* Selected service line items */}
                  <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
                    <AnimatePresence>
                      {selectedServices.map(s => (
                        <motion.div
                          key={s.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="flex justify-between items-center text-xs p-2.5 rounded-lg bg-white/5 border border-white/10 group/item"
                        >
                          <div className="text-left max-w-[75%]">
                            <span className="font-semibold block text-[#f5eedf] line-clamp-1">{s.name}</span>
                            <span className="text-[9px] text-gray-400 font-mono">{s.duration}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold font-serif text-[#bf9159]">{s.price}</span>
                            <button
                              id={`remove-tray-${s.id}`}
                              onClick={() => handleToggleService(s)}
                              className="text-gray-400 hover:text-red-400 p-0.5"
                              title="Delete Item"
                            >
                              ✕
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Calculations Block */}
                  <div className="border-t border-dashed border-white/15 pt-4 space-y-2.5 text-xs text-[#f5eedf]/90">
                    <div className="flex justify-between">
                      <span>Total Services Chose</span>
                      <span className="font-semibold text-[#f5eedf]">{selectedServices.length} treatment(s)</span>
                    </div>
                    
                    <div className="flex justify-between text-sm pt-1 border-t border-white/10">
                      <span className="font-semibold">Cumulative Estimate</span>
                      <span className="font-serif font-black text-lg text-[#bf9159]">
                        {totalEstimate > 0 ? `₹${totalEstimate.toLocaleString('en-IN')}` : 'Custom Quote'}
                      </span>
                    </div>
                  </div>

                  {/* Complete Schedule triggers */}
                  <div className="space-y-2.5 pt-2">
                    <button
                      id="book-from-tray-btn"
                      onClick={handleBookFromEstimate}
                      className="w-full bg-[#bf9159] hover:bg-[#a77c47] text-[#121212] font-semibold py-2.5 px-4 rounded-xl text-xs font-display uppercase tracking-widest text-center shadow-md transition-colors duration-200"
                    >
                      Schedule Treatment Regimen
                    </button>
                    <button
                      id="clear-tray-btn"
                      onClick={handleClearTray}
                      className="w-full text-center text-[10px] text-gray-400 hover:text-white transition-colors py-1 block"
                    >
                      Clear All Chose
                    </button>
                  </div>

                </div>
              )}

              {/* Secure Booking highlight */}
              <div className="mt-4 p-3 rounded-lg bg-white/5 border border-white/10 text-left text-[11px] text-[#f5eedf]/75">
                <p className="font-semibold text-[#cca57d] mb-0.5">💡 No Prepayment Required</p>
                <p className="font-light text-gray-400 leading-normal">
                  You directly pay at our Nalanda Trade Center reception counter after your beauty treatment finishes.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
