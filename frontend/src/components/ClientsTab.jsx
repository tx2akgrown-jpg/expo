import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Users, Plus, Edit, Trash2, Calendar, Loader2 } from 'lucide-react';
import { clientsAPI } from '../services/api';

const ClientsTab = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    frequency: 'Weekly',
    rate_type: 'hourly',
    rate: '',
    next_clean: ''
  });

  // Fetch clients on mount
  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const data = await clientsAPI.getClients();
      setClients(data);
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoading(false);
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
      day: 'numeric'
    }).format(new Date(date));
  };

  const handleInputChange = (e) => {
    setNewClient({
      ...newClient,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (name, value) => {
    setNewClient({
      ...newClient,
      [name]: value
    });
  };

  const handleAddClient = async () => {
    try {
      const clientData = {
        name: newClient.name,
        email: newClient.email || null,
        phone: newClient.phone || null,
        address: newClient.address,
        frequency: newClient.frequency,
        rate_type: newClient.rate_type,
        rate: parseFloat(newClient.rate),
        next_clean: newClient.next_clean ? new Date(newClient.next_clean).toISOString() : null
      };
      
      await clientsAPI.createClient(clientData);
      await fetchClients(); // Refresh the list
      setIsAddClientOpen(false);
      setNewClient({
        name: '',
        email: '',
        phone: '',
        address: '',
        frequency: 'Weekly',
        rate_type: 'hourly',
        rate: '',
        next_clean: ''
      });
    } catch (error) {
      console.error('Error adding client:', error);
      alert('Failed to add client. Please try again.');
    }
  };

  const handleDeleteClient = async (id) => {
    if (!window.confirm('Are you sure you want to delete this client?')) {
      return;
    }
    
    try {
      await clientsAPI.deleteClient(id);
      await fetchClients(); // Refresh the list
    } catch (error) {
      console.error('Error deleting client:', error);
      alert('Failed to delete client. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Client Management</h2>
          <p className="text-gray-600">Manage your clients and track their cleaning schedules</p>
        </div>
        
        <Dialog open={isAddClientOpen} onOpenChange={setIsAddClientOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add New Client
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Client</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Client Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter client name"
                    value={newClient.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="client@example.com"
                    value={newClient.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="(555) 123-4567"
                    value={newClient.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="frequency">Frequency *</Label>
                  <Select
                    value={newClient.frequency}
                    onValueChange={(value) => handleSelectChange('frequency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                      <SelectItem value="Bi-weekly">Bi-weekly</SelectItem>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="One-time">One-time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Input
                  id="address"
                  name="address"
                  placeholder="123 Main St, City, State"
                  value={newClient.address}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rate_type">Rate Type *</Label>
                  <Select
                    value={newClient.rate_type}
                    onValueChange={(value) => handleSelectChange('rate_type', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select rate type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly Rate</SelectItem>
                      <SelectItem value="sq_ft">Square Footage Rate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rate">
                    Rate * {newClient.rate_type === 'hourly' ? '($/hour)' : '($/sq ft)'}
                  </Label>
                  <Input
                    id="rate"
                    name="rate"
                    type="number"
                    step="0.01"
                    placeholder={newClient.rate_type === 'hourly' ? '25.00' : '0.10'}
                    value={newClient.rate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="next_clean">Next Cleaning Date</Label>
                <Input
                  id="next_clean"
                  name="next_clean"
                  type="date"
                  value={newClient.next_clean}
                  onChange={handleInputChange}
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsAddClientOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-purple-600 hover:bg-purple-700"
                  onClick={handleAddClient}
                  disabled={!newClient.name || !newClient.address || !newClient.rate}
                >
                  Add Client
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Clients ({clients.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-12">
              <Loader2 className="mx-auto h-12 w-12 text-purple-600 animate-spin" />
              <p className="mt-2 text-sm text-gray-500">Loading clients...</p>
            </div>
          ) : clients.length === 0 ? (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-semibold text-gray-900">No clients yet</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by adding your first client.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {clients.map((client) => (
                <div key={client.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900">{client.name}</h3>
                      {client.rate_type && (
                        <Badge variant="secondary" className="text-xs">
                          {client.rate_type === 'hourly' ? 'Hourly' : 'Sq Ft'}
                        </Badge>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mt-1">{client.address}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <Badge variant="outline">{client.frequency}</Badge>
                      <span className="text-sm text-gray-500">
                        Rate: {formatCurrency(client.rate)}
                        {client.rate_type === 'sq_ft' ? '/sq ft' : '/hr'}
                      </span>
                      {client.email && (
                        <span className="text-sm text-gray-500">{client.email}</span>
                      )}
                      {client.phone && (
                        <span className="text-sm text-gray-500">{client.phone}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    {client.next_clean && (
                      <div className="text-right">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span className="text-sm">Next: {formatDate(client.next_clean)}</span>
                        </div>
                      </div>
                    )}
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDeleteClient(client.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ClientsTab;
