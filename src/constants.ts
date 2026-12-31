import { Ministry, Event, Sermon, Page, Testimonial } from './types';

export const MINISTRIES: Ministry[] = [
  { title: 'Prayer Ministry', description: 'Dedicated to intercession, spiritual warfare, and building a deep connection with God through prayer.', icon: 'Heart' },
  { title: 'Youth Ministry', description: 'Empowering the next generation to lead with faith, purpose, and biblical wisdom.', icon: 'Users' },
  { title: 'Compassion & Outreach', description: 'Serving our community through medical camps, feeding the poor, and supporting orphanages with the love of Christ.', icon: 'HandHeart' },
  { title: 'Children Ministry', description: 'Nurturing young hearts with biblical foundations, love, and creative learning in a safe environment.', icon: 'BookOpen' },
];

export const UPCOMING_EVENTS: Event[] = [];

export const LATEST_SERMONS: Sermon[] = [
  {
    id: 'vABiCy61iY8',
    title: 'The Power of Prayer',
    speaker: 'Rev. S. Joshua Vasan',
    date: 'March 8, 2026',
    type: 'video',
    thumbnail: 'https://i.ytimg.com/vi/vABiCy61iY8/hqdefault.jpg'
  },
  {
    id: 'LeKskNVb9XU',
    title: 'Walking in Faith',
    speaker: 'Rev. S. Joshua Vasan',
    date: 'March 1, 2026',
    type: 'video',
    thumbnail: 'https://i.ytimg.com/vi/LeKskNVb9XU/hqdefault.jpg'
  }
];

export const NAV_ITEMS: { page: Page; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'about', label: 'About' },
  { page: 'ministries', label: 'Ministries' },
  { page: 'events', label: 'Events' },
  { page: 'sermons', label: 'Sermons' },
  { page: 'gallery', label: 'Gallery' },
  { page: 'testimonials', label: 'Testimonials' },
  { page: 'contact', label: 'Contact' },
];

// Add testimonies one by one here as they are ready to publish
export const TESTIMONIALS: Testimonial[] = [
  /*
  {
    id: '1',
    name: 'Priya & Karthik S.',
    role: 'Church Members, Chennai',
    category: 'Prayer',
    quote: 'When our family was going through the toughest season of our lives, the prayer team at Joshua Missions stood beside us day and night. Their earnest intercession brought peace to our hearts and a breakthrough we had waited years to see.',
    date: 'February 2026',
  },
  {
    id: '2',
    name: 'Daniel Raj',
    role: 'Youth Fellowship Member',
    category: 'Youth',
    quote: 'I joined the youth ministry feeling lost and unsure about my future. Through the teaching of the Word and genuine fellowship here, I discovered my purpose and found mentors who constantly encourage me to walk boldly in faith.',
    date: 'January 2026',
  },
  {
    id: '3',
    name: 'Grace Thomas',
    role: 'Community Member',
    category: 'Community',
    quote: "Joshua Missions didn't just give me food; they gave me a family and a reason to hope again. Every outreach visit feels filled with sincere compassion and the love of Christ.",
    date: 'December 2025',
  },
  {
    id: '4',
    name: 'Samuel & Mercy D.',
    role: 'Parents & Volunteers',
    category: 'Family',
    quote: 'Our children look forward to every Sunday because of the warmth and biblical foundation they receive in the Children Ministry. Seeing our whole family grow closer to God together has been our greatest blessing.',
    date: 'November 2025',
  },
  {
    id: '5',
    name: 'Hannah Joseph',
    role: 'Church Member, Ashok Nagar',
    category: 'Healing',
    quote: 'After months of anxiety and health struggles, I reached out for prayer during a Sunday service. God met me with incredible strength and restoration. Today I am healthier, joyful, and grateful to be part of this loving church.',
    date: 'October 2025',
  },
  {
    id: '6',
    name: 'Arun Prakash',
    role: 'Outreach Beneficiary & Volunteer',
    category: 'Community',
    quote: 'The outreach team supported my family when I lost my job and helped me regain confidence to start over. Now I serve alongside them so I can extend the same kindness to others in need.',
    date: 'September 2025',
  },
  */
];
