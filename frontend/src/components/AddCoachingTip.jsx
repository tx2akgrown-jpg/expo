import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { 
  Plus,
  DollarSign,
  Globe,
  Calculator,
  Lightbulb,
  Save,
  Eye,
  Edit,
  Trash2,
  HelpCircle,
  AlertCircle,
  CheckCircle2,
  Megaphone,
  Star,
  TrendingDown,
  TrendingUp
} from 'lucide-react';

const AddCoachingTip = ({ user, onUpgrade }) => {
  const [isAddTipOpen, setIsAddTipOpen] = useState(false);
  const [myTips, setMyTips] = useState([
    {
      id: 1,
      title: 'Why I Switched From Hourly to Fixed Rate Pricing',
      category: 'pricing',
      type: 'strategy',
      content: 'When I first started cleaning, I charged by the hour. At the time, it made sense - it was simple, and I could easily track my time. But as I gained more experience, I realized hourly pricing isn\'t always the best option. Switching to fixed-rate pricing made a big difference. It allowed me to pay helpers and employees more consistently, and it gave my clients clear, upfront pricing with no surprises at the end of the job. Fixed rates also help you focus on efficiency and quality rather than watching the clock - making it a win for both sides.',
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
    },
    {
      id: 2,
      title: 'Always Have a Minimum Rate ($75-$80)',
      category: 'pricing',
      type: 'strategy',
      content: 'You definitely want to have a minimum rate so you don\'t waste your time and effort. A good starting rate for that is $75-$80. Some clients it works to do it by the hour, but having that minimum protects your time and business.',
      createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000)
    },
    {
      id: 3,
      title: 'First-Time Cleaning Fee Strategy',
      category: 'pricing',
      type: 'method',
      content: 'Always add on a fee for first time cleaning to the price. I recommend always adding that because the first clean is always the hardest. I started out with $50 as my set price for first time cleaning and eventually moved it up to $75. Occasionally I\'ll switch it back depending on the cleaning or size of the house.',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
    },
    {
      id: 4,
      title: 'Setting Client Expectations for First Cleans',
      category: 'negotiation',
      type: 'strategy',
      content: 'Always let the client know about the first-time fee when you give them an estimate. Remind your clients that it will take 2-3 times to get the house up to par so that it won\'t take as long every time. I never had anyone complain when I explained this upfront.',
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000)
    },
    {
      id: 5,
      title: 'My Square Footage Pricing Formula',
      category: 'estimation',
      type: 'method',
      content: 'For standard cleaning, I charge anywhere between $0.07-$0.12 per sq ft depending on what information I obtain from the client. The rate varies based on house condition, age, and how well it\'s been maintained.\n\nBut you should have different price per sq ft for different service types:\n• Move in/move outs - Higher rate due to extra work\n• Deep cleanings - Higher rate for intensive cleaning\n• New construction - Different pricing structure for post-construction cleanup\n\nDon\'t forget to give your recurring clients discounts! I always do:\n• 5% discount for monthly clients\n• 10% discount for bi-weekly clients\n• 15% discount for weekly clients\n\nOne-time cleans or clients that just call when they need you - I don\'t give a discount to. You can choose what works for you but this seems to work for me.',
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
    },
    {
      id: 6,
      title: 'Using Tax Appraisal Websites for Remote Estimates',
      category: 'estimation',
      type: 'tool',
      content: 'I always prefer to literally put my eyes on a house before I give an estimate, but life does not always allow that. So that\'s when I resort to city or county tax appraisal websites. I look at the age of the house, the desirability, tells you exact sq ft, beds, baths and even the style house it is.',
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
    },
    {
      id: 7,
      title: 'Reading House Construction for Pricing Clues',
      category: 'estimation',
      type: 'lesson',
      content: 'Pay attention to construction details like slab vs pier and beam when pricing jobs. I learned that pier and beam houses with low desirability have not been very well kept over time and that it will most likely be a little more work. This affects my pricing.\n\nKey Details to Note:\n\n• Year Built - Older homes often need more work\n• Construction Type - Slab vs pier and beam affects accessibility and condition\n• House Style - Ranch, two-story, split-level each have different cleaning challenges\n• Desirability Rating - Lower desirability often means poorer maintenance\n\nHow I Use This Information:\n\nWhen I can\'t physically see a house before giving an estimate, I check the county appraisal website to find the year built and construction style. If it\'s an older pier and beam house with low desirability, I know it\'s likely been neglected and will require extra time and effort. I adjust my pricing accordingly - usually adding 10-20% to my base estimate.\n\nThis information helps me avoid underpricing difficult jobs and ensures I\'m compensated fairly for the actual work required.',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: 8,
      title: 'Hiring & Pay Options for Your Cleaning Team',
      category: 'team management',
      type: 'strategy',
      content: 'When you start hiring, choosing how to pay your team is one of the most important decisions you will make. Here are two simple and proven pay systems for small cleaning businesses:\n\nOption 1: Hourly Pay (Paid Weekly)\n\nHow it works: Employees clock in and out each day, and you pay them for total hours worked during the week.\n\nTypical setup:\n• Starting pay: $16-$20/hour (based on experience and speed)\n• Pay period: Monday-Sunday\n• Payday: Every Friday\n• Paid training: $15/hour until fully trained\n• Overtime: Time and a half after 40 hours\n\nExample: If an employee works 35 hours at $18/hour:\n35 x $18 = $630 gross pay\n\nPros:\n• Easy to track and calculate\n• Best for new or training cleaners\n• Encourages attention to detail and quality\n• Fully compliant for W-2 employees\n\nCons:\n• May reduce motivation for efficiency\n• You pay for slower pace or travel time\n• Requires time tracking\n\nOption 2: Pay Per Job (Paid Weekly)\n\nHow it works: Each job has a flat pay rate based on size or service type. The cleaner earns a set amount per job and gets paid weekly.\n\nTypical setup:\n• 1-bedroom home: $60\n• 2-bedroom home: $80\n• 3-bedroom home: $100\n• Deep clean or move-out: $150-$200\n• Payday: Every Friday\n\nExample: If a cleaner finishes 6 jobs this week - 3 small homes ($60), 2 large homes ($100), and 1 deep clean ($150):\n(3 x $60) + (2 x $100) + (1 x $150) = $530 total\n\nPros:\n• Motivates speed and consistency\n• Easier to plan labor costs per job\n• Simple for experienced cleaners\n• Can earn more for fast, quality work\n\nCons:\n• Beginners might rush and miss details\n• Harder to track hourly equivalent\n• Requires strong quality control\n• May be considered contractor pay - check local laws\n\nPro Tip: Use a Hybrid System\nStart new hires on hourly pay during training, then switch them to pay-per-job once they consistently meet your quality standards.\n\nBonus idea: Offer small bonuses for:\n• 5-star customer reviews\n• No call-backs in a week\n• Finishing all jobs on time',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    }
  ]);
  
  const [websites, setWebsites] = useState([
    {
      id: 1,
      name: 'County Tax Appraisal Districts',
      url: 'https://www.your-county-appraisal.com',
      description: 'Essential for remote estimates! Shows exact square footage, house age, bedrooms, bathrooms, construction type (slab vs pier/beam), and desirability ratings. I use this when I can\'t see the house in person.',
      category: 'estimation'
    },
    {
      id: 2,
      name: 'HomeAdvisor Cost Guide',
      url: 'https://www.homeadvisor.com/cost/cleaning-services/',
      description: 'Great for checking average cleaning rates in your area to stay competitive',
      category: 'pricing'
    },
    {
      id: 3,
      name: 'Thumbtack Local Rates',
      url: 'https://www.thumbtack.com/how-it-works/cost/house-cleaning-cost/',
      description: 'Shows what other cleaners charge by location and service type',
      category: 'pricing'
    },
    {
      id: 4,
      name: 'Zillow Property Details',
      url: 'https://www.zillow.com',
      description: 'Good backup for property information when county sites are down. Shows square footage, year built, and property photos for better estimates.',
      category: 'estimation'
    }
  ]);

  const [questions, setQuestions] = useState([
    {
      id: 1,
      question: 'How often do you want your house cleaned?',
      category: 'Service Frequency',
      importance: 'high',
      note: 'Determines pricing structure - weekly/bi-weekly/monthly rates differ significantly'
    },
    {
      id: 2,
      question: 'How many square feet is the house?',
      category: 'Size & Layout',
      importance: 'high',
      note: 'Essential for base pricing calculation'
    },
    {
      id: 3,
      question: 'How many bedrooms and bathrooms?',
      category: 'Size & Layout',
      importance: 'high',
      note: 'Affects cleaning time significantly'
    },
    {
      id: 4,
      question: 'When was the house last professionally cleaned?',
      category: 'Condition Assessment',
      importance: 'high',
      note: 'Determines if first-time cleaning fee applies. Always charge extra for first clean as it\'s the hardest!'
    },
    {
      id: 5,
      question: 'Do you have pets? What kind and how many?',
      category: 'Special Conditions',
      importance: 'medium',
      note: 'Pet hair adds time, may need special equipment and affects pricing'
    },
    {
      id: 6,
      question: 'Are there any areas you want us to focus on or avoid?',
      category: 'Client Preferences',
      importance: 'medium',
      note: 'Helps set expectations and avoid issues during cleaning'
    },
    {
      id: 7,
      question: 'What type of cleaning are you looking for? (Regular maintenance, deep clean, move-in/out)',
      category: 'Service Type',
      importance: 'high',
      note: 'Different service types have different pricing and time requirements'
    }
  ]);

  const [newTip, setNewTip] = useState({
    title: '',
    category: '',
    type: '',
    content: ''
  });

  const [newWebsite, setNewWebsite] = useState({
    name: '',
    url: '',
    description: '',
    category: 'pricing'
  });

  const [newQuestion, setNewQuestion] = useState({
    question: '',
    category: '',
    importance: 'medium',
    note: ''
  });

  const [marketingPlatforms, setMarketingPlatforms] = useState([
    {
      id: 1,
      name: 'Word of Mouth',
      cost: 'Free',
      effectiveness: 'high',
      description: 'Ask satisfied clients to refer you to friends and family. This is the most effective method for building trust and getting quality clients.',
      category: 'Referrals',
      tips: 'Always do excellent work, ask for reviews, and offer small incentives for referrals.'
    },
    {
      id: 2,
      name: 'Business Cards to Family & Friends',
      cost: 'Very Low ($10-20)',
      effectiveness: 'high',
      description: 'Give business cards to everyone you know. Family and friends are your first network and often need cleaning services or know someone who does.',
      category: 'Network Marketing',
      tips: 'Print quality cards with clear contact info. Include your services and a tagline.'
    },
    {
      id: 3,
      name: 'Nextdoor App',
      cost: 'Free',
      effectiveness: 'high',
      description: 'Neighborhood-focused social platform where locals recommend services. Perfect for building local reputation and getting nearby clients.',
      category: 'Social Media',
      tips: 'Be active in your neighborhood discussions, offer seasonal tips, and ask for reviews after good jobs.'
    },
    {
      id: 4,
      name: 'Facebook Local Groups',
      cost: 'Free',
      effectiveness: 'medium',
      description: 'Join local community Facebook groups where people ask for service recommendations. Follow group rules about promoting services.',
      category: 'Social Media',
      tips: 'Build relationships first, help with cleaning tips, then promote services when appropriate.'
    },
    {
      id: 5,
      name: 'Google My Business',
      cost: 'Free',
      effectiveness: 'medium',
      description: 'Free business listing that shows up in local Google searches. Essential for online visibility.',
      category: 'Online Listings',
      tips: 'Complete your profile, get reviews, post regular updates, and respond to all reviews.'
    },
    {
      id: 6,
      name: 'Door Hangers',
      cost: 'Low ($50-100)',
      effectiveness: 'medium',
      description: 'Physical marketing materials left on doors in target neighborhoods. Good for reaching specific areas.',
      category: 'Print Marketing',
      tips: 'Target middle to upper-middle class neighborhoods. Include a first-time discount.'
    }
  ]);

  const [newPlatform, setNewPlatform] = useState({
    name: '',
    cost: '',
    effectiveness: 'medium',
    description: '',
    category: '',
    tips: ''
  });

  const [activeForm, setActiveForm] = useState('tip');

  const handleInputChange = (field, value, type = 'tip') => {
    if (type === 'website') {
      setNewWebsite(prev => ({ ...prev, [field]: value }));
    } else if (type === 'question') {
      setNewQuestion(prev => ({ ...prev, [field]: value }));
    } else if (type === 'platform') {
      setNewPlatform(prev => ({ ...prev, [field]: value }));
    } else {
      setNewTip(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmitTip = () => {
    if (newTip.title && newTip.content && newTip.category && newTip.type) {
      const tip = {
        id: Date.now(),
        ...newTip,
        createdAt: new Date()
      };
      setMyTips([tip, ...myTips]);
      setNewTip({ title: '', category: '', type: '', content: '' });
      setIsAddTipOpen(false);
    }
  };

  const handleSubmitWebsite = () => {
    if (newWebsite.name && newWebsite.url && newWebsite.description) {
      const website = {
        id: Date.now(),
        ...newWebsite
      };
      setWebsites([website, ...websites]);
      setNewWebsite({ name: '', url: '', description: '', category: 'pricing' });
      setIsAddTipOpen(false);
    }
  };

  const handleSubmitQuestion = () => {
    if (newQuestion.question && newQuestion.category) {
      const question = {
        id: Date.now(),
        ...newQuestion
      };
      setQuestions([question, ...questions]);
      setNewQuestion({ question: '', category: '', importance: 'medium', note: '' });
      setIsAddTipOpen(false);
    }
  };

  const handleSubmitPlatform = () => {
    if (newPlatform.name && newPlatform.description && newPlatform.category) {
      const platform = {
        id: Date.now(),
        ...newPlatform
      };
      setMarketingPlatforms([platform, ...marketingPlatforms]);
      setNewPlatform({ name: '', cost: '', effectiveness: 'medium', description: '', category: '', tips: '' });
      setIsAddTipOpen(false);
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'pricing': return 'bg-green-100 text-green-800';
      case 'estimation': return 'bg-blue-100 text-blue-800';
      case 'tools': return 'bg-purple-100 text-purple-800';
      case 'negotiation': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'method': return <Calculator className="w-4 h-4" />;
      case 'tool': return <Globe className="w-4 h-4" />;
      case 'strategy': return <DollarSign className="w-4 h-4" />;
      default: return <Lightbulb className="w-4 h-4" />;
    }
  };

  const getImportanceIcon = (importance) => {
    switch (importance) {
      case 'high': return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'medium': return <HelpCircle className="w-4 h-4 text-orange-600" />;
      case 'low': return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      default: return <HelpCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getImportanceColor = (importance) => {
    switch (importance) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEffectivenessIcon = (effectiveness) => {
    switch (effectiveness) {
      case 'high': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'medium': return <Star className="w-4 h-4 text-orange-600" />;
      case 'low': return <TrendingDown className="w-4 h-4 text-gray-600" />;
      default: return <Star className="w-4 h-4 text-gray-600" />;
    }
  };

  const getEffectivenessColor = (effectiveness) => {
    switch (effectiveness) {
      case 'high': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Pricing Tips & Tools</h2>
          <p className="text-gray-600">Share your personal experience and helpful resources</p>
        </div>
        {/* Add button removed as per user request */}
        {false && <Dialog open={isAddTipOpen} onOpenChange={setIsAddTipOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Tip or Tool
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Share Your Knowledge</DialogTitle>
            </DialogHeader>
            
            <div className="grid grid-cols-2 gap-2 mb-6">
              <Button 
                variant={activeForm === 'tip' ? 'default' : 'outline'}
                onClick={() => setActiveForm('tip')}
                className="flex-1"
              >
                <Lightbulb className="mr-2 h-4 w-4" />
                Add Tip/Method
              </Button>
              <Button 
                variant={activeForm === 'website' ? 'default' : 'outline'}
                onClick={() => setActiveForm('website')}
                className="flex-1"
              >
                <Globe className="mr-2 h-4 w-4" />
                Add Website
              </Button>
              <Button 
                variant={activeForm === 'question' ? 'default' : 'outline'}
                onClick={() => setActiveForm('question')}
                className="flex-1"
              >
                <HelpCircle className="mr-2 h-4 w-4" />
                Add Question
              </Button>
              <Button 
                variant={activeForm === 'platform' ? 'default' : 'outline'}
                onClick={() => setActiveForm('platform')}
                className="flex-1"
              >
                <Megaphone className="mr-2 h-4 w-4" />
                Add Platform
              </Button>
            </div>

            {activeForm === 'tip' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Tip Title</Label>
                    <Input
                      id="title"
                      value={newTip.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      placeholder="e.g., My Room Measurement Method"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={newTip.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pricing">Pricing Strategy</SelectItem>
                        <SelectItem value="estimation">Estimation Methods</SelectItem>
                        <SelectItem value="negotiation">Client Negotiation</SelectItem>
                        <SelectItem value="tools">Tools & Resources</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <Select value={newTip.type} onValueChange={(value) => handleInputChange('type', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="method">Step-by-Step Method</SelectItem>
                      <SelectItem value="strategy">Business Strategy</SelectItem>
                      <SelectItem value="tool">Tool/Resource</SelectItem>
                      <SelectItem value="lesson">Lesson Learned</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="content">Your Experience & Method</Label>
                  <Textarea
                    id="content"
                    value={newTip.content}
                    onChange={(e) => handleInputChange('content', e.target.value)}
                    placeholder="Share your specific method, including exact steps, rates, timing, or any formulas you use. Be as detailed as possible - this will help other cleaning business owners succeed!"
                    rows={6}
                  />
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button 
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                    onClick={handleSubmitTip}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Tip
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddTipOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
            
            {activeForm === 'website' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="websiteName">Website Name</Label>
                  <Input
                    id="websiteName"
                    value={newWebsite.name}
                    onChange={(e) => handleInputChange('name', e.target.value, 'website')}
                    placeholder="e.g., HomeAdvisor Cost Guide"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="websiteUrl">Website URL</Label>
                  <Input
                    id="websiteUrl"
                    value={newWebsite.url}
                    onChange={(e) => handleInputChange('url', e.target.value, 'website')}
                    placeholder="https://..."
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="websiteDescription">How You Use It</Label>
                  <Textarea
                    id="websiteDescription"
                    value={newWebsite.description}
                    onChange={(e) => handleInputChange('description', e.target.value, 'website')}
                    placeholder="Explain how this website helps with pricing, what specific features you use, and why it's valuable for estimation..."
                    rows={4}
                  />
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button 
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                    onClick={handleSubmitWebsite}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Website
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddTipOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
            
            {activeForm === 'question' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="questionText">Client Question</Label>
                  <Textarea
                    id="questionText"
                    value={newQuestion.question}
                    onChange={(e) => handleInputChange('question', e.target.value, 'question')}
                    placeholder="e.g., How many square feet is the house?"
                    rows={2}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="questionCategory">Category</Label>
                    <Select value={newQuestion.category} onValueChange={(value) => handleInputChange('category', value, 'question')}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Service Frequency">Service Frequency</SelectItem>
                        <SelectItem value="Service Type">Service Type</SelectItem>
                        <SelectItem value="Size & Layout">Size & Layout</SelectItem>
                        <SelectItem value="Condition Assessment">Condition Assessment</SelectItem>
                        <SelectItem value="Special Conditions">Special Conditions</SelectItem>
                        <SelectItem value="Client Preferences">Client Preferences</SelectItem>
                        <SelectItem value="Logistics">Logistics</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="questionImportance">Importance</Label>
                    <Select value={newQuestion.importance} onValueChange={(value) => handleInputChange('importance', value, 'question')}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select importance" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High - Must Ask</SelectItem>
                        <SelectItem value="medium">Medium - Important</SelectItem>
                        <SelectItem value="low">Low - Nice to Know</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="questionNote">Why This Question Matters</Label>
                  <Textarea
                    id="questionNote"
                    value={newQuestion.note}
                    onChange={(e) => handleInputChange('note', e.target.value, 'question')}
                    placeholder="Explain why this question is important for accurate estimation..."
                    rows={3}
                  />
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button 
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                    onClick={handleSubmitQuestion}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Question
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddTipOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
            
            {activeForm === 'platform' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="platformName">Platform Name</Label>
                  <Input
                    id="platformName"
                    value={newPlatform.name}
                    onChange={(e) => handleInputChange('name', e.target.value, 'platform')}
                    placeholder="e.g., Nextdoor App"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="platformCost">Cost</Label>
                    <Input
                      id="platformCost"
                      value={newPlatform.cost}
                      onChange={(e) => handleInputChange('cost', e.target.value, 'platform')}
                      placeholder="e.g., Free, $10-20, etc."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="platformEffectiveness">Effectiveness</Label>
                    <Select value={newPlatform.effectiveness} onValueChange={(value) => handleInputChange('effectiveness', value, 'platform')}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select effectiveness" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High - Very Effective</SelectItem>
                        <SelectItem value="medium">Medium - Moderately Effective</SelectItem>
                        <SelectItem value="low">Low - Limited Effectiveness</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="platformCategory">Category</Label>
                  <Select value={newPlatform.category} onValueChange={(value) => handleInputChange('category', value, 'platform')}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Referrals">Referrals</SelectItem>
                      <SelectItem value="Network Marketing">Network Marketing</SelectItem>
                      <SelectItem value="Social Media">Social Media</SelectItem>
                      <SelectItem value="Online Listings">Online Listings</SelectItem>
                      <SelectItem value="Print Marketing">Print Marketing</SelectItem>
                      <SelectItem value="Paid Advertising">Paid Advertising</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="platformDescription">Description & Experience</Label>
                  <Textarea
                    id="platformDescription"
                    value={newPlatform.description}
                    onChange={(e) => handleInputChange('description', e.target.value, 'platform')}
                    placeholder="Describe this platform and your experience using it..."
                    rows={3}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="platformTips">Success Tips</Label>
                  <Textarea
                    id="platformTips"
                    value={newPlatform.tips}
                    onChange={(e) => handleInputChange('tips', e.target.value, 'platform')}
                    placeholder="Share specific tips for success on this platform..."
                    rows={2}
                  />
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button 
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                    onClick={handleSubmitPlatform}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Platform
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddTipOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5 text-purple-600" />
            <span>My Personal Secrets & Strategies</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {myTips.slice(0, user?.subscription === 'platinum' ? myTips.length : 3).map((tip) => (
              <div key={tip.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      {getTypeIcon(tip.type)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{tip.title}</h3>
                      <div className="flex items-center space-x-2">
                        <Badge className={getCategoryColor(tip.category)}>
                          {tip.category}
                        </Badge>
                        <span className="text-sm text-gray-500">{formatDate(tip.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{tip.content}</p>
              </div>
            ))}
            {user?.subscription !== 'platinum' && myTips.length > 3 && (
              <div className="border-2 border-dashed border-purple-300 rounded-lg p-6 text-center">
                <div className="text-purple-600 font-semibold mb-2">
                  Unlock {myTips.length - 3} More Articles
                </div>
                <p className="text-gray-600 mb-4">
                  Upgrade to Platinum for full access to all coaching content
                </p>
                <Button className="bg-purple-600 hover:bg-purple-700" onClick={onUpgrade}>
                  Upgrade to Platinum
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Globe className="w-5 h-5 text-emerald-600" />
            <span>Helpful Websites & Tools</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {websites.map((website) => (
              <div key={website.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{website.name}</h3>
                    <Badge className={getCategoryColor(website.category)}>
                      {website.category}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="mr-1 h-3 w-3" />
                      Visit
                    </Button>
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <p className="text-gray-700 text-sm mb-3">{website.description}</p>
                <div className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  {website.url}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Client Questions Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            <span>Client Questions for Estimates</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {questions.map((question) => (
              <div key={question.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mt-0.5">
                      <HelpCircle className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">{question.question}</h3>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={getCategoryColor(question.category)}>
                          {question.category}
                        </Badge>
                        <Badge className={getImportanceColor(question.importance)}>
                          <div className="flex items-center space-x-1">
                            {getImportanceIcon(question.importance)}
                            <span className="capitalize">{question.importance}</span>
                          </div>
                        </Badge>
                      </div>
                      {question.note && (
                        <p className="text-gray-600 text-sm">{question.note}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Marketing Platforms Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Megaphone className="w-5 h-5 text-orange-600" />
            <span>Marketing & Advertising Platforms</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {marketingPlatforms.map((platform) => (
              <div key={platform.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mt-0.5">
                      <Megaphone className="w-4 h-4 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{platform.name}</h3>
                        <Badge className="bg-blue-100 text-blue-800">{platform.cost}</Badge>
                        <Badge className={getEffectivenessColor(platform.effectiveness)}>
                          <div className="flex items-center space-x-1">
                            {getEffectivenessIcon(platform.effectiveness)}
                            <span className="capitalize">{platform.effectiveness} Effectiveness</span>
                          </div>
                        </Badge>
                      </div>
                      <Badge className={getCategoryColor(platform.category)} variant="outline">
                        {platform.category}
                      </Badge>
                      <p className="text-gray-700 text-sm mt-2 mb-3">{platform.description}</p>
                      {platform.tips && (
                        <div className="bg-green-50 p-3 rounded-md">
                          <p className="text-sm text-green-800">
                            <strong>Success Tips:</strong> {platform.tips}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddCoachingTip;