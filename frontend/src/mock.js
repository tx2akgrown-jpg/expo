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
  },
  {
    id: 9,
    title: 'Getting Your Business Started',
    category: 'Business Setup',
    preview: 'Essential legal steps to start your cleaning business right. Learn about DBA registration, insurance requirements, and bonding to operate legally and professionally.',
    content: `Starting a cleaning business means more than just buying supplies and finding clients. You need to handle the legal side to protect yourself and operate professionally.

Registering Your DBA (Doing Business As)

A DBA is your business trade name - the name you use publicly instead of your personal name. If you are operating as Jane Smith Cleaning Services instead of just Jane Smith, you need to register that name.

Key Considerations:

Varying Requirements
The process for registering a DBA differs by state, and in some cases, by county or city. What works in one location may not apply to another.

State and Local Filing
You may need to register your DBA with your state's Secretary of State, your local county clerk, or both. Check your specific location requirements.

Public Notice
Some states require you to publish a notice of your DBA in a local newspaper to inform the public. This is usually a one-time requirement but adds to your startup costs.

No Legal Protection
Registering a DBA is a public record and does not provide liability protection. It is not a substitute for forming a legal entity like an LLC or corporation. If you want personal liability protection, you need to form an LLC.

Naming Rules
Your chosen DBA name must still comply with state and local naming rules, which often prohibit deceptive or misleading phrases. You cannot use words like Corporation or Inc unless you are actually incorporated.

Bank Accounts
A DBA is often required to open a business bank account under the new name. Banks want to verify that you have the legal right to do business under that name.

Insurance Requirements

General Liability Insurance
This covers property damage and bodily injury. If you accidentally break a client's expensive vase or someone slips on your wet floor, this insurance protects you.

What it typically covers:
• Property damage at client locations
• Bodily injury to clients or visitors
• Legal defense costs if sued
• Medical payments for minor injuries

Cost: Usually ranges from $500 to $1,500 per year depending on coverage limits and your location.

Workers Compensation Insurance
If you hire employees, most states require workers compensation insurance. This covers medical costs and lost wages if an employee gets injured on the job.

Required when:
• You have employees (not just contractors)
• State law mandates it (requirements vary)
• You want to protect yourself from injury lawsuits

Cost: Varies widely based on number of employees and your state.

Commercial Auto Insurance
If you use your vehicle for business, your personal auto policy may not cover accidents during work hours. Commercial auto insurance protects you while driving to client locations.

Bonding Explained

Being bonded means you have purchased a surety bond. This protects your clients if you or your employees steal from them.

Types of Bonds:

Fidelity Bond
Protects clients against theft by you or your employees. If someone on your team steals jewelry or cash, the bond company compensates the client.

Surety Bond
Some cities or states require a surety bond to operate legally. This guarantees you will follow local business regulations.

Cost: Bonding typically costs $100 to $300 per year for small cleaning businesses.

Why Clients Care:
• Peace of mind that their belongings are protected
• Professional credibility
• Many clients will only hire bonded cleaners
• Required for commercial contracts

Getting Started Checklist:

1. Choose your business name
2. Check if the name is available
3. Register your DBA with appropriate authorities
4. Publish public notice if required
5. Get general liability insurance
6. Get bonded
7. Open a business bank account with your DBA
8. Get workers comp if hiring employees
9. Consider commercial auto insurance

Starting legally might cost $1,000 to $2,000 upfront, but it protects you from lawsuits and shows clients you are a serious professional. Many clients will not hire you without insurance and bonding.

Do not skip these steps to save money. One lawsuit or theft accusation could cost far more than proper insurance and bonding.`,
    duration: '15 min read',
    isPremium: true
  },
  {
    id: 10,
    title: 'When to Hire Your First Employee',
    category: 'Team Management',
    preview: 'Know the right time to expand your team. Learn the financial and operational signs that you are ready to hire and train your first helper.',
    content: `Hiring your first employee is a huge step for your cleaning business. Hire too early and you cannot afford them. Hire too late and you burn out or lose clients. Here is how to know when the time is right.

Signs You Are Ready to Hire:

Your Schedule is Consistently Full
Not just busy for one week - you need consistent demand over at least 2-3 months. If you are fully booked every week and have a waiting list of potential clients, that is a strong signal.

Warning: Do not hire based on one busy month. Cleaning businesses can have seasonal fluctuations. Make sure the demand is steady before committing to employee wages.

You Are Turning Away Clients
If you are regularly saying no to new clients because you have no time, you are losing revenue. Every client you turn away is money someone else is earning.

Calculate the opportunity cost: If you turn away 3 clients per week at $100 each, that is $1,200 per month in lost income - more than enough to pay a helper.

You Have Enough Consistent Income
Can you afford to pay wages AND payroll taxes? Here is what you need:

Minimum calculation:
• Helper wage: $15-20/hour
• Work 20 hours/week = $300-400/week
• Payroll taxes add about 10-15%
• Total cost: $350-460/week or $1,400-1,840/month

You need this amount AFTER paying your own bills. If hiring would make you unable to pay yourself or your business expenses, you are not ready yet.

You Can Dedicate Time to Training
Training takes time - usually 1-2 weeks of working alongside your new helper. During this period, you will move slower and earn less per hour because you are teaching.

Can you afford to:
• Spend 10-20 hours training someone
• Accept slower job completion during training
• Still pay all your bills during the training period

If not, wait until you have a financial cushion.

The Best Time to Hire: Before You Are Overwhelmed

Many cleaning business owners make the mistake of waiting until they are completely burned out before hiring. By then:
• You are too stressed to train properly
• Your service quality is already declining
• You have no time to interview and vet candidates
• You make rushed hiring decisions

Hire BEFORE you hit breaking point. When you still have energy and time to train someone right, you maintain good service for existing clients AND can take on new ones.

The Sweet Spot:
• You are at 80-90% capacity (not 110%)
• You have consistent income for 3+ months
• You have 2-3 weeks to dedicate to training
• Your service quality is still excellent

Red Flags You Are Not Ready Yet:

• Income fluctuates wildly month to month
• You only have a few regular clients
• You barely make enough to pay yourself
• You have no time or system for training
• You are hiring just because you are tired (not because demand requires it)

How to Prepare Before Hiring:

1. Build a financial cushion - Save 2-3 months of wages before hiring
2. Create training materials - Write down your cleaning process
3. Set up payroll - Know how to handle taxes and paperwork
4. Develop your schedule - Plan how you will divide work
5. Screen carefully - Do not rush the hiring process

Bottom Line:

You should hire your first helper when your schedule is consistently full or you are turning away clients, you have enough consistent income to cover their wages and taxes, and you can dedicate time to training them.

It is better to hire before you are completely overwhelmed, so you can hire and train a new cleaner when you can maintain a good level of service for your existing and new clients.

Hiring at the right time means you grow smoothly instead of struggling. You keep quality high, clients happy, and your business profitable.`,
    duration: '10 min read',
    isPremium: true
  },
  {
    id: 11,
    title: 'First Impression Checklist',
    category: 'Client Relations',
    preview: 'Make an outstanding first impression with every new client. A complete onboarding checklist covering welcome communications, kickoff meetings, and establishing expectations.',
    content: `The first impression you make with a new client sets the tone for your entire relationship. A professional onboarding process shows you are organized, reliable, and worth the investment. Here is exactly what to do.

A first impression client checklist includes gathering information, defining project scope, setting up communication, and outlining the next steps for a successful onboarding process.

Step 1: Send a Welcome Email

As soon as a client books their first cleaning, send a professional welcome email within 24 hours.

What to include:
• Thank them for choosing your service
• Confirm the date and time of first cleaning
• Provide your contact information
• Explain what to expect on cleaning day
• Include any forms they need to fill out
• Set clear expectations about access, pets, and special requests

Sample welcome email structure:
"Thank you for choosing [Business Name] for your cleaning needs. We are excited to help you enjoy a spotless home. Your first cleaning is scheduled for [Date] at [Time]. Here is what you can expect..."

This email should be warm but professional. Save it as a template so you can personalize and send it quickly for each new client.

Step 2: Have a Kickoff Meeting or Call

Before the first cleaning, have a brief phone call or in-person meeting to go over details. This can be 10-15 minutes and prevents confusion later.

Topics to cover:
• Walk through their home (if in-person) or discuss layout
• Ask about priority areas and trouble spots
• Discuss any areas to avoid or special handling
• Clarify pet situations and instructions
• Confirm access method (key, lockbox, or someone home)
• Review pricing and payment method
• Answer any questions they have

Taking time for this conversation shows you care about getting it right. Most clients appreciate the personal attention and feel more comfortable.

Step 3: Collect Necessary Documents

Get paperwork completed before you start cleaning. This protects both you and your client.

Essential documents:
• Signed service agreement or contract
• Payment information (card on file or preferred method)
• Emergency contact information
• Special instructions form (pets, alarms, etc.)
• Waiver or liability form if required
• Key or access code documentation

Create a simple client intake form that covers all these items. You can use Google Forms, a PDF, or a professional service agreement template.

Never start cleaning without at least a signed agreement and payment method on file. This prevents awkward conversations later about money or liability.

Step 4: Establish Communication Channels

Make sure your client knows how to reach you and how you will communicate with them.

Set up:
• Primary contact method (text, phone, email)
• Response time expectations (within 24 hours, same day, etc.)
• How you will confirm appointments
• How they should notify you of changes or issues
• Where you will leave notes after each cleaning

Example: "I prefer text messages for quick questions at [phone number]. For scheduling changes, please give 24 hours notice when possible. After each cleaning, I will send a quick text to let you know we are finished."

Clear communication prevents misunderstandings and missed appointments.

Step 5: Outline Regular Check-Ins

Let clients know you will be checking in regularly to ensure their satisfaction.

Schedule:
• After first cleaning - "How did everything go? Anything we should adjust?"
• After first month - "Making sure you are happy with our service"
• Quarterly check-ins - "Any changes to your cleaning needs?"
• Annual review - Pricing, schedule, and service updates

These check-ins do two things:
1. Catch small issues before they become big problems
2. Show clients you value their feedback and business

Clients who feel heard are clients who stay long-term.

Step 6: First Cleaning Day Preparation

The actual first cleaning is critical. Set yourself up for success:

Before you arrive:
• Confirm appointment 24 hours ahead
• Review all their special requests
• Bring extra supplies in case their home needs more
• Arrive on time (early is better than late)
• Come prepared with any forms they have not returned

During the first cleaning:
• Take extra time to do it right
• Take before photos if they requested
• Note any existing damage or concerns
• Leave a welcome card or small gift (optional but nice)
• Do a final walk-through if client is home

After the first cleaning:
• Send a follow-up text or email
• Ask for feedback
• Address any concerns immediately
• Thank them again for their business

First cleanings take longer than maintenance cleans. Budget extra time to be thorough and make adjustments based on the home.

Step 7: Set Expectations for Ongoing Service

Before they book regular service, make sure they understand:

Payment terms:
• When you charge (before or after cleaning)
• Accepted payment methods
• Late payment policy

Scheduling:
• Their regular day and time
• How to reschedule or cancel
• Your cancellation policy and notice required

Service details:
• What is included in regular cleaning
• What costs extra (inside oven, inside fridge, etc.)
• How often you do deeper tasks
• What they need to provide (access, pets secured, clutter picked up)

Having these conversations upfront prevents 90 percent of client conflicts. When expectations are clear, everyone is happier.

Quick First Impression Checklist:

Within 24 hours of booking:
- Send welcome email
- Schedule kickoff call

Before first cleaning:
- Have kickoff meeting
- Collect signed contract
- Get payment information on file
- Confirm access method
- Review special instructions

Day of first cleaning:
- Arrive on time
- Take extra care with quality
- Note any issues or damage
- Leave professional impression

After first cleaning:
- Send follow-up message
- Ask for feedback
- Address concerns quickly
- Schedule next appointment

The Bottom Line:

A solid first impression checklist ensures you never miss important steps when onboarding new clients. It makes you look professional, prevents problems, and sets the foundation for long-term relationships.

Clients who have a smooth, professional onboarding experience are more likely to become loyal, long-term customers who refer you to others.`,
    duration: '12 min read',
    isPremium: false
  },
  {
    id: 12,
    title: 'Essential Equipment Checklist',
    category: 'Business Setup',
    preview: 'Everything you need to start your cleaning business. A complete supply list covering tools, equipment, cleaning solutions, and personal protective equipment.',
    content: `Starting a cleaning business means investing in the right tools and supplies. Having quality equipment from day one helps you work faster, deliver better results, and look professional. Here is exactly what you need.

An essential cleaning supply list for a new business includes a vacuum, mop, broom, and dustpan. You will also need various cleaning solutions like glass cleaner, multi-purpose cleaner, and disinfectant, along with microfiber cloths, rubber gloves, and trash bags. Do not forget other tools like spray bottles, scrub brushes, and toilet bowl cleaner.

Cleaning Tools and Equipment

Vacuum Cleaner
Look for one with attachments for different surfaces like carpet, hardwood, and upholstery. A good vacuum is your most important investment.

What to look for:
• Strong suction power
• HEPA filter for allergens
• Multiple attachments (crevice tool, upholstery brush, floor brush)
• Lightweight and easy to carry
• Good warranty

Budget: $150-300 for a quality residential vacuum
Professional upgrade: $300-600 for commercial-grade

Mop and Bucket
Consider washable mop pads for a reusable option. Microfiber mop heads clean better and last longer than traditional cotton mops.

Options:
• Flat mop system with washable pads (best choice)
• Traditional mop and wringer bucket (backup)
• Spray mop for quick touch-ups

Cost: $30-80 for a complete system

Broom and Dustpan
A lobby broom for larger spaces and a whisk broom for smaller areas are helpful.

Get both:
• Full-size lobby broom for open floors
• Small whisk broom and dustpan for tight spaces
• Angled broom for corners

Cost: $20-40 total

Duster
An extendable duster is useful for reaching high areas like ceiling fans, light fixtures, and tall shelves.

Look for:
• Telescoping handle (extends 3-6 feet)
• Washable microfiber head
• Bendable for different angles

Cost: $15-30

Scrub Brushes
Include various sizes and bristle strengths for different tasks, like tile and grout brushes.

Types to have:
• Stiff bristle brush for grout and tough stains
• Soft bristle brush for delicate surfaces
• Small detail brush for corners
• Long-handle brush for tubs and showers

Cost: $20-40 for a set

Spray Bottles
For mixing and storing your own solutions. Label them clearly to avoid confusion.

How many:
• At least 6-8 bottles
• Different colors for different solutions
• Professional-grade trigger sprayers
• Waterproof labels

Cost: $15-25

Squeegee
Useful for cleaning windows and shower doors. Get both a window squeegee and a smaller shower squeegee.

Types:
• Professional window squeegee with extension pole
• Small handheld for shower doors and mirrors

Cost: $20-35

Cleaning Solutions and Chemicals

Multi-Purpose Cleaner
For general cleaning of surfaces. This is your workhorse cleaner.

Use for:
• Countertops
• Tables
• General surfaces
• Light soil

Cost: $5-15 per bottle (concentrate lasts longer)

Glass Cleaner
For streak-free windows and mirrors. A good glass cleaner makes a huge difference in final appearance.

Professional tip: Many pros use a simple vinegar and water solution or ammonia-based cleaner for best results.

Cost: $4-10 per bottle

Disinfectant
An EPA-registered disinfectant is essential for killing germs. This is non-negotiable for bathrooms and kitchens.

Requirements:
• EPA-registered
• Effective against viruses and bacteria
• Appropriate dwell time (time it needs to sit)
• Safe for surfaces you clean

Cost: $8-20 per bottle

Bathroom Cleaner
Including toilet bowl cleaner. Bathrooms need specialized products for soap scum, hard water, and sanitization.

Types needed:
• Toilet bowl cleaner with scrubbing action
• Tile and tub cleaner for soap scum
• Disinfectant for all bathroom surfaces

Cost: $15-30 for bathroom supplies

Heavy-Duty Degreaser
For kitchen areas. Kitchens need stronger cleaners to cut through grease and food residue.

Use on:
• Stovetops
• Range hoods
• Backsplashes
• Cabinet fronts
• Appliances

Cost: $8-15 per bottle

Floor Cleaners
Specific cleaners for wood, tile, etc. Different floor types need different products.

Types to have:
• Hardwood floor cleaner
• Tile and grout cleaner
• All-purpose floor cleaner
• Stone floor cleaner (if needed)

Cost: $20-40 for multiple types

Odor Eliminator
To neutralize bad smells. Do not just mask odors - eliminate them.

Options:
• Enzyme-based odor eliminator
• Baking soda (natural option)
• Professional odor neutralizer spray

Cost: $8-20

Supplies and Personal Protective Equipment (PPE)

Microfiber Cloths
Have separate, color-coded cloths for different areas, like the kitchen and bathroom. This prevents cross-contamination.

Color coding system:
• Yellow - Bathrooms
• Blue - General surfaces
• Red - Kitchens
• Green - Glass and mirrors

How many: At least 20-30 cloths to start

Cost: $20-40 for a bulk pack

Paper Towels
For jobs where you cannot use a reusable cloth. Some tasks require disposable materials.

When to use:
• Heavy grease
• Toilet cleaning
• Bodily fluids
• Paint or hazardous materials

Cost: $15-25 per month supply

Trash Bags
For collecting waste. Bring your own bags - do not use client bags.

Sizes needed:
• Kitchen size (13 gallon)
• Small bathroom size
• Large contractor bags for big jobs

Cost: $10-20 per month

Gloves
Protective rubber gloves are a must for every cleaning job. Never clean without gloves.

Types:
• Nitrile gloves (best - no latex allergy issues)
• Heavy-duty rubber gloves for harsh chemicals
• Disposable gloves for quick jobs

How many: Multiple pairs, replace regularly

Cost: $10-20 per month

Face Masks or Respirators
To protect against dust and fumes. Some homes have mold, heavy dust, or require harsh chemicals.

Options:
• N95 masks for dust and particles
• Respirator for heavy chemical use
• Disposable masks for light protection

Cost: $15-40

Shoe Covers
To keep your clients' floors clean. Shows respect for their home.

When to use:
• New carpet or just-cleaned floors
• Luxury homes
• Move-in cleans
• Any time client requests

Cost: $10-20 for a box

Hand Sanitizer
Essential for cleaning your hands between jobs. Keep it in your car and caddy.

Use:
• Between homes
• Before eating
• After handling trash
• Throughout the day

Cost: $5-10 per bottle

Organizing Your Supplies

Cleaning Caddy
A portable caddy keeps everything organized and easy to carry room to room.

What you need:
• Divided caddy with handle
• Separate caddy for bathroom and kitchen
• Waterproof bottom

Cost: $15-30 per caddy

Storage System
At home, keep supplies organized and well-stocked.

Setup:
• Shelving unit for chemicals
• Bins for cloths and tools
• Inventory list to track what you need
• Backup supplies always on hand

Total Startup Investment

Basic starter kit: $400-600
Professional complete kit: $800-1,200

This includes all tools, equipment, initial supplies, and PPE. You will need to restock cleaning solutions and disposables monthly.

Monthly supply costs: $50-100 depending on number of clients

Tips for Buying Supplies

Start with quality basics: Do not buy everything at once. Get the essentials first and add specialty items as needed.

Buy in bulk: Once you know what you like, buy concentrates and bulk sizes to save money.

Test products: Try different brands to find what works best for you and your clients.

Keep it simple: You do not need 20 different cleaners. A few good quality products can handle most jobs.

Invest in durability: Cheap tools break quickly. Spend a bit more on quality items that will last.

The Bottom Line

Having the right supplies makes you faster, more efficient, and more professional. Start with quality basics and build from there. Clients notice when you show up with professional equipment and take care to protect their home with shoe covers and proper techniques.

Your supplies are your tools for making money. Invest wisely and maintain them well.`,
    duration: '10 min read',
    isPremium: false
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