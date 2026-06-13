import { Scissors, Sparkles, Check, Flame, Award, HeartHandshake } from 'lucide-react';
import { IMAGES } from '../data';

interface UnisexAdvantageProps {
  onOpenBooking: () => void;
}

export default function UnisexAdvantage({ onOpenBooking }: UnisexAdvantageProps) {
  const points = [
    {
      title: 'Avant-Garde Men’s Grooming',
      desc: 'Dreadlocks, braids, razor-sharp beard styling, hair-texturing, and scalp nourishment designed specifically for the discerning modern gentleman of Dhanbad.',
    },
    {
      title: 'Exquisite Women’s Artistry',
      desc: 'Seamless, hand-painted French Balayage, long-lasting Remy hair extensions, clarifying acne-preventions, and luxurious pre-wedding wellness packages.',
    },
    {
      title: 'The Signature Bridal Chamber',
      desc: 'The best editorial and Airbrush bridal makeup team in Dhanbad, styling brides with flawless luxury and meticulous attention to look and flow.',
    }
  ];

  return (
    <section id="unisex-advantage" className="py-20 bg-[#FCFAF7] border-b border-[#ebdcb9]/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[#a77c47] font-display text-[11px] tracking-widest uppercase font-bold py-1 px-3 bg-[#f5eedf] rounded-full inline-block">
            Inclusivity & Mastercraft
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-gray-950 font-black tracking-wide">
            The Unisex & Versatile Advantage
          </h2>
          <div className="h-0.5 w-16 bg-[#bf9159] mx-auto mt-2" />
          <p className="font-sans text-sm text-gray-600 font-light max-w-2xl mx-auto mt-2">
            Why choose between high-fashion hair styling and elite bridal work? Pearl’s is the ultimate one-stop house of beauty in Dhanbad, servicing all genders and style frameworks.
          </p>
        </div>

        {/* Visual Bento Arrangement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Style Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Feature Box 1 */}
              <div className="p-5 rounded-2xl bg-white border border-[#ebdcb9]/40 hover:border-[#bf9159] hover:shadow-lg transition-all duration-300">
                <div className="bg-[#f5eedf] text-[#a77c47] p-2.5 rounded-xl w-fit mb-4">
                  <Scissors className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-lg font-bold text-gray-950 mb-2">Complex Hair Mastery</h4>
                <p className="text-xs text-gray-650 leading-relaxed font-light">
                  From specialized dreadlocks, neat African braids, and micro-loops to French Balayages and deep smoothing treatments.
                </p>
              </div>

              {/* Feature Box 2 */}
              <div className="p-5 rounded-2xl bg-white border border-[#ebdcb9]/40 hover:border-[#bf9159] hover:shadow-lg transition-all duration-300">
                <div className="bg-[#f5eedf] text-[#a77c47] p-2.5 rounded-xl w-fit mb-4">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-lg font-bold text-gray-950 mb-2">Best Bridal makeup</h4>
                <p className="text-xs text-gray-650 leading-relaxed font-light">
                  Dhanbad\'s gold standard for editorial and airbrush bridal compositions, with separate private vanity dressing rooms.
                </p>
              </div>

              {/* Feature Box 3 */}
              <div className="p-5 rounded-2xl bg-white border border-[#ebdcb9]/40 hover:border-[#bf9159] hover:shadow-lg transition-all duration-300">
                <div className="bg-[#f5eedf] text-[#a77c47] p-2.5 rounded-xl w-fit mb-4">
                  <Flame className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-lg font-bold text-gray-950 mb-2">Modern Men's Rituals</h4>
                <p className="text-xs text-gray-650 leading-relaxed font-light">
                  Dedicated specialist chairs for customized beard trims, hair therapies, hair coloring patterns, and standard clean head shaves.
                </p>
              </div>

              {/* Feature Box 4 */}
              <div className="p-5 rounded-2xl bg-white border border-[#ebdcb9]/40 hover:border-[#bf9159] hover:shadow-lg transition-all duration-300">
                <div className="bg-[#f5eedf] text-[#a77c47] p-2.5 rounded-xl w-fit mb-4">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-lg font-bold text-gray-950 mb-2">Hygiene Guard Certified</h4>
                <p className="text-xs text-gray-650 leading-relaxed font-light">
                  Strict focus on clean linens, autoclave micro-sterilized scissors/clippers, and disposable aprons for a flawless routine.
                </p>
              </div>

            </div>

            <div className="bg-[#f5eedf]/40 border border-[#ebdcb9] rounded-2xl p-5 text-left">
              <h5 className="font-serif text-[#a77c47] font-bold text-base mb-1 flex items-center gap-1.5">
                <Award className="h-5 w-5" />
                Bridgework of Excellence in Dhanbad
              </h5>
              <p className="text-xs text-gray-700 leading-relaxed font-light">
                Why compromise? Bring your family, partner, or bridesmaids. We feature fully segregated grooming areas so everyone receives premium, distraction-free pampering in absolute luxury.
              </p>
            </div>
          </div>

          {/* Right Column: Imagery Representation */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative rounded-2xl overflow-hidden border-4 border-[#ebdcb9] shadow-2xl">
              <img
                src={IMAGES.beardGroom}
                alt="Men's Professional Grooming Station"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] object-cover filter brightness-[0.9]"
              />
              {/* Bottom Card Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 text-white text-left text-glow">
                <span className="text-[10px] tracking-widest uppercase font-bold text-[#cca57d] block mb-1">
                  Precision Styling Chair
                </span>
                <p className="font-serif text-lg font-semibold mb-2">
                  Where masculinity meets modern luxury.
                </p>
                <div className="flex items-center space-x-2 text-xs text-[#f5eedf]/95">
                  <Check className="h-3.5 w-3.5 text-[#bf9159] shrink-0" />
                  <span>Dreadlocks, Braids & Fades</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
