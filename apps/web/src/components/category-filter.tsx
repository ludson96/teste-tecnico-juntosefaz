'use client';

import React from 'react';
import { Tag } from 'lucide-react';

export interface Category {
  id: string;
  name: string;
  slug: string;
}

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="flex flex-wrap gap-1.5 items-center">
      <button
        type="button"
        onClick={() => onSelectCategory('')}
        className={`px-3 py-1.5 text-xs rounded-full font-medium transition-all ${
          selectedCategory === ''
            ? 'bg-primary text-white shadow-xs'
            : 'bg-card text-foreground border border-border hover:border-primary/50'
        }`}
      >
        Todas as categorias
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelectCategory(cat.slug)}
          className={`px-3 py-1.5 text-xs rounded-full font-medium transition-all ${
            selectedCategory === cat.slug
              ? 'bg-primary text-white shadow-xs'
              : 'bg-card text-foreground border border-border hover:border-primary/50'
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};
