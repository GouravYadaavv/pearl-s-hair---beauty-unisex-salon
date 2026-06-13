import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Phone, Mail, Award, CheckCircle, Copy, Link, Sparkles } from 'lucide-react';
import { BookingDetails } from '../types';
import { SERVICES_DATA, STYLISTS } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export default function BookingModal({ isOpen, onClose, initialServiceId }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<BookingDetails>({
    name: '',
    phone: '',
    email: '',
    category: 'bridal',
    serviceId: initialServiceId || SERVICES_DATA[0].id,
    date: new Date().toISOString().split('T')[0],
    time: '11:00 AM',
    stylistPreference: STYLISTS[0].name,
    message: ''
  });
  
  const [copied, setCopied] = useState(false);
  const [isSubmitInProgress, setIsSubmitInProgress] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServicePreset = (serviceId: string) => {
    const service = SERVICES_DATA.find(s => s.id === serviceId);
    if (service) {
      setFormData((prev) => ({
        ...prev,
        serviceId,
        category: service.category
      }));
    }
  };

  const selectedService = SERVICES_DATA.find(s => s.id === formData.serviceId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your name and phone number to request booking.');
      return;
    }
    
    setIsSubmitInProgress(true);
    // Simulate premium high-speed live scheduling confirmation
    setTimeout(() => {
      const uniqueRef = 'PRL-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(uniqueRef);
      setIsSubmitInProgress(false);
      setStep(2);
    }, 1200);
  };

  const copyBookingRef = () => {
    navigator.clipboard.writeText(`${bookingRef} - Pearl's Salon Booking`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openWhatsAppConfirmation = () => {
    const textMessage = `Hello Pearl's Salon, I would like to confirm my booking.
*Reference:* ${bookingRef}
*Name:* ${formData.name}
*Service:* ${selectedService?.name || 'Beauty Treatment'}
*Date & Time:* ${formData.date} at ${formData.time}
*Stylist:* ${formData.stylistPreference}`;
    
    const url = `https://wa.me/919999999999?text=${encodeURIComponent(textMessage)}`;
    window.open(url, '_blank', 'noreferrer,noopener');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        id="booking-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto"
      >
        <motion.div
          id="booking-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-2xl rounded-2xl bg-[#FCFAF7] shadow-2xl overflow-hidden border border-[#b49b6c]/20 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#ebdcb9] bg-[#121212] px-6 py-4 text-white">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-[#bf9159]" />
              <h3 className="font-serif text-xl tracking-wide font-semibold text-[#f5eedf]">
                {step === 1 ? "Schedule Beauty Ritual" : "Appointment Confirmed"}
              </h3>
            </div>
            <button
              id="close-booking-modal-btn"
              onClick={onClose}
              className="rounded-full p-1.5 text-gray-400 hover:bg-white/10 hover:text-[#f5eedf] transition-all"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Modal Content Scroll Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8">
            {step === 1 ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-[#f5eedf]/40 border border-[#ebdcb9] rounded-xl p-4 mb-2">
                  <span className="text-xs uppercase font-medium tracking-widest text-[#a77c47]">Selected Service Offering</span>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-gray-950 font-display text-sm md:text-base leading-tight">
                        {selectedService?.name || "Choose Your Treatment"}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">{selectedService?.description}</p>
                    </div>
                    <div className="bg-[#121212] px-3 py-1 rounded-full text-xs font-semibold text-[#f5eedf]">
                      {selectedService?.price || "Varies"}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1" htmlFor="book-name">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        id="book-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Priyasree Sen"
                        className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-[#bf9159] focus:outline-none focus:ring-1 focus:ring-[#bf9159]"
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1" htmlFor="book-phone">
                      WhatsApp/Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        id="book-phone"
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-[#bf9159] focus:outline-none focus:ring-1 focus:ring-[#bf9159]"
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1" htmlFor="book-email">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        id="book-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-[#bf9159] focus:outline-none focus:ring-1 focus:ring-[#bf9159]"
                      />
                    </div>
                  </div>

                  {/* Stylist Selector */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1" htmlFor="book-stylist">
                      Stylist / Artist Preference
                    </label>
                    <div className="relative">
                      <Award className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <select
                        id="book-stylist"
                        name="stylistPreference"
                        value={formData.stylistPreference}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-[#bf9159] focus:outline-none focus:ring-1 focus:ring-[#bf9159] appearance-none"
                      >
                        <option value="No Preference">No Preference (First Available)</option>
                        {STYLISTS.map((st) => (
                          <option key={st.name} value={st.name}>{st.name} ({st.title.split(' ')[0]})</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date Picker */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1" htmlFor="book-date">
                      Appointment Date <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        id="book-date"
                        type="date"
                        name="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-[#bf9159] focus:outline-none focus:ring-1 focus:ring-[#bf9159]"
                      />
                    </div>
                  </div>

                  {/* Time Selection */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1" htmlFor="book-time">
                      Preferred Time Slot <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <select
                        id="book-time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-[#bf9159] focus:outline-none focus:ring-1 focus:ring-[#bf9159] appearance-none"
                      >
                        <option value="10:00 AM">10:00 AM (Morning Slot)</option>
                        <option value="11:00 AM">11:00 AM (Recommended)</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="01:30 PM">01:30 PM</option>
                        <option value="03:00 PM">03:00 PM</option>
                        <option value="04:30 PM">04:30 PM</option>
                        <option value="06:00 PM">06:00 PM (Prime Evening)</option>
                        <option value="07:00 PM">07:00 PM (Late Night Care)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Change Service Preset selector block */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                    Or switch to another service category:
                  </label>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {SERVICES_DATA.filter(s => s.popular).map(s => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleServicePreset(s.id)}
                        className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                          formData.serviceId === s.id
                            ? 'bg-[#121212] text-[#f5eedf] border-[#121212]'
                            : 'bg-white text-gray-600 border-gray-300 hover:border-[#bf9159] hover:bg-[#f5eedf]/10'
                        }`}
                      >
                        {s.name.split(' ')[0]} {s.name.includes('Bridal') ? 'Bridal' : s.name.includes('Balayage') ? 'Balayage' : 'Nails'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message/Notes */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1" htmlFor="book-message">
                    Bridal specifications or Custom notes
                  </label>
                  <textarea
                    id="book-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="Tell us about your preferences, allergies, hair length, or specific bridal functions..."
                    className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm focus:border-[#bf9159] focus:outline-none focus:ring-1 focus:ring-[#bf9159]"
                  />
                </div>

                {/* Safety Seal Guarantee */}
                <div className="flex items-start space-x-2.5 rounded-lg bg-emerald-50 border border-emerald-100 p-3 text-emerald-800 text-xs text-[11px] md:text-xs">
                  <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block text-emerald-950">Pearl\'s 100% Hygiene & Professionalism Guarantee</strong>
                    All tools are pre-sterilized via UV-autoclave, staff wear masks/gloves, and high-touch chairs sanitised prior to each session. Your safety is our prime asset.
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  id="submit-booking-btn"
                  type="submit"
                  disabled={isSubmitInProgress}
                  className="w-full flex items-center justify-center space-x-2 bg-[#121212] hover:bg-[#bf9159] text-[#FCFAF7] font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-0.5 duration-200 disabled:opacity-50"
                >
                  {isSubmitInProgress ? (
                    <span className="flex items-center space-x-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Booking Your Spot...</span>
                    </span>
                  ) : (
                    <>
                      <span>Submit Real-Time Booking Request</span>
                      <Sparkles className="h-4 w-4 text-[#f5eedf]" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-6"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600">
                  <CheckCircle className="h-10 w-10" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-gray-900 tracking-wide">Ritual Scheduled Successfully!</h3>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    We have successfully registered your interest for Pearl\'s Hair & Beauty experience in Nalanda Trade Center, Dhanbad.
                  </p>
                </div>

                {/* Interactive ticket */}
                <div className="border border-[#ebdcb9] rounded-2xl bg-white p-6 max-w-md mx-auto shadow-inner relative overflow-hidden bg-[radial-gradient(#ebdcb9_1px,transparent_1px)] [background-size:16px_16px] [background-position:center]">
                  {/* Ticket edge notch designs */}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-[#FCFAF7] border-r border-[#ebdcb9] rounded-r-full" />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-[#FCFAF7] border-l border-[#ebdcb9] rounded-l-full" />
                  
                  <div className="space-y-4">
                    <span className="bg-[#bf9159]/10 text-[#a77c47] text-[10px] tracking-widest uppercase font-bold py-1 px-3 rounded-full inline-block border border-[#ebdcb9]/50">
                      Official Booking Pass
                    </span>

                    <div className="border-b border-dashed border-[#ebdcb9] pb-4">
                      <div className="flex justify-between items-center text-xs text-cool-gray-500">
                        <span>BOOKING REFERENCE</span>
                        <span>STATUS</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="font-mono text-lg font-bold text-gray-950 select-all tracking-wider flex items-center gap-1">
                          {bookingRef}
                          <button onClick={copyBookingRef} className="text-gray-400 hover:text-gray-600" title="Copy Reference">
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                        </span>
                        <span className="text-xs text-emerald-600 font-bold tracking-wider flex items-center gap-1">
                          ● CONFIRMED
                        </span>
                      </div>
                      {copied && <span className="text-[10px] text-emerald-600 block mt-1 transition-all text-left">Copied booking pass ref!</span>}
                    </div>

                    <div className="grid grid-cols-2 gap-y-3 text-left text-xs text-gray-600 border-b border-dashed border-[#ebdcb9] pb-4">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-gray-400">GUEST</span>
                        <span className="font-semibold text-gray-900">{formData.name}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-gray-400">PHONE</span>
                        <span className="font-semibold text-gray-900">{formData.phone}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-gray-400">DATE & TIME</span>
                        <span className="font-semibold text-gray-900">{formData.date} at {formData.time}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-gray-400">SPECIALIST ARTIST</span>
                        <span className="font-semibold text-gray-900 line-clamp-1">{formData.stylistPreference}</span>
                      </div>
                    </div>

                    <div className="text-left text-xs">
                      <span className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1">SELECTED TREATMENT</span>
                      <div className="flex justify-between font-semibold text-gray-900 items-center">
                        <span className="line-clamp-1 mr-2">{selectedService?.name}</span>
                        <span>{selectedService?.price}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Next steps action block to complete funnel and build authoritative client confidence */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto">
                  <button
                    onClick={openWhatsAppConfirmation}
                    className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-xl shadow transition-all"
                  >
                    <span>Instant WhatsApp Confirm</span>
                    <Sparkles className="h-4 w-4" />
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold py-2.5 px-4 rounded-xl transition-all"
                  >
                    Done & Close
                  </button>
                </div>
                <p className="text-[11px] text-gray-500">
                  Located on the 2nd Floor, Nalanda Trade Center (near Big Bazar, Saraidhella), Dhanbad.
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
