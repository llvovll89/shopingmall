import React, { useState, useEffect } from 'react';
import type { Product } from '../types/productDto';
import { useSearch } from '../context/SearchContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../i18n/LanguageContext';
import SearchBar from '../components/search/SearchBar';
import SearchFilters from '../components/search/SearchFilters';
import ProductList from '../components/product/ProductList';
import { getAllProducts } from '../services/productService';
import Loading from '../components/common/Loading';

interface SearchProps {
  products: Product[];
}

const Search: React.FC<SearchProps> = ({ products: staticProducts }) => {
  const { t } = useLanguage();
  const { searchTerm, setSearchTerm, filters, setFilters, filterProducts } = useSearch();
  const { addToCart } = useCart();
  const [allProducts, setAllProducts] = useState<Product[]>(staticProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(staticProducts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const firebaseProducts = await getAllProducts();
        if (firebaseProducts.length > 0) {
          setAllProducts(firebaseProducts);
        } else {
          setAllProducts(staticProducts);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        setAllProducts(staticProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [staticProducts]);

  useEffect(() => {
    const filtered = filterProducts(allProducts);
    setFilteredProducts(filtered);
  }, [searchTerm, filters, allProducts, filterProducts]);

  const handleSearch = () => {
    const filtered = filterProducts(allProducts);
    setFilteredProducts(filtered);
  };

  const handleAddToCart = (product: Product) => {
    addToCart({ ...product, quantity: 1 });
  };

  if (loading) {
    return <Loading fullScreen message="Loading products..." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        {t('search')}
      </h1>

      <div className="mb-8">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onSearch={handleSearch}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <SearchFilters
            category={filters.category}
            minPrice={filters.minPrice}
            maxPrice={filters.maxPrice}
            inStockOnly={filters.inStockOnly}
            onCategoryChange={(category) => setFilters({ ...filters, category })}
            onPriceChange={(min, max) => setFilters({ ...filters, minPrice: min, maxPrice: max })}
            onStockChange={(inStockOnly) => setFilters({ ...filters, inStockOnly })}
          />
        </div>

        <div className="lg:col-span-3">
          <div className="mb-4 text-gray-600 dark:text-gray-400">
            {filteredProducts.length} {t('productsFound')}
          </div>
          {filteredProducts.length > 0 ? (
            <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600 dark:text-gray-400">
                {t('noProductsFound')}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;
