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
    rate_type: 'hourly',
    rate: 120,
    email: 'johnson@example.com',
    phone: '(555) 123-4567',
    nextClean: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    name: 'Green Office Building',
    address: '456 Business Ave',
    frequency: 'Bi-weekly',
    rate_type: 'sq_ft',
    rate: 0.08,
    email: 'facilities@greenoffice.com',
    phone: '(555) 234-5678',
    nextClean: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
  },
  {
    id: 3,
    name: 'Miller Residence',
    address: '789 Pine Road',
    frequency: 'Monthly',
    rate_type: 'hourly',
    rate: 150,
    email: 'miller@example.com',
    phone: '(555) 345-6789',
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

export const mockEstimates = [
  {
    id: 1,
    clientName: 'New Office Complex',
    address: '123 Business Plaza',
    services: ['Office cleaning', 'Window cleaning', 'Carpet cleaning'],
    rate_type: 'sq_ft',
    estimatedHours: 6000,  // 6000 sq ft
    rate: 0.08,  // $0.08 per sq ft
    estimatedCost: 480,
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    clientName: 'Smith Residence',
    address: '456 Maple Drive',
    services: ['Deep cleaning', 'Kitchen cleaning'],
    rate_type: 'hourly',
    estimatedHours: 3,
    rate: 60,  // $60 per hour
    estimatedCost: 180,
    status: 'accepted',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    validUntil: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
  }
];

export const mockInvoices = [
  {
    id: 1,
    invoiceNumber: 'INV-001',
    clientName: 'Johnson Family',
    amount: 120,
    status: 'paid',
    dueDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    paidDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    services: ['Weekly cleaning'],
    paymentMethod: 'auto_payment'
  },
  {
    id: 2,
    invoiceNumber: 'INV-002',
    clientName: 'Green Office Building',
    amount: 300,
    status: 'overdue',
    dueDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    services: ['Bi-weekly cleaning', 'Window cleaning'],
    paymentMethod: 'manual'
  },
  {
    id: 3,
    invoiceNumber: 'INV-003',
    clientName: 'Miller Residence',
    amount: 150,
    status: 'pending',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    services: ['Monthly deep clean'],
    paymentMethod: 'auto_payment'
  }
];

export const mockSchedule = [
  {
    id: 1,
    clientName: 'Johnson Family',
    address: '123 Oak Street',
    date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    time: '09:00',
    duration: 2,
    assignedEmployee: 'Sarah Johnson',
    services: ['Regular cleaning'],
    status: 'scheduled'
  },
  {
    id: 2,
    clientName: 'Green Office Building',
    address: '456 Business Ave',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    time: '14:00',
    duration: 4,
    assignedEmployee: 'Mike Rodriguez',
    services: ['Office cleaning', 'Window cleaning'],
    status: 'scheduled'
  },
  {
    id: 3,
    clientName: 'Miller Residence',
    address: '789 Pine Road',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    time: '10:30',
    duration: 3,
    assignedEmployee: 'Sarah Johnson',
    services: ['Deep cleaning'],
    status: 'scheduled'
  }
];

export const mockEmployees = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah@sparkle.com',
    role: 'owner',
    permissions: ['all'],
    hourlyRate: 25,
    phone: '(555) 123-4567',
    hireDate: new Date('2024-01-15'),
    status: 'active'
  },
  {
    id: 2,
    name: 'Mike Rodriguez',
    email: 'mike@sparkle.com',
    role: 'cleaner',
    permissions: ['view_schedule', 'update_job_status', 'view_clients'],
    hourlyRate: 18,
    phone: '(555) 234-5678',
    hireDate: new Date('2024-06-01'),
    status: 'active'
  },
  {
    id: 3,
    name: 'Lisa Chen',
    email: 'lisa@sparkle.com',
    role: 'supervisor',
    permissions: ['view_schedule', 'update_job_status', 'view_clients', 'manage_employees', 'view_invoices'],
    hourlyRate: 22,
    phone: '(555) 345-6789',
    hireDate: new Date('2024-03-20'),
    status: 'active'
  }
];

export const mockUserTips = [
  {
    id: 1,
    title: 'My Square Footage Estimation Method',
    category: 'Estimates',
    content: 'I always measure each room and multiply length x width. For bathrooms, I add 15 minutes extra for detail work. Kitchen gets 20 minutes extra for appliances.',
    author: 'Sarah Johnson',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    likes: 23,
    isPublic: true
  },
  {
    id: 2,
    title: 'Pricing Strategy That Works',
    category: 'Business',
    content: 'I charge $35/hour minimum, but quote flat rates based on time estimates. Always add 10% buffer for unexpected issues. Weekly clients get 15% discount.',
    author: 'Sarah Johnson',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    likes: 34,
    isPublic: true
  },
  {
    id: 3,
    title: 'Employee Management Tips',
    category: 'Team',
    content: 'I give my team access to schedules and client notes, but not financial info. Daily check-ins via app work better than weekly meetings.',
    author: 'Sarah Johnson',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    likes: 18,
    isPublic: false
  }
];

export const mockPaymentMethods = [
  {
    id: 1,
    clientName: 'Johnson Family',
    type: 'auto_payment',
    cardLast4: '4532',
    cardType: 'Visa',
    billingCycle: 'weekly',
    isActive: true,
    nextPayment: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    clientName: 'Miller Residence', 
    type: 'auto_payment',
    cardLast4: '8765',
    cardType: 'Mastercard',
    billingCycle: 'monthly',
    isActive: true,
    nextPayment: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000)
  },
  {
    id: 3,
    clientName: 'Green Office Building',
    type: 'manual',
    paymentTerms: 'Net 15',
    isActive: true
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
      'Client & estimate management',
      'Up to 10 clients',
      'Invoice generation',
      'Basic scheduling',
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
      'Advanced scheduling',
      'Employee management',
      'Auto payment setup',
      'Video coaching sessions',
      'Priority support'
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
      'Advanced team permissions',
      'Financial reporting',
      'Custom tip sharing',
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
      'Unlimited clients & employees',
      'Multi-location management',
      'Advanced payment automation',
      'Dedicated account manager',
      '1-on-1 coaching calls',
      'White-label options'
    ]
  }
];