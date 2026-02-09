import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrderById } from '../services/orderService';
import type { Order } from '../types/orderDto';
import { useLanguage } from '../i18n/LanguageContext';
import Loading from '../components/common/Loading';
import ErrorMessage from '../components/common/ErrorMessage';
import OrderStatusBadge from '../components/order/OrderStatusBadge';
import { formatDate } from '../utils/formatters';
import { ArrowLeft } from 'lucide-react';

const OrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) {
        setError('Order ID is missing');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const fetchedOrder = await getOrderById(id);
        if (fetchedOrder) {
          setOrder(fetchedOrder);
        } else {
          setError('Order not found');
        }
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to load order');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return <Loading fullScreen message="Loading order..." />;
  }

  if (error || !order) {
    return (
      <div className="container mx-auto px-4 py-16">
        <ErrorMessage
          message={error || 'Order not found'}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/orders')}
        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-8"
      >
        <ArrowLeft className="w-5 h-5" />
        {t('backToOrders')}
      </button>

      <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg p-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Order #{order.id.slice(0, 8)}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {formatDate(order.createdAt)}
            </p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {t('shippingInfo')}
            </h2>
            <div className="space-y-2 text-gray-600 dark:text-gray-400">
              <p>{order.customerInfo.name}</p>
              <p>{order.customerInfo.email}</p>
              <p>{order.customerInfo.phone}</p>
              <p>{order.customerInfo.address}</p>
              <p>
                {order.customerInfo.city}, {order.customerInfo.postalCode}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {t('orderSummary')}
            </h2>
            <div className="space-y-2 text-gray-600 dark:text-gray-400">
              <p>
                Items: <span className="font-semibold">{order.items.length}</span>
              </p>
              <p>
                Total Amount:{' '}
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  ${order.totalAmount.toFixed(2)}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            {t('orderItems')}
          </h2>
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div
                key={index}
                className="flex gap-4 p-4 border border-gray-200 dark:border-gray-800 rounded-lg"
              >
                <img
                  src={item.productImage}
                  alt={item.productName}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    {item.productName}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Quantity: {item.quantity}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Price: ${item.price.toFixed(2)}
                  </p>
                </div>
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
