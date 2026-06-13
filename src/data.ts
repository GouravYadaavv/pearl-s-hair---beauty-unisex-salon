import { ServiceItem, ReviewItem, SocialPost } from './types';

// Let's import the newly generated images here to ensure they match perfectly.
// We can use the actual path or local assets and falls backs dynamically.
export const IMAGES = {
  hero: '/src/assets/images/salon_hero_1781328887225.jpg',
  bridal: '/src/assets/images/bridal_makeup_1781328899050.jpg',
  hair: '/src/assets/images/hair_styling_1781328915129.jpg',
  // Backup high beauty elements
  skinSpa: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=600',
  beardGroom: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600',
  nails: 'https://images.unsplash.com/photo-1604314088206-f360093f4545?auto=format&fit=crop&q=80&w=600'
};

export const SERVICES_DATA: ServiceItem[] = [
  // Bridal Suite
  {
    id: 'b1',
    name: 'Kohinoor Bridal Makeup Signature Frame',
    category: 'bridal',
    price: '₹18,500',
    duration: '240 mins',
    description: 'Our award-winning HD Airbrush Bridal Makeup customized for your skin tone. Includes premium false lashes, hair styling, dupatta draping, and a mini-skincare prep ritual.',
    popular: true
  },
  {
    id: 'b2',
    name: 'Elegant Reception/Sangeet Ultra-HD Makeup',
    category: 'bridal',
    price: '₹12,000',
    duration: '180 mins',
    description: 'Chic, modern contouring with metallic accents and tailored jewelry setting. Includes expert hair extensions and customized drape settings.',
    popular: false
  },
  {
    id: 'b3',
    name: 'Pre-Bridal Luxury Radiance Package',
    category: 'bridal',
    price: '₹8,500',
    duration: '210 mins',
    description: 'Full pre-wedding glow session: Full body polishing, organic active fruit de-tan, customized premium facial, hair spa, and therapeutic mani-pedi.'
  },

  // Hair Mastery
  {
    id: 'h1',
    name: 'French Balayage & Premium Bonding Treatment',
    category: 'hair',
    price: '₹5,500',
    duration: '180 mins',
    description: 'Sartorial freehand balayage highlighting hand-painted by senior directors. Includes post-color peptide deep bonding mask to lock shine and strength.',
    popular: true
  },
  {
    id: 'h2',
    name: 'Pro-Keratin / Smooth-Intense Therapy',
    category: 'hair',
    price: '₹4,500',
    duration: '150 mins',
    description: 'Frizz-obliterating keratin-binding treatment. Refreshes coarse cuticles, adds fluid silkiness, and lasts up to 45 washes with proper care.',
    popular: false
  },
  {
    id: 'h3',
    name: 'Intricate Braids & Custom Dreadlocks',
    category: 'hair',
    price: '₹3,000',
    duration: '120 mins',
    description: 'Dhanbad\'s leading specialists in intricate African braids, dreadlocks styling, micro-braids, or protective cornrows with custom aesthetic hair accessories.'
  },
  {
    id: 'h4',
    name: 'Elite Hair Extensions installation',
    category: 'hair',
    price: '₹9,500+',
    duration: '150 mins',
    description: 'Premium 100% Remy human hair extensions. Seamless micro-ring or tape-in bondings, styled to absolute precision for natural volume and grace.'
  },
  {
    id: 'h5',
    name: 'Men’s Avant-Garde Beard & Hair Styling',
    category: 'hair',
    price: '₹600',
    duration: '45 mins',
    description: 'Consultation-driven hair design, hot towel razor-sharp contour shave, tea tree oil massage, and premium matte clay styling.'
  },

  // Skin & Wellness
  {
    id: 's1',
    name: 'Advanced Anti-Acne & Purifying Therapy',
    category: 'skin',
    price: '₹2,200',
    duration: '75 mins',
    description: 'Clinical grade deep-pore exfoliation using salicylic acid & blue LED phototherapy to kill acne-causing bacteria and soothe redness.'
  },
  {
    id: 's2',
    name: 'Pearl\'s Golden Glow Elite Facial',
    category: 'skin',
    price: '₹3,500',
    duration: '90 mins',
    description: 'Luxurious cellular-renewal therapy infused with active gold leaf, hyaluronic serum, and customized cooling rubber mask.',
    popular: true
  },
  {
    id: 's3',
    name: 'Deep Cleansing Charcoal Detox & Hydration',
    category: 'skin',
    price: '₹1,800',
    duration: '60 mins',
    description: 'Rich magnetic active charcoal pull to lift micro-pollutants. Complemented by intense botanical hydration serum massage.'
  },

  // Quick Grooming
  {
    id: 'g1',
    name: 'Expert Eyebrow Threading & Upper Lip Tint',
    category: 'grooming',
    price: '₹150',
    duration: '15 mins',
    description: 'Pre-calibrated threading styling to lift and sculpt eye arches beautifully with organic aloe soothing gel.'
  },
  {
    id: 'g2',
    name: 'Organic Honey-Fruit Peel Full Body Waxing',
    category: 'grooming',
    price: '₹2,400',
    duration: '90 mins',
    description: 'Gentle, anti-allergy premium hot wax application. Minimizes hair-regrowth issues and leaves skin delightfully soft.'
  },
  {
    id: 'g3',
    name: 'Premium Gel Extensions & Hand-Painted Nail Art',
    category: 'grooming',
    price: '₹1,500',
    duration: '75 mins',
    description: 'Durable, chip-resistant acrylic gel overlays. Customized hand-painted patterns or gold gilding by our elite nail technicians.',
    popular: true
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Priyanka Sen',
    rating: 5,
    text: 'Pearl’s salon designed my complete Bridal look, and I must say they are hands down the Best Bridal Artist in Dhanbad! Pristine hygiene levels, very understanding team, and the airbrush makeup stayed glowing till 4 AM. Absolutely flawless work!',
    date: '2 weeks ago',
    verified: true,
    serviceReceived: 'Kohinoor Bridal Makeup Signature Frame'
  },
  {
    id: 'r2',
    author: 'Rajesh Singhal',
    rating: 5,
    text: 'Extremely professional and clean unisex salon in Nalanda Trade Center. Got a precision wolf-cut and a customized Beard grooming. The stylists actually consult with you first instead of rushing. 10/10 hygiene protocols!',
    date: '1 week ago',
    verified: true,
    serviceReceived: 'Men’s Avant-Garde Beard & Hair Styling'
  },
  {
    id: 'r3',
    author: 'Neha Roy',
    rating: 5,
    text: 'I was hesitant about getting dreadlocks and balayage highlights in Dhanbad, but Pearl\'s blew my expectations away. Standard of professionalism is top tier. The color is seamless, and my hair feels super soft with the bonding treatment.',
    date: '3 days ago',
    verified: true,
    serviceReceived: 'French Balayage & Premium Bonding Treatment'
  },
  {
    id: 'r4',
    author: 'Anjali Sharma',
    rating: 5,
    text: 'Got my pre-bridal skin therapy and custom nail extensions here. Every tool is individually sanitized before use, and the staff wear protective masks and gloves. Loved the transparency and quality of products used.',
    date: '1 month ago',
    verified: true,
    serviceReceived: 'Pre-Bridal Luxury Radiance Package'
  }
];

