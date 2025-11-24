import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Calendar } from './ui/calendar';
import { 
  Plus,
  Calendar as CalendarIcon,
  Clock,
  User,
  MapPin,
  CheckSquare,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { scheduleAPI } from '../services/api';

const ScheduleTab = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isNewJobOpen, setIsNewJobOpen] = useState(false);
  const [newJob, setNewJob] = useState({
    client_name: '',
    address: '',
    assigned_employee: '',
    date: '',
    time: '',
    duration: '',
    services: []
  });

  // Fetch scheduled jobs on mount
  useEffect(() => {
    fetchScheduledJobs();
  }, []);

  const fetchScheduledJobs = async () => {
    try {
      setLoading(true);
      const data = await scheduleAPI.getScheduledJobs();
      setSchedule(data);
    } catch (error) {
      console.error('Error fetching scheduled jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      weekday: 'short'
    }).format(new Date(date));
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'scheduled': return <Clock className="w-4 h-4" />;
      case 'in_progress': return <AlertCircle className="w-4 h-4" />;
      case 'completed': return <CheckSquare className="w-4 h-4" />;
      default: return <CalendarIcon className="w-4 h-4" />;
    }
  };

  // Filter schedule for today and upcoming days
  const todaysJobs = schedule.filter(job => {
    const jobDate = new Date(job.date).toDateString();
    const today = new Date().toDateString();
    return jobDate === today;
  });

  const upcomingJobs = schedule.filter(job => {
    const jobDate = new Date(job.date);
    const today = new Date();
    return jobDate > today;
  });

  const handleInputChange = (e) => {
    setNewJob({
      ...newJob,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (name, value) => {
    setNewJob({
      ...newJob,
      [name]: value
    });
  };

  const handleScheduleJob = async () => {
    try {
      const jobData = {
        client_name: newJob.client_name,
        address: newJob.address,
        date: new Date(newJob.date).toISOString(),
        time: newJob.time,
        duration: parseInt(newJob.duration),
        assigned_employee: newJob.assigned_employee,
        services: typeof newJob.services === 'string' 
          ? newJob.services.split(',').map(s => s.trim())
          : newJob.services
      };
      
      await scheduleAPI.createScheduledJob(jobData);
      await fetchScheduledJobs(); // Refresh the list
      setIsNewJobOpen(false);
      setNewJob({
        client_name: '',
        address: '',
        assigned_employee: '',
        date: '',
        time: '',
        duration: '',
        services: []
      });
    } catch (error) {
      console.error('Error scheduling job:', error);
      alert('Failed to schedule job. Please try again.');
    }
  };

  const handleUpdateJobStatus = async (jobId, status) => {
    try {
      await scheduleAPI.updateJobStatus(jobId, status);
      await fetchScheduledJobs(); // Refresh the list
    } catch (error) {
      console.error('Error updating job status:', error);
      alert('Failed to update job status. Please try again.');
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this scheduled job?')) {
      return;
    }
    
    try {
      await scheduleAPI.deleteScheduledJob(jobId);
      await fetchScheduledJobs(); // Refresh the list
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Failed to delete job. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Schedule</h2>
          <p className="text-gray-600">Manage appointments and assign jobs to team members</p>
        </div>
        <Dialog open={isNewJobOpen} onOpenChange={setIsNewJobOpen}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Schedule Job
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Schedule New Job</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="clientName">Client *</Label>
                  <Select
                    value={newJob.clientName}
                    onValueChange={(value) => handleSelectChange('clientName', value)}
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
                  <Label htmlFor="assignedEmployee">Assign to Employee *</Label>
                  <Select
                    value={newJob.assignedEmployee}
                    onValueChange={(value) => handleSelectChange('assignedEmployee', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockEmployees.map((employee) => (
                        <SelectItem key={employee.id} value={employee.name}>
                          {employee.name} ({employee.role})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={newJob.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">Time *</Label>
                  <Input
                    id="time"
                    name="time"
                    type="time"
                    value={newJob.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (hours) *</Label>
                  <Input
                    id="duration"
                    name="duration"
                    type="number"
                    step="0.5"
                    placeholder="2.5"
                    value={newJob.duration}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="services">Services *</Label>
                <Textarea
                  id="services"
                  name="services"
                  placeholder="Enter services separated by commas (e.g., Deep cleaning, Kitchen, Bathrooms)"
                  rows={3}
                  value={newJob.services}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setIsNewJobOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-purple-600 hover:bg-purple-700"
                  onClick={handleScheduleJob}
                  disabled={
                    !newJob.clientName ||
                    !newJob.assignedEmployee ||
                    !newJob.date ||
                    !newJob.time ||
                    !newJob.duration ||
                    !newJob.services
                  }
                >
                  Schedule Job
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CalendarIcon className="h-5 w-5" />
              <span>Calendar</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
            />
          </CardContent>
        </Card>

        {/* Schedule Lists */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Jobs */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Jobs ({todaysJobs.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {todaysJobs.length > 0 ? (
                <div className="space-y-4">
                  {todaysJobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{job.clientName}</h3>
                          <Badge className={getStatusColor(job.status)}>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(job.status)}
                              <span className="capitalize">{job.status.replace('_', ' ')}</span>
                            </div>
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{formatTime(job.time)} ({job.duration}h)</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{job.address}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <User className="w-4 h-4" />
                            <span>{job.assignedEmployee}</span>
                          </div>
                        </div>
                        <div className="mt-2">
                          <p className="text-xs text-gray-500">
                            Services: {job.services.join(', ')}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          Edit
                        </Button>
                        {job.status === 'scheduled' && (
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                            Start
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No jobs scheduled for today</p>
              )}
            </CardContent>
          </Card>

          {/* Upcoming Jobs */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Jobs ({upcomingJobs.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingJobs.length > 0 ? (
                <div className="space-y-4">
                  {upcomingJobs.slice(0, 5).map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{job.clientName}</h3>
                          <Badge variant="outline">
                            {formatDate(job.date)}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{formatTime(job.time)} ({job.duration}h)</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{job.address}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <User className="w-4 h-4" />
                            <span>{job.assignedEmployee}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No upcoming jobs scheduled</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ScheduleTab;