'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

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
    <div className="flex flex-wrap gap-2 items-center">
      <Button
        variant={selectedCategory === '' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onSelectCategory('')}
        className="text-xs rounded-full"
      >
        Todas
      </Button>
      {categories.map((cat) => (
        <Button
          key={cat.id}
          variant={selectedCategory === cat.slug ? 'default' : 'outline'}
          size="sm"
          onClick={() => onSelectCategory(cat.slug)}
          className="text-xs rounded-full"
        >
          {cat.name}
        </Button>
      ))}
    </div>
  );
};
