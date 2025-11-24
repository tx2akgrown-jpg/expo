import React, { useState, useEffect } from 'react';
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
  TrendingUp,
  Loader2
} from 'lucide-react';
import { tipsAPI } from '../services/api';

const TipsTab = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isNewTipOpen, setIsNewTipOpen] = useState(false);
  const [newTip, setNewTip] = useState({
    client_name: '',
    employee_name: '',
    amount: '',
    note: ''
  });

  // Fetch tips on mount
  useEffect(() => {
    fetchTips();
  }, []);

  const fetchTips = async () => {
    try {
      setLoading(true);
      const data = await tipsAPI.getTips();
      setTips(data);
    } catch (error) {
      console.error('Error fetching tips:', error);
    } finally {
      setLoading(false);
    }
  };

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

  const handleSubmitTip = async () => {
    try {
      const tipData = {
        client_name: newTip.client_name,
        employee_name: newTip.employee_name,
        amount: parseFloat(newTip.amount),
        note: newTip.note || ''
      };
      
      await tipsAPI.createTip(tipData);
      await fetchTips(); // Refresh the list
      setNewTip({ client_name: '', employee_name: '', amount: '', note: '' });
      setIsNewTipOpen(false);
    } catch (error) {
      console.error('Error creating tip:', error);
      alert('Failed to add tip. Please try again.');
    }
  };

  const handleDeleteTip = async (tipId) => {
    if (!window.confirm('Are you sure you want to delete this tip record?')) {
      return;
    }
    
    try {
      await tipsAPI.deleteTip(tipId);
      await fetchTips(); // Refresh the list
    } catch (error) {
      console.error('Error deleting tip:', error);
      alert('Failed to delete tip. Please try again.');
    }
  };

  const getTotalTips = () => {
    return tips.reduce((sum, tip) => sum + tip.amount, 0);
  };

  const getEmployeeTips = (employeeName) => {
    return tips.filter(tip => tip.employee_name === employeeName)
                .reduce((sum, tip) => sum + tip.amount, 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Client Tips Tracking</h2>
          <p className="text-gray-600">Track gratuities and tips received from clients</p>
        </div>
        <Dialog open={isNewTipOpen} onOpenChange={setIsNewTipOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Record Tip
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Record Client Tip</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="client_name">Client Name</Label>
                <Input
                  id="client_name"
                  value={newTip.client_name}
                  onChange={(e) => handleInputChange('client_name', e.target.value)}
                  placeholder="e.g., Johnson Family"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="employee_name">Employee Who Received Tip</Label>
                <Input
                  id="employee_name"
                  value={newTip.employee_name}
                  onChange={(e) => handleInputChange('employee_name', e.target.value)}
                  placeholder="e.g., Sarah Johnson"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="amount">Tip Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  value={newTip.amount}
                  onChange={(e) => handleInputChange('amount', e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="note">Note (Optional)</Label>
                <Input
                  id="note"
                  value={newTip.note}
                  onChange={(e) => handleInputChange('note', e.target.value)}
                  placeholder="e.g., Holiday bonus, extra work, etc."
                />
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button 
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                  onClick={handleSubmitTip}
                  disabled={!newTip.client_name || !newTip.employee_name || !newTip.amount}
                >
                  <Gift className="mr-2 h-4 w-4" />
                  Record Tip
                </Button>
                <Button variant="outline" onClick={() => setIsNewTipOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tips Summary */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tips This Month</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{formatCurrency(getTotalTips())}</div>
            <p className="text-xs text-muted-foreground">From {tips.length} tips received</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Tip</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(tips.length > 0 ? getTotalTips() / tips.length : 0)}</div>
            <p className="text-xs text-muted-foreground">Per tip received</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Performer</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Sarah Johnson</div>
            <p className="text-xs text-muted-foreground">{formatCurrency(getEmployeeTips('Sarah Johnson'))} in tips</p>
          </CardContent>
        </Card>
      </div>

      {/* Tips List */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Tips</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <Loader2 className="mx-auto h-8 w-8 text-purple-600 animate-spin" />
              <p className="mt-2 text-sm text-gray-500">Loading tips...</p>
            </div>
          ) : tips.length === 0 ? (
            <div className="text-center py-12">
              <Gift className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-semibold text-gray-900">No tips recorded yet</h3>
              <p className="mt-1 text-sm text-gray-500">Start tracking client gratuities.</p>
            </div>
          ) : (
          <div className="space-y-4">
            {tips.map((tip) => (
              <div key={tip.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Gift className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{tip.client_name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <User className="w-3 h-3" />
                      <span>{tip.employee_name}</span>
                      <span>•</span>
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(tip.date)}</span>
                    </div>
                    {tip.note && (
                      <p className="text-sm text-gray-500 mt-1">{tip.note}</p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-emerald-600">{formatCurrency(tip.amount)}</div>
                  <Button size="sm" variant="outline" className="mt-2">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {tips.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Gift className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tips recorded yet</h3>
            <p className="text-gray-500 mb-4">Start tracking client gratuities and tips</p>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Record First Tip
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TipsTab;