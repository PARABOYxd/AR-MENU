"use client";

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { StatsCard } from '@/components/dashboard/stats-card';
import { Dish3DModel } from '@/components/3d/dish-3d-model';
import { 
  ShoppingBag, 
  DollarSign, 
  Users, 
  TrendingUp,
  Clock,
  Star 
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dish } from '@/lib/dishes';
import { Order } from '@/lib/orders';

export default function DashboardPage() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dishesRes, ordersRes] = await Promise.all([
          fetch('/api/dishes'),
          fetch('/api/orders')
        ]);

        if (dishesRes.ok && ordersRes.ok) {
          const dishesData = await dishesRes.json();
          const ordersData = await ordersRes.json();
          setDishes(dishesData.dishes);
          setOrders(ordersData.orders);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = {
    totalOrders: orders.length,
    revenue: orders.reduce((sum, order) => sum + order.totalAmount, 0),
    activeMenuItems: dishes.filter(dish => dish.isAvailable).length,
    avgRating: dishes.reduce((sum, dish) => sum + dish.rating, 0) / dishes.length || 0
  };

  const recentOrders = orders.slice(0, 5);
  const popularDishes = dishes.slice(0, 3);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-xl animate-pulse" />
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening at your restaurant.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatsCard
            title="Total Orders"
            value={stats.totalOrders}
            change="+12% from yesterday"
            changeType="positive"
            icon={<ShoppingBag className="h-6 w-6 text-teal-600" />}
          />
          <StatsCard
            title="Revenue"
            value={`$${stats.revenue.toFixed(2)}`}
            change="+8% from yesterday"
            changeType="positive"
            icon={<DollarSign className="h-6 w-6 text-teal-600" />}
          />
          <StatsCard
            title="Active Dishes"
            value={stats.activeMenuItems}
            change={`${dishes.length} total dishes`}
            changeType="neutral"
            icon={<Users className="h-6 w-6 text-teal-600" />}
          />
          <StatsCard
            title="Average Rating"
            value={stats.avgRating.toFixed(1)}
            change="+0.2 from last week"
            changeType="positive"
            icon={<Star className="h-6 w-6 text-teal-600" />}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <div className="xl:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-teal-600" />
                  Recent Orders
                </CardTitle>
                <CardDescription>Latest orders from your restaurant</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                            <span className="text-sm font-semibold text-teal-700">
                              {order.tableNumber}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {order.customerName || `Table ${order.tableNumber}`}
                            </p>
                            <p className="text-sm text-gray-500">
                              {order.items.length} items • ${order.totalAmount.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge 
                          variant={
                            order.status === 'served' ? 'default' :
                            order.status === 'ready' ? 'secondary' :
                            order.status === 'preparing' ? 'outline' : 'destructive'
                          }
                        >
                          {order.status}
                        </Badge>
                        <span className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Popular Dishes */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-500" />
                  Popular Dishes
                </CardTitle>
                <CardDescription>Top-rated menu items</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {popularDishes.map((dish) => (
                    <div key={dish.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{dish.name}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center">
                            <Star className="h-3 w-3 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600 ml-1">{dish.rating}</span>
                          </div>
                          <span className="text-sm text-gray-500">•</span>
                          <span className="text-sm font-medium text-teal-600">
                            ${dish.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AR Preview Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-gradient bg-gradient-to-r from-teal-600 to-orange-500 bg-clip-text text-transparent">
                AR Menu Preview
              </span>
            </CardTitle>
            <CardDescription>Interactive 3D models of your featured dishes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularDishes.map((dish) => (
                <Dish3DModel
                  key={dish.id}
                  dishType={dish.category === 'Main Course' ? 'burger' : 
                           dish.category === 'Dessert' ? 'dessert' :
                           dish.category === 'Appetizer' ? 'salad' : 'drink'}
                  dishName={dish.name}
                  price={dish.price}
                  className="h-80"
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}