"use client";

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { PricingCard } from '@/components/subscription/pricing-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CreditCard, Calendar, CircleAlert as AlertCircle, CircleCheck as CheckCircle, Settings, Download, Star } from 'lucide-react';
import { subscriptionPlans, getUserSubscription, getSubscriptionPlan } from '@/lib/subscription';

export default function SubscriptionPage() {
  const [currentSubscription, setCurrentSubscription] = useState<any>(null);
  const [currentPlan, setCurrentPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock user ID - in real app, get from auth context
    const userId = '1';
    const subscription = getUserSubscription(userId);
    const plan = subscription ? getSubscriptionPlan(subscription.planId) : null;
    
    setCurrentSubscription(subscription);
    setCurrentPlan(plan);
    setLoading(false);
  }, []);

  const handleSelectPlan = (planId: string) => {
    // In real app, this would redirect to payment flow
    console.log('Selected plan:', planId);
    alert(`Redirecting to payment for ${planId} plan...`);
  };

  const handleCancelSubscription = () => {
    // In real app, this would call API to cancel subscription
    alert('Subscription cancellation requested. You will retain access until the end of your billing period.');
  };

  const handleDownloadInvoice = () => {
    // In real app, this would download the invoice
    alert('Invoice download started...');
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 space-y-6">
          <div className="h-8 bg-gray-200 rounded animate-pulse w-48" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 bg-gray-200 rounded-xl animate-pulse" />
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const usagePercentage = currentPlan ? 
    (currentPlan.maxDishes === -1 ? 0 : (15 / currentPlan.maxDishes) * 100) : 0;

  return (
    <DashboardLayout>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Subscription & Billing</h1>
          <p className="text-gray-600">Manage your subscription plan and billing information</p>
        </div>

        {/* Current Subscription Status */}
        {currentSubscription && currentPlan && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Current Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-lg">{currentPlan.name}</span>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <p className="text-2xl font-bold text-teal-600">
                    ${currentPlan.price}/{currentPlan.interval}
                  </p>
                  <p className="text-sm text-gray-600">
                    Next billing: {new Date(currentSubscription.currentPeriodEnd).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-teal-600" />
                  Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Menu Items</span>
                      <span>15 / {currentPlan.maxDishes === -1 ? '∞' : currentPlan.maxDishes}</span>
                    </div>
                    <Progress value={usagePercentage} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Tables</span>
                      <span>8 / {currentPlan.maxTables === -1 ? '∞' : currentPlan.maxTables}</span>
                    </div>
                    <Progress value={32} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-orange-500" />
                  Billing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Payment Method</span>
                    <span className="text-sm font-medium">•••• 4242</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Last Payment</span>
                    <span className="text-sm font-medium">$79.00</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleDownloadInvoice} className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Download Invoice
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Upgrade Notice */}
        {currentPlan && currentPlan.id === 'starter' && (
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5" />
                <div>
                  <h3 className="font-medium text-orange-900">Unlock Advanced Features</h3>
                  <p className="text-sm text-orange-700 mt-1">
                    Upgrade to Professional to get advanced analytics, unlimited AR models, and priority support.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pricing Plans */}
        <div>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Plan</h2>
            <p className="text-gray-600">Select the perfect plan for your restaurant's needs</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {subscriptionPlans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                currentPlan={currentPlan?.id}
                onSelectPlan={handleSelectPlan}
              />
            ))}
          </div>
        </div>

        {/* Billing History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-600" />
              Billing History
            </CardTitle>
            <CardDescription>Your recent payments and invoices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { date: '2025-01-01', amount: 79.00, status: 'paid', invoice: 'INV-2025-001' },
                { date: '2024-12-01', amount: 79.00, status: 'paid', invoice: 'INV-2024-012' },
                { date: '2024-11-01', amount: 79.00, status: 'paid', invoice: 'INV-2024-011' },
              ].map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{payment.invoice}</p>
                      <p className="text-sm text-gray-600">{new Date(payment.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${payment.amount.toFixed(2)}</p>
                      <Badge className="bg-green-100 text-green-800 text-xs">
                        {payment.status}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm" onClick={handleDownloadInvoice}>
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cancel Subscription */}
        {currentSubscription && (
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions for your subscription</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Cancel Subscription</h3>
                  <p className="text-sm text-gray-600">
                    You'll retain access until {new Date(currentSubscription.currentPeriodEnd).toLocaleDateString()}
                  </p>
                </div>
                <Button variant="destructive" onClick={handleCancelSubscription}>
                  Cancel Subscription
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}