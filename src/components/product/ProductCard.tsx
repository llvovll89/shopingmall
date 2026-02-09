import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types/productDto';
import { useLanguage } from '../../i18n/LanguageContext';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { t } = useLanguage();

  return (
    <div className="group relative bg-white dark:bg-black border border-gray-200 dark:border-gray-800 hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-white/5 transition-all duration-300">
      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-950">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-white dark:bg-black bg-opacity-95 dark:bg-opacity-95 flex items-center justify-center">
              <span className="text-black dark:text-white font-medium text-sm">{t('outOfStock')}</span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-3 md:p-5">
        <div className="mb-1 md:mb-2">
          <span className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {t(product.category as any)}
          </span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm md:text-base font-semibold text-black dark:text-white mb-2 md:mb-3 tracking-tight hover:underline">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between">
          <span className="text-base md:text-lg font-bold text-black dark:text-white">
            ${product.price}
          </span>
          <button
            onClick={(e) => {
              e.preventDefault();
              onAddToCart(product);
            }}
            disabled={!product.inStock}
            className="bg-black dark:bg-white text-white dark:text-black px-3 md:px-4 py-1.5 md:py-2 text-xs font-medium uppercase tracking-wide hover:bg-gray-800 dark:hover:bg-gray-200 disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ShoppingCart size={14} strokeWidth={1.5} className="md:w-4 md:h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
