import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Crown,
  Lock,
  Play,
  BookOpen,
  CheckCircle2,
  Star,
  Clock,
  Users,
  TrendingUp,
  DollarSign,
  Target,
  FileText,
  Video,
  Download,
  Award
} from 'lucide-react';
import { mockUser, mockCoachingTips, mockClients, mockGoals } from '../mock';
import AddCoachingTip from './AddCoachingTip';

const CoachingTab = ({ isPremiumUser, onUpgrade }) => {
  const [activeCoachingTab, setActiveCoachingTab] = useState('overview');
  const [completedLessons, setCompletedLessons] = useState(['getting-started-1', 'pricing-1']);

  const coachingModules = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      description: 'Essential foundations for your cleaning business',
      icon: <Target className="w-6 h-6" />,
      color: 'bg-green-100 text-green-800',
      lessons: [
        {
          id: 'getting-started-1',
          title: 'Business Setup Essentials',
          duration: '15 min',
          type: 'article',
          isPremium: false,
          description: 'Learn the basic legal and practical steps to start your cleaning business'
        },
        {
          id: 'getting-started-2', 
          title: 'Insurance & Bonding Explained',
          duration: '12 min',
          type: 'video',
          isPremium: true,
          description: 'Understand what insurance you need and how to get bonded'
        },
        {
          id: 'getting-started-3',
          title: 'Essential Equipment Checklist',
          duration: '8 min', 
          type: 'template',
          isPremium: false,
          description: 'Downloadable checklist of must-have cleaning supplies and equipment'
        }
      ]
    },
    {
      id: 'pricing-estimates',
      title: 'Pricing & Estimates',
      description: 'Master the art of profitable pricing',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'bg-blue-100 text-blue-800',
      lessons: [
        {
          id: 'pricing-1',
          title: 'My Square Footage Method',
          duration: '20 min',
          type: 'article',
          isPremium: false,
          description: 'Step-by-step guide to measuring and pricing by square footage'
        },
        {
          id: 'pricing-2',
          title: 'Room-by-Room Pricing Strategy',
          duration: '18 min',
          type: 'video',
          isPremium: true,
          description: 'How I price different room types and add-on services'
        },
        {
          id: 'pricing-3',
          title: 'Estimate Templates & Scripts',
          duration: '10 min',
          type: 'template',
          isPremium: true,
          description: 'Professional estimate templates and client conversation scripts'
        },
        {
          id: 'pricing-4',
          title: 'Handling Price Objections',
          duration: '25 min',
          type: 'video',
          isPremium: true,
          description: 'Real scenarios and responses to common pricing pushback'
        }
      ]
    },
    {
      id: 'client-management',
      title: 'Client Management',
      description: 'Build lasting relationships that drive repeat business',
      icon: <Users className="w-6 h-6" />,
      color: 'bg-purple-100 text-purple-800',
      lessons: [
        {
          id: 'clients-1',
          title: 'First Impression Checklist',
          duration: '12 min',
          type: 'article',
          isPremium: false,
          description: 'How to wow clients from the very first interaction'
        },
        {
          id: 'clients-2',
          title: 'Client Communication Templates',
          duration: '15 min',
          type: 'template',
          isPremium: true,
          description: 'Email templates for scheduling, follow-ups, and service updates'
        },
        {
          id: 'clients-3',
          title: 'Upselling Additional Services',
          duration: '22 min',
          type: 'video',
          isPremium: true,
          description: 'Natural ways to increase revenue per client'
        }
      ]
    },
    {
      id: 'growth-scaling',
      title: 'Growth & Scaling',
      description: 'Take your business to the next level',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'bg-orange-100 text-orange-800',
      lessons: [
        {
          id: 'growth-1',
          title: 'When to Hire Your First Employee',
          duration: '18 min',
          type: 'article',
          isPremium: true,
          description: 'Financial indicators and operational signs you\'re ready to scale'
        },
        {
          id: 'growth-2',
          title: 'Employee Training System',
          duration: '30 min',
          type: 'video',
          isPremium: true,
          description: 'My complete system for training reliable cleaning staff'
        },
        {
          id: 'growth-3',
          title: 'Route Optimization Strategies',
          duration: '16 min',
          type: 'article',
          isPremium: true,
          description: 'Maximize efficiency and profit with smart scheduling'
        }
      ]
    }
  ];

  const getModuleProgress = (module) => {
    const completed = module.lessons.filter(lesson => 
      completedLessons.includes(lesson.id)
    ).length;
    return (completed / module.lessons.length) * 100;
  };

  const getTotalProgress = () => {
    const totalLessons = coachingModules.reduce((sum, module) => sum + module.lessons.length, 0);
    const completedCount = completedLessons.length;
    return (completedCount / totalLessons) * 100;
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'template': return <Download className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'video': return 'bg-red-100 text-red-800';
      case 'template': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const markComplete = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Business Coaching</h2>
          <p className="text-gray-600">Learn proven strategies from real cleaning business experience</p>
        </div>
        {!isPremiumUser && (
          <Button onClick={onUpgrade} className="bg-purple-600 hover:bg-purple-700">
            <Crown className="mr-2 h-4 w-4" />
            Upgrade for Full Access
          </Button>
        )}
      </div>

      <Tabs value={activeCoachingTab} onValueChange={setActiveCoachingTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Learning Path</TabsTrigger>
          <TabsTrigger value="modules">All Modules</TabsTrigger>
          <TabsTrigger value="my-tips">My Tips & Tools</TabsTrigger>
          <TabsTrigger value="community">Community Tips</TabsTrigger>
        </TabsList>

        {/* Learning Path Overview */}
        <TabsContent value="overview" className="space-y-6">
          {/* Progress Overview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-purple-600" />
                    <span>Your Learning Journey</span>
                  </CardTitle>
                  <p className="text-gray-600">Track your progress through the complete business coaching program</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">{Math.round(getTotalProgress())}%</div>
                  <p className="text-sm text-gray-500">Complete</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={getTotalProgress()} className="w-full mb-4" />
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">{completedLessons.length}</div>
                  <p className="text-sm text-gray-600">Lessons Completed</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">{coachingModules.length}</div>
                  <p className="text-sm text-gray-600">Modules Available</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="text-lg font-bold text-purple-600">
                    {Math.round((completedLessons.length / coachingModules.reduce((sum, m) => sum + m.lessons.length, 0)) * 60)} min
                  </div>
                  <p className="text-sm text-gray-600">Time Invested</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg">
                  <div className="text-lg font-bold text-orange-600">
                    {coachingModules.filter(m => getModuleProgress(m) > 0).length}
                  </div>
                  <p className="text-sm text-gray-600">Modules Started</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommended Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Recommended Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {coachingModules.map((module) => {
                  const progress = getModuleProgress(module);
                  const nextLesson = module.lessons.find(lesson => !completedLessons.includes(lesson.id));
                  
                  if (progress === 100 || !nextLesson) return null;
                  
                  return (
                    <div key={module.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${module.color}`}>
                          {module.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{nextLesson.title}</h3>
                          <p className="text-sm text-gray-600">{module.title} • {nextLesson.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={getTypeColor(nextLesson.type)}>
                          <div className="flex items-center space-x-1">
                            {getTypeIcon(nextLesson.type)}
                            <span className="capitalize">{nextLesson.type}</span>
                          </div>
                        </Badge>
                        {nextLesson.isPremium && !isPremiumUser ? (
                          <Button size="sm" onClick={onUpgrade} className="bg-purple-600 hover:bg-purple-700">
                            <Lock className="mr-1 h-3 w-3" />
                            Upgrade
                          </Button>
                        ) : (
                          <Button size="sm" onClick={() => markComplete(nextLesson.id)}>
                            <Play className="mr-1 h-3 w-3" />
                            Start
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                }).filter(Boolean)}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* All Modules */}
        <TabsContent value="modules" className="space-y-6">
          {coachingModules.map((module) => {
            const progress = getModuleProgress(module);
            return (
              <Card key={module.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${module.color}`}>
                        {module.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl">{module.title}</CardTitle>
                        <p className="text-gray-600">{module.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-purple-600">{Math.round(progress)}%</div>
                      <Progress value={progress} className="w-20" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {module.lessons.map((lesson) => {
                      const isCompleted = completedLessons.includes(lesson.id);
                      const isLocked = lesson.isPremium && !isPremiumUser;
                      
                      return (
                        <div key={lesson.id} className={`flex items-center justify-between p-4 border rounded-lg ${isCompleted ? 'bg-green-50 border-green-200' : 'border-gray-200'}`}>
                          <div className="flex items-center space-x-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isCompleted ? 'bg-green-600' : isLocked ? 'bg-gray-300' : 'bg-purple-100'}`}>
                              {isCompleted ? (
                                <CheckCircle2 className="w-4 h-4 text-white" />
                              ) : isLocked ? (
                                <Lock className="w-4 h-4 text-gray-600" />
                              ) : (
                                getTypeIcon(lesson.type)
                              )}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{lesson.title}</h4>
                              <p className="text-sm text-gray-600">{lesson.description}</p>
                              <div className="flex items-center space-x-4 mt-1">
                                <Badge className={getTypeColor(lesson.type)}>
                                  <div className="flex items-center space-x-1">
                                    {getTypeIcon(lesson.type)}
                                    <span className="capitalize">{lesson.type}</span>
                                  </div>
                                </Badge>
                                <span className="text-xs text-gray-500">{lesson.duration}</span>
                                {lesson.isPremium && (
                                  <Badge className="bg-yellow-100 text-yellow-800">
                                    <Crown className="w-3 h-3 mr-1" />
                                    Premium
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          <div>
                            {isCompleted ? (
                              <Button size="sm" variant="outline" disabled>
                                <CheckCircle2 className="mr-1 h-3 w-3" />
                                Complete
                              </Button>
                            ) : isLocked ? (
                              <Button size="sm" onClick={onUpgrade} className="bg-purple-600 hover:bg-purple-700">
                                <Lock className="mr-1 h-3 w-3" />
                                Upgrade
                              </Button>
                            ) : (
                              <Button size="sm" onClick={() => markComplete(lesson.id)}>
                                <Play className="mr-1 h-3 w-3" />
                                Start
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        {/* My Tips & Tools */}
        <TabsContent value="my-tips" className="space-y-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <span>Personal Tools & Resources</span>
                </CardTitle>
                <p className="text-gray-600">Your personalized collection of business tools and templates</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Pricing Calculator</h3>
                    <p className="text-sm text-gray-600 mb-3">Calculate estimates using your preferred pricing method</p>
                    <Button size="sm" className="w-full">
                      <Target className="mr-2 h-4 w-4" />
                      Open Calculator
                    </Button>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Client Templates</h3>
                    <p className="text-sm text-gray-600 mb-3">Email templates and communication scripts</p>
                    <Button size="sm" className="w-full" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Download Templates
                    </Button>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Business Checklist</h3>
                    <p className="text-sm text-gray-600 mb-3">Track your business setup progress</p>
                    <Button size="sm" className="w-full" variant="outline">
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      View Checklist
                    </Button>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Quick Notes</h3>
                    <p className="text-sm text-gray-600 mb-3">Save your personal tips and reminders</p>
                    <Button size="sm" className="w-full" variant="outline">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Open Notes
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-600" />
                  <span>My Saved Tips</span>
                </CardTitle>
                <p className="text-gray-600">Tips you've bookmarked from the community and coaching modules</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No saved tips yet</p>
                  <p className="text-sm">Start exploring modules and community tips to build your collection</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Community Tips */}
        <TabsContent value="community" className="space-y-6">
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
      </Tabs>
    </div>
  );
};

export default CoachingTab;