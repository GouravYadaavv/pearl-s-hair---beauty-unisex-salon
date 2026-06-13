import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, Heart, Sparkles, Plus, Check, MessageSquare } from 'lucide-react';
import { REVIEWS_DATA } from '../data';
import { ReviewItem } from '../types';

export default function TrustQuality() {
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS_DATA);
  const [filterRating, setFilterRating] = useState<'all' | 5>('all');
  
  // Custom review writing states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState('');
  const [newService, setNewService] = useState('French Balayage & Premium Bonding Treatment');
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const filteredReviews = reviews.filter(rev => {
    if (filterRating === 'all') return true;
    return rev.rating === filterRating;
  });

  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newText) {
      alert('Please state your name and write some insights.');
      return;
    }

    const customReview: ReviewItem = {
      id: 'r-custom-' + Date.now(),
      author: newAuthor,
      rating: newRating,
      text: newText,
      date: 'Just now',
      verified: true,
      serviceReceived: newService
    };

    setReviews(prev => [customReview, ...prev]);
    setHasSubmitted(true);
    
    // Clear state
    setNewAuthor('');
    setNewText('');
    
    // Smooth reset
    setTimeout(() => {
      setHasSubmitted(false);
      setIsFormOpen(false);
    }, 2500);
  };

  const hygieneGuarantees = [
    {
      title: 'Autoclave UV Sterilization',
      desc: 'All clippers, scissors, combs, and metallic bridal tools undergo a strict, clinical-grade medical UV autoclave heat process between appointments.'
    },
    {
      title: 'Premium Disposables Only',
      desc: 'We enforce the single-use deployment of towels, neck guards, nail files, and waxing sheets. Absolutely zero recycled tools can touch your skin.'
    },
    {
      title: 'Genuine Authorized Products Only',
      desc: 'We strictly employ official and certified products from L\'Oréal Professionnel, Schwarzkopf, and premium bridal airbrush cosmetics.'
    }
  ];

  return (
    <section id="standards" className="py-20 bg-[#121212] text-white scroll-mt-12 overflow-hidden relative">
      {/* Decorative vector assets */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#bf9159]/5 rounded-full blur-3xl" />
      <div className="absolute left-0 top-0 w-96 h-96 bg-[#8d623a]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#cca57d] font-display text-[11px] tracking-widest uppercase font-bold py-1 px-3 bg-white/5 border border-white/10 rounded-full inline-block">
            Authority, Hygiene & Reviews
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#f5eedf] font-black tracking-wide">
            Trust & Quality Benchmark
          </h2>
          <div className="h-0.5 w-16 bg-[#bf9159] mx-auto mt-2" />
          <p className="font-sans text-sm text-[#f5eedf]/70 font-light max-w-xl mx-auto mt-2">
            Acknowledge their status as Dhanbad’s highest-rated luxury unisex salon. Check the testimonials of Dhanbad citizens and explore our medical-grade cleanliness procedures.
          </p>
        </div>

        {/* 2-Column Dashboard layout: Hygiene Guarantee on Left, Live Customer Guestbook on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Hygiene & Quality Gaurantee */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#cca57d] block">Strict Mitigation & Cleanliness Control</span>
              <h3 className="font-serif text-2xl font-bold text-white tracking-wide">
                Our Hygiene & Professionalism Guarantee
              </h3>
              <p className="text-xs text-[#f5eedf]/75 leading-relaxed font-light">
                To counter any doubts or feedback, Pearl’s adheres to a strict, non-negotiable hygiene standard. We maintain the identical clinical cleanliness found in elite metro wellness houses.
              </p>
            </div>

            {/* Guarantees List */}
            <div className="space-y-5">
              {hygieneGuarantees.map((guar, idx) => (
                <div key={idx} className="flex items-start space-x-3.5 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#bf9159]/50 transition-all">
                  <div className="bg-[#bf9159]/25 text-[#f5eedf] p-2 rounded-xl shrink-0">
                    <ShieldCheck className="h-5 w-5 text-[#bf9159]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-[#f5eedf]">{guar.title}</h4>
                    <p className="text-[11px] text-[#f5eedf]/70 mt-1 leading-relaxed font-light">{guar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro badge indicator */}
            <div className="p-4 rounded-xl bg-emerald-900/20 border border-emerald-500/20 text-emerald-300 text-xs text-left">
              <span className="font-bold block text-emerald-400">✓ COVID & Skin-Safe Compliant</span>
              Stylists are certified safe-grooming practitioners, undergo monthly temperature checks, and carry disposable sanitizers.
            </div>
          </div>

          {/* Right Column: Interactive Review Hub */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Reviews Stat Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center space-x-4 text-left">
                <div className="bg-[#bf9159] text-[#121212] px-4 py-2 rounded-xl text-center">
                  <span className="block text-2xl font-serif font-black">4.9</span>
                  <span className="block text-[8px] uppercase font-bold tracking-wider">out of 5</span>
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#f5eedf]">259+ Verifiable Reviews</h4>
                  <p className="text-[11px] text-[#f5eedf]/60 font-light mt-0.5">Aggregated rating on Google, Facebook, and local guides.</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  id="star-filter-all"
                  onClick={() => setFilterRating('all')}
                  className={`text-[10px] uppercase tracking-wider font-semibold py-1.5 px-3 rounded-lg border transition-all ${
                    filterRating === 'all'
                      ? 'bg-[#bf9159] text-[#121212] border-[#bf9159]'
                      : 'bg-transparent border-white/20 text-[#f5eedf] hover:bg-white/5'
                  }`}
                >
                  All Reviews
                </button>
                <button
                  id="star-filter-5"
                  onClick={() => setFilterRating(5)}
                  className={`text-[10px] uppercase tracking-wider font-semibold py-1.5 px-3 rounded-lg border transition-all ${
                    filterRating === 5
                      ? 'bg-[#bf9159] text-[#121212] border-[#bf9159]'
                      : 'bg-transparent border-white/20 text-[#f5eedf] hover:bg-white/5'
                  }`}
                >
                  5-Star Only
                </button>
              </div>
            </div>

            {/* Custom Review Form Slide-In component */}
            <div className="text-left">
              {!isFormOpen ? (
                <button
                  id="write-review-toggle-btn"
                  onClick={() => setIsFormOpen(true)}
                  className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#cca57d] hover:text-[#f5eedf] transition-all bg-white/5 border border-white/10 px-4 py-2.5 rounded-lg w-full justify-center"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Share Your Experience</span>
                </button>
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleCreateReview}
                  className="p-5 rounded-2xl bg-[#FCFAF7] text-gray-900 border border-[#ebdcb9] space-y-4"
                >
                  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <h4 className="font-serif font-bold text-sm text-gray-950 uppercase tracking-wider">Write Guest Witness</h4>
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="text-gray-400 hover:text-gray-900 text-xs"
                    >
                      ✕ Cancel
                    </button>
                  </div>

                  {hasSubmitted ? (
                    <div className="py-6 text-center space-y-2 text-emerald-800">
                      <Check className="h-8 w-8 text-emerald-600 mx-auto" />
                      <p className="font-bold text-sm">Review Submitted & Certified!</p>
                      <p className="text-[11px] text-gray-500">Thank you for contributing to Pearl\'s Dhanbad legacy.</p>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-gray-500 mb-0.5" htmlFor="guest-name">Your Full Name</label>
                          <input
                            id="guest-name"
                            type="text"
                            required
                            placeholder="e.g. Srishti Agarwal"
                            value={newAuthor}
                            onChange={(e) => setNewAuthor(e.target.value)}
                            className="w-full text-xs p-2 rounded border border-gray-300 focus:outline-none focus:border-[#bf9159] bg-white text-gray-950"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-gray-500 mb-0.5" htmlFor="service-select">Treatment Taken</label>
                          <select
                            id="service-select"
                            value={newService}
                            onChange={(e) => setNewService(e.target.value)}
                            className="w-full text-xs p-2 rounded border border-gray-300 focus:outline-none focus:border-[#bf9159] bg-white text-gray-950"
                          >
                            <option value="Kohinoor Signature Bridal Makeup">Kohinoor Bridal Makeup</option>
                            <option value="French Balayage & Bonding Therapy">French Balayage & Highlights</option>
                            <option value="Precision African Braids/Dreadlocks">Intricate Braids/Dreadlocks</option>
                            <option value="Deep Cleansing Charcoal Detox Facial">Organic Facials / Skin Glow</option>
                          </select>
                        </div>
                      </div>

                      {/* Stars Selector */}
                      <div>
                        <span className="block text-[10px] font-bold uppercase text-gray-500 mb-0.5">Rating Score</span>
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((starValue) => (
                            <button
                              id={`star-select-${starValue}`}
                              type="button"
                              key={starValue}
                              onClick={() => setNewRating(starValue)}
                              className="text-amber-400 focus:outline-none"
                            >
                              <Star className={`h-5 w-5 ${newRating >= starValue ? 'fill-current' : 'stroke-current text-gray-300'}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Text Entry */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-gray-500 mb-0.5" htmlFor="guest-insight">Your Feedback insights</label>
                        <textarea
                          id="guest-insight"
                          rows={2.5}
                          required
                          placeholder="Tell Dhanbad citizens about our hygiene, staff behaviour, comfort setting, and results..."
                          value={newText}
                          onChange={(e) => setNewText(e.target.value)}
                          className="w-full text-xs p-2.5 rounded border border-gray-300 focus:outline-none focus:border-[#bf9159] bg-white text-gray-950"
                        />
                      </div>

                      <button
                        id="submit-review-draft"
                        type="submit"
                        className="w-full bg-[#121212] hover:bg-[#bf9159] text-[#f5eedf] font-semibold py-2 px-4 rounded text-xs uppercase tracking-wider transition-colors"
                      >
                        Publish Verified Insight
                      </button>
                    </>
                  )}
                </motion.form>
              )}
            </div>

            {/* Custom Interactive Scroll Reviews Feed */}
            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1 text-left scrollbar-thin">
              <AnimatePresence initial={false}>
                {filteredReviews.map((rev) => (
                  <motion.div
                    key={rev.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all space-y-2.5"
                  >
                    <div className="flex justify-between items-start gap-2 flex-wrap sm:flex-nowrap">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-[#f5eedf]">{rev.author}</h4>
                        <span className="text-[9px] uppercase tracking-wider text-[#cca57d] block mt-0.5">
                          Verified Client ● {rev.serviceReceived}
                        </span>
                      </div>
                      
                      <div className="flex flex-col items-end shrink-0">
                        <div className="flex text-amber-400">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current" />
                          ))}
                        </div>
                        <span className="text-[9px] text-[#f5eedf]/55 mt-1 font-mono">{rev.date}</span>
                      </div>
                    </div>

                    <p className="text-xs text-[#f5eedf]/80 leading-relaxed font-light mt-1.5">
                      "{rev.text}"
                    </p>

                    <div className="flex items-center space-x-1.5 pt-1.5 border-t border-white/5 text-[10px] text-emerald-400 font-bold tracking-wider">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Certified Service Review</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
