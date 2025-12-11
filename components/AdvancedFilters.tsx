"use client";

import { useState, useEffect } from "react";

interface FilterState {
  priceRange: [number, number];
  duration: string;
  difficulty: string;
  maxGroupSize: number;
  availableDate: string;
  category: string;
}

interface AdvancedFiltersProps {
  onFiltersChange: (filters: FilterState) => void;
  onReset: () => void;
}

export default function AdvancedFilters({ onFiltersChange, onReset }: AdvancedFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState<{_id: string, name: string}[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 5000],
    duration: "",
    difficulty: "",
    maxGroupSize: 50,
    availableDate: "",
    category: ""
  });

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories');
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleReset = () => {
    const resetFilters = {
      priceRange: [0, 5000] as [number, number],
      duration: "",
      difficulty: "",
      maxGroupSize: 50,
      availableDate: "",
      category: ""
    };
    setFilters(resetFilters);
    onReset();
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Advanced Filters</h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-orange-500 hover:text-orange-600 font-medium"
        >
          {isOpen ? "Hide Filters" : "Show Filters"}
        </button>
      </div>

      {isOpen && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
            </label>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={filters.priceRange[0]}
                onChange={(e) => handleFilterChange("priceRange", [parseInt(e.target.value), filters.priceRange[1]])}
                className="w-full accent-orange-500"
              />
              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={filters.priceRange[1]}
                onChange={(e) => handleFilterChange("priceRange", [filters.priceRange[0], parseInt(e.target.value)])}
                className="w-full accent-orange-500"
              />
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium mb-2">Duration</label>
            <select
              value={filters.duration}
              onChange={(e) => handleFilterChange("duration", e.target.value)}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Any Duration</option>
              <option value="1">1 Day</option>
              <option value="2-3">2-3 Days</option>
              <option value="4-7">4-7 Days</option>
              <option value="8+">8+ Days</option>
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-sm font-medium mb-2">Difficulty Level</label>
            <select
              value={filters.difficulty}
              onChange={(e) => handleFilterChange("difficulty", e.target.value)}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Any Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Challenging">Challenging</option>
              <option value="Difficult">Difficult</option>
            </select>
          </div>

          {/* Group Size */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Max Group Size: {filters.maxGroupSize}
            </label>
            <input
              type="range"
              min="1"
              max="50"
              value={filters.maxGroupSize}
              onChange={(e) => handleFilterChange("maxGroupSize", parseInt(e.target.value))}
              className="w-full accent-orange-500"
            />
          </div>

          {/* Available Date */}
          <div>
            <label className="block text-sm font-medium mb-2">Available Date</label>
            <input
              type="date"
              value={filters.availableDate}
              onChange={(e) => handleFilterChange("availableDate", e.target.value)}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {isOpen && (
        <div className="flex gap-4 mt-6">
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}