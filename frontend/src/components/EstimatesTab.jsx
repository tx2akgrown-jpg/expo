import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Plus,
  FileText, 
  Clock,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Send,
  Loader2
} from 'lucide-react';
import { estimatesAPI } from '../services/api';

const EstimatesTab = () => {
  const [estimates, setEstimates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isNewEstimateOpen, setIsNewEstimateOpen] = useState(false);
  const [newEstimate, setNewEstimate] = useState({
    client_name: '',
    address: '',
    services: [],
    rate_type: 'hourly',
    estimated_hours: 0,
    rate: 35,
    estimated_cost: 0,
    valid_until: ''
  });

  // Fetch estimates on mount
  useEffect(() => {
    fetchEstimates();
  }, []);

  const fetchEstimates = async () => {
    try {
      setLoading(true);
      const data = await estimatesAPI.getEstimates();
      setEstimates(data);
    } catch (error) {
      console.error('Error fetching estimates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEstimate = async () => {
    try {
      const estimateData = {
        client_name: newEstimate.client_name,
        address: newEstimate.address,
        services: newEstimate.services,
        rate_type: newEstimate.rate_type,
        estimated_hours: parseFloat(newEstimate.estimated_hours),
        rate: parseFloat(newEstimate.rate),
        estimated_cost: parseFloat(newEstimate.estimated_cost),
        valid_until: new Date(newEstimate.valid_until).toISOString()
      };
      
      await estimatesAPI.createEstimate(estimateData);
      await fetchEstimates();
      setIsNewEstimateOpen(false);
      setNewEstimate({
        client_name: '',
        address: '',
        services: [],
        rate_type: 'hourly',
        estimated_hours: 0,
        rate: 35,
        estimated_cost: 0,
        valid_until: ''
      });
    } catch (error) {
      console.error('Error creating estimate:', error);
      alert('Failed to create estimate. Please try again.');
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'accepted': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const handleInputChange = (field, value) => {
    setNewEstimate(prev => {
      const updated = { ...prev, [field]: value };
      if (field === 'estimated_hours' || field === 'rate' || field === 'rate_type') {
        updated.estimated_cost = updated.estimated_hours * updated.rate;
      }
      return updated;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Estimates</h2>
          <p className="text-gray-600">Create and manage job estimates for potential clients</p>
        </div>
        <Dialog open={isNewEstimateOpen} onOpenChange={setIsNewEstimateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              New Estimate
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Estimate</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="client_name">Client Name</Label>
                <Input
                  id="client_name"
                  value={newEstimate.client_name}
                  onChange={(e) => handleInputChange('client_name', e.target.value)}
                  placeholder="Enter client name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={newEstimate.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter property address"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="valid_until">Valid Until</Label>
                <Input
                  id="valid_until"
                  type="date"
                  value={newEstimate.valid_until}
                  onChange={(e) => handleInputChange('valid_until', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="services">Services</Label>
                <Textarea
                  id="services"
                  placeholder="List services (e.g., Regular cleaning, Window cleaning, Deep clean)"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rate_type">Pricing Type *</Label>
                <Select
                  value={newEstimate.rate_type}
                  onValueChange={(value) => handleInputChange('rate_type', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select pricing type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">Hourly Rate</SelectItem>
                    <SelectItem value="sq_ft">Square Footage Rate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hours">
                    {newEstimate.rate_type === 'hourly' ? 'Estimated Hours' : 'Square Footage'}
                  </Label>
                  <Input
                    id="hours"
                    type="number"
                    value={newEstimate.estimated_hours}
                    onChange={(e) => handleInputChange('estimated_hours', parseFloat(e.target.value) || 0)}
                    placeholder={newEstimate.rate_type === 'hourly' ? '0' : '1500'}
                    step={newEstimate.rate_type === 'hourly' ? '0.5' : '1'}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rate">
                    {newEstimate.rate_type === 'hourly' ? 'Hourly Rate ($/hr)' : 'Rate ($/sq ft)'}
                  </Label>
                  <Input
                    id="rate"
                    type="number"
                    value={newEstimate.rate}
                    onChange={(e) => handleInputChange('rate', parseFloat(e.target.value) || 0)}
                    placeholder={newEstimate.rate_type === 'hourly' ? '35' : '0.10'}
                    step={newEstimate.rate_type === 'hourly' ? '1' : '0.01'}
                  />
                </div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Total Estimate:</span>
                  <span className="text-xl font-bold text-purple-600">
                    {formatCurrency(newEstimate.estimated_cost)}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button 
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                  onClick={handleCreateEstimate}
                  disabled={!newEstimate.client_name || !newEstimate.address || !newEstimate.valid_until}
                >
                  <Send className="mr-2 h-4 w-4" />
                  Create Estimate
                </Button>
                <Button variant="outline" onClick={() => setIsNewEstimateOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="mx-auto h-12 w-12 text-purple-600 animate-spin" />
            <p className="mt-2 text-sm text-gray-500">Loading estimates...</p>
          </div>
        ) : estimates.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-semibold text-gray-900">No estimates yet</h3>
            <p className="mt-1 text-sm text-gray-500">Create your first estimate to get started.</p>
          </div>
        ) : (
          estimates.map((estimate) => (
          <Card key={estimate.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <CardTitle className="text-lg">{estimate.client_name}</CardTitle>
                    {estimate.rate_type && (
                      <Badge variant="secondary" className="text-xs">
                        {estimate.rate_type === 'hourly' ? 'Hourly' : 'Sq Ft'}
                      </Badge>
                    )}
                  </div>
                  <p className="text-gray-600">{estimate.address}</p>
                </div>
                <Badge className={getStatusColor(estimate.status)}>
                  <div className="flex items-center space-x-1">
                    {getStatusIcon(estimate.status)}
                    <span className="capitalize">{estimate.status}</span>
                  </div>
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Services</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {estimate.services.map((service, index) => (
                      <li key={index}>• {service}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Details</h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    {estimate.rate_type === 'hourly' ? (
                      <p>Estimated: {estimate.estimated_hours}h @ {formatCurrency(estimate.rate)}/hr</p>
                    ) : (
                      <p>Size: {estimate.estimated_hours} sq ft @ {formatCurrency(estimate.rate)}/sq ft</p>
                    )}
                    <p>Created: {formatDate(estimate.created_at)}</p>
                    <p>Valid until: {formatDate(estimate.validUntil)}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Amount</h4>
                  <p className="text-2xl font-bold text-purple-600">
                    {formatCurrency(estimate.estimatedCost)}
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline">
                      Edit
                    </Button>
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                      Resend
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {estimates.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No estimates yet</h3>
            <p className="text-gray-500 mb-4">Create your first estimate to get started</p>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Create Estimate
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default EstimatesTab;