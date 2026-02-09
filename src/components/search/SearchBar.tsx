import React from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, onSearch }) => {
  const { t } = useLanguage();

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder={t('searchPlaceholder')}
        className="w-full px-4 py-3 pl-12 border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-black text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100"
      />
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <button
        onClick={onSearch}
        className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-black dark:bg-white text-white dark:text-black rounded-md hover:opacity-80 transition-opacity"
      >
        {t('search')}
      </button>
    </div>
  );
};

export default SearchBar;
