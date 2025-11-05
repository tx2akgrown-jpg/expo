import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Plus,
  DollarSign,
  User,
  Calendar,
  Gift,
  TrendingUp
} from 'lucide-react';

const TipsTab = () => {
  const [tips, setTips] = useState([
    {
      id: 1,
      clientName: 'Johnson Family',
      employeeName: 'Sarah Johnson',
      amount: 20,
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      note: 'Extra tip for deep cleaning'
    },
    {
      id: 2,
      clientName: 'Miller Residence',
      employeeName: 'Mike Rodriguez',
      amount: 15,
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      note: 'Holiday bonus'
    },
    {
      id: 3,
      clientName: 'Green Office Building',
      employeeName: 'Sarah Johnson',
      amount: 25,
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      note: 'Excellent window cleaning job'
    }
  ]);
  const [isNewTipOpen, setIsNewTipOpen] = useState(false);
  const [newTip, setNewTip] = useState({
    clientName: '',
    employeeName: '',
    amount: '',
    note: ''
  });

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const handleInputChange = (field, value) => {
    setNewTip(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmitTip = () => {
    if (newTip.clientName && newTip.employeeName && newTip.amount) {
      const tip = {
        id: Date.now(),
        ...newTip,
        amount: parseFloat(newTip.amount),
        date: new Date()
      };
      setTips([tip, ...tips]);
      setNewTip({ clientName: '', employeeName: '', amount: '', note: '' });
      setIsNewTipOpen(false);
    }
  };

  const getTotalTips = () => {
    return tips.reduce((sum, tip) => sum + tip.amount, 0);
  };

  const getEmployeeTips = (employeeName) => {
    return tips.filter(tip => tip.employeeName === employeeName)
                .reduce((sum, tip) => sum + tip.amount, 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Tips & Knowledge</h2>
          <p className="text-gray-600">Share your cleaning business insights and learn from others</p>
        </div>
        <Dialog open={isNewTipOpen} onOpenChange={setIsNewTipOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Tip
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Share Your Knowledge</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={newTip.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., My pricing strategy that works"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={newTip.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Estimates">Estimates</SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                    <SelectItem value="Team">Team Management</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="content">Your Tip</Label>
                <Textarea
                  id="content"
                  value={newTip.content}
                  onChange={(e) => handleInputChange('content', e.target.value)}
                  placeholder="Share your experience, methods, or insights that could help other cleaning business owners..."
                  rows={4}
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch 
                  id="public"
                  checked={newTip.isPublic}
                  onCheckedChange={(checked) => handleInputChange('isPublic', checked)}
                />
                <Label htmlFor="public" className="flex items-center space-x-2">
                  <span>Share publicly with community</span>
                  {newTip.isPublic ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </Label>
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button 
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                  onClick={handleSubmitTip}
                >
                  Share Tip
                </Button>
                <Button variant="outline" onClick={() => setIsNewTipOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tips List */}
      <div className="grid gap-4">
        {tips.map((tip) => (
          <Card key={tip.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge className={getCategoryColor(tip.category)}>
                        {tip.category}
                      </Badge>
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        {tip.isPublic ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        <span>{tip.isPublic ? 'Public' : 'Private'}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline">
                    <Edit className="mr-1 h-3 w-3" />
                    Edit
                  </Button>
                  {tip.isPublic && (
                    <Button size="sm" variant="outline">
                      <Share2 className="mr-1 h-3 w-3" />
                      Share
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4 leading-relaxed">{tip.content}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(tip.createdAt)}</span>
                  </div>
                  {tip.isPublic && (
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span>{tip.likes} likes</span>
                    </div>
                  )}
                </div>
                
                {tip.isPublic && (
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="ghost" className="text-gray-500 hover:text-red-500">
                      <Heart className="mr-1 h-3 w-3" />
                      Like
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {tips.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Lightbulb className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tips yet</h3>
            <p className="text-gray-500 mb-4">Start sharing your cleaning business knowledge</p>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Tip
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TipsTab;