import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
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
  const [selectedTip, setSelectedTip] = useState(null);
  const [isTipDialogOpen, setIsTipDialogOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [isLessonDialogOpen, setIsLessonDialogOpen] = useState(false);

  // Map lesson IDs to article IDs from Community Tips
  const lessonToArticleMap = {
    'getting-started-2': 9,  // Getting Your Business Started (DBA, Insurance, Bonding)
    'getting-started-3': 12, // Essential Equipment Checklist
    'clients-1': 11,         // First Impression Checklist
    'growth-1': 10,          // When to Hire Your First Employee
    'operations-1': 8,       // Room-by-Room Cleaning Strategy
    'pricing-1': 'custom-sqft', // My Square Footage Method (from My Tips & Tools)
  };

  const getArticleContent = (lessonId) => {
    const articleId = lessonToArticleMap[lessonId];
    
    if (articleId === 'custom-sqft') {
      // Return the Square Footage Pricing Formula from My Tips & Tools
      return {
        title: 'My Square Footage Pricing Formula',
        category: 'Pricing',
        content: `For standard cleaning, I charge anywhere between $0.07-$0.12 per sq ft depending on what information I obtain from the client. The rate varies based on house condition, age, and how well it has been maintained.

But you should have different price per sq ft for different service types:
• Move in/move outs - Higher rate due to extra work
• Deep cleanings - Higher rate for intensive cleaning
• New construction - Different pricing structure for post-construction cleanup

Do not forget to give your recurring clients discounts! I always do:
• 5% discount for monthly clients
• 10% discount for bi-weekly clients
• 15% discount for weekly clients

One-time cleans or clients that just call when they need you - I do not give a discount to. You can choose what works for you but this seems to work for me.

Using Tax Appraisal Websites for Remote Estimates:

When you cannot physically visit a property before giving a price, county tax appraisal websites are your best friend.

What you can find:
• Exact square footage
• Year built
• Number of bedrooms and bathrooms
• Property type (single family, condo, etc.)
• Lot size and structure details

How to use it:
1. Get the property address from the client
2. Search your county appraisal district website
3. Enter the address
4. Review the property details
5. Use square footage and age to calculate your estimate

This method gives consistent pricing and takes the guesswork out of remote estimates. Every county has this public information available online.`,
        duration: '8 min read'
      };
    }
    
    if (articleId) {
      return mockCoachingTips.find(tip => tip.id === articleId);
    }
    
    return null;
  };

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
          title: 'Getting Your Business Started',
          duration: '15 min read',
          type: 'article',
          isPremium: true,
          description: 'Essential legal steps including DBA registration, insurance requirements, and bonding. Everything you need to operate legally and professionally.'
        },
        {
          id: 'getting-started-3',
          title: 'Essential Equipment Checklist',
          duration: '10 min read', 
          type: 'article',
          isPremium: false,
          description: 'Complete supply list including vacuum, mop, cleaning solutions, microfiber cloths, PPE, and all tools needed to start your cleaning business right.'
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
          duration: '12 min read',
          type: 'article',
          isPremium: false,
          description: 'Complete onboarding process including welcome emails, kickoff meetings, contracts, communication channels, and regular check-ins for new clients.'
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
          duration: '10 min read',
          type: 'article',
          isPremium: true,
          description: 'Know the right time to hire: when your schedule is full, income is consistent, and you can train properly without sacrificing service quality.'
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
    },
    {
      id: 'cleaning-operations',
      title: 'Cleaning Operations',
      description: 'Efficient cleaning techniques and workflows',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'bg-teal-100 text-teal-800',
      lessons: [
        {
          id: 'operations-1',
          title: 'Room-by-Room Cleaning Strategy',
          duration: '12 min read',
          type: 'article',
          isPremium: true,
          description: 'Learn the most efficient way to clean each room, whether working solo or with a team. Includes the wet/dry room approach and top-to-bottom cleaning method.'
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
                              <Button size="sm" onClick={() => {
                                setSelectedLesson(lesson);
                                setIsLessonDialogOpen(true);
                              }}>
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
        <TabsContent value="my-tips">
          <AddCoachingTip user={mockUser} onUpgrade={onUpgrade} />
        </TabsContent>

        {/* Community Tips */}
        <TabsContent value="community" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {mockCoachingTips.slice(0, mockUser.subscription === 'platinum' ? mockCoachingTips.length : 2).map((tip) => (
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
                  <p className="text-gray-600 mb-4">{tip.preview || tip.content}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{tip.duration}</span>
                    <Button 
                      size="sm"
                      onClick={() => {
                        if (tip.isPremium && !isPremiumUser) {
                          onUpgrade();
                          return;
                        }
                        setSelectedTip(tip);
                        setIsTipDialogOpen(true);
                      }}
                      className={tip.isPremium && !isPremiumUser ? '' : ''}
                    >
                      {tip.isPremium && !isPremiumUser ? 'Upgrade for Full Access' : 'Read Article'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Upgrade Prompt for Community Tips */}
          {mockUser.subscription !== 'platinum' && mockCoachingTips.length > 2 && (
            <Card className="border-2 border-dashed border-purple-300 bg-purple-50">
              <CardContent className="text-center py-8">
                <Crown className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Unlock {mockCoachingTips.length - 2} More Community Tips
                </h3>
                <p className="text-gray-600 mb-4">
                  Upgrade to Platinum for full access to all coaching content and community tips
                </p>
                <Button className="bg-purple-600 hover:bg-purple-700" onClick={onUpgrade}>
                  Upgrade to Platinum
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Tip Detail Dialog */}
          {selectedTip && (
            <Dialog open={isTipDialogOpen} onOpenChange={setIsTipDialogOpen}>
              <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{selectedTip.category}</Badge>
                    <span className="text-sm text-gray-500">{selectedTip.duration}</span>
                  </div>
                  <DialogTitle className="text-2xl">{selectedTip.title}</DialogTitle>
                </DialogHeader>
                <div className="mt-4">
                  <div className="prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
                      {selectedTip.content}
                    </pre>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}

          {/* Lesson Detail Dialog */}
          {selectedLesson && (() => {
            const articleContent = getArticleContent(selectedLesson.id);
            return (
              <Dialog open={isLessonDialogOpen} onOpenChange={setIsLessonDialogOpen}>
                <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={getTypeColor(selectedLesson.type)}>
                        {selectedLesson.type}
                      </Badge>
                      <span className="text-sm text-gray-500">{selectedLesson.duration}</span>
                    </div>
                    <DialogTitle className="text-2xl">{selectedLesson.title}</DialogTitle>
                  </DialogHeader>
                  <div className="mt-4">
                    <p className="text-gray-600 mb-4">{selectedLesson.description}</p>
                    {articleContent ? (
                      <div className="prose prose-sm max-w-none">
                        <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
                          {articleContent.content}
                        </pre>
                      </div>
                    ) : (
                      <div className="prose prose-sm max-w-none">
                        <p className="text-gray-700 leading-relaxed">
                          This lesson content is coming soon. Check back later for the complete guide.
                        </p>
                      </div>
                    )}
                    <div className="mt-6 flex justify-end space-x-3">
                      <Button variant="outline" onClick={() => setIsLessonDialogOpen(false)}>
                        Close
                      </Button>
                      <Button className="bg-purple-600 hover:bg-purple-700" onClick={() => {
                        markComplete(selectedLesson.id);
                        setIsLessonDialogOpen(false);
                      }}>
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Mark as Complete
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            );
          })()}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CoachingTab;