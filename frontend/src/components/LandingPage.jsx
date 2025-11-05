import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, Star, Users, TrendingUp, Clock, Shield } from 'lucide-react';
import { mockPricingPlans } from '../mock';

const LandingPage = ({ onGetStarted, onSignIn }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-violet-700 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white transform rotate-45 rounded-sm"></div>
            </div>
            <span className="text-xl font-bold text-gray-900">Cleaning Hustle Coach</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button onClick={onSignIn} variant="outline" className="border-gray-300">
              Sign In
            </Button>
            <Button onClick={onGetStarted} className="bg-purple-600 hover:bg-purple-700">
              Get Started Free
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Your Cleaning Business into a
            <span className="text-purple-600"> Thriving Empire</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Get expert coaching, proven strategies, and the tools you need to scale your cleaning business from startup to success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              onClick={onGetStarted} 
              size="lg" 
              className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-4"
            >
              Start Your Free Trial
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-gray-300 text-lg px-8 py-4"
            >
              Watch Demo
            </Button>
          </div>
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything You Need to Build Your Cleaning Empire
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From pricing strategies to client management, we've got you covered with proven systems that work.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Business Growth Strategies</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Learn proven methods to increase revenue, acquire clients, and scale your operations efficiently.
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-emerald-600" />
              </div>
              <CardTitle className="text-xl">Client Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Track clients, schedule cleanings, manage billing, and build lasting relationships that drive repeat business.
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-200 hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-xl">Operational Excellence</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Optimize routes, manage inventory, track time, and streamline processes to maximize profitability.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto px-4 py-16 bg-white rounded-2xl mx-4 mb-16 shadow-sm">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Choose Your Growth Plan
          </h2>
          <p className="text-lg text-gray-600">
            Start free and upgrade as your business grows
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {mockPricingPlans.map((plan) => (
            <Card key={plan.id} className={`relative ${plan.popular ? 'border-purple-500 shadow-lg scale-105' : 'border-gray-200'} ${plan.id === 'free' ? 'lg:col-span-1' : ''}`}>
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="text-3xl font-bold text-gray-900">
                  ${plan.price}
                  <span className="text-sm font-normal text-gray-500">/{plan.period}</span>
                </div>
                <p className="text-gray-600 text-sm">{plan.description}</p>
                <div className="mt-2">
                  <Badge variant="outline" className="text-xs">
                    {plan.clientLimit === 'unlimited' ? 'Unlimited clients' : `Up to ${plan.clientLimit} clients`}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Button 
                  onClick={onGetStarted}
                  className={`w-full mb-4 text-sm ${plan.popular ? 'bg-purple-600 hover:bg-purple-700' : 'bg-gray-900 hover:bg-gray-800'}`}
                >
                  {plan.price === 0 ? 'Start Free' : 'Start Free Trial'}
                </Button>
                <ul className="space-y-2">
                  {plan.features.slice(0, 4).map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-700">{feature}</span>
                    </li>
                  ))}
                  {plan.features.length > 4 && (
                    <li className="text-xs text-gray-500 italic">
                      +{plan.features.length - 4} more features
                    </li>
                  )}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Trusted by Cleaning Entrepreneurs
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Within 3 months of using Cleaning Hustle Coach, I doubled my client base and increased my revenue by 180%. The strategies actually work!"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <span className="text-emerald-600 font-semibold">MR</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Maria Rodriguez</p>
                  <p className="text-sm text-gray-500">Spotless Solutions</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "The client management tools and pricing strategies helped me professionalize my business. Now I'm booked solid and charging what I'm worth."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold">DT</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">David Thompson</p>
                  <p className="text-sm text-gray-500">Elite Cleaning Co.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-purple-600 to-violet-700 text-white">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Transform Your Cleaning Business?
            </h2>
            <p className="text-xl mb-8 text-purple-100">
              Join thousands of successful cleaning entrepreneurs who trust our proven system.
            </p>
            <Button 
              onClick={onGetStarted}
              size="lg" 
              className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-4"
            >
              Start Your 14-Day Free Trial
            </Button>
            <p className="text-sm text-purple-100 mt-4">
              No commitment required • Full access to all features
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-gray-200">
        <div className="text-center text-gray-500">
          <p>&copy; 2024 Cleaning Hustle Coach. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;