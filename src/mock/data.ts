import type { Lead, SearchLog, User } from '../types';

export const MOCK_LEADS: Lead[] = [
  // Vadodara Restaurants
  {
    id: 'l1',
    name: 'The Spice Route Vadodara',
    industry: 'Restaurant',
    website: 'https://spiceroutevadodara.com',
    email: 'info@spiceroutevadodara.com',
    phone: '+91 98765 43210',
    location: 'Alkapuri, Vadodara',
    score: 94,
    status: 'Qualified',
    description: 'High-end authentic Gujarati and North Indian cuisine restaurant with excellent reviews but slow mobile web speed.'
  },
  {
    id: 'l2',
    name: 'Retro Cafe & Bistro',
    industry: 'Restaurant',
    website: '',
    email: 'contact@retrocafe.in',
    phone: '+91 99887 76655',
    location: 'Race Course Road, Vadodara',
    score: 87,
    status: 'New',
    description: 'Popular youth cafe with no web presence, relies entirely on Instagram. Prime lead for web redesign services.'
  },
  {
    id: 'l3',
    name: 'Sankalp South Indian',
    industry: 'Restaurant',
    website: 'https://sankalponline.com',
    email: 'alkapuri@sankalp.com',
    phone: '+91 265 233 4455',
    location: 'Alkapuri, Vadodara',
    score: 72,
    status: 'Nurturing',
    description: 'Established chain branch. Website is up to date, but missing a modern online reservation and booking system.'
  },
  {
    id: 'l4',
    name: 'The Brew House',
    industry: 'Restaurant',
    website: '',
    email: 'hello@brewhousevadodara.com',
    phone: '+91 90909 09090',
    location: 'Vasna Road, Vadodara',
    score: 82,
    status: 'Qualified',
    description: 'Newly opened artisanal coffee shop and eatery without a functional website.'
  },

  // Ahmedabad Gyms
  {
    id: 'l5',
    name: 'Alpha Fitness Club',
    industry: 'Gym',
    website: 'https://alphafitnessahm.in',
    email: 'membership@alphafitness.in',
    phone: '+91 91234 56789',
    location: 'Sindhu Bhavan Road, Ahmedabad',
    score: 95,
    status: 'Qualified',
    description: 'Premium gym offering crossfit and spinning classes. Extremely high interest in local CRM integration.'
  },
  {
    id: 'l6',
    name: 'Iron Temple Gym & Wellness',
    industry: 'Gym',
    website: '',
    email: 'irontempleahm@gmail.com',
    phone: '+91 98989 89898',
    location: 'Satellite, Ahmedabad',
    score: 88,
    status: 'New',
    description: 'Heavy lifting gym, has strong local membership but no website or member portal. Active on Google Maps.'
  },
  {
    id: 'l7',
    name: 'Pulse Cardio Studio',
    industry: 'Gym',
    website: 'https://pulseahm.com',
    email: 'contact@pulseahm.com',
    phone: '+91 79 4001 2020',
    location: 'C G Road, Ahmedabad',
    score: 65,
    status: 'Unqualified',
    description: 'Small aerobics studio with existing Wix site. Already runs a class scheduling application.'
  },

  // Businesses without websites
  {
    id: 'l8',
    name: 'Royal Oak Furnitures',
    industry: 'Furniture Retail',
    website: '',
    email: 'royaloakvadodara@gmail.com',
    phone: '+91 97777 88888',
    location: 'Gotri Road, Vadodara',
    score: 89,
    status: 'Qualified',
    description: 'Large premium furniture showroom with zero domain listings. Potential high-ticket web development client.'
  },
  {
    id: 'l9',
    name: 'Care & Cure Dental Clinic',
    industry: 'Healthcare',
    website: '',
    email: 'careandcuredental@outlook.com',
    phone: '+91 95555 44444',
    location: 'Bopal, Ahmedabad',
    score: 91,
    status: 'Qualified',
    description: 'Multidisciplinary dental clinic, Google reviews show high patient volume, but lacks an online appointment scheduling site.'
  },
  {
    id: 'l10',
    name: 'Nisha Beauty Salon & Spa',
    industry: 'Salons & Spa',
    website: '',
    email: 'nishasalon.ahm@yahoo.com',
    phone: '+91 92222 33333',
    location: 'Bodakdev, Ahmedabad',
    score: 93,
    status: 'Qualified',
    description: 'Local boutique salon needing a web portal for appointments and portfolio displays.'
  },

  // Real Estate Agencies in Gujarat
  {
    id: 'l11',
    name: 'Gujarat Premium Properties',
    industry: 'Real Estate',
    website: 'https://gujaratpremium.com',
    email: 'deals@gujaratpremium.com',
    phone: '+91 99099 09909',
    location: 'SG Highway, Ahmedabad',
    score: 97,
    status: 'Qualified',
    description: 'Top luxury residential real estate agency. Looking to integrate automated AI lead responders for active listings.'
  },
  {
    id: 'l12',
    name: 'Nirman Developers & Realtors',
    industry: 'Real Estate',
    website: 'https://nirmandevelopers.in',
    email: 'sales@nirmandevelopers.in',
    phone: '+91 265 244 5566',
    location: 'Akota, Vadodara',
    score: 79,
    status: 'Nurturing',
    description: 'Commercial real estate developers with basic corporate site, interested in CRM synchronization.'
  },

  // Global / General
  {
    id: 'l13',
    name: 'Quantum Systems LLC',
    industry: 'SaaS & IT Services',
    website: 'https://quantumsystems.io',
    email: 'sales@quantumsystems.io',
    phone: '+1 (555) 019-2834',
    location: 'San Francisco, CA',
    score: 92,
    status: 'Qualified',
    description: 'Cloud infrastructure startup looking for automated marketing outreach workflows.'
  },
  {
    id: 'l14',
    name: 'Apex Digital Agency',
    industry: 'Marketing',
    website: 'https://apexdigital.agency',
    email: 'partner@apexdigital.agency',
    phone: '+1 (555) 014-9988',
    location: 'New York, NY',
    score: 60,
    status: 'Unqualified',
    description: 'Competitor agency offering marketing automation, low fit for direct sales outreach.'
  }
];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Harsh Patel',
  email: 'harsh@leadforge.ai',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
  creditsUsed: 124,
  creditsLimit: 500,
  plan: 'Pro',
  company: 'LeadForge Inc',
  role: 'Founder',
  apiKey: 'lf_live_9238ea0283fbc02983ba29bc'
};

