"use client";

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { Dish3DModel } from '@/components/3d/dish-3d-model';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Filter, Eye, Star, Clock, Users, Camera, Upload } from 'lucide-react';
import { Dish, categories } from '@/lib/dishes';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { DishModelViewer } from '@/components/ar/dish-model-viewer';

// Helper to map category to dishType
const getDishType = (category: string): 'pizza' | 'burger' | 'salad' | 'dessert' | 'drink' => {
  switch (category) {
    case 'Main Course':
      return 'burger';
    case 'Dessert':
      return 'dessert';
    case 'Appetizer':
      return 'salad';
    case 'Beverage':
      return 'drink';
    case 'Pizza':
      return 'pizza';
    default:
      return 'burger';
  }
};

export default function MenuPage() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [filteredDishes, setFilteredDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'ar'>('grid');
  const [isAddDishOpen, setIsAddDishOpen] = useState(false);
  const [newDish, setNewDish] = useState({
    name: 'New Awesome Dish',
    description: 'A brief description of this amazing dish.',
    price: 19.99,
    category: 'Main Course',
  });
  const [newDishModelUrl, setNewDishModelUrl] = useState<string | undefined>();

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const response = await fetch('/api/dishes');
        if (response.ok) {
          const data = await response.json();
          setDishes(data.dishes);
          setFilteredDishes(data.dishes);
        }
      } catch (error) {
        console.error('Error fetching dishes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDishes();
  }, []);

  useEffect(() => {
    let filtered = dishes;

    if (searchQuery) {
      filtered = filtered.filter(dish =>
        dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(dish => dish.category === selectedCategory);
    }

    setFilteredDishes(filtered);
  }, [dishes, searchQuery, selectedCategory]);

  const handleAddDish = () => {
    const dishToAdd: Dish = {
      id: (dishes.length + 1).toString(),
      ...newDish,
      image: 'https://via.placeholder.com/300',
      // TODO: Add the model URL to the dish object
      // modelUrl: newDishModelUrl,
      ingredients: ['Ingredient 1', 'Ingredient 2'],
      allergens: [],
      calories: 500,
      preparationTime: 20,
      isAvailable: true,
      rating: 4.5,
      reviews: 1,
    };
    setDishes([dishToAdd, ...dishes]);
    setIsAddDishOpen(false);
    setNewDishModelUrl(undefined);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 space-y-6">
          <div className="h-8 bg-gray-200 rounded animate-pulse w-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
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
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">AR Menu Management</h1>
            <p className="text-gray-600">Manage your restaurant's 3D menu items and AR experiences</p>
          </div>
          <Button className="self-start" onClick={() => setIsAddDishOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Dish
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full lg:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as 'grid' | 'ar')}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="grid">Grid View</TabsTrigger>
            <TabsTrigger value="ar">AR Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="grid" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDishes.map((dish) => (
                <Card key={dish.id} className="group hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge
                        variant={dish.isAvailable ? "secondary" : "outline"}
                        className={dish.isAvailable ? "bg-green-100 text-green-800" : ""}
                      >
                        {dish.isAvailable ? 'Available' : 'Unavailable'}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg text-gray-900 truncate">{dish.name}</h3>
                      <span className="font-bold text-xl text-teal-600">${dish.price}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{dish.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>{dish.rating}</span>
                        <span>({dish.reviews})</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{dish.preparationTime}m</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{dish.calories} cal</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ar" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDishes.map((dish) => (
                <Dish3DModel
                  key={dish.id}
                  dishType={getDishType(dish.category)}
                  dishName={dish.name}
                  price={dish.price}
                  className="h-80"
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {filteredDishes.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No dishes found</h3>
            <p className="text-gray-600 mb-4">
              {searchQuery || selectedCategory !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'Start by adding your first dish to the menu.'}
            </p>
            <Button onClick={() => setIsAddDishOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add New Dish
            </Button>
          </div>
        )}
      </div>

      <Dialog open={isAddDishOpen} onOpenChange={setIsAddDishOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Add a New Dish</DialogTitle>
            <DialogDescription>
              Fill in the details below to add a new dish to your menu.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="dish-name">Dish Name</Label>
                <Input
                  id="dish-name"
                  value={newDish.name}
                  onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="dish-description">Description</Label>
                <Input
                  id="dish-description"
                  value={newDish.description}
                  onChange={(e) => setNewDish({ ...newDish, description: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="dish-price">Price</Label>
                <Input
                  id="dish-price"
                  type="number"
                  value={newDish.price}
                  onChange={(e) => setNewDish({ ...newDish, price: parseFloat(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="dish-category">Category</Label>
                <Select
                  value={newDish.category}
                  onValueChange={(value) => setNewDish({ ...newDish, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-4">
              <DishModelViewer
                dishName={newDish.name}
                dishDescription={newDish.description}
                price={newDish.price}
                modelUrl={newDishModelUrl}
                className="h-80 w-full"
              />
              <div className="flex gap-2">
                <Button variant="outline" className="w-full" onClick={() => alert('Camera scanning feature coming soon!')}>
                  <Camera className="w-4 h-4 mr-2" />
                  Scan with Camera
                </Button>
                <Button variant="outline" className="w-full" onClick={() => {
                  // TODO: Implement file upload logic
                  alert('Upload feature coming soon!');
                }}>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Model
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDishOpen(false)}>Cancel</Button>
            <Button onClick={handleAddDish}>Save Dish</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}