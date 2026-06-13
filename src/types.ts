/**
 * Types and structures for Pearl's Hair & Beauty Unisex Salon applet.
 */

export interface ServiceItem {
  id: string;
  name: string;
  category: 'bridal' | 'hair' | 'skin' | 'grooming';
  price: string;
  duration: string;
  description: string;
  popular?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  serviceReceived: string;
}

export interface SocialPost {
  id: string;
  imageUrl: string;
  aspectRatio?: string;
  category: 'bridal' | 'style' | 'grooming' | 'transformation';
  caption: string;
  likes: number;
}

export interface BookingDetails {
  name: string;
  phone: string;
  email?: string;
  category: string;
  serviceId: string;
  date: string;
  time: string;
  stylistPreference: string;
  message?: string;
}
