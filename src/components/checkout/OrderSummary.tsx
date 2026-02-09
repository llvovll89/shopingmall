import React from 'react';
import type { CartItem } from '../../types/productDto';
import { useLanguage } from '../../i18n/LanguageContext';

interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ items, subtotal, shipping, total }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
        {t('orderSummary')}
      </h2>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4">
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-medium text-gray-900 dark:text-gray-100">
                {item.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Qty: {item.quantity}
              </p>
            </div>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 dark:border-gray-800 pt-4 space-y-2">
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>{t('subtotal')}</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>{t('shipping')}</span>
          <span>{shipping === 0 ? t('free') : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-gray-100 pt-2 border-t border-gray-200 dark:border-gray-800">
          <span>{t('total')}</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
