'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { X, SlidersHorizontal } from 'lucide-react';
import { ProductFilters as IProductFilters } from '@/lib/allleaves-api';

interface ProductFiltersProps {
  onFilterChange: (filters: IProductFilters) => void;
  categories: string[];
  brands: string[];
}

export function ProductFilters({ onFilterChange, categories, brands }: ProductFiltersProps) {
  const [filters, setFilters] = useState<IProductFilters>({});
  const [showFilters, setShowFilters] = useState(false);
  const [thcRange, setThcRange] = useState<number[]>([0, 100]);
  const [priceRange, setPriceRange] = useState<number[]>([0, 200]);

  const updateFilter = (key: keyof IProductFilters, value: any) => {
    const newFilters = { ...filters, [key]: value };
    if (value === '' || value === undefined) {
      delete newFilters[key];
    }
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const emptyFilters: IProductFilters = {};
    setFilters(emptyFilters);
    setThcRange([0, 100]);
    setPriceRange([0, 200]);
    onFilterChange(emptyFilters);
  };

  const activeFilterCount = Object.keys(filters).length;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="h-5 w-5 text-[#285A3C]" />
          <h2 className="text-xl font-bold text-[#285A3C]">Filters</h2>
          {activeFilterCount > 0 && (
            <Badge className="bg-[#285A3C]">{activeFilterCount} active</Badge>
          )}
        </div>
        <div className="flex items-center gap-3">
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-gray-600 hover:text-[#285A3C]"
            >
              <X className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            {showFilters ? 'Hide' : 'Show'} Filters
          </Button>
        </div>
      </div>

      <div className={`space-y-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="search" className="text-sm font-medium text-[#1A1A1A]">
              Search Products
            </Label>
            <Input
              id="search"
              placeholder="Search by name..."
              value={filters.search || ''}
              onChange={(e) => updateFilter('search', e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="category" className="text-sm font-medium text-[#1A1A1A]">
              Category
            </Label>
            <Select
              value={filters.category || 'all'}
              onValueChange={(value) => updateFilter('category', value === 'all' ? undefined : value)}
            >
              <SelectTrigger id="category" className="mt-1">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="brand" className="text-sm font-medium text-[#1A1A1A]">
              Brand
            </Label>
            <Select
              value={filters.brand || 'all'}
              onValueChange={(value) => updateFilter('brand', value === 'all' ? undefined : value)}
            >
              <SelectTrigger id="brand" className="mt-1">
                <SelectValue placeholder="All Brands" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                {brands.map((brand) => (
                  <SelectItem key={brand} value={brand}>
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="type" className="text-sm font-medium text-[#1A1A1A]">
              Product Type
            </Label>
            <Select
              value={
                filters.is_smoking !== undefined
                  ? filters.is_smoking.toString()
                  : 'all'
              }
              onValueChange={(value) => {
                if (value === 'all') {
                  updateFilter('is_smoking', undefined);
                } else {
                  updateFilter('is_smoking', value === 'true');
                }
              }}
            >
              <SelectTrigger id="type" className="mt-1">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="true">Smoking</SelectItem>
                <SelectItem value="false">Non-Smoking</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
          <div>
            <Label className="text-sm font-medium text-[#1A1A1A] mb-3 block">
              THC Range: {thcRange[0]}% - {thcRange[1]}%
            </Label>
            <Slider
              min={0}
              max={100}
              step={1}
              value={thcRange}
              onValueChange={(value) => {
                setThcRange(value);
                updateFilter('min_thc', value[0]);
                updateFilter('max_thc', value[1]);
              }}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="text-sm font-medium text-[#1A1A1A] mb-3 block">
              Price Range: ${priceRange[0]} - ${priceRange[1]}
            </Label>
            <Slider
              min={0}
              max={200}
              step={5}
              value={priceRange}
              onValueChange={(value) => {
                setPriceRange(value);
                updateFilter('min_price', value[0]);
                updateFilter('max_price', value[1]);
              }}
              className="mt-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
