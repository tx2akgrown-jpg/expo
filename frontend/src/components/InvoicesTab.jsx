import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  Plus,
  FileText, 
  Download,
  Send,
  CreditCard,
  AlertTriangle,
  CheckCircle2,
  Clock,
  X,
  Loader2
} from 'lucide-react';
import { invoicesAPI } from '../services/api';

const InvoicesTab = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);
  const [newInvoice, setNewInvoice] = useState({
    client_name: '',
    amount: '',
    due_date: '',
    services: [],
    payment_method: 'manual'
  });
  const [serviceInput, setServiceInput] = useState('');

  // Fetch invoices on mount
  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const data = await invoicesAPI.getInvoices();
      setInvoices(data);
    } catch (error) {
      console.error('Error fetching invoices:', error);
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
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date));
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'paid': 
        return { 
          color: 'bg-green-100 text-green-800', 
          icon: <CheckCircle2 className="w-4 h-4" /> 
        };
      case 'pending': 
        return { 
          color: 'bg-yellow-100 text-yellow-800', 
          icon: <Clock className="w-4 h-4" /> 
        };
      case 'overdue': 
        return { 
          color: 'bg-red-100 text-red-800', 
          icon: <AlertTriangle className="w-4 h-4" /> 
        };
      default: 
        return { 
          color: 'bg-gray-100 text-gray-800', 
          icon: <FileText className="w-4 h-4" /> 
        };
    }
  };

  const getPaymentMethodIcon = (method) => {
    return method === 'auto_payment' ? 
      <CreditCard className="w-4 h-4 text-emerald-600" /> : 
      <FileText className="w-4 h-4 text-gray-400" />;
  };

  const totalRevenue = invoices.reduce((sum, invoice) => 
    invoice.status === 'paid' ? sum + invoice.amount : sum, 0
  );
  
  const pendingAmount = invoices.reduce((sum, invoice) => 
    invoice.status !== 'paid' ? sum + invoice.amount : sum, 0
  );

  const handleInputChange = (e) => {
    setNewInvoice({
      ...newInvoice,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (name, value) => {
    setNewInvoice({
      ...newInvoice,
      [name]: value
    });
  };

  const handleAddService = () => {
    if (serviceInput.trim()) {
      setNewInvoice({
        ...newInvoice,
        services: [...newInvoice.services, serviceInput.trim()]
      });
      setServiceInput('');
    }
  };

  const handleRemoveService = (index) => {
    setNewInvoice({
      ...newInvoice,
      services: newInvoice.services.filter((_, i) => i !== index)
    });
  };

  const handleCreateInvoice = async () => {
    try {
      const invoiceData = {
        client_name: newInvoice.client_name,
        amount: parseFloat(newInvoice.amount),
        due_date: new Date(newInvoice.due_date).toISOString(),
        services: newInvoice.services,
        payment_method: newInvoice.payment_method
      };
      
      await invoicesAPI.createInvoice(invoiceData);
      await fetchInvoices(); // Refresh the list
      setIsNewInvoiceOpen(false);
      setNewInvoice({
        client_name: '',
        amount: '',
        due_date: '',
        services: [],
        payment_method: 'manual'
      });
    } catch (error) {
      console.error('Error creating invoice:', error);
      alert('Failed to create invoice. Please try again.');
    }
  };

  const handleMarkAsPaid = async (invoiceId) => {
    try {
      await invoicesAPI.updateInvoiceStatus(invoiceId, 'paid', new Date().toISOString());
      await fetchInvoices(); // Refresh the list
    } catch (error) {
      console.error('Error updating invoice status:', error);
      alert('Failed to update invoice status. Please try again.');
    }
  };

  const handleDeleteInvoice = async (invoiceId) => {
    if (!window.confirm('Are you sure you want to delete this invoice?')) {
      return;
    }
    
    try {
      await invoicesAPI.deleteInvoice(invoiceId);
      await fetchInvoices(); // Refresh the list
    } catch (error) {
      console.error('Error deleting invoice:', error);
      alert('Failed to delete invoice. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Invoices</h2>
          <p className="text-gray-600">Manage billing and payments</p>
        </div>
        <Dialog open={isNewInvoiceOpen} onOpenChange={setIsNewInvoiceOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              New Invoice
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Invoice</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="client_name">Client Name *</Label>
                  <Select
                    value={newInvoice.client_name}
                    onValueChange={(value) => handleSelectChange('client_name', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select client" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockClients.map((client) => (
                        <SelectItem key={client.id} value={client.name}>
                          {client.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount *</Label>
                  <Input
                    id="amount"
                    name="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={newInvoice.amount}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="due_date">Due Date *</Label>
                  <Input
                    id="due_date"
                    name="due_date"
                    type="date"
                    value={newInvoice.due_date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="payment_method">Payment Method *</Label>
                  <Select
                    value={newInvoice.payment_method}
                    onValueChange={(value) => handleSelectChange('payment_method', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto_payment">Auto Payment</SelectItem>
                      <SelectItem value="manual">Manual Payment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Services Provided *</Label>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Enter service (e.g., Deep cleaning)"
                    value={serviceInput}
                    onChange={(e) => setServiceInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddService();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={handleAddService}
                    variant="outline"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                
                {newInvoice.services.length > 0 && (
                  <div className="mt-2 space-y-2">
                    {newInvoice.services.map((service, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-2 bg-gray-50 rounded border"
                      >
                        <span className="text-sm">• {service}</span>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRemoveService(index)}
                        >
                          <X className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
                {newInvoice.services.length === 0 && (
                  <p className="text-sm text-gray-500 mt-1">
                    Add at least one service to the invoice
                  </p>
                )}
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setIsNewInvoiceOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-purple-600 hover:bg-purple-700"
                  onClick={handleCreateInvoice}
                  disabled={
                    !newInvoice.client_name ||
                    !newInvoice.amount ||
                    !newInvoice.due_date ||
                    newInvoice.services.length === 0
                  }
                >
                  Create Invoice
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">From paid invoices</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Amount</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{formatCurrency(pendingAmount)}</div>
            <p className="text-xs text-muted-foreground">Awaiting payment</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Auto Payments</CardTitle>
            <CreditCard className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {invoices.filter(inv => inv.payment_method === 'auto_payment').length}
            </div>
            <p className="text-xs text-muted-foreground">Automated billing</p>
          </CardContent>
        </Card>
      </div>

      {/* Invoices List */}
      <div className="grid gap-4">
        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="mx-auto h-12 w-12 text-purple-600 animate-spin" />
            <p className="mt-2 text-sm text-gray-500">Loading invoices...</p>
          </div>
        ) : invoices.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-semibold text-gray-900">No invoices yet</h3>
            <p className="mt-1 text-sm text-gray-500">Create your first invoice to get started.</p>
          </div>
        ) : (
          invoices.map((invoice) => {
          const statusConfig = getStatusConfig(invoice.status);
          return (
            <Card key={invoice.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{invoice.invoice_number}</CardTitle>
                    <p className="text-gray-600">{invoice.client_name}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    {getPaymentMethodIcon(invoice.payment_method)}
                    <Badge className={statusConfig.color}>
                      <div className="flex items-center space-x-1">
                        {statusConfig.icon}
                        <span className="capitalize">{invoice.status}</span>
                      </div>
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Services</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {invoice.services.map((service, index) => (
                        <li key={index}>• {service}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Dates</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Due: {formatDate(invoice.due_date)}</p>
                      {invoice.paid_date && (
                        <p>Paid: {formatDate(invoice.paid_date)}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Payment</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p className="capitalize">{invoice.payment_method.replace('_', ' ')}</p>
                      {invoice.status === 'overdue' && (
                        <p className="text-red-600 font-medium">Overdue</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Amount</h4>
                    <p className="text-2xl font-bold text-purple-600">
                      {formatCurrency(invoice.amount)}
                    </p>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline">
                        <Download className="mr-1 h-3 w-3" />
                        PDF
                      </Button>
                      {invoice.status !== 'paid' && (
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleMarkAsPaid(invoice.id)}
                        >
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Mark Paid
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {invoices.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No invoices yet</h3>
            <p className="text-gray-500 mb-4">Create your first invoice to get started</p>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Create Invoice
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default InvoicesTab;