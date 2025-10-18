import { useState, useMemo } from 'react';
import type { Product, SortOption } from 'shared';

export const useProductSorting = (products: Product[] | undefined) => {
  const [sortBy, setSortBy] = useState<SortOption>('none');

  const sortedProducts = useMemo(() => {
    if (!products) return [];

    const sorted = [...products];
    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating-asc':
        return sorted.sort((a, b) => a.rating.rate - b.rating.rate);
      case 'rating-desc':
        return sorted.sort((a, b) => b.rating.rate - a.rating.rate);
      default:
        return sorted;
    }
  }, [products, sortBy]);

  return {
    sortBy,
    setSortBy,
    sortedProducts,
  };
};
