import React, { useState } from 'react';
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
  X
} from 'lucide-react';
import { mockInvoices, mockClients } from '../mock';

const InvoicesTab = () => {
  const [invoices, setInvoices] = useState(mockInvoices);
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = useState(false);
  const [newInvoice, setNewInvoice] = useState({
    client_name: '',
    amount: '',
    due_date: '',
    services: [],
    payment_method: 'manual'
  });
  const [serviceInput, setServiceInput] = useState('');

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

  const generateInvoiceNumber = () => {
    const count = invoices.length;
    return `INV-${String(count + 1).padStart(4, '0')}`;
  };

  const handleCreateInvoice = () => {
    const invoice = {
      id: invoices.length + 1,
      invoiceNumber: generateInvoiceNumber(),
      clientName: newInvoice.client_name,
      amount: parseFloat(newInvoice.amount),
      status: 'pending',
      dueDate: new Date(newInvoice.due_date),
      services: newInvoice.services,
      paymentMethod: newInvoice.payment_method
    };
    
    setInvoices([...invoices, invoice]);
    setIsNewInvoiceOpen(false);
    setNewInvoice({
      client_name: '',
      amount: '',
      due_date: '',
      services: [],
      payment_method: 'manual'
    });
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
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Invoice</DialogTitle>
            </DialogHeader>
            <div className="text-center py-8 text-gray-500">
              Invoice creation form would go here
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
              {invoices.filter(inv => inv.paymentMethod === 'auto_payment').length}
            </div>
            <p className="text-xs text-muted-foreground">Automated billing</p>
          </CardContent>
        </Card>
      </div>

      {/* Invoices List */}
      <div className="grid gap-4">
        {invoices.map((invoice) => {
          const statusConfig = getStatusConfig(invoice.status);
          return (
            <Card key={invoice.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{invoice.invoiceNumber}</CardTitle>
                    <p className="text-gray-600">{invoice.clientName}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    {getPaymentMethodIcon(invoice.paymentMethod)}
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
                      <p>Due: {formatDate(invoice.dueDate)}</p>
                      {invoice.paidDate && (
                        <p>Paid: {formatDate(invoice.paidDate)}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Payment</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p className="capitalize">{invoice.paymentMethod.replace('_', ' ')}</p>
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
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                          <Send className="mr-1 h-3 w-3" />
                          Send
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