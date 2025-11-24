import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Plus,
  User,
  Mail,
  Phone,
  Shield,
  Eye,
  Edit,
  Trash2,
  Crown,
  Loader2
} from 'lucide-react';
import { employeesAPI } from '../services/api';

const EmployeesTab = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isNewEmployeeOpen, setIsNewEmployeeOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isPermissionsOpen, setIsPermissionsOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'cleaner',
    hourly_rate: '',
    permissions: []
  });

  // Fetch employees on mount
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeesAPI.getEmployees();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEmployee = async () => {
    try {
      const employeeData = {
        name: newEmployee.name,
        email: newEmployee.email,
        phone: newEmployee.phone,
        role: newEmployee.role,
        hourly_rate: parseFloat(newEmployee.hourly_rate),
        permissions: newEmployee.permissions
      };
      
      await employeesAPI.createEmployee(employeeData);
      await fetchEmployees(); // Refresh the list
      setIsNewEmployeeOpen(false);
      setNewEmployee({
        name: '',
        email: '',
        phone: '',
        role: 'cleaner',
        hourly_rate: '',
        permissions: []
      });
    } catch (error) {
      console.error('Error creating employee:', error);
      alert('Failed to create employee. Please try again.');
    }
  };

  const handleDeleteEmployee = async (employeeId) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return;
    }
    
    try {
      await employeesAPI.deleteEmployee(employeeId);
      await fetchEmployees(); // Refresh the list
    } catch (error) {
      console.error('Error deleting employee:', error);
      alert('Failed to delete employee. Please try again.');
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

  const getRoleColor = (role) => {
    switch (role) {
      case 'owner': return 'bg-purple-100 text-purple-800';
      case 'supervisor': return 'bg-blue-100 text-blue-800';
      case 'cleaner': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'owner': return <Crown className="w-4 h-4" />;
      case 'supervisor': return <Shield className="w-4 h-4" />;
      case 'cleaner': return <User className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  const allPermissions = [
    { id: 'view_schedule', label: 'View Schedule', description: 'Can see all scheduled jobs' },
    { id: 'update_job_status', label: 'Update Job Status', description: 'Can mark jobs as complete' },
    { id: 'view_clients', label: 'View Clients', description: 'Can access client information' },
    { id: 'manage_employees', label: 'Manage Employees', description: 'Can add/edit employee accounts' },
    { id: 'view_invoices', label: 'View Invoices', description: 'Can see billing information' },
    { id: 'view_estimates', label: 'View Estimates', description: 'Can access job estimates' },
    { id: 'financial_reports', label: 'Financial Reports', description: 'Can view revenue and financial data' },
    { id: 'all', label: 'Full Access', description: 'Complete access to all features' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Team Management</h2>
          <p className="text-gray-600">Manage employees and their access permissions</p>
        </div>
        <Dialog open={isNewEmployeeOpen} onOpenChange={setIsNewEmployeeOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Employee
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Employee</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input placeholder="Enter full name" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="Enter email" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input placeholder="(555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <Label>Hourly Rate</Label>
                  <Input type="number" placeholder="20.00" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cleaner">Cleaner</SelectItem>
                    <SelectItem value="supervisor">Supervisor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2 pt-4">
                <Button className="flex-1 bg-purple-600 hover:bg-purple-700">
                  Add Employee
                </Button>
                <Button variant="outline" onClick={() => setIsNewEmployeeOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Employee Cards */}
      <div className="grid gap-4">
        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="mx-auto h-12 w-12 text-purple-600 animate-spin" />
            <p className="mt-2 text-sm text-gray-500">Loading employees...</p>
          </div>
        ) : employees.length === 0 ? (
          <div className="text-center py-12">
            <User className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-semibold text-gray-900">No employees yet</h3>
            <p className="mt-1 text-sm text-gray-500">Add your first team member to get started.</p>
          </div>
        ) : (
          employees.map((employee) => (
          <Card key={employee.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{employee.name}</CardTitle>
                    <p className="text-gray-600">{employee.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className={getRoleColor(employee.role)}>
                    <div className="flex items-center space-x-1">
                      {getRoleIcon(employee.role)}
                      <span className="capitalize">{employee.role}</span>
                    </div>
                  </Badge>
                  <Badge variant={employee.status === 'active' ? 'default' : 'secondary'}>
                    {employee.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Contact Info</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span>{employee.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span>{employee.phone}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Employment</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>Rate: {formatCurrency(employee.hourly_rate)}/hr</p>
                    <p>Hired: {formatDate(employee.hire_date)}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Permissions</h4>
                  <div className="space-y-1">
                    {employee.permissions.includes('all') ? (
                      <Badge className="bg-purple-100 text-purple-800">
                        <Crown className="w-3 h-3 mr-1" />
                        Full Access
                      </Badge>
                    ) : (
                      <div className="space-y-1">
                        {employee.permissions.slice(0, 2).map((perm) => (
                          <Badge key={perm} variant="outline" className="text-xs">
                            {perm.replace('_', ' ')}
                          </Badge>
                        ))}
                        {employee.permissions.length > 2 && (
                          <p className="text-xs text-gray-500">
                            +{employee.permissions.length - 2} more
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Actions</h4>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => {
                        setSelectedEmployee(employee);
                        setIsPermissionsOpen(true);
                      }}
                    >
                      <Shield className="mr-1 h-3 w-3" />
                      Permissions
                    </Button>
                    <Button size="sm" variant="outline">
                      <Edit className="mr-1 h-3 w-3" />
                      Edit
                    </Button>
                    {employee.role !== 'owner' && (
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteEmployee(employee.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
        )}
      </div>

      {/* Permissions Dialog */}
      <Dialog open={isPermissionsOpen} onOpenChange={setIsPermissionsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              Permissions for {selectedEmployee?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {allPermissions.map((permission) => (
              <div key={permission.id} className="flex items-start space-x-3">
                <Checkbox 
                  id={permission.id}
                  checked={selectedEmployee?.permissions.includes(permission.id) || selectedEmployee?.permissions.includes('all')}
                  disabled={selectedEmployee?.role === 'owner'}
                />
                <div className="flex-1">
                  <Label htmlFor={permission.id} className="font-medium">
                    {permission.label}
                  </Label>
                  <p className="text-sm text-gray-500">{permission.description}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-2 pt-4">
              <Button className="flex-1 bg-purple-600 hover:bg-purple-700">
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setIsPermissionsOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EmployeesTab;