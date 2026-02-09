import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

interface SearchFiltersProps {
  category: string;
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  onCategoryChange: (category: string) => void;
  onPriceChange: (min: number, max: number) => void;
  onStockChange: (inStockOnly: boolean) => void;
}

const categories = ['all', 'Accessories', 'Footwear', 'Electronics', 'Bags'];

const SearchFilters: React.FC<SearchFiltersProps> = ({
  category,
  minPrice,
  maxPrice,
  inStockOnly,
  onCategoryChange,
  onPriceChange,
  onStockChange,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          {t('filters')}
        </h3>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          {t('category')}
        </label>
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-black text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? t('allCategories') : cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          {t('priceRange')}
        </label>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="1000"
            value={maxPrice}
            onChange={(e) => onPriceChange(minPrice, parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>${minPrice}</span>
            <span>${maxPrice}</span>
          </div>
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onStockChange(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-gray-900 dark:text-gray-100">
            {t('inStockOnly')}
          </span>
        </label>
      </div>
    </div>
  );
};

export default SearchFilters;
