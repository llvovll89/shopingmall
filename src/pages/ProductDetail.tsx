import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Product } from '../types/productDto';
import { getProductById } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../i18n/LanguageContext';
import ProductGallery from '../components/product/ProductGallery';
import RelatedProducts from '../components/product/RelatedProducts';
import Loading from '../components/common/Loading';
import ErrorMessage from '../components/common/ErrorMessage';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

interface ProductDetailProps {
  products: Product[];
}

const ProductDetail: React.FC<ProductDetailProps> = ({ products }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setError('Product ID is missing');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        // Try static products first
        const staticProduct = products.find((p) => p.id.toString() === id);
        if (staticProduct) {
          setProduct(staticProduct);
          setLoading(false);
          return;
        }

        // If not found in static products, try Firebase
        const fetchedProduct = await getProductById(id);
        if (fetchedProduct) {
          setProduct(fetchedProduct);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        console.error('Failed to load product:', err);
        setError('Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, products]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity: 1 });
    }
  };

  if (loading) {
    return <Loading fullScreen message="Loading product..." />;
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16">
        <ErrorMessage
          message={error || 'Product not found'}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-8"
      >
        <ArrowLeft className="w-5 h-5" />
        {t('back')}
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <ProductGallery images={images} productName={product.name} />

        <div className="space-y-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {product.category}
            </p>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              {product.name}
            </h1>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <div className="prose dark:prose-invert">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {t('description')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {product.description}
            </p>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600 dark:text-gray-400">Status:</span>
              <span
                className={`font-semibold ${product.inStock
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
                  }`}
              >
                {product.inStock ? t('inStock') : t('outOfStock')}
              </span>
            </div>
            {product.stock !== undefined && (
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600 dark:text-gray-400">
                  Available:
                </span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  {product.stock} units
                </span>
              </div>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full py-4 px-6 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${product.inStock
              ? 'bg-black dark:bg-white text-white dark:text-black hover:opacity-80'
              : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              }`}
          >
            <ShoppingCart className="w-5 h-5" />
            {product.inStock ? t('addToCart') : t('outOfStock')}
          </button>
        </div>
      </div>

      <RelatedProducts
        currentProduct={product}
        allProducts={products}
        onAddToCart={(p) => addToCart({ ...p, quantity: 1 })}
      />
    </div>
  );
};

export default ProductDetail;
