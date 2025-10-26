"use client";

import { SubscriptionPlan } from '@/lib/subscription';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PricingCardProps {
  plan: SubscriptionPlan;
  currentPlan?: string;
  onSelectPlan: (planId: string) => void;
  className?: string;
}

export function PricingCard({ plan, currentPlan, onSelectPlan, className }: PricingCardProps) {
  const isCurrentPlan = currentPlan === plan.id;
  const isPopular = plan.id === 'professional';

  return (
    <Card className={cn(
      'relative transition-all duration-200 hover:shadow-lg',
      isPopular && 'border-teal-500 shadow-lg scale-105',
      isCurrentPlan && 'ring-2 ring-teal-500',
      className
    )}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-gradient-to-r from-teal-600 to-orange-500 text-white px-3 py-1">
            <Star className="w-3 h-3 mr-1" />
            Most Popular
          </Badge>
        </div>
      )}
      
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
        <CardDescription className="text-gray-600">
          Perfect for {plan.priority === 'basic' ? 'small restaurants' : 
                     plan.priority === 'premium' ? 'growing businesses' : 
                     'large enterprises'}
        </CardDescription>
        <div className="mt-4">
          <div className="flex items-baseline justify-center">
            <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
            <span className="text-gray-600 ml-1">/{plan.interval}</span>
          </div>
          {plan.interval === 'yearly' && (
            <p className="text-sm text-green-600 mt-1">Save 20% annually</p>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-teal-600" />
              </div>
              <span className="text-gray-700 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <span className="font-medium">Menu Items:</span>
              <p>{plan.maxDishes === -1 ? 'Unlimited' : plan.maxDishes}</p>
            </div>
            <div>
              <span className="font-medium">Tables:</span>
              <p>{plan.maxTables === -1 ? 'Unlimited' : plan.maxTables}</p>
            </div>
          </div>
        </div>

        <Button
          onClick={() => onSelectPlan(plan.id)}
          className={cn(
            'w-full mt-6',
            isCurrentPlan 
              ? 'bg-gray-100 text-gray-600 cursor-not-allowed' 
              : isPopular 
                ? 'bg-gradient-to-r from-teal-600 to-orange-500 hover:from-teal-700 hover:to-orange-600' 
                : ''
          )}
          disabled={isCurrentPlan}
        >
          {isCurrentPlan ? 'Current Plan' : `Choose ${plan.name}`}
        </Button>
      </CardContent>
    </Card>
  );
}