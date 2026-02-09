import { useState } from 'react';
import type { Product } from '../types/productDto';
import ProductList from '../components/product/ProductList';
import { useCart } from '../context/CartContext';

interface ProductsProps {
  products: Product[];
}

export default function Products({ products }: ProductsProps) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category.toLowerCase())))];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category.toLowerCase() === selectedCategory);

  return (
    <div className="min-h-screen bg-white dark:bg-black py-8 md:py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black dark:text-white mb-4">
            All Products
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Explore our complete collection of carefully curated items
          </p>
        </div>

        {/* Filter */}
        <div className="mb-6 md:mb-8 flex justify-center overflow-x-auto">
          <div className="inline-flex gap-1 md:gap-2 bg-gray-100 dark:bg-gray-900 p-1">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 md:px-6 py-2 text-xs md:text-sm font-medium capitalize transition-all ${selectedCategory === category
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Count */}
        <div className="mb-6 text-center text-gray-600 dark:text-gray-400 text-sm">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </div>

        {/* Products Grid */}
        <ProductList
          products={filteredProducts}
          onAddToCart={(product) => addToCart({ ...product, quantity: 1 })}
        />
      </div>
    </div>
  );
}