export const MOCK_HISTORY: SearchLog[] = [
  {
    id: 'h1',
    prompt: 'Find restaurants in Vadodara',
    timestamp: '2026-06-20T10:30:00Z',
    leadsCount: 4,
    averageScore: 82,
    leads: [
      MOCK_LEADS[0],
      MOCK_LEADS[1],
      MOCK_LEADS[2],
      MOCK_LEADS[3]
    ]
  },
  {
    id: 'h2',
    prompt: 'Find gyms in Ahmedabad',
    timestamp: '2026-06-19T14:20:00Z',
    leadsCount: 3,
    averageScore: 83,
    leads: [
      MOCK_LEADS[4],
      MOCK_LEADS[5],
      MOCK_LEADS[6]
    ]
  },
  {
    id: 'h3',
    prompt: 'Find salons needing a website redesign',
    timestamp: '2026-06-18T09:15:00Z',
    leadsCount: 2,
    averageScore: 91,
    leads: [
      MOCK_LEADS[9],
      MOCK_LEADS[1] // Retro cafe (also has no website)
    ]
  },
  {
    id: 'h4',
    prompt: 'Find real estate agencies in Gujarat',
    timestamp: '2026-06-17T16:45:00Z',
    leadsCount: 2,
    averageScore: 88,
    leads: [
      MOCK_LEADS[10],
      MOCK_LEADS[11]
    ]
  }
];
