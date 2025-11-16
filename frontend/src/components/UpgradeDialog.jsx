import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Check, Crown } from 'lucide-react';
import { mockPricingPlans } from '../mock';

const UpgradeDialog = ({ isOpen, onClose }) => {
  const handleSelectPlan = (planId) => {
    // In a real app, this would redirect to payment processing
    alert(`You selected the ${planId} plan. In production, this would redirect to payment processing.`);
    onClose();
  };

  // Show only paid plans (exclude free)
  const paidPlans = mockPricingPlans.filter(plan => plan.id !== 'free');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <Crown className="h-6 w-6 text-purple-600" />
            <DialogTitle className="text-2xl">Upgrade Your Plan</DialogTitle>
          </div>
          <p className="text-gray-600 mt-2">
            Choose the plan that fits your business needs. All plans include coaching content and essential features.
          </p>
        </DialogHeader>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {paidPlans.map((plan) => (
            <Card 
              key={plan.id} 
              className={`relative ${plan.popular ? 'border-purple-500 border-2' : 'border-gray-200'}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-purple-600 text-white">Most Popular</Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-3xl font-bold">${plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-6">
                  <div className="text-sm space-y-2">
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span>
                        {plan.clientLimit === 'unlimited' ? 'Unlimited' : `Up to ${plan.clientLimit}`} clients
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span>
                        {plan.estimateLimit === 'unlimited' ? 'Unlimited' : `Up to ${plan.estimateLimit}`} estimates
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span>
                        {plan.invoiceLimit === 'unlimited' ? 'Unlimited' : `Up to ${plan.invoiceLimit}`} invoices
                      </span>
                    </div>
                    {plan.coachingAccess === 'full' && (
                      <div className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-purple-600" />
                        <span className="font-semibold text-purple-600">Full Coaching Access</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t">
                    <p className="text-xs font-semibold text-gray-700 mb-2">Key Features:</p>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {plan.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="mr-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Button 
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-purple-600 hover:bg-purple-700' 
                      : 'bg-gray-800 hover:bg-gray-900'
                  }`}
                >
                  Select {plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">All Plans Include:</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-green-600" />
              <span>14-day money-back guarantee</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-green-600" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-green-600" />
              <span>Email support</span>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Button variant="outline" onClick={onClose}>
            Maybe Later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UpgradeDialog;