export const INSTAGRAM_LOOKS: SocialPost[] = [
  {
    id: 'p1',
    imageUrl: IMAGES.bridal,
    category: 'bridal',
    caption: 'Behold the signature Golden Glow Bride ✨ Flawless HD airbrush makeup completed today at our private Bridal Suite. #DhanbadBridal #PearlsSalon #IndianMakeup',
    likes: 342
  },
  {
    id: 'p2',
    imageUrl: IMAGES.hair,
    category: 'style',
    caption: 'Sun-kissed transitions 🍂 Hand-painted French Balayage paired with structural peptide treatment for high-octane shine. #BalayageDhanbad #HairMastery',
    likes: 219
  },
  {
    id: 'p3',
    imageUrl: IMAGES.skinSpa,
    category: 'style',
    caption: 'Serenity meets luxury 🌸 Skin wellness is a ritual. Tap for booking customized premium Facials. All active safety and sanitized tools. #DhanbadSpa',
    likes: 184
  },
  {
    id: 'p4',
    imageUrl: IMAGES.beardGroom,
    category: 'grooming',
    caption: 'Sleek fades and tailored grooming for the modern gentleman of Dhanbad. Precise scissor work and standard hot towel care. #DhanbadGrooming',
    likes: 301
  }
];

export const STYLISTS = [
  { name: 'Rita Sen', title: 'Master Bridal Makeup Artist (12+ Yrs Exp)' },
  { name: 'Vikram Rajput', title: 'Senior Hair Director & Balayage Expert' },
  { name: 'Sameer Paul', title: 'Specialist in Custom Dreadlocks & Braids' },
  { name: 'Dr. Tanuja Dixit', title: 'Lead Aesthetic Skin & Wellness Therapist' }
];
