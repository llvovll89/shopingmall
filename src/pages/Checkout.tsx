import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import CheckoutForm from '../components/checkout/CheckoutForm';
import OrderSummary from '../components/checkout/OrderSummary';
import type { CustomerInfo } from '../types/orderDto';
import { createOrder } from '../services/orderService';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);

  const shipping = cartTotal >= 200 ? 0 : 10;
  const total = cartTotal + shipping;

  const handlePlaceOrder = async (customerInfo: CustomerInfo) => {
    if (!currentUser) {
      alert('Please login to place an order');
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      const orderId = await createOrder({
        userId: currentUser.id,
        items: cartItems.map((item) => ({
          productId: item.id,
          productName: item.name,
          productImage: item.image,
          price: item.price,
          quantity: item.quantity,
        })),
        totalAmount: total,
        status: 'pending',
        customerInfo,
      });

      clearCart();
      alert(`Order placed successfully! Order ID: ${orderId}`);
      navigate(`/orders/${orderId}`);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          {t('emptyCart')}
        </h1>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg font-semibold hover:opacity-80 transition-opacity"
        >
          {t('continueShopping')}
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        {t('checkout')}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CheckoutForm onSubmit={handlePlaceOrder} loading={loading} />
        <OrderSummary
          items={cartItems}
          subtotal={cartTotal}
          shipping={shipping}
          total={total}
        />
      </div>
    </div>
  );
};

export default Checkout;
