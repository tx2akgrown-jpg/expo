import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  DollarSign, 
  Users, 
  Calendar, 
  TrendingUp, 
  Clock, 
  Star, 
  Crown,
  Target,
  BookOpen,
  Lock
} from 'lucide-react';
import { mockUser, mockCoachingTips, mockClients, mockGoals } from '../mock';
import EstimatesTab from './EstimatesTab';
import InvoicesTab from './InvoicesTab';
import ScheduleTab from './ScheduleTab';
import EmployeesTab from './EmployeesTab';
import TipsTab from './TipsTab';
import CoachingTab from './CoachingTab';

const Dashboard = ({ onUpgrade, onSignOut }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const user = mockUser;
  const isTrialUser = user.subscription === 'free_trial';
  const isPremiumUser = user.subscription === 'pro' || user.subscription === 'enterprise';
  
  const trialDaysLeft = Math.ceil((user.trialEndsAt - new Date()) / (1000 * 60 * 60 * 24));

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-violet-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CH</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Cleaning Hustle Coach</h1>
                <p className="text-sm text-gray-500">Welcome back, {user.name}!</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {isTrialUser && (
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="text-sm text-orange-600">
                    {trialDaysLeft} days left in trial
                  </span>
                  <Button onClick={onUpgrade} size="sm" className="bg-purple-600 hover:bg-purple-700">
                    Upgrade Now
                  </Button>
                </div>
              )}
              <Button onClick={onSignOut} variant="outline">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="coaching">Coaching</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="estimates">Estimates</TabsTrigger>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="employees">Team</TabsTrigger>
            <TabsTrigger value="tips">My Tips</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(user.businessRevenue)}</div>
                  <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{user.clientsCount}</div>
                  <p className="text-xs text-muted-foreground">+2 new this month</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Jobs Completed</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{user.completedJobs}</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg. Job Value</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(user.businessRevenue / user.completedJobs)}</div>
                  <p className="text-xs text-muted-foreground">+5.2% increase</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Cleanings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockClients.slice(0, 3).map((client) => (
                      <div key={client.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{client.name}</p>
                          <p className="text-sm text-gray-500">{client.address}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatCurrency(client.rate)}</p>
                          <p className="text-sm text-gray-500">{formatDate(client.nextClean)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button className="w-full justify-start" variant="outline">
                      <Users className="mr-2 h-4 w-4" />
                      Add New Client
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Calendar className="mr-2 h-4 w-4" />
                      Schedule Cleaning
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <DollarSign className="mr-2 h-4 w-4" />
                      Record Payment
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Target className="mr-2 h-4 w-4" />
                      Set New Goal
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Coaching Tab */}
          <TabsContent value="coaching" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Coaching Content</h2>
                <p className="text-gray-600">Learn proven strategies to grow your cleaning business</p>
              </div>
              {!isPremiumUser && (
                <Button onClick={onUpgrade} className="bg-purple-600 hover:bg-purple-700">
                  <Crown className="mr-2 h-4 w-4" />
                  Upgrade for Full Access
                </Button>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {mockCoachingTips.map((tip) => (
                <Card key={tip.id} className={`${tip.isPremium && !isPremiumUser ? 'opacity-75' : ''}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{tip.category}</Badge>
                      {tip.isPremium && (
                        <div className="flex items-center space-x-1">
                          {!isPremiumUser && <Lock className="h-3 w-3 text-gray-400" />}
                          <Crown className="h-3 w-3 text-yellow-500" />
                        </div>
                      )}
                    </div>
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{tip.content}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{tip.duration}</span>
                      <Button 
                        size="sm" 
                        disabled={tip.isPremium && !isPremiumUser}
                        className={tip.isPremium && !isPremiumUser ? 'cursor-not-allowed' : ''}
                      >
                        {tip.isPremium && !isPremiumUser ? 'Upgrade to Read' : 'Read Article'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Clients Tab */}
          <TabsContent value="clients" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Client Management</h2>
                <p className="text-gray-600">Manage your clients and track their cleaning schedules</p>
              </div>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Users className="mr-2 h-4 w-4" />
                Add New Client
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>All Clients</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockClients.map((client) => (
                    <div key={client.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{client.name}</h3>
                        <p className="text-gray-600">{client.address}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <Badge variant="outline">{client.frequency}</Badge>
                          <span className="text-sm text-gray-500">Rate: {formatCurrency(client.rate)}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">Next: {formatDate(client.nextClean)}</p>
                        <div className="flex space-x-2 mt-2">
                          <Button size="sm" variant="outline">Edit</Button>
                          <Button size="sm">Schedule</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Estimates Tab */}
          <TabsContent value="estimates">
            <EstimatesTab />
          </TabsContent>

          {/* Invoices Tab */}
          <TabsContent value="invoices">
            <InvoicesTab />
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule">
            <ScheduleTab />
          </TabsContent>

          {/* Employees Tab */}
          <TabsContent value="employees">
            <EmployeesTab />
          </TabsContent>

          {/* Tips Tab */}
          <TabsContent value="tips">
            <TipsTab />
          </TabsContent>

          {/* Goals Tab */}
          <TabsContent value="goals" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Business Goals</h2>
                <p className="text-gray-600">Track your progress towards business objectives</p>
              </div>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Target className="mr-2 h-4 w-4" />
                Set New Goal
              </Button>
            </div>

            <div className="grid gap-6">
              {mockGoals.map((goal) => {
                const progress = (goal.current / goal.target) * 100;
                return (
                  <Card key={goal.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{goal.title}</CardTitle>
                          <Badge variant="secondary">{goal.category}</Badge>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Due: {formatDate(goal.deadline)}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span>Progress</span>
                          <span>{goal.current} / {goal.target}</span>
                        </div>
                        <Progress value={progress} className="w-full" />
                        <p className="text-sm text-gray-600">
                          {Math.round(progress)}% complete • {goal.target - goal.current} remaining
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;