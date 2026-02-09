import { ShoppingCart, Moon, Sun, Menu, Languages, Search, User, LogOut, Shield } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { signOutUser } from '../../services/authService';

interface HeaderProps {
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export default function Header({ darkMode = false, onToggleDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { cartCount } = useCart();
  const { currentUser, isAdmin } = useAuth();
  const navigate = useNavigate();

  const toggleLanguage = () => {
    setLanguage(language === 'ko' ? 'en' : 'ko');
  };

  const handleLogout = async () => {
    try {
      await signOutUser();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-xl md:text-2xl font-bold text-black dark:text-white tracking-tight">
              MONO MODERN
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="/products" className="text-gray-900 dark:text-gray-300 hover:text-black dark:hover:text-white text-sm font-medium tracking-wide uppercase transition-colors cursor-pointer">
              {t('products')}
            </a>
            {currentUser && (
              <a href="/orders" className="text-gray-900 dark:text-gray-300 hover:text-black dark:hover:text-white text-sm font-medium tracking-wide uppercase transition-colors cursor-pointer">
                {t('myOrders')}
              </a>
            )}
            {isAdmin && (
              <a href="/admin/dashboard" className="text-gray-900 dark:text-gray-300 hover:text-black dark:hover:text-white text-sm font-medium tracking-wide uppercase transition-colors cursor-pointer flex items-center gap-1">
                <Shield size={16} />
                {t('admin')}
              </a>
            )}
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-3 md:space-x-6">
            <a href="/search" className="hidden md:block text-gray-900 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer">
              <Search size={20} strokeWidth={1.5} className="md:w-[22px] md:h-[22px]" />
            </a>
            <a href="/cart" className="relative text-gray-900 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer">
              <ShoppingCart size={20} strokeWidth={1.5} className="md:w-[22px] md:h-[22px]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black dark:bg-white text-white dark:text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </a>
            {currentUser ? (
              <button
                onClick={handleLogout}
                className="text-gray-900 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                title="Logout"
              >
                <LogOut size={20} strokeWidth={1.5} className="md:w-[22px] md:h-[22px]" />
              </button>
            ) : (
              <a href="/login" className="text-gray-900 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer">
                <User size={20} strokeWidth={1.5} className="md:w-[22px] md:h-[22px]" />
              </a>
            )}
            <button
              onClick={toggleLanguage}
              className="text-gray-900 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer flex items-center gap-1"
              aria-label="Toggle language"
            >
              <Languages size={20} strokeWidth={1.5} className="md:w-[22px] md:h-[22px]" />
              <span className="hidden md:inline text-xs font-medium uppercase">{language}</span>
            </button>
            {onToggleDarkMode && (
              <button
                onClick={onToggleDarkMode}
                className="text-gray-900 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={20} strokeWidth={1.5} className="md:w-[22px] md:h-[22px]" /> : <Moon size={20} strokeWidth={1.5} className="md:w-[22px] md:h-[22px]" />}
              </button>
            )}
            <button
              className="md:hidden text-gray-900 dark:text-gray-300 cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800">
            <nav className="flex flex-col space-y-2">
              <a href="/products" className="text-gray-900 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 px-3 py-2 text-sm font-medium uppercase cursor-pointer">
                {t('products')}
              </a>
              <a href="/search" className="text-gray-900 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 px-3 py-2 text-sm font-medium uppercase cursor-pointer">
                {t('search')}
              </a>
              {currentUser && (
                <a href="/orders" className="text-gray-900 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 px-3 py-2 text-sm font-medium uppercase cursor-pointer">
                  {t('myOrders')}
                </a>
              )}
              {isAdmin && (
                <a href="/admin/dashboard" className="text-gray-900 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 px-3 py-2 text-sm font-medium uppercase cursor-pointer">
                  {t('admin')}
                </a>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
