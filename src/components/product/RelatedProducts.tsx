import React, { useEffect, useState } from 'react';
import type { Product } from '../../types/productDto';
import ProductCard from './ProductCard';
import { useLanguage } from '../../i18n/LanguageContext';

interface RelatedProductsProps {
  currentProduct: Product;
  allProducts: Product[];
  onAddToCart: (product: Product) => void;
}

const RelatedProducts: React.FC<RelatedProductsProps> = ({
  currentProduct,
  allProducts,
  onAddToCart,
}) => {
  const { t } = useLanguage();
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const related = allProducts
      .filter(
        (p) =>
          p.category === currentProduct.category && p.id !== currentProduct.id
      )
      .slice(0, 4);
    setRelatedProducts(related);
  }, [currentProduct, allProducts]);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        {t('relatedProducts')}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
