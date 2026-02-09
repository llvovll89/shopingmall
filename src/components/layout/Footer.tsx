import { useLanguage } from '../../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-black dark:bg-black text-white mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">MONO MODERN</h3>
            <p className="text-gray-400 text-sm">
              {t('modernExperience')}
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">{t('shop')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="/products" className="hover:text-white transition-colors cursor-pointer">
                  {t('allProducts')}
                </a>
              </li>
              <li>
                <a href="/products?category=accessories" className="hover:text-white transition-colors cursor-pointer">
                  {t('accessories')}
                </a>
              </li>
              <li>
                <a href="/products?category=electronics" className="hover:text-white transition-colors cursor-pointer">
                  {t('electronics')}
                </a>
              </li>
              <li>
                <a href="/products?category=footwear" className="hover:text-white transition-colors cursor-pointer">
                  {t('footwear')}
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">{t('support')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="/contact" className="hover:text-white transition-colors cursor-pointer">
                  {t('contactUs')}
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:text-white transition-colors cursor-pointer">
                  {t('faq')}
                </a>
              </li>
              <li>
                <a href="/shipping" className="hover:text-white transition-colors cursor-pointer">
                  {t('shippingInfo')}
                </a>
              </li>
              <li>
                <a href="/returns" className="hover:text-white transition-colors cursor-pointer">
                  {t('returns')}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">{t('newsletter')}</h4>
            <p className="text-sm text-gray-400 mb-4">
              {t('subscribeText')}
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder={t('yourEmail')}
                className="flex-1 px-3 md:px-4 py-2 bg-gray-900 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-black px-3 md:px-4 py-2 text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer">
                {t('subscribe')}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-gray-800 text-center text-xs md:text-sm text-gray-400">
          <p>&copy; 2024 MONO MODERN. {t('allRightsReserved')}</p>
        </div>
      </div>
    </footer>
  );
}
