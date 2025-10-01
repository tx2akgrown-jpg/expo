export const mockUser = {
  id: '1',
  name: 'Sarah Johnson',
  email: 'sarah@example.com',
  subscription: 'free_trial',
  trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
  joinedAt: new Date(),
  businessName: 'Sparkle Clean Services',
  businessRevenue: 2500,
  clientsCount: 8,
  completedJobs: 24
};

export const mockCoachingTips = [
  {
    id: 1,
    title: 'Setting Your Cleaning Rates',
    category: 'Pricing Strategy',
    content: 'Learn how to price your services competitively while ensuring profitability.',
    duration: '5 min read',
    isPremium: false
  },
  {
    id: 2,
    title: 'Client Retention Strategies',
    category: 'Business Growth',
    content: 'Discover proven methods to keep clients coming back and build long-term relationships.',
    duration: '8 min read',
    isPremium: true
  },
  {
    id: 3,
    title: 'Efficient Route Planning',
    category: 'Operations',
    content: 'Optimize your daily routes to save time and fuel costs.',
    duration: '6 min read',
    isPremium: false
  },
  {
    id: 4,
    title: 'Scaling Your Team',
    category: 'Team Management',
    content: 'Step-by-step guide to hiring and managing cleaning staff.',
    duration: '12 min read',
    isPremium: true
  }
];

export const mockClients = [
  {
    id: 1,
    name: 'Johnson Family',
    address: '123 Oak Street',
    frequency: 'Weekly',
    rate: 120,
    nextClean: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    name: 'Green Office Building',
    address: '456 Business Ave',
    frequency: 'Bi-weekly',
    rate: 300,
    nextClean: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
  },
  {
    id: 3,
    name: 'Miller Residence',
    address: '789 Pine Road',
    frequency: 'Monthly',
    rate: 150,
    nextClean: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000)
  }
];

export const mockGoals = [
  {
    id: 1,
    title: 'Reach $5,000 monthly revenue',
    target: 5000,
    current: 2500,
    deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    category: 'Revenue'
  },
  {
    id: 2,
    title: 'Acquire 15 regular clients',
    target: 15,
    current: 8,
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    category: 'Clients'
  },
  {
    id: 3,
    title: 'Complete 50 jobs this month',
    target: 50,
    current: 24,
    deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    category: 'Jobs'
  }
];

export const mockPricingPlans = [
  {
    id: 'free',
    name: 'Starter',
    price: 0,
    period: 'month',
    description: 'Perfect for getting started',
    clientLimit: 5,
    features: [
      'Basic coaching tips',
      'Goal tracking (up to 3)',
      'Up to 5 clients',
      'Monthly revenue tracking',
      'Basic support'
    ],
    limitations: [
      'Limited premium content',
      'No advanced analytics',
      'Basic support only'
    ]
  },
  {
    id: 'bronze',
    name: 'Bronze',
    price: 9.99,
    period: 'month',
    description: 'Great for small operations',
    clientLimit: 10,
    features: [
      'All coaching content',
      'Unlimited goal tracking',
      'Up to 10 clients',
      'Advanced analytics',
      'Route optimization',
      'Email support',
      'Business templates'
    ],
    popular: true
  },
  {
    id: 'silver',
    name: 'Silver',
    price: 19.99,
    period: 'month',
    description: 'Perfect for growing businesses',
    clientLimit: 20,
    features: [
      'Everything in Bronze',
      'Up to 20 clients',
      'Priority support',
      'Video coaching sessions',
      'Automated scheduling',
      'Client communication tools'
    ]
  },
  {
    id: 'gold',
    name: 'Gold',
    price: 26.99,
    period: 'month',
    description: 'For established businesses',
    clientLimit: 25,
    features: [
      'Everything in Silver',
      'Up to 25 clients',
      'Team management tools',
      'Advanced reporting',
      'Invoice generation',
      'Phone support'
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum',
    price: 32.99,
    period: 'month',
    description: 'Unlimited growth potential',
    clientLimit: 'unlimited',
    features: [
      'Everything in Gold',
      'Unlimited clients',
      'Multi-location support',
      'Custom integrations',
      'Dedicated account manager',
      '1-on-1 coaching calls',
      'White-label options'
    ]
  }
];