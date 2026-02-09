import type { Product } from '../types/productDto';
import ProductCard from '../components/product/ProductCard';
import { useLanguage } from '../i18n/LanguageContext';
import { useCart } from '../context/CartContext';

interface HomeProps {
  products: Product[];
}

export default function Home({ products }: HomeProps) {
  const { addToCart } = useCart();
  const essentialProducts = products.slice(0, 3);
  const featuredProducts = products.slice(3, 7);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300">
      {/* Main Content Grid */}
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left Sidebar - Essentials */}
          <aside className="lg:col-span-3 border-r border-gray-200 dark:border-gray-800 p-4 md:p-6 lg:p-8">
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black dark:text-white mb-6 tracking-tight">
                {t('essentials')}
              </h2>

              {/* Essentials Products List */}
              <div className="space-y-4 md:space-y-6">
                {essentialProducts.map((product) => (
                  <div key={product.id} className="group cursor-pointer">
                    <div className="relative aspect-square bg-gray-100 dark:bg-gray-950 mb-3 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        {t(product.category as any)}
                      </p>
                      <h3 className="text-sm font-semibold text-black dark:text-white">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        ${product.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-9">
            {/* Hero Section */}
            <section className="relative h-[400px] md:h-[500px] lg:h-[600px] bg-gray-200 dark:bg-gray-950 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1600&h=900&fit=crop"
                alt="New Collection"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 dark:bg-opacity-50 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-6 md:mb-8 tracking-tight leading-tight whitespace-pre-line">
                    {t('newCollection')}
                  </h1>
                  <button className="bg-black dark:bg-white text-white dark:text-black px-8 md:px-10 py-3 md:py-4 text-xs md:text-sm font-semibold tracking-wide uppercase hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors cursor-pointer">
                    {t('exploreNow')}
                  </button>
                </div>
              </div>
            </section>

            {/* Product Grid */}
            <section className="p-4 md:p-6 lg:p-8">
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(product) => addToCart({ ...product, quantity: 1 })}
                  />
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
