import React, { createContext, useContext, useState } from 'react';
import type { Product } from '../types/productDto';

interface SearchFilters {
  category: string;
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
}

interface SearchContextType {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filters: SearchFilters;
  setFilters: (filters: SearchFilters) => void;
  filterProducts: (products: Product[]) => Product[];
}

const defaultFilters: SearchFilters = {
  category: 'all',
  minPrice: 0,
  maxPrice: 10000,
  inStockOnly: false,
};

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);

  const filterProducts = (products: Product[]): Product[] => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        filters.category === 'all' || product.category === filters.category;

      const matchesPrice =
        product.price >= filters.minPrice && product.price <= filters.maxPrice;

      const matchesStock = !filters.inStockOnly || product.inStock;

      return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    });
  };

  return (
    <SearchContext.Provider
      value={{
        searchTerm,
        setSearchTerm,
        filters,
        setFilters,
        filterProducts,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};
