"use client";

import { useState, useEffect } from "react";

interface Props {
  onFilter: (value: string) => void;
  selectedCategory?: string;
}

interface Category {
  _id: string;
  name: string;
}

export default function TourFilters({ onFilter, selectedCategory = "" }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);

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

  const handleFilterClick = (categoryId: string) => {
    onFilter(categoryId === "all" ? "" : categoryId);
  };

  return (
    <div className="flex flex-wrap gap-4">
      <button
        key="all"
        onClick={() => handleFilterClick("all")}
        className={`px-5 py-2 border rounded-full transition ${
          selectedCategory === ""
            ? "bg-orange-500 text-white"
            : "hover:bg-orange-500 hover:text-white"
        }`}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category._id}
          onClick={() => handleFilterClick(category._id)}
          className={`px-5 py-2 border rounded-full transition ${
            selectedCategory === category._id
              ? "bg-orange-500 text-white"
              : "hover:bg-orange-500 hover:text-white"
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
