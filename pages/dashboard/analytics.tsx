"use client";

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { StatsCard } from '@/components/dashboard/stats-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Users,
  Clock,
  Star
} from 'lucide-react';
import { Order } from '@/lib/orders';
import { Dish } from '@/lib/dishes';

const COLORS = ['#14B8A6', '#F97316', '#3B82F6', '#EF4444', '#10B981', '#F59E0B'];

export default function AnalyticsPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, dishesRes] = await Promise.all([
          fetch('/api/orders'),
          fetch('/api/dishes')
        ]);

        if (ordersRes.ok && dishesRes.ok) {
          const ordersData = await ordersRes.json();
          const dishesData = await dishesRes.json();
          setOrders(ordersData.orders);
          setDishes(dishesData.dishes);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Calculate analytics data
  const analytics = {
    totalRevenue: orders.reduce((sum, order) => sum + order.totalAmount, 0),
    totalOrders: orders.length,
    avgOrderValue: orders.length > 0 ? orders.reduce((sum, order) => sum + order.totalAmount, 0) / orders.length : 0,
    completionRate: orders.length > 0 ? (orders.filter(o => o.status === 'served').length / orders.length) * 100 : 0
  };

  // Revenue by day (mock data for demo)
  const revenueData = [
    { day: 'Mon', revenue: 1200, orders: 18 },
    { day: 'Tue', revenue: 1500, orders: 22 },
    { day: 'Wed', revenue: 1800, orders: 25 },
    { day: 'Thu', revenue: 2100, orders: 28 },
    { day: 'Fri', revenue: 2800, orders: 35 },
    { day: 'Sat', revenue: 3200, orders: 42 },
    { day: 'Sun', revenue: 2900, orders: 38 }
  ];

  // Order status distribution
  const statusData = [
    { name: 'Served', value: orders.filter(o => o.status === 'served').length },
    { name: 'Ready', value: orders.filter(o => o.status === 'ready').length },
    { name: 'Preparing', value: orders.filter(o => o.status === 'preparing').length },
    { name: 'Pending', value: orders.filter(o => o.status === 'pending').length }
  ];

  // Popular dishes data
  const dishPopularity = dishes.slice(0, 6).map((dish, index) => ({
    name: dish.name,
    orders: Math.floor(Math.random() * 50) + 10,
    revenue: dish.price * (Math.floor(Math.random() * 50) + 10)
  }));

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 space-y-6">
          <div className="h-8 bg-gray-200 rounded animate-pulse w-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-xl animate-pulse" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 bg-gray-200 rounded-xl animate-pulse" />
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
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Track your restaurant's performance and insights</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatsCard
            title="Total Revenue"
            value={`$${analytics.totalRevenue.toFixed(2)}`}
            change="+12.5% from last week"
            changeType="positive"
            icon={<DollarSign className="h-6 w-6 text-teal-600" />}
          />
          <StatsCard
            title="Total Orders"
            value={analytics.totalOrders}
            change="+8.3% from last week"
            changeType="positive"
            icon={<ShoppingBag className="h-6 w-6 text-teal-600" />}
          />
          <StatsCard
            title="Avg Order Value"
            value={`$${analytics.avgOrderValue.toFixed(2)}`}
            change="+3.2% from last week"
            changeType="positive"
            icon={<TrendingUp className="h-6 w-6 text-teal-600" />}
          />
          <StatsCard
            title="Completion Rate"
            value={`${analytics.completionRate.toFixed(1)}%`}
            change="+2.1% from last week"
            changeType="positive"
            icon={<Clock className="h-6 w-6 text-teal-600" />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Revenue Trend</CardTitle>
              <CardDescription>Revenue and order count by day</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'revenue' ? `$${value}` : value,
                      name === 'revenue' ? 'Revenue' : 'Orders'
                    ]}
                  />
                  <Bar dataKey="revenue" fill="#14B8A6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Order Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Order Status Distribution</CardTitle>
              <CardDescription>Current order status breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Popular Dishes */}
          <Card>
            <CardHeader>
              <CardTitle>Popular Dishes</CardTitle>
              <CardDescription>Most ordered menu items</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dishPopularity} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={100} />
                  <Tooltip formatter={(value) => [`${value} orders`, 'Orders']} />
                  <Bar dataKey="orders" fill="#F97316" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Daily Orders Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Order Volume Trend</CardTitle>
              <CardDescription>Daily order count over the week</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value} orders`, 'Orders']} />
                  <Line 
                    type="monotone" 
                    dataKey="orders" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Additional Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Top Rated Dishes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dishes.slice(0, 5).map((dish, index) => (
                  <div key={dish.id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 truncate">{dish.name}</p>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{dish.rating}</span>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-teal-600">
                      #{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-teal-600" />
                Peak Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { time: '12:00 PM - 1:00 PM', orders: 42 },
                  { time: '7:00 PM - 8:00 PM', orders: 38 },
                  { time: '6:00 PM - 7:00 PM', orders: 35 },
                  { time: '1:00 PM - 2:00 PM', orders: 28 },
                  { time: '8:00 PM - 9:00 PM', orders: 24 }
                ].map((slot, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{slot.time}</span>
                    <span className="font-medium text-gray-900">{slot.orders} orders</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">4.8</div>
                  <div className="text-sm text-gray-600">Avg Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-500">18m</div>
                  <div className="text-sm text-gray-600">Avg Prep Time</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">96%</div>
                  <div className="text-sm text-gray-600">Customer Satisfaction</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}