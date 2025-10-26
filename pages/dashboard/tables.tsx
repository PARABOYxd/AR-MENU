"use client";

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Users, QrCode, CreditCard as Edit, Trash2, MapPin } from 'lucide-react';

interface Table {
  id: string;
  number: string;
  capacity: number;
  status: 'available' | 'occupied' | 'reserved' | 'cleaning';
  location: string;
  qrCode: string;
  currentOrder?: string;
}

const mockTables: Table[] = [
  {
    id: '1',
    number: 'A1',
    capacity: 4,
    status: 'occupied',
    location: 'Main Dining',
    qrCode: 'QR-A1-2025',
    currentOrder: 'ORD-001'
  },
  {
    id: '2',
    number: 'A2',
    capacity: 2,
    status: 'available',
    location: 'Main Dining',
    qrCode: 'QR-A2-2025'
  },
  {
    id: '3',
    number: 'B1',
    capacity: 6,
    status: 'reserved',
    location: 'Private Section',
    qrCode: 'QR-B1-2025'
  },
  {
    id: '4',
    number: 'B2',
    capacity: 4,
    status: 'cleaning',
    location: 'Private Section',
    qrCode: 'QR-B2-2025'
  },
  {
    id: '5',
    number: 'C1',
    capacity: 8,
    status: 'available',
    location: 'Outdoor Patio',
    qrCode: 'QR-C1-2025'
  },
  {
    id: '6',
    number: 'C2',
    capacity: 2,
    status: 'occupied',
    location: 'Outdoor Patio',
    qrCode: 'QR-C2-2025',
    currentOrder: 'ORD-002'
  }
];

export default function TablesPage() {
  const [tables, setTables] = useState<Table[]>(mockTables);
  const [filteredTables, setFilteredTables] = useState<Table[]>(mockTables);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newTable, setNewTable] = useState({
    number: '',
    capacity: 4,
    location: 'Main Dining'
  });

  useEffect(() => {
    let filtered = tables;

    if (searchQuery) {
      filtered = filtered.filter(table =>
        table.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
        table.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(table => table.status === statusFilter);
    }

    setFilteredTables(filtered);
  }, [tables, searchQuery, statusFilter]);

  const getStatusColor = (status: Table['status']) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'occupied':
        return 'bg-red-100 text-red-800';
      case 'reserved':
        return 'bg-yellow-100 text-yellow-800';
      case 'cleaning':
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusIcon = (status: Table['status']) => {
    switch (status) {
      case 'available':
        return '✓';
      case 'occupied':
        return '👥';
      case 'reserved':
        return '📅';
      case 'cleaning':
        return '🧹';
    }
  };

  const handleAddTable = () => {
    const table: Table = {
      id: (tables.length + 1).toString(),
      number: newTable.number,
      capacity: newTable.capacity,
      status: 'available',
      location: newTable.location,
      qrCode: `QR-${newTable.number}-2025`
    };

    setTables([...tables, table]);
    setNewTable({ number: '', capacity: 4, location: 'Main Dining' });
    setIsAddDialogOpen(false);
  };

  const handleStatusChange = (tableId: string, newStatus: Table['status']) => {
    setTables(tables.map(table =>
      table.id === tableId ? { ...table, status: newStatus } : table
    ));
  };

  const handleDeleteTable = (tableId: string) => {
    setTables(tables.filter(table => table.id !== tableId));
  };

  const generateQRCode = (tableNumber: string) => {
    // In real app, this would generate actual QR code
    alert(`QR Code generated for table ${tableNumber}`);
  };

  const statusCounts = {
    available: tables.filter(t => t.status === 'available').length,
    occupied: tables.filter(t => t.status === 'occupied').length,
    reserved: tables.filter(t => t.status === 'reserved').length,
    cleaning: tables.filter(t => t.status === 'cleaning').length
  };

  return (
    <DashboardLayout>
      <div className="p-4 lg:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Table Management</h1>
            <p className="text-gray-600">Manage restaurant tables and seating arrangements</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Table
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Table</DialogTitle>
                <DialogDescription>
                  Create a new table for your restaurant
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="tableNumber">Table Number</Label>
                  <Input
                    id="tableNumber"
                    value={newTable.number}
                    onChange={(e) => setNewTable({ ...newTable, number: e.target.value })}
                    placeholder="e.g., A3, B1, C2"
                  />
                </div>
                <div>
                  <Label htmlFor="capacity">Capacity</Label>
                  <Select
                    value={newTable.capacity.toString()}
                    onValueChange={(value) => setNewTable({ ...newTable, capacity: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[2, 4, 6, 8, 10, 12].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} people
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Select
                    value={newTable.location}
                    onValueChange={(value) => setNewTable({ ...newTable, location: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Main Dining">Main Dining</SelectItem>
                      <SelectItem value="Private Section">Private Section</SelectItem>
                      <SelectItem value="Outdoor Patio">Outdoor Patio</SelectItem>
                      <SelectItem value="Bar Area">Bar Area</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleAddTable} className="w-full">
                  Add Table
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Status Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Available</p>
                  <p className="text-2xl font-bold text-green-600">{statusCounts.available}</p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600">✓</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Occupied</p>
                  <p className="text-2xl font-bold text-red-600">{statusCounts.occupied}</p>
                </div>
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Reserved</p>
                  <p className="text-2xl font-bold text-yellow-600">{statusCounts.reserved}</p>
                </div>
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <span className="text-yellow-600">📅</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Cleaning</p>
                  <p className="text-2xl font-bold text-blue-600">{statusCounts.cleaning}</p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600">🧹</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search tables by number or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tables</SelectItem>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="occupied">Occupied</SelectItem>
              <SelectItem value="reserved">Reserved</SelectItem>
              <SelectItem value="cleaning">Cleaning</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTables.map((table) => (
            <Card key={table.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Table {table.number}</CardTitle>
                  <Badge className={getStatusColor(table.status)}>
                    {getStatusIcon(table.status)} {table.status}
                  </Badge>
                </div>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {table.location}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Capacity:</span>
                  <span className="font-medium flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {table.capacity} people
                  </span>
                </div>

                {table.currentOrder && (
                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <p className="text-sm font-medium text-orange-800">Active Order</p>
                    <p className="text-sm text-orange-700">{table.currentOrder}</p>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">QR Code:</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => generateQRCode(table.number)}
                  >
                    <QrCode className="w-4 h-4 mr-1" />
                    Generate
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Select
                    value={table.status}
                    onValueChange={(value) => handleStatusChange(table.id, value as Table['status'])}
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="occupied">Occupied</SelectItem>
                      <SelectItem value="reserved">Reserved</SelectItem>
                      <SelectItem value="cleaning">Cleaning</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteTable(table.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTables.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tables found</h3>
            <p className="text-gray-600 mb-4">
              {searchQuery || statusFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria.'
                : 'Start by adding your first table.'}
            </p>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Table
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}