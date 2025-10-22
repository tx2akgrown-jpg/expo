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
  Trash2
} from 'lucide-react';

const AddCoachingTip = () => {
  const [isAddTipOpen, setIsAddTipOpen] = useState(false);
  const [myTips, setMyTips] = useState([
    {
      id: 1,
      title: 'Square Footage Pricing Method',
      category: 'pricing',
      type: 'method',
      content: 'I always measure each room and multiply length x width. For bathrooms, I add 15 minutes extra for detail work. Kitchen gets 20 minutes extra for appliances. My base rate is $0.10-0.15 per sq ft for regular cleaning.',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    }
  ]);
  
  const [websites, setWebsites] = useState([
    {
      id: 1,
      name: 'HomeAdvisor Cost Guide',
      url: 'https://www.homeadvisor.com/cost/cleaning-services/',
      description: 'Great for checking average cleaning rates in your area',
      category: 'pricing'
    },
    {
      id: 2,
      name: 'Thumbtack Local Rates',
      url: 'https://www.thumbtack.com/how-it-works/cost/house-cleaning-cost/',
      description: 'Shows what other cleaners charge by location and service type',
      category: 'pricing'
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

  const [activeForm, setActiveForm] = useState('tip'); // 'tip' or 'website'

  const handleInputChange = (field, value, isWebsite = false) => {
    if (isWebsite) {
      setNewWebsite(prev => ({ ...prev, [field]: value }));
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
        <Dialog open={isAddTipOpen} onOpenChange={setIsAddTipOpen}>\n          <DialogTrigger asChild>\n            <Button className=\"bg-purple-600 hover:bg-purple-700\">\n              <Plus className=\"mr-2 h-4 w-4\" />\n              Add Tip or Tool\n            </Button>\n          </DialogTrigger>\n          <DialogContent className=\"max-w-2xl\">\n            <DialogHeader>\n              <DialogTitle>Share Your Knowledge</DialogTitle>\n            </DialogHeader>\n            \n            {/* Form Type Selector */}\n            <div className=\"flex space-x-2 mb-6\">\n              <Button \n                variant={activeForm === 'tip' ? 'default' : 'outline'}\n                onClick={() => setActiveForm('tip')}\n                className=\"flex-1\"\n              >\n                <Lightbulb className=\"mr-2 h-4 w-4\" />\n                Add Tip/Method\n              </Button>\n              <Button \n                variant={activeForm === 'website' ? 'default' : 'outline'}\n                onClick={() => setActiveForm('website')}\n                className=\"flex-1\"\n              >\n                <Globe className=\"mr-2 h-4 w-4\" />\n                Add Helpful Website\n              </Button>\n            </div>\n\n            {activeForm === 'tip' ? (\n              <div className=\"space-y-4\">\n                <div className=\"grid grid-cols-2 gap-4\">\n                  <div className=\"space-y-2\">\n                    <Label htmlFor=\"title\">Tip Title</Label>\n                    <Input\n                      id=\"title\"\n                      value={newTip.title}\n                      onChange={(e) => handleInputChange('title', e.target.value)}\n                      placeholder=\"e.g., My Room Measurement Method\"\n                    />\n                  </div>\n                  <div className=\"space-y-2\">\n                    <Label htmlFor=\"category\">Category</Label>\n                    <Select value={newTip.category} onValueChange={(value) => handleInputChange('category', value)}>\n                      <SelectTrigger>\n                        <SelectValue placeholder=\"Select category\" />\n                      </SelectTrigger>\n                      <SelectContent>\n                        <SelectItem value=\"pricing\">Pricing Strategy</SelectItem>\n                        <SelectItem value=\"estimation\">Estimation Methods</SelectItem>\n                        <SelectItem value=\"negotiation\">Client Negotiation</SelectItem>\n                        <SelectItem value=\"tools\">Tools & Resources</SelectItem>\n                      </SelectContent>\n                    </Select>\n                  </div>\n                </div>\n                \n                <div className=\"space-y-2\">\n                  <Label htmlFor=\"type\">Type</Label>\n                  <Select value={newTip.type} onValueChange={(value) => handleInputChange('type', value)}>\n                    <SelectTrigger>\n                      <SelectValue placeholder=\"Select type\" />\n                    </SelectTrigger>\n                    <SelectContent>\n                      <SelectItem value=\"method\">Step-by-Step Method</SelectItem>\n                      <SelectItem value=\"strategy\">Business Strategy</SelectItem>\n                      <SelectItem value=\"tool\">Tool/Resource</SelectItem>\n                      <SelectItem value=\"lesson\">Lesson Learned</SelectItem>\n                    </SelectContent>\n                  </Select>\n                </div>\n                \n                <div className=\"space-y-2\">\n                  <Label htmlFor=\"content\">Your Experience & Method</Label>\n                  <Textarea\n                    id=\"content\"\n                    value={newTip.content}\n                    onChange={(e) => handleInputChange('content', e.target.value)}\n                    placeholder=\"Share your specific method, including exact steps, rates, timing, or any formulas you use. Be as detailed as possible - this will help other cleaning business owners succeed!\"\n                    rows={6}\n                  />\n                </div>\n                \n                <div className=\"flex gap-2 pt-4\">\n                  <Button \n                    className=\"flex-1 bg-purple-600 hover:bg-purple-700\"\n                    onClick={handleSubmitTip}\n                  >\n                    <Save className=\"mr-2 h-4 w-4\" />\n                    Save Tip\n                  </Button>\n                  <Button variant=\"outline\" onClick={() => setIsAddTipOpen(false)}>\n                    Cancel\n                  </Button>\n                </div>\n              </div>\n            ) : (\n              <div className=\"space-y-4\">\n                <div className=\"space-y-2\">\n                  <Label htmlFor=\"websiteName\">Website Name</Label>\n                  <Input\n                    id=\"websiteName\"\n                    value={newWebsite.name}\n                    onChange={(e) => handleInputChange('name', e.target.value, true)}\n                    placeholder=\"e.g., HomeAdvisor Cost Guide\"\n                  />\n                </div>\n                \n                <div className=\"space-y-2\">\n                  <Label htmlFor=\"websiteUrl\">Website URL</Label>\n                  <Input\n                    id=\"websiteUrl\"\n                    value={newWebsite.url}\n                    onChange={(e) => handleInputChange('url', e.target.value, true)}\n                    placeholder=\"https://...\"\n                  />\n                </div>\n                \n                <div className=\"space-y-2\">\n                  <Label htmlFor=\"websiteDescription\">How You Use It</Label>\n                  <Textarea\n                    id=\"websiteDescription\"\n                    value={newWebsite.description}\n                    onChange={(e) => handleInputChange('description', e.target.value, true)}\n                    placeholder=\"Explain how this website helps with pricing, what specific features you use, and why it's valuable for estimation...\"\n                    rows={4}\n                  />\n                </div>\n                \n                <div className=\"flex gap-2 pt-4\">\n                  <Button \n                    className=\"flex-1 bg-purple-600 hover:bg-purple-700\"\n                    onClick={handleSubmitWebsite}\n                  >\n                    <Save className=\"mr-2 h-4 w-4\" />\n                    Save Website\n                  </Button>\n                  <Button variant=\"outline\" onClick={() => setIsAddTipOpen(false)}>\n                    Cancel\n                  </Button>\n                </div>\n              </div>\n            )}\n          </DialogContent>\n        </Dialog>\n      </div>\n\n      {/* My Tips Section */}\n      <Card>\n        <CardHeader>\n          <CardTitle className=\"flex items-center space-x-2\">\n            <Lightbulb className=\"w-5 h-5 text-purple-600\" />\n            <span>My Personal Tips & Methods</span>\n          </CardTitle>\n        </CardHeader>\n        <CardContent>\n          <div className=\"space-y-4\">\n            {myTips.map((tip) => (\n              <div key={tip.id} className=\"border border-gray-200 rounded-lg p-4\">\n                <div className=\"flex items-center justify-between mb-3\">\n                  <div className=\"flex items-center space-x-3\">\n                    <div className=\"w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center\">\n                      {getTypeIcon(tip.type)}\n                    </div>\n                    <div>\n                      <h3 className=\"font-semibold text-gray-900\">{tip.title}</h3>\n                      <div className=\"flex items-center space-x-2\">\n                        <Badge className={getCategoryColor(tip.category)}>\n                          {tip.category}\n                        </Badge>\n                        <span className=\"text-sm text-gray-500\">{formatDate(tip.createdAt)}</span>\n                      </div>\n                    </div>\n                  </div>\n                  <div className=\"flex space-x-2\">\n                    <Button size=\"sm\" variant=\"outline\">\n                      <Edit className=\"h-3 w-3\" />\n                    </Button>\n                    <Button size=\"sm\" variant=\"outline\" className=\"text-red-600 hover:text-red-700\">\n                      <Trash2 className=\"h-3 w-3\" />\n                    </Button>\n                  </div>\n                </div>\n                <p className=\"text-gray-700 leading-relaxed\">{tip.content}</p>\n              </div>\n            ))}\n          </div>\n        </CardContent>\n      </Card>\n\n      {/* Helpful Websites Section */}\n      <Card>\n        <CardHeader>\n          <CardTitle className=\"flex items-center space-x-2\">\n            <Globe className=\"w-5 h-5 text-emerald-600\" />\n            <span>Helpful Websites & Tools</span>\n          </CardTitle>\n        </CardHeader>\n        <CardContent>\n          <div className=\"grid md:grid-cols-2 gap-4\">\n            {websites.map((website) => (\n              <div key={website.id} className=\"border border-gray-200 rounded-lg p-4\">\n                <div className=\"flex items-center justify-between mb-3\">\n                  <div>\n                    <h3 className=\"font-semibold text-gray-900\">{website.name}</h3>\n                    <Badge className={getCategoryColor(website.category)}>\n                      {website.category}\n                    </Badge>\n                  </div>\n                  <div className=\"flex space-x-2\">\n                    <Button size=\"sm\" variant=\"outline\">\n                      <Eye className=\"mr-1 h-3 w-3\" />\n                      Visit\n                    </Button>\n                    <Button size=\"sm\" variant=\"outline\">\n                      <Edit className=\"h-3 w-3\" />\n                    </Button>\n                  </div>\n                </div>\n                <p className=\"text-gray-700 text-sm mb-3\">{website.description}</p>\n                <div className=\"text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded\">\n                  {website.url}\n                </div>\n              </div>\n            ))}\n          </div>\n        </CardContent>\n      </Card>\n    </div>\n  );\n};\n\nexport default AddCoachingTip;