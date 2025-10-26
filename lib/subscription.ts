export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'monthly' | 'yearly';
  features: string[];
  maxDishes: number;
  maxTables: number;
  arModels: boolean;
  analytics: boolean;
  priority: 'basic' | 'premium' | 'enterprise';
}

export interface UserSubscription {
  id: string;
  userId: string;
  planId: string;
  status: 'active' | 'cancelled' | 'expired' | 'trial';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  trialEnd?: Date;
  cancelAtPeriodEnd: boolean;
}

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    interval: 'monthly',
    features: [
      'Up to 20 menu items',
      'Basic AR previews',
      'Order management',
      'Email support',
      'Mobile app access'
    ],
    maxDishes: 20,
    maxTables: 10,
    arModels: true,
    analytics: false,
    priority: 'basic'
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 79,
    interval: 'monthly',
    features: [
      'Up to 100 menu items',
      'Advanced 3D AR models',
      'Advanced analytics',
      'Table management',
      'Priority support',
      'Custom branding',
      'Multi-location support'
    ],
    maxDishes: 100,
    maxTables: 50,
    arModels: true,
    analytics: true,
    priority: 'premium'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    interval: 'monthly',
    features: [
      'Unlimited menu items',
      'Premium 3D AR models',
      'Advanced analytics & reports',
      'Unlimited tables',
      '24/7 phone support',
      'White-label solution',
      'API access',
      'Custom integrations'
    ],
    maxDishes: -1, // unlimited
    maxTables: -1, // unlimited
    arModels: true,
    analytics: true,
    priority: 'enterprise'
  }
];

// Mock user subscriptions
export const mockUserSubscriptions: UserSubscription[] = [
  {
    id: '1',
    userId: '1',
    planId: 'professional',
    status: 'active',
    currentPeriodStart: new Date('2025-01-01'),
    currentPeriodEnd: new Date('2025-02-01'),
    cancelAtPeriodEnd: false
  }
];

export function getUserSubscription(userId: string): UserSubscription | null {
  return mockUserSubscriptions.find(sub => sub.userId === userId) || null;
}

export function getSubscriptionPlan(planId: string): SubscriptionPlan | null {
  return subscriptionPlans.find(plan => plan.id === planId) || null;
}

export function isFeatureAvailable(userId: string, feature: keyof SubscriptionPlan): boolean {
  const subscription = getUserSubscription(userId);
  if (!subscription || subscription.status !== 'active') return false;
  
  const plan = getSubscriptionPlan(subscription.planId);
  return plan ? plan[feature] as boolean : false;
}

export function canAddMoreDishes(userId: string, currentCount: number): boolean {
  const subscription = getUserSubscription(userId);
  if (!subscription || subscription.status !== 'active') return false;
  
  const plan = getSubscriptionPlan(subscription.planId);
  if (!plan) return false;
  
  return plan.maxDishes === -1 || currentCount < plan.maxDishes;
}