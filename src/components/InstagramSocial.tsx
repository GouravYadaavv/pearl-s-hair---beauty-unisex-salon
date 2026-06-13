import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, Heart, MessageCircle, Sparkles, Check, ArrowRight } from 'lucide-react';
import { INSTAGRAM_LOOKS, IMAGES } from '../data';

export default function InstagramSocial() {
  const [likesCount, setLikesCount] = useState<Record<string, number>>({
    p1: 342,
    p2: 219,
    p3: 184,
    p4: 301
  });
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  // Slide value for the Before/After transformation lookbook
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleLikePost = (id: string) => {
    setLikedPosts((prev) => {
      const isAlreadyLiked = prev[id];
      const newLikedState = !isAlreadyLiked;
      
      setLikesCount((prevLikes) => ({
        ...prevLikes,
        [id]: prevLikes[id] + (newLikedState ? 1 : -1)
      }));

      return { ...prev, [id]: newLikedState };
    });
  };

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const container = e.currentTarget.getBoundingClientRect();
    let clientX = 0;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }
    
    const offset = clientX - container.left;
    const percentage = Math.max(0, Math.min(100, (offset / container.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <section id="social-proof" className="py-20 bg-[#FCFAF7] border-b border-[#ebdcb9]/60 overflow-hidden text-gray-900 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-[#a77c47] font-display text-[11px] tracking-widest uppercase font-bold py-1 px-3 bg-[#f5eedf]/80 rounded-full inline-block">
            Instagram Transformations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-gray-950 font-black tracking-wide">
            As Seen on Instagram
          </h2>
          <div className="h-0.5 w-16 bg-[#bf9159] mx-auto mt-2" />
          <p className="font-sans text-sm text-gray-650 font-light max-w-xl mx-auto mt-1">
            We document real, unfiltered hair and beauty transformations every single day. Look at our trending updates and tap to show support.
          </p>
        </div>

        {/* 2-Column layout: Before/After Interactive Slider on Left, Instastyles on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Before/After Interactive Handle Slider */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#a77c47] block">Precision Balayage Transformation</span>
              <h3 className="font-serif text-2xl font-bold tracking-wide text-gray-900">
                Interactive Lookbook
              </h3>
              <p className="text-xs text-cool-gray-500 text-gray-600 font-light leading-relaxed">
                Drag the slider handle to contrast normal frizz-prone split hair (Before) against our premium seamless French Balayage & Keratin Infusion treatment (After).
              </p>
            </div>

            {/* Interactive Slider Box */}
            <div 
              id="before-after-interaction-container"
              className="relative w-full h-[360px] rounded-2xl overflow-hidden border-4 border-white shadow-xl cursor-ew-resize select-none"
              onMouseMove={(e) => {
                if (e.buttons === 1) handleSliderMove(e);
              }}
              onClick={handleSliderMove}
              onTouchMove={handleSliderMove}
            >
              {/* After State (Underlay Background) */}
              <img
                src={IMAGES.hair}
                alt="After Balayage Highlights Treatment"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute right-4 bottom-4 bg-[#121212]/75 px-3 py-1 text-[10px] uppercase tracking-widest text-[#f5eedf] font-bold rounded-full">
                After: Balayage Finish
              </div>

              {/* Before State (Overlay Clipped) */}
              <div 
                className="absolute inset-y-0 left-0 w-full h-full overflow-hidden"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600"
                  alt="Before Treatment coarse split hair"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover filter saturate-[0.8] brightness-[0.85]"
                />
                <div className="absolute left-4 bottom-4 bg-gray-950/75 px-3 py-1 text-[10px] uppercase tracking-widest text-white font-bold rounded-full">
                  Before: Faded & Dull
                </div>
              </div>

              {/* Slider Center Line and Handle */}
              <div 
                className="absolute inset-y-0"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute inset-y-0 -ml-0.5 w-1 bg-white shadow-md" />
                <div className="absolute top-1/2 -ml-4 -mt-4 w-8 h-8 rounded-full bg-[#121212] border-2 border-white flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform">
                  ↔
                </div>
              </div>
            </div>

            {/* Quick Note instruction */}
            <p className="text-[10px] text-gray-500 italic text-center">
              *Interactive: Drag or click anywhere on the container to slide.
            </p>
          </div>

          {/* Right: Instagram Styled Grid layout */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INSTAGRAM_LOOKS.map((post) => {
                const isLiked = likedPosts[post.id];
                return (
                  <div
                    id={`insta-post-${post.id}`}
                    key={post.id}
                    className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm group hover:shadow-lg transition-all duration-300 text-left"
                  >
                    {/* Instahead */}
                    <div className="p-3.5 border-b border-gray-100 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 bg-amber-100 rounded-full flex items-center justify-center font-bold text-xs text-[#a77c47]">P</div>
                        <div>
                          <span className="font-bold text-xs block text-gray-900 uppercase">pearlssalon_dhanbad</span>
                          <span className="text-[8px] text-gray-400 block -mt-0.5">Nalanda Trade Center</span>
                        </div>
                      </div>
                      <Instagram className="h-4 w-4 text-pink-600 shrink-0" />
                    </div>

                    {/* Image frame */}
                    <div className="relative h-60 bg-gray-100 overflow-hidden">
                      <img
                        src={post.imageUrl}
                        alt={post.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      {/* Double click heart overlay placeholder */}
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-xs bg-[#121212]/70 px-3 py-1.5 rounded-full backdrop-blur-sm">
                          Click Heart to Like
                        </span>
                      </div>
                    </div>

                    {/* Actions and Stats */}
                    <div className="p-4 space-y-2">
                      <div className="flex items-center space-x-4">
                        <button
                          id={`like-btn-${post.id}`}
                          onClick={() => handleLikePost(post.id)}
                          className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                        >
                          <Heart className={`h-5 w-5 ${isLiked ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-650 text-gray-600'}`} />
                          <span className="text-xs font-semibold text-gray-800">{likesCount[post.id]}</span>
                        </button>
                        
                        <div className="flex items-center space-x-1.5 text-gray-500">
                          <MessageCircle className="h-5 w-5" />
                          <span className="text-xs font-semibold text-gray-800">{Math.floor(likesCount[post.id] / 8)}</span>
                        </div>
                      </div>

                      {/* Caption details */}
                      <p className="text-xs text-gray-750 font-light leading-relaxed line-clamp-2">
                        <strong className="font-bold text-xs uppercase mr-1">pearlssalon_dhanbad</strong>
                        {post.caption}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* General Instagram Page conversion prompt */}
            <div className="pt-4 text-center">
              <a
                href="https://www.instagram.com/pearlssalon_dhanbad"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center space-x-2 bg-[#121212] hover:bg-[#bf9159] text-white font-semibold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5 pb-3 pt-3 text-xs uppercase tracking-widest font-display"
              >
                <span>Follow us on Instagram</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <p className="text-[10px] text-gray-500 mt-2">
                Join our 10.4k verified digital community for daily live hair transformation stories and bridal reels!
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
