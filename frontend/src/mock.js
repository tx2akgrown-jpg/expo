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
    title: 'Hourly Pay System for Cleaning Teams',
    category: 'Team Management',
    preview: 'How it works: Employees clock in and out for each shift and are paid for total hours worked. Learn about pay rates, overtime rules, and whether hourly pay is right for your team.',
    content: `How it works: Employees clock in and out for each shift and are paid for total hours worked.

Typical setup:
• Pay rate: $16–$20/hr (based on experience and speed)
• Pay period: Monday–Sunday
• Payday: Every Friday
• Paid training: $15/hr until fully trained
• Overtime: 1.5× after 40 hours

Example:
If an employee works 35 hours at $18/hr:
💰 35 × $18 = $630 gross pay

Pros:
✅ Easy to track and calculate
✅ Best for new or training cleaners
✅ Encourages attention to detail and quality
✅ Fully compliant for W-2 employees

Cons:
⚠️ May reduce motivation for efficiency
⚠️ You pay for slower pace or travel time
⚠️ Requires time tracking system`,
    duration: '4 min read',
    isPremium: false
  },
  {
    id: 2,
    title: 'Pay Per Job System',
    category: 'Team Management',
    preview: 'Each job pays a flat amount based on size or difficulty. Learn the exact rates to pay your team per job type, plus pros and cons of this system.',
    content: `How it works: Each job has a flat pay rate based on size or service type. The cleaner earns a set amount per job and gets paid weekly.

Typical setup:
• 1-bedroom home: $60
• 2-bedroom home: $80
• 3-bedroom home: $100
• Deep clean or move-out: $150–$200
• Payday: Every Friday

Example:
If a cleaner finishes 6 jobs this week—3 small homes ($60), 2 large homes ($100), and 1 deep clean ($150):
💰 (3 × $60) + (2 × $100) + (1 × $150) = $530 total

Pros:
✅ Motivates speed and consistency
✅ Easier to plan labor costs per job
✅ Simple for experienced cleaners
✅ Can earn more for fast, quality work

Cons:
⚠️ Beginners might rush and miss details
⚠️ Harder to track hourly equivalent
⚠️ Requires strong quality control
⚠️ May be considered contractor pay—check local laws`,
    duration: '4 min read',
    isPremium: false
  },
  {
    id: 3,
    title: 'Hybrid Pay System & Bonus Structure',
    category: 'Team Management',
    preview: 'Discover the secret to motivating both new and experienced cleaners. Learn when to use hourly vs per-job pay, plus proven bonus structures.',
    content: `Use a Hybrid System for Best Results:

Start new hires on hourly pay during training, then switch them to pay-per-job once they consistently meet your quality standards.

This gives you:
• Control during training phase
• Quality assurance before switching
• Motivation for experienced cleaners
• Flexibility based on employee performance

💡 Bonus Ideas:
Offer small bonuses to incentivize excellence:

⭐ 5-star customer reviews
Reward: $10–$25 per 5-star review

✅ No call-backs in a week
Reward: $50 weekly bonus

⏰ Finishing all jobs on time
Reward: $25–$50 weekly bonus

🎯 Perfect attendance
Reward: $100 monthly bonus

These bonuses encourage quality, speed, and reliability while keeping your team motivated and your customers happy.`,
    duration: '3 min read',
    isPremium: true
  },
  {
    id: 4,
    title: 'Route Planning by Area',
    category: 'Operations',
    preview: 'Plan your week by zip code to avoid backtracking and save 20-30% on drive time. Includes weekly planning template and best tools to use.',
    content: `Plan your week by zip code or neighborhood to avoid backtracking and save time and fuel.

Weekly Planning Example:
• Monday – North side (Zip: 75001-75010)
• Tuesday – Downtown (Zip: 75201-75210)
• Wednesday – South side (Zip: 75211-75220)
• Thursday – East side (Zip: 75221-75230)
• Friday – West side (Zip: 75231-75240)

🛠️ Tools to Use:
• Google Maps - Free route optimization
• Route4Me - Advanced multi-stop planning
• Circuit - Simple route planner for small teams
• MapQuest - Alternative route mapping

💡 Pro Tips:
✓ Schedule all jobs in one area on the same day
✓ Start with the farthest job and work your way back
✓ Build buffer time between jobs (15-30 minutes)
✓ Keep a "flexible" job you can move if needed

📊 Track Your Results:
• Miles driven per day
• Time spent driving vs cleaning
• Fuel costs per route
• Jobs completed per day

Goal: Reduce weekly drive time by 20-30% while keeping the same number of jobs.`,
    duration: '5 min read',
    isPremium: false
  },
  {
    id: 5,
    title: 'Mileage & Expense Tracking',
    category: 'Operations',
    preview: 'Track mileage for maximum tax deductions ($0.67/mile = $8,040/year on 1,000 miles/month). Learn which apps to use and how to charge clients for travel.',
    content: `Keep detailed records for tax deductions and accurate cost analysis.

📱 Mileage Tracking Apps:
• MileIQ - Automatic tracking with swipe classification
• TripLog - Detailed reports and IRS-compliant logs
• Everlance - Tracks mileage + expenses
• Simple notebook - Manual log (backup method)

📝 What to Track:
For each trip, record:
• Date
• Starting odometer reading
• Ending odometer reading
• Total miles
• Purpose (client name/location)

Example Log Entry:
11/07 | Start: 52,320 | End: 52,398 | 78 miles | Johnson Family

💲 Track Tolls & Parking:
• Keep every toll receipt
• Snap photos of parking tickets
• Log amounts in expense tracker
• Add "Travel Cost" line to your books

💰 Client Travel Fees:
Consider charging clients outside your main service area:
• $5-$10 for 10-20 miles outside zone
• $15-$25 for 20+ miles
• Communicate this upfront in estimates

💡 Tax Benefits:
IRS standard mileage rate (2024): $0.67 per mile
If you drive 1,000 miles/month for business:
💰 $670 deduction per month = $8,040/year

Save all logs for tax season!`,
    duration: '5 min read',
    isPremium: true
  },
  {
    id: 6,
    title: 'GPS Check-Ins & Time Windows',
    category: 'Operations',
    preview: 'Use time windows (9-11 AM) instead of exact times to reduce stress and increase flexibility. Learn GPS tracking systems for accountability.',
    content: `Use Time Windows Instead of Exact Times:

Give cleaners flexible time windows (like 9–11 AM or 1–3 PM) instead of exact appointment times.

Benefits:
✅ Keeps the day flexible if one job runs long
✅ Reduces stress on your team
✅ Prevents rushing between jobs
✅ Allows for traffic delays
✅ Better customer communication

Example Schedule:
• Job 1: 9:00–11:00 AM (2-bedroom)
• Job 2: 11:30 AM–1:30 PM (3-bedroom)
• Job 3: 2:00–4:00 PM (1-bedroom)

📍 GPS Check-In System:

Use a shared system to confirm:
• Arrival time at job site
• Departure time from job site
• Routes taken
• Real-time progress updates

🛠️ Tools to Use:
• Google Forms - Simple free check-in
• When I Work - Employee scheduling + GPS
• Timeero - GPS time tracking
• Connecteam - All-in-one team management

Check-In Format Example:
"Arrived at [Client Name] - [Address] - [Time]"
"Completed [Client Name] - [Time] - [Notes]"

Benefits:
✓ Track efficiency and accountability
✓ Prevent mix-ups or missed jobs
✓ Provide proof of service if disputed
✓ Monitor employee locations for safety
✓ Identify route inefficiencies`,
    duration: '4 min read',
    isPremium: false
  },
  {
    id: 7,
    title: 'Weekly Operations Review',
    category: 'Operations',
    preview: 'A simple 10-minute Friday review that can save you hours of wasted drive time. Complete checklist for tracking efficiency and profitability.',
    content: `Every Friday (or end of week), spend 10 minutes reviewing:

📊 What to Review:

1️⃣ Mileage Analysis
• Total miles driven this week
• Average miles per job
• Any wasted travel or backtracking
• Routes that could be optimized

2️⃣ Time Tracking
• Average time per job type
• Jobs that took longer than expected
• Cleaner efficiency trends
• Buffer time adequacy

3️⃣ Expenses
• Total fuel costs
• Missed toll or parking receipts
• Supply costs vs budget
• Unexpected expenses

4️⃣ Revenue & Profitability
• Total jobs completed
• Revenue per day
• Labor costs vs revenue
• Profit margin this week

5️⃣ Quality Control
• Customer feedback/reviews
• Any call-backs or complaints
• Jobs that need follow-up
• Employee performance notes

📈 Set Weekly Goals:
• Reduce drive time by X%
• Complete X more jobs
• Maintain 95%+ customer satisfaction
• Zero missed receipts/logs

💡 Quick Questions to Ask:
• Did we waste any drive time this week?
• Could any routes be combined?
• Are there patterns in customer complaints?
• Which cleaners are most efficient?
• What can we improve next week?

🎯 Goal: Reduce weekly drive time while keeping or increasing the number of jobs completed.

Your time and fuel are part of your profit. The more organized your pay system and routes are, the more jobs you can complete each week — without adding stress or overtime.`,
    duration: '5 min read',
    isPremium: true
  },
  {
    id: 8,
    title: 'Room-by-Room Cleaning Strategy',
    category: 'Operations',
    preview: 'Learn the most efficient way to clean each room, whether working solo or with a team. Master the wet/dry room approach and always work from top to bottom.',
    content: `Cleaning efficiently means having a system that works whether you are alone or with a team. Here are proven strategies for tackling rooms in the smartest way possible.

Two-Cleaner Approach: Wet vs Dry Rooms

When you have more than one cleaner, divide the work by room type:

Wet Rooms (One person focuses on):
• Bathrooms - all bathrooms in the house
• Kitchen - includes all kitchen surfaces and appliances

Dry Rooms (Other person focuses on):
• Living rooms
• Bedrooms
• Dining rooms
• Offices and other spaces

This method works because wet rooms require different supplies and techniques. One person can carry bathroom and kitchen cleaners while the other handles dusting and vacuuming supplies. You are not switching products constantly or getting in each other's way.

The Universal Rule: Top to Bottom

No matter which room you are cleaning, ALWAYS start from the top and work your way down.

Step 1: High Dusting
• Ceiling fans
• Light fixtures
• Top of door frames
• Crown molding
• High shelves
• Window tops

Step 2: Mid-Level Surfaces
• Countertops
• Tables
• Window sills
• Furniture tops
• Appliance surfaces

Step 3: Low-Level Details
• Baseboards
• Lower cabinets
• Floor vents
• Bottom shelves

Step 4: Regular Cleaning
• Mirrors and glass
• Scrubbing surfaces
• Wiping down details
• Final touches

Why top to bottom? Dust and debris fall as you clean. If you clean the floor first and then dust above it, you have to clean the floor again. Working from high to low means you only clean each surface once.

Solo Cleaning: One Room at a Time

When cleaning alone, it is usually best to complete one room entirely before moving to the next. This keeps you focused and gives you a sense of progress.

However, the layout of the house decides this for me most of the time.

Consider the layout:
• Open concept homes - You might clean all living spaces together since they flow into each other
• Split-level houses - Clean one level completely before moving to the next
• Long hallways with multiple rooms - Work your way down the hall room by room
• Master suite separate from other bedrooms - Save master for last as it is usually the largest

Every house is different. Pay attention to how the rooms connect and where your supplies are. The goal is to minimize backtracking and wasted steps.

Quick Room-Specific Tips:

Bathrooms:
• Spray shower and toilet first, let cleaner sit while you do other tasks
• Clean mirror and counters while products are working
• Return to scrub toilet and shower last

Kitchen:
• Load or empty dishwasher first
• Wipe appliances and counters
• Sink is always last (you will use it throughout)

Bedrooms:
• Change linens if needed
• Dust furniture
• Vacuum or mop last

Living Areas:
• Pick up clutter first
• Dust all surfaces
• Vacuum furniture and floors last

The key to speed is consistency. The more you follow the same pattern, the faster and more automatic it becomes. You will stop forgetting spots and start finishing rooms in record time.`,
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
    estimateLimit: 10,
    invoiceLimit: 5,
    coachingAccess: 'limited',
    features: [
      'Limited coaching tips (3 articles)',
      'Goal tracking (up to 3)',
      'Up to 5 clients',
      'Up to 10 estimates',
      'Up to 5 invoices',
      'Monthly revenue tracking',
      'Basic support'
    ],
    limitations: [
      'Limited coaching content',
      'No premium articles',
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
    estimateLimit: 25,
    invoiceLimit: 15,
    coachingAccess: 'limited',
    features: [
      'Limited coaching content',
      'Client & estimate management',
      'Up to 10 clients',
      'Up to 25 estimates',
      'Up to 15 invoices',
      'Invoice generation',
      'Basic scheduling',
      'Email support'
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
    estimateLimit: 50,
    invoiceLimit: 30,
    coachingAccess: 'limited',
    features: [
      'Limited coaching content',
      'Up to 20 clients',
      'Up to 50 estimates',
      'Up to 30 invoices',
      'Advanced scheduling',
      'Employee management',
      'Auto payment setup',
      'Priority support'
    ]
  },
  {
    id: 'gold',
    name: 'Gold',
    price: 26.99,
    period: 'month',
    description: 'For established businesses',
    clientLimit: 21,
    estimateLimit: 51,
    invoiceLimit: 31,
    coachingAccess: 'limited',
    features: [
      'Limited coaching content',
      'Up to 21 clients',
      'Up to 51 estimates',
      'Up to 31 invoices',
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
    estimateLimit: 'unlimited',
    invoiceLimit: 'unlimited',
    coachingAccess: 'full',
    features: [
      'FULL coaching content access',
      'Unlimited clients & employees',
      'Unlimited estimates & invoices',
      'Multi-location management',
      'Advanced payment automation',
      'Dedicated account manager',
      '1-on-1 coaching calls',
      'White-label options'
    ]
  }
];